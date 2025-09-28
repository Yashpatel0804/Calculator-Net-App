from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow CORS for all origins (for local dev with React frontend)

def convert_to_kilometers(distance, unit):
    unit = unit.lower()
    if unit == "miles":
        return distance * 1.60934
    elif unit == "kilometers":
        return distance
    elif unit == "meters":
        return distance / 1000
    elif unit == "yards":
        return distance * 0.0009144
    else:
        return None

@app.route("/api/pace", methods=["POST"])
def calculate_pace():
    data = request.get_json()

    hours = data.get("hours", 0)
    minutes = data.get("minutes", 0)
    seconds = data.get("seconds", 0)
    distance = data.get("distance", 0)
    unit = data.get("unit", "kilometers")

    # Validate inputs
    if any(x is None for x in [hours, minutes, seconds, distance]) or distance <= 0:
        return jsonify({"error": "Invalid input"}), 400

    # Total time in seconds
    total_seconds = hours * 3600 + minutes * 60 + seconds
    if total_seconds <= 0:
        return jsonify({"error": "Time must be greater than zero"}), 400

    # Convert distance to kilometers for uniform pace calculation
    distance_km = convert_to_kilometers(distance, unit)
    if distance_km is None or distance_km <= 0:
        return jsonify({"error": "Invalid distance unit"}), 400

    # Calculate pace: time per kilometer (seconds per km)
    pace_seconds_per_km = total_seconds / distance_km

    # Convert pace seconds to mm:ss format
    pace_min = int(pace_seconds_per_km // 60)
    pace_sec = int(round(pace_seconds_per_km % 60))
    pace_str = f"{pace_min}:{pace_sec:02d} per km"

    # Calculate speed in km/h
    hours_float = total_seconds / 3600
    speed_kph = distance_km / hours_float
    speed_str = f"{speed_kph:.2f} km/h"

    return jsonify({
        "pace": pace_str,
        "speed": speed_str
    })

if __name__ == "__main__":
    app.run(debug=True)
