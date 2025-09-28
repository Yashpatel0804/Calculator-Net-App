from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def calculate_bmr(data):
    age = data['age']
    gender = data['gender']
    weight = data['weight']
    method = data['method']
    unit = data['unit']

    if unit == 'us':
        height_cm = ((data['heightFeet'] * 12 + data['heightInches']) * 2.54)
        weight_kg = weight * 0.453592
    elif unit == 'metric':
        height_cm = data['heightCm']
        weight_kg = weight
    else:
        return 0

    if method == 'mifflin':
        if gender == 'male':
            bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
        else:
            bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age - 161
    elif method == 'katch':
        body_fat = data.get('bodyFat', 20)
        lean_mass = weight_kg * (1 - body_fat / 100)
        bmr = 370 + (21.6 * lean_mass)
    else:
        bmr = 0

    return bmr

@app.route('/tdee', methods=['POST'])
def calculate_tdee():
    data = request.get_json()
    bmr = calculate_bmr(data)
    tdee = bmr * data['activity']
    return jsonify({'tdee': round(tdee, 2)})

if __name__ == '__main__':
    app.run(debug=True)
