from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])  # Enable CORS for React frontend

@app.route('/api/personal-loan', methods=['POST'])
def personal_loan():
    data = request.json
    
    # Parse input values safely with defaults
    try:
        loan_amount = float(data.get('loanAmount', 0))
        interest_rate = float(data.get('interestRate', 0)) / 100  # Convert percentage to decimal
        loan_term_years = int(data.get('loanTermYears', 0))
        loan_term_months = int(data.get('loanTermMonths', 0))
        include_fees = data.get('includeFees', False)
        origination_fee = float(data.get('originationFee', 0)) if data.get('originationFee') else 0
        origination_fee_type = data.get('originationFeeType', '%')
        fee_payment_type = data.get('feePaymentType', 'deducted')
        insurance = float(data.get('insurance', 0)) if data.get('insurance') else 0
    except Exception as e:
        return jsonify({"error": f"Invalid input: {str(e)}"}), 400

    total_months = loan_term_years * 12 + loan_term_months
    if total_months == 0 or loan_amount == 0:
        return jsonify({"error": "Loan amount and term must be greater than zero."}), 400

    # Calculate monthly interest rate
    monthly_interest_rate = interest_rate / 12

    # Calculate monthly payment (standard amortization formula)
    if monthly_interest_rate > 0:
        monthly_payment = loan_amount * (monthly_interest_rate * (1 + monthly_interest_rate) ** total_months) / ((1 + monthly_interest_rate) ** total_months - 1)
    else:
        monthly_payment = loan_amount / total_months

    monthly_payment = round(monthly_payment, 2)
    total_payments = round(monthly_payment * total_months, 2)
    total_interest = round(total_payments - loan_amount, 2)

    # Fees calculation
    fee_amount = 0
    cash_received = loan_amount
    cost_of_loan = total_interest

    if include_fees:
        if origination_fee_type == '%':
            fee_amount = loan_amount * (origination_fee / 100)
        else:
            fee_amount = origination_fee

        fee_amount = round(fee_amount, 2)

        if fee_payment_type == 'deducted':
            cash_received = round(loan_amount - fee_amount, 2)
        else:  # paid upfront, cash_received is full loan amount
            cash_received = loan_amount

        # Add insurance cost for total loan term
        total_insurance = insurance * total_months

        cost_of_loan = round(total_interest + fee_amount + total_insurance, 2)

    # Approximate payoff date calculation (simple version)
    start_year = int(data.get('startYear', 2025))
    start_month_str = data.get('startMonth', 'May')

    months_order = ['January', 'February', 'March', 'April', 'May', 'June',
                    'July', 'August', 'September', 'October', 'November', 'December']

    start_month_index = months_order.index(start_month_str) if start_month_str in months_order else 4  # default May=4

    payoff_month_index = (start_month_index + total_months - 1) % 12
    payoff_year = start_year + (start_month_index + total_months - 1) // 12

    payoff_date = f"{months_order[payoff_month_index]} {payoff_year}"

    apr = round((cost_of_loan / loan_amount) / (total_months / 12) * 100, 2) if loan_amount > 0 else 0

    result = {
        "monthlyPayment": monthly_payment,
        "totalPayments": total_payments,
        "totalInterest": total_interest,
        "showExtra": include_fees,
        "cashReceived": cash_received,
        "feeAmount": fee_amount,
        "costOfLoan": cost_of_loan,
        "apr": apr,
        "payoffDate": payoff_date,
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
