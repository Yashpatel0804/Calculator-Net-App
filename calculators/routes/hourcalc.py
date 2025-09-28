from flask import Flask, request, jsonify, Blueprint
from flask_cors import CORS
from datetime import datetime

# Create Flask app
app = Flask(__name__)
CORS(app)

# Define blueprint
hourcalc_blueprint = Blueprint('hourcalc', __name__)

@hourcalc_blueprint.route('/api/calculate-hours', methods=['POST'])
def calculate_hours():
    try:
        data = request.get_json(force=True)
        print("🟡 Received data:", data)

        # Extract fields
        start_hour = int(data.get('startHour', 0))
        start_minute = int(data.get('startMinute', 0))
        start_period = data.get('startPeriod', 'AM')

        end_hour = int(data.get('endHour', 0))
        end_minute = int(data.get('endMinute', 0))
        end_period = data.get('endPeriod', 'AM')

        # Validate
        if not (1 <= start_hour <= 12 and 0 <= start_minute <= 59):
            return jsonify({'error': 'Invalid start time'}), 400
        if not (1 <= end_hour <= 12 and 0 <= end_minute <= 59):
            return jsonify({'error': 'Invalid end time'}), 400

        # Convert to 24-hour time
        if start_period == "PM" and start_hour != 12:
            start_hour += 12
        if start_period == "AM" and start_hour == 12:
            start_hour = 0

        if end_period == "PM" and end_hour != 12:
            end_hour += 12
        if end_period == "AM" and end_hour == 12:
            end_hour = 0

        start = datetime(2000, 1, 1, start_hour, start_minute)
        end = datetime(2000, 1, 1, end_hour, end_minute)

        if end < start:
            return jsonify({'error': 'End time must be after start time'}), 400

        diff = end - start
        total_minutes = int(diff.total_seconds() // 60)
        return jsonify({
            "hours": total_minutes // 60,
            "minutes": total_minutes % 60
        })

    except Exception as e:
        print("🔴 Exception:", str(e))
        return jsonify({'error': str(e)}), 500

# Register blueprint
app.register_blueprint(hourcalc_blueprint)

# Run app
if __name__ == '__main__':
    print("✅ HourCalc API running on port 5000...")
    app.run(debug=True, port=5000)
    