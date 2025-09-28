from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS

@app.route('/api/mortgage-payoff', methods=['POST'])
def mortgage_payoff():
    data = request.get_json()

    # Extract data
    original_loan = data['originalLoanAmount']
    loan_term = data['originalLoanTerm']
    rate = data['interestRate']
    remaining_years = data['remainingTermYears']
    remaining_months = data['remainingTermMonths']
    extra_monthly = data['extraMonthly']
    extra_yearly = data['extraYearly']
    extra_one_time = data['extraOneTime']
    repayment_option = data['repaymentOption']

    total_months = remaining_years * 12 + remaining_months
    monthly_rate = rate / 100 / 12

    original_monthly = (original_loan * monthly_rate) / (1 - (1 + monthly_rate) ** (-loan_term * 12))

    current_balance = original_loan * ((1 + monthly_rate) ** (loan_term * 12) - (1 + monthly_rate) ** total_months) / ((1 + monthly_rate) ** (loan_term * 12) - 1)

    if repayment_option == 'payback':
        total_interest = original_monthly * total_months - current_balance
        return jsonify({
            "originalMonthly": round(original_monthly, 2),
            "newMonthlyPayment": round(current_balance, 2),
            "totalInterestSaved": round(total_interest, 2),
            "monthsSaved": total_months,
            "payoffYears": 0,
            "payoffMonths": 0,
            "totalPaymentsWithPayoff": round(current_balance, 2),
            "totalPrincipalPaid": round(current_balance, 2),
            "totalInterestWithPayoff": round(total_interest, 2),
        })

    balance = current_balance
    month = 0
    total_interest_with_payoff = 0
    total_payments = 0
    total_principal_paid = 0

    while balance > 0:
        interest = balance * monthly_rate
        principal = original_monthly + extra_monthly - interest

        if month % 12 == 0 and month != 0:
            balance -= extra_yearly
        if month == 0 and extra_one_time > 0:
            balance -= extra_one_time

        balance -= principal
        total_interest_with_payoff += interest
        total_principal_paid += principal
        total_payments += original_monthly + extra_monthly
        month += 1

        if balance <= 0:
            break

    total_interest_original = original_monthly * total_months - current_balance

    return jsonify({
        "originalMonthly": round(original_monthly, 2),
        "newMonthlyPayment": round(original_monthly + extra_monthly, 2),
        "totalInterestSaved": round(total_interest_original - total_interest_with_payoff, 2),
        "monthsSaved": total_months - month,
        "payoffYears": month // 12,
        "payoffMonths": month % 12,
        "totalPaymentsWithPayoff": round(total_payments, 2),
        "totalPrincipalPaid": round(total_principal_paid, 2),
        "totalInterestWithPayoff": round(total_interest_with_payoff, 2),
    })

if __name__ == '__main__':
    app.run(debug=True)
