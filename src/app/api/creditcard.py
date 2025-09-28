from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes


@app.route('/api/calculate-payoff', methods=['POST'])
def calculate_payoff():
    data = request.json
    balance = data.get('balance', 0)
    interest_rate = data.get('interestRate', 0)
    monthly_payment = data.get('monthlyPayment', 0)
    payment_option = data.get('paymentOption', 'amount')
    years = data.get('years', 0)
    months = data.get('months', 0)

    monthly_rate = interest_rate / 100 / 12
    balance_left = balance
    interest_paid = 0
    months_count = 0
    payment = monthly_payment

    if payment_option == "timeframe":
        total_months = years * 12 + months
        # Calculate payment needed to pay off in total_months
        if monthly_rate == 0:
            payment = balance / total_months if total_months > 0 else 0
        else:
            payment = balance * (monthly_rate * (1 + monthly_rate) ** total_months) / ((1 + monthly_rate) ** total_months - 1)

    # Safety: avoid infinite loop
    while balance_left > 0 and months_count < 1000:
        interest = balance_left * monthly_rate
        principal = payment - interest
        if principal <= 0:
            break
        balance_left -= principal
        interest_paid += interest
        months_count += 1

    years_final = months_count // 12
    rem_months = months_count % 12

    payoff_time = f"{years_final} years and {rem_months} months"

    return jsonify({
        "payoffTime": payoff_time,
        "totalInterest": round(interest_paid, 2),
        "monthlyPayment": round(payment, 2)  # return the calculated payment if timeframe
    })


if __name__ == '__main__':
    app.run(debug=True)
