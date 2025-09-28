from flask import Flask, request, jsonify
from flask_cors import CORS  # Enable CORS for React frontend

app = Flask(__name__)
CORS(app)  # Enable CORS

@app.route('/api/future-value', methods=['POST'])
def future_value():
    data = request.json
    
    try:
        periods = int(data['periods'])
        starting_amount = float(data['startingAmount'])
        interest_rate = float(data['interestRate']) / 100  # Convert percentage to decimal
        periodic_deposit = float(data['periodicDeposit'])
        payment_timing = data['paymentTiming']

        # Future Value Calculation formula
        future_value = starting_amount * ((1 + interest_rate) ** periods) + periodic_deposit * (((1 + interest_rate) ** periods - 1) / interest_rate)
        
        # Adjust for payment timing (either beginning or end)
        if payment_timing == 'beginning':
            future_value += periodic_deposit

        return jsonify({"futureValue": round(future_value, 2)})

    except Exception as e:
        return jsonify({"error": str(e)}), 400


if __name__ == '__main__':
    app.run(debug=True, port=5000)
