from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# MET values (Metabolic Equivalent of Task) for common gym activities
ACTIVITY_MET_VALUES = {
    "Aerobics, Step: high impact": 9.5,
    "Aerobics, Step: low impact": 6.5,
    "Aerobics: high impact": 7.3,
    "Aerobics: low impact": 4.5,
    "Aerobics: water": 5.3,
    "Cycling, Stationary: moderate": 7.0,
    "Cycling, Stationary: vigorous": 12.0,
    "Calisthenics: moderate": 3.8,
    "Calisthenics: vigorous": 8.0,
    "Circuit Training: general": 8.0,
    "Elliptical Trainer: general": 5.0,
    "Rowing, Stationary: moderate": 7.0,
    "Rowing, Stationary: vigorous": 12.0,
    "Ski Machine: general": 7.0,
    "Stair Step Machine: general": 9.0,
    "Stretching, Hatha Yoga": 2.5,
    "Weight Lifting: general": 3.5,
    "Weight Lifting: vigorous": 6.0
}

@app.route('/calculate-gym-activity', methods=['POST'])
def calculate_gym_activity():
    data = request.json
    activity = data.get("activity")
    weight = float(data.get("weight", 0))
    unit = data.get("unit", "pounds")
    hours = int(data.get("hours", 0))
    minutes = int(data.get("minutes", 0))

    if unit == "kgs":
        weight = weight * 2.20462  # convert kg to pounds

    met = ACTIVITY_MET_VALUES.get(activity)
    if not met:
        return jsonify({"error": "Invalid activity selected"}), 400

    total_minutes = hours * 60 + minutes
    calories_burned = (met * 3.5 * weight / 200) * total_minutes

    return jsonify({
        "calories_burned": round(calories_burned, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
