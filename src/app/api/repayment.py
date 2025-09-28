from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

@app.route('/api/loan-calculate', methods=['POST'])
def loan_calculate():
    data = request.json

    balance = float(data.get('balance', 0))
    rate = float(data.get('rate', 0))
    compound = data.get('compound', 'monthly')
    repay_type = data.get('repayType', 'time')
    years = int(data.get('years', 0))
    months = int(data.get('months', 0))
    term_months = int(data.get('termMonths', 0))
    installment = float(data.get('installment', 0))

    # Convert interest rate
    if compound == "monthly":
        r = rate / 100 / 12
    elif compound == "daily":
        r = rate / 100 / 365
    elif compound == "quarterly":
        r = rate / 100 / 4
    else:
        return jsonify({"error": "Invalid compound type"}), 400

    if repay_type == "time":
        n = years * 12 + months
        if r == 0:
            payment = balance / n
        else:
            payment = (balance * r) / (1 - math.pow(1 + r, -n))
    else:
        payment = installment
        n = term_months

    total_payment = payment * n
    total_interest = total_payment - balance

    return jsonify({
        "monthlyPayment": round(payment, 2),
        "totalPayment": round(total_payment, 2),
        "totalInterest": round(total_interest, 2),
        "numPayments": n
    })

if __name__ == '__main__':
    app.run(debug=True)
