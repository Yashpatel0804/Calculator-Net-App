from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all origins

# BMI Calculator Endpoint
@app.route('/calculate_bmi', methods=['POST'])
def calculate_bmi():
    data = request.get_json()

    try:
        if data['unit_type'] == 'metric':
            height_cm = data['height']
            weight_kg = data['weight']
            height_m = height_cm / 100
        elif data['unit_type'] == 'us':
            height_ft = data['height']
            height_in = data.get('inches', 0)
            weight_lb = data['weight']
            height_m = ((height_ft * 12) + height_in) * 0.0254
            weight_kg = weight_lb * 0.453592
        else:
            return jsonify({'result': 'Invalid unit type'}), 400

        bmi = weight_kg / (height_m ** 2)
        return jsonify({'result': f'Your BMI is {bmi:.2f}'})
    except Exception as e:
        return jsonify({'result': 'Error in calculation'}), 500

# Unit Converter Endpoint
@app.route('/convert_units', methods=['POST'])
def convert_units():
    data = request.get_json()
    category = data['category']
    value = data['value']
    from_unit = data['from_unit']
    to_unit = data['to_unit']

    try:
        conversion_factors = {
            'Length': {
                'Meter': 1,
                'Kilometer': 1000,
                'Centimeter': 0.01,
                'Millimeter': 0.001,
                'Micrometer': 1e-6,
            },
            'Weight': {
                'Kilogram': 1,
                'Gram': 0.001,
                'Pound': 0.453592,
                'Ounce': 0.0283495,
            },
            'Volume': {
                'Cubic Meter': 1,
                'Liter': 0.001,
                'Milliliter': 1e-6,
                'Gallon': 0.00378541,
            },
            'Area': {
                'Square Meter': 1,
                'Square Kilometer': 1e6,
                'Square Mile': 2.59e6,
                'Square Foot': 0.092903,
            },
            'Temperature': {
                # Placeholder. Temperature requires formulas.
            },
        }

        if category == 'Temperature':
            if from_unit == to_unit:
                result = value
            elif from_unit == 'Celsius':
                result = (
                    (value * 9/5 + 32) if to_unit == 'Fahrenheit' else
                    (value + 273.15) if to_unit == 'Kelvin' else None
                )
            elif from_unit == 'Fahrenheit':
                result = (
                    (value - 32) * 5/9 if to_unit == 'Celsius' else
                    (value - 32) * 5/9 + 273.15 if to_unit == 'Kelvin' else None
                )
            elif from_unit == 'Kelvin':
                result = (
                    value - 273.15 if to_unit == 'Celsius' else
                    (value - 273.15) * 9/5 + 32 if to_unit == 'Fahrenheit' else None
                )
            else:
                return jsonify({'result': 'Invalid temperature unit'}), 400

        else:
            factors = conversion_factors.get(category, {})
            if from_unit not in factors or to_unit not in factors:
                return jsonify({'result': 'Invalid unit'}), 400

            value_in_base = value * factors[from_unit]
            result = value_in_base / factors[to_unit]

        return jsonify({'result': f'{result:.4f} {to_unit}'})
    except Exception as e:
        return jsonify({'result': 'Conversion error'}), 500

if __name__ == '__main__':
    app.run(debug=True)
