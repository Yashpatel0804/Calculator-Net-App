from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def calculate_bmr_us(gender, age, height_ft, height_in, weight, method):
    height_in_total = height_ft * 12 + height_in
    if method == 'mifflin':
        if gender == 'male':
            bmr = 66 + (6.23 * weight) + (12.7 * height_in_total) - (6.8 * age)
        else:
            bmr = 655 + (4.35 * weight) + (4.7 * height_in_total) - (4.7 * age)
    else:  # Katch-McArdle
        body_fat = 20  # default if not provided
        lean_mass = weight * (1 - body_fat / 100)
        bmr = 370 + (21.6 * lean_mass)
    return bmr

def calculate_bmr_metric(gender, age, height_cm, weight_kg, method):
    if method == 'mifflin':
        if gender == 'male':
            bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
        else:
            bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age - 161
    else:  # Katch-McArdle
        body_fat = 20
        lean_mass = weight_kg * (1 - body_fat / 100)
        bmr = 370 + (21.6 * lean_mass)
    return bmr

@app.route('/calculate-tdee', methods=['POST'])
def calculate_tdee():
    data = request.get_json()
    unit = data['unit']
    gender = data['gender']
    age = data['age']
    activity = data['activity']
    method = data['method']

    if unit == 'us':
        height_ft = data['height']['feet']
        height_in = data['height']['inches']
        weight = data['weight']
        bmr = calculate_bmr_us(gender, age, height_ft, height_in, weight, method)
    else:
        height = data['height']
        weight = data['weight']
        bmr = calculate_bmr_metric(gender, age, height, weight, method)

    tdee = round(bmr * activity, 2)
    return jsonify({'tdee': tdee})

if __name__ == '__main__':
    app.run(debug=True)
