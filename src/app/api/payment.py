from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

@app.route('/loan-calculator/fixed-payments', methods=['POST'])
def fixed_payments():
    data = request.get_json()
    loan_amount = data.get('loan_amount')
    monthly_payment = data.get('monthly_payment')
    interest_rate = data.get('interest_rate') / 100 / 12

    if interest_rate == 0:
        loan_term_months = loan_amount / monthly_payment
    else:
        try:
            loan_term_months = math.log(monthly_payment / (monthly_payment - loan_amount * interest_rate)) / math.log(1 + interest_rate)
        except ValueError:
            return jsonify({"error": "Invalid inputs"}), 400

    return jsonify({
        "loan_term_years": round(loan_term_months / 12, 2)
    })

@app.route('/loan-calculator/fixed-term', methods=['POST'])
def fixed_term():
    data = request.get_json()
    loan_amount = data.get('loan_amount')
    loan_term_years = data.get('loan_term_years')
    interest_rate = data.get('interest_rate') / 100 / 12
    n = loan_term_years * 12

    if interest_rate == 0:
        monthly_payment = loan_amount / n
    else:
        monthly_payment = loan_amount * interest_rate * (1 + interest_rate)**n / ((1 + interest_rate)**n - 1)

    return jsonify({
        "monthly_payment": round(monthly_payment, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
