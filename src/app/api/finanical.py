from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow frontend access

@app.route('/calculate-salary', methods=['POST'])
def calculate_salary():
    data = request.get_json()

    try:
        rate = float(data.get('hourlyRate', 0))
        hrs_week = float(data.get('hoursPerWeek', 0))
        days_week = float(data.get('daysPerWeek', 0))
        holidays = float(data.get('holidays', 0))
        vacation_days = float(data.get('vacationDays', 0))

        if any(x < 0 for x in [rate, hrs_week, days_week, holidays, vacation_days]) or days_week == 0:
            return jsonify({'error': 'Invalid input values.'}), 400

        effective_weeks = 52 - ((holidays + vacation_days) / days_week)
        annual_hours = hrs_week * effective_weeks
        annual_salary = rate * annual_hours

        return jsonify({
            'annualSalary': round(annual_salary, 2),
            'annualHours': round(annual_hours, 2),
            'effectiveWeeks': round(effective_weeks, 2)
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)  # Runs on localhost:5000 by default
