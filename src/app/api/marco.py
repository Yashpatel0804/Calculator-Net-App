from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def calculate_bmr_mifflin(gender, weight_kg, height_cm, age):
    if gender == 'male':
        return 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
    else:
        return 10 * weight_kg + 6.25 * height_cm - 5 * age - 161

def calculate_bmr_katch(lean_mass):
    return 370 + (21.6 * lean_mass)

@app.route('/api/calculate-tdee', methods=['POST'])
def calculate_tdee():
    data = request.get_json()

    unit = data.get('unit')
    gender = data.get('gender')
    age = data.get('age')
    activity = float(data.get('activity'))
    method = data.get('method')

    if unit == 'us':
        weight_pounds = float(data.get('weight'))
        height_ft = int(data.get('height_ft'))
        height_in = int(data.get('height_in'))
        weight_kg = weight_pounds * 0.453592
        height_cm = ((height_ft * 12) + height_in) * 2.54

    elif unit == 'metric':
        weight_kg = float(data.get('weight'))
        height_cm = float(data.get('height_cm'))

    else:
        return jsonify({'error': 'Unsupported unit'}), 400

    if method == 'mifflin':
        bmr = calculate_bmr_mifflin(gender, weight_kg, height_cm, age)
    elif method == 'katch':
        body_fat = float(data.get('body_fat', 0))
        lean_mass = weight_kg * (1 - body_fat / 100)
        bmr = calculate_bmr_katch(lean_mass)
    else:
        return jsonify({'error': 'Unsupported BMR method'}), 400

    tdee = bmr * activity
    return jsonify({
        'BMR': round(bmr, 2),
        'TDEE': round(tdee, 2),
        'unit': 'Calories/day'
    })

if __name__ == '__main__':
    app.run(debug=True)
