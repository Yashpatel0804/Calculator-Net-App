from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/debt-consolidation', methods=['POST'])
def consolidate_debts():
    data = request.get_json()
    debts = data.get("debts", [])
    loan = data.get("loan", {})

    try:
        total_balance = sum(float(debt.get("balance", 0) or 0) for debt in debts)
        total_payment = sum(float(debt.get("payment", 0) or 0) for debt in debts)
        total_interest = sum(
            float(debt.get("balance", 0) or 0) * float(debt.get("rate", 0) or 0) / 100
            for debt in debts
        )

        loan_amount = float(loan.get("amount", 0) or 0)
        loan_rate = float(loan.get("rate", 0) or 0) / 100
        term_years = int(loan.get("termYears", 0) or 0)
        term_months = int(loan.get("termMonths", 0) or 0)
        fee = float(loan.get("fee", 0) or 0) / 100

        total_months = term_years * 12 + term_months
        if total_months == 0 or loan_rate == 0:
            monthly_payment = loan_amount / total_months if total_months else 0
        else:
            monthly_rate = loan_rate / 12
            monthly_payment = loan_amount * monthly_rate / (1 - (1 + monthly_rate) ** -total_months)

        loan_fee_amount = loan_amount * fee
        total_loan_cost = monthly_payment * total_months + loan_fee_amount

        result = {
            "totalDebtBalance": round(total_balance, 2),
            "totalDebtPayment": round(total_payment, 2),
            "totalDebtInterest": round(total_interest, 2),
            "loanMonthlyPayment": round(monthly_payment, 2),
            "loanFee": round(loan_fee_amount, 2),
            "totalLoanCost": round(total_loan_cost, 2),
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
