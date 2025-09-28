from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Mifflin-St Jeor BMR
def calculate_bmr_mifflin(gender, weight_kg, height_cm, age):
    if gender == 'male':
        return 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
    else:
        return 10 * weight_kg + 6.25 * height_cm - 5 * age - 161

# Katch-McArdle BMR
def calculate_bmr_katch(lean_mass_kg):
    return 370 + 21.6 * lean_mass_kg

@app.route('/calculate_tdee', methods=['POST'])
def calculate_tdee():
    data = request.get_json()

    unit = data.get('unit', 'us')
    gender = data.get('gender', 'male')
    age = data.get('age', 25)
    weight = data.get('weight')
    height = data.get('height')
    bmr_method = data.get('bmr_method', 'mifflin')
    body_fat = data.get('body_fat', 20)
    activity_factor = data.get('activity_factor', 1.55)

    if unit == 'us':
        height_cm = (height.get('feet', 0) * 12 + height.get('inches', 0)) * 2.54
        weight_kg = weight * 0.453592
    elif unit == 'metric':
        height_cm = height
        weight_kg = weight
    else:
        return jsonify({'error': 'Invalid unit'}), 400

    if bmr_method == 'mifflin':
        bmr = calculate_bmr_mifflin(gender, weight_kg, height_cm, age)
    elif bmr_method == 'katch':
        lean_mass = weight_kg * (1 - body_fat / 100)
        bmr = calculate_bmr_katch(lean_mass)
    else:
        return jsonify({'error': 'Invalid BMR method'}), 400

    tdee = bmr * activity_factor

    return jsonify({'bmr': round(bmr, 2), 'tdee': round(tdee, 2)})

if __name__ == '__main__':
    app.run(debug=True)
