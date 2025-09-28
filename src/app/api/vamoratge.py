from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
from dateutil.relativedelta import relativedelta

app = Flask(__name__)
CORS(app)

@app.route('/api/va-mortgage', methods=['POST'])
def calculate_va_mortgage():
    try:
        data = request.json

        home_price = float(data.get("homePrice"))
        down_payment_percent = float(data.get("downPayment"))
        loan_term_years = int(data.get("loanTerm"))
        interest_rate_percent = float(data.get("interestRate"))
        eligibility = data.get("eligibility")
        used_before = data.get("usedVALoanBefore")
        disability = data.get("disability")
        funding_option = data.get("fundingFeeOption")

        # Determine funding fee rate
        if disability == "yes":
            funding_fee_rate = 0.0
        else:
            funding_fee_rate = 2.15

        # Principal calculation
        down_payment_amount = (down_payment_percent / 100) * home_price
        principal = home_price - down_payment_amount
        funding_fee = (funding_fee_rate / 100) * principal

        loan_amount = principal + funding_fee if funding_option == "financed" else principal

        # Mortgage calculations
        monthly_rate = interest_rate_percent / 100 / 12
        total_payments = loan_term_years * 12

        if monthly_rate == 0:
            monthly_payment = loan_amount / total_payments
        else:
            monthly_payment = loan_amount * monthly_rate / (1 - (1 + monthly_rate) ** -total_payments)

        total_payment_amount = monthly_payment * total_payments
        total_interest = total_payment_amount - home_price

        # Payoff date
        payoff_date = datetime.today() + relativedelta(months=+total_payments)
        payoff_date_str = payoff_date.strftime("%b %Y")

        return jsonify({
            "monthlyPayment": round(monthly_payment, 2),
            "loanAmount": round(loan_amount, 2),
            "totalPayments": round(total_payment_amount, 2),
            "totalInterest": round(total_interest, 2),
            "payoffDate": payoff_date_str,
            "vaFundingFeeRate": funding_fee_rate
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
