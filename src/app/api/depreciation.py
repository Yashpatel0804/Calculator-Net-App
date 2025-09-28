from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

@app.route('/api/depreciation', methods=['POST'])
def calculate_depreciation():
    data = request.json
    cost = data.get('cost')
    salvage = data.get('salvage')
    years = data.get('years')

    if not all([cost, salvage, years]) or years <= 0:
        return jsonify({'error': 'Invalid input'}), 400

    depreciable_amount = cost - salvage
    yearly_depreciation = depreciable_amount / years
    depreciation_percent = round(100 / years, 2)

    schedule = []
    beginning_value = cost
    accumulated = 0

    for i in range(1, years + 1):
        accumulated += yearly_depreciation
        ending_value = beginning_value - yearly_depreciation

        schedule.append({
            'year': i,
            'beginning_value': round(beginning_value, 2),
            'depreciation_percent': f"{depreciation_percent}%",
            'depreciation_amount': round(yearly_depreciation, 2),
            'accumulated_depreciation': round(accumulated, 2),
            'ending_value': round(ending_value, 2)
        })

        beginning_value = ending_value

    return jsonify({
        'yearlyDepreciation': round(yearly_depreciation, 2),
        'schedule': schedule
    })

if __name__ == '__main__':
    app.run(debug=True)
