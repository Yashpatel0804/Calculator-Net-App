from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

@app.route('/due-date', methods=['POST'])
def calculate_due_date():
    data = request.get_json()
    day = int(data['day'])
    month = data['month']
    year = int(data['year'])
    cycle_length = int(data['cycleLength'])

    month_index = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].index(month)
    lmp = datetime(year, month_index + 1, day)
    
    # Due date: LMP + 280 days
    due_date = lmp + timedelta(days=280)

    # Conception date: LMP + (cycle_length - 14)
    conception_date = lmp + timedelta(days=(cycle_length - 14))

    # Current date info
    today = datetime.today()
    days_pregnant = (today - lmp).days
    if days_pregnant < 0:
        current_week = 0
        current_day = 0
        progress = 0
    else:
        current_week = days_pregnant // 7
        current_day = days_pregnant % 7
        progress = round(min(100, (days_pregnant / 280) * 100), 1)

    return jsonify({
        'dueDate': due_date.strftime('%b %d, %Y'),
        'conceptionDate': conception_date.strftime('%b %d, %Y'),
        'currentWeek': current_week,
        'currentDay': current_day,
        'progress': progress
    })

if __name__ == '__main__':
    app.run(debug=True)
