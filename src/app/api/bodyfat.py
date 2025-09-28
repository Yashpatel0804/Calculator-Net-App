from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/calculate_body_fat', methods=['POST'])
def calculate_body_fat():
    data = request.json
    gender = data.get("gender")
    age = int(data.get("age"))
    weight = float(data.get("weight"))
    waist_feet = float(data.get("waistFeet"))
    waist_inches = float(data.get("waistInches"))

    # Convert waist to total inches
    waist_total_inches = (waist_feet * 12) + waist_inches

    # Very basic approximation (not medically accurate)
    if gender == "male":
        body_fat = (86.010 * (waist_total_inches / weight)) - 70.041 + (0.3 * age)
    else:
        body_fat = (163.205 * (waist_total_inches / weight)) - 97.684 + (0.3 * age)

    body_fat = round(body_fat, 2)

    allowed_fat = 24 if gender == "male" else 30
    compliant = body_fat <= allowed_fat
    over_percent = round(body_fat - allowed_fat, 2)
    fat_to_lose = round((over_percent / 100) * weight, 2) if over_percent > 0 else 0

    return jsonify({
        "bodyFat": body_fat,
        "allowedFat": allowed_fat,
        "compliant": compliant,
        "overPercent": f"{over_percent}",
        "fatToLose": fat_to_lose
    })

if __name__ == '__main__':
    app.run(debug=True)
