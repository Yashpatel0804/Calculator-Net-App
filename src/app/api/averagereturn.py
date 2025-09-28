from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)

@app.route('/api/average-cumulative-return', methods=['POST'])
def calculate_average_cumulative_return():
    data = request.json
    periods = data.get('periods', [])

    balance = 100.0
    total_months = 0
    schedule = []

    for p in periods:
        try:
            r = float(p.get('returnPct', 0))
            y = int(p.get('years', 0))
            m = int(p.get('months', 0))
        except ValueError:
            continue

        months = y * 12 + m
        if months > 0:
            growth = (1 + r / 100) ** (months / 12)
            balance *= growth
            schedule.append({
                'holding': f'{y} years, {m} months',
                'return': f'{r}%',
                'ending': f'{balance:.2f}'
            })
            total_months += months

    cumulative_return = ((balance - 100) / 100) * 100
    average_return = ((balance / 100) ** (12 / total_months) - 1) * 100 if total_months > 0 else 0

    result = {
        'cumulativeReturn': f'{cumulative_return:.2f}',
        'averageReturn': f'{average_return:.2f}',
        'totalYears': total_months // 12,
        'totalMonths': total_months % 12,
        'schedule': schedule
    }

    return jsonify(result)


@app.route('/api/net-deposits', methods=['POST'])
def calculate_net_deposits():
    data = request.json
    starting_balance = float(data.get('startingBalance', 0))
    ending_balance = float(data.get('endingBalance', 0))
    transactions = data.get('transactions', [])

    net = 0
    for tx in transactions:
        try:
            amount = float(tx.get('amount', 0))
            if tx.get('type') == 'Deposit':
                net += amount
            elif tx.get('type') == 'Withdrawal':
                net -= amount
        except ValueError:
            continue

    total = ending_balance - starting_balance - net
    return jsonify({'netDeposits': net, 'total': total})


if __name__ == '__main__':
    app.run(debug=True)
