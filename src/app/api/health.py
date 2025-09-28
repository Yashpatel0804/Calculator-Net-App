from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/pace", methods=["POST"])
def calculate_pace():
    data = request.json
    hours = int(data.get("hours", 0))
    minutes = int(data.get("minutes", 0))
    seconds = int(data.get("seconds", 0))
    distance = float(data.get("distance", 0))
    unit = data.get("unit", "kilometers")

    total_seconds = hours * 3600 + minutes * 60 + seconds

    if total_seconds <= 0 or distance <= 0:
        return jsonify({"error": "Invalid input"}), 400

    pace_per_unit = total_seconds / distance
    pace_hours = int(pace_per_unit // 3600)
    pace_minutes = int((pace_per_unit % 3600) // 60)
    pace_seconds = round(pace_per_unit % 60)

    speed_kmh = round(3600 / pace_per_unit, 2)
    speed_mph = round(speed_kmh / 1.60934, 2)
    meters_per_minute = round((60 / pace_per_unit) * 1000, 2)
    meters_per_second = round(1 / pace_per_unit, 3)

    return jsonify({
        "pace": f"Pace in different units: {pace_hours} hours, {pace_minutes} minutes, and {pace_seconds} seconds per {unit}.",
        "speed": f"Speed in different units: {pace_minutes} minutes and {pace_seconds} seconds per mile, {speed_mph} miles/hour, {speed_kmh} kilometers/hour, {meters_per_minute} meters/minute, and {meters_per_second} meters/second."
    })

if __name__ == "__main__":
    app.run(debug=True)
