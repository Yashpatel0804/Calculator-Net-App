from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enables CORS to accept requests from your frontend

@app.route('/api/tdee', methods=['POST'])
def calculate_tdee():
    data = request.get_json()

    age = data.get('age')
    gender = data.get('gender')
    height_feet = data.get('heightFeet')
    height_inches = data.get('heightInches')

    # Input validation
    if age is None or gender not in ['male', 'female'] or height_feet is None or height_inches is None:
        return jsonify({"error": "Missing or invalid input."}), 400

    try:
        age = int(age)
        height_feet = int(height_feet)
        height_inches = int(height_inches)
    except ValueError:
        return jsonify({"error": "Invalid number input."}), 400

    # Convert height to cm
    total_inches = height_feet * 12 + height_inches
    height_cm = total_inches * 2.54

    # Placeholder weight for BMR calculation
    weight_kg = 70

    # Mifflin-St Jeor BMR formula
    if gender == 'male':
        bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age + 5
    else:
        bmr = 10 * weight_kg + 6.25 * height_cm - 5 * age - 161

    # TDEE (assuming moderate activity multiplier)
    tdee = bmr * 1.55

    return jsonify({"tdee": round(tdee, 2)})

if __name__ == '__main__':
    app.run(debug=True)
