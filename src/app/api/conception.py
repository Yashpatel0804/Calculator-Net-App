from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime, timedelta

app = Flask(__name__)
CORS(app)

@app.route('/ovulation', methods=['POST'])
def ovulation():
    data = request.json
    start = data['startDate']
    cycle_length = int(data['cycleLength'])

    day = int(start['day'])
    month = datetime.strptime(start['month'], '%b').month
    year = int(start['year'])

    first_day = datetime(year, month, day)

    ovulation_start = first_day + timedelta(days=cycle_length - 14 - 2)
    ovulation_end = ovulation_start + timedelta(days=4)
    best_intercourse_start = ovulation_start - timedelta(days=3)
    pregnancy_test = first_day + timedelta(days=23)
    next_period = first_day + timedelta(days=cycle_length)
    due_date = first_day + timedelta(days=280)

    future_cycles = []
    for i in range(6):
        cycle_start = first_day + timedelta(days=i * cycle_length)
        conception_start = cycle_start + timedelta(days=cycle_length - 14 - 2)
        conception_end = conception_start + timedelta(days=5)
        cycle_due = cycle_start + timedelta(days=280)

        future_cycles.append({
            'periodStart': cycle_start.strftime('%b %d, %Y'),
            'conceptionWindow': [
                conception_start.strftime('%b %d, %Y'),
                conception_end.strftime('%b %d, %Y')
            ],
            'dueDate': cycle_due.strftime('%b %d, %Y')
        })

    result = {
        'ovulation': [ovulation_start.strftime('%b %d, %Y'), ovulation_end.strftime('%b %d, %Y')],
        'intercourse': [best_intercourse_start.strftime('%b %d, %Y'), ovulation_end.strftime('%b %d, %Y')],
        'pregnancyTest': pregnancy_test.strftime('%b %d, %Y'),
        'nextPeriod': next_period.strftime('%b %d, %Y'),
        'dueDate': due_date.strftime('%b %d, %Y'),
        'futureCycles': future_cycles
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
