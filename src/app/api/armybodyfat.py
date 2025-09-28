from flask import Flask, request, jsonify
from flask_cors import CORS
from math import log10

app = Flask(__name__)
CORS(app)

@app.route('/api/army-body-fat', methods=['POST'])
def calculate_army_body_fat():
    data = request.get_json()
    gender = data.get('gender')
    age = float(data.get('age', 0))
    weight = float(data.get('weight', 0))
    waist_feet = float(data.get('waistFeet', 0))
    waist_inches = float(data.get('waistInches', 0))
    neck_inches = float(data.get('neckInches', 0))
    height_feet = float(data.get('heightFeet', 0))
    height_inches = float(data.get('heightInches', 0))
    hip_inches = float(data.get('hipInches', 0)) if gender == 'female' else 0

    waist = waist_feet * 12 + waist_inches
    height = height_feet * 12 + height_inches
    neck = neck_inches

    if gender == 'male' and waist > neck and height > 0:
        body_fat = round(86.010 * log10(waist - neck) - 70.041 * log10(height) + 36.76, 1)
        max_allowed = 22

    elif gender == 'female' and waist + hip_inches > neck and height > 0:
        body_fat = round(163.205 * log10(waist + hip_inches - neck) - 97.684 * log10(height) - 78.387, 1)
        max_allowed = 32

    else:
        return jsonify({"error": "Invalid input or required fields missing"}), 400

    reduction = round(max(0, body_fat - max_allowed), 1)
    fat_to_lose = round((reduction / 100) * weight)
    compliant = body_fat <= max_allowed

    return jsonify({
        "bodyFat": body_fat,
        "maxAllowed": max_allowed,
        "reduction": reduction,
        "fatToLose": fat_to_lose,
        "compliant": compliant
    })

if __name__ == '__main__':
    app.run(debug=True)
