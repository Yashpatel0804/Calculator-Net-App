from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/calculate_apr', methods=['POST'])
def calculate_apr():
    data = request.json
    loan_amount = float(data['loanAmount'])
    loan_term_years = int(data['loanTermYears'])
    loan_term_months = int(data['loanTermMonths'])
    interest_rate = float(data['interestRate'])
    loaned_fees = float(data['loanedFees'])
    upfront_fees = float(data['upfrontFees'])

    fees = upfront_fees + loaned_fees
    total_months = loan_term_years * 12 + loan_term_months
    r = interest_rate / 100 / 12

    monthly_payment = (loan_amount * r) / (1 - (1 + r) ** -total_months)
    total_payments = monthly_payment * total_months
    total_interest = total_payments - loan_amount
    total_with_fees = total_payments + fees

    real_apr = ((total_with_fees - loan_amount) / (loan_amount + upfront_fees)) / (total_months / 12) * 100

    return jsonify({
        'monthlyPayment': f"{monthly_payment:.2f}",
        'totalPayments': f"{total_payments:.2f}",
        'totalInterest': f"{total_interest:.2f}",
        'totalWithFees': f"{total_with_fees:.2f}",
        'realAPR': f"{real_apr:.3f}"
    })


@app.route('/calculate_mortgage_apr', methods=['POST'])
def calculate_mortgage_apr():
    data = request.json
    house_value = float(data['houseValue'])
    down_payment_percent = float(data['downPaymentPercent'])
    mortgage_loan_term_years = int(data['mortgageLoanTermYears'])
    mortgage_interest_rate = float(data['mortgageInterestRate'])
    loan_fees = float(data['loanFees'])
    points = float(data['points'])
    pmi_per_year = float(data['pmiPerYear'])

    down_payment = house_value * down_payment_percent / 100
    loan_amount = house_value - down_payment
    total_months = mortgage_loan_term_years * 12
    monthly_rate = mortgage_interest_rate / 100 / 12

    monthly_payment = (loan_amount * monthly_rate) / (1 - (1 + monthly_rate) ** -total_months)
    total_payments = monthly_payment * total_months
    total_interest = total_payments - loan_amount

    total_loan_fees = loan_fees + (points / 100) * loan_amount + (pmi_per_year * mortgage_loan_term_years)
    real_apr = ((total_interest + total_loan_fees) / loan_amount / mortgage_loan_term_years) * 100

    return jsonify({
        'realAPR': f"{real_apr:.3f}",
        'loanAmount': f"{loan_amount:.2f}",
        'downPayment': f"{down_payment:.2f}",
        'monthlyPayment': f"{monthly_payment:.2f}",
        'totalPayments': f"{total_payments:.2f}",
        'totalInterest': f"{total_interest:.2f}",
        'allPaymentsFees': f"{total_payments + total_loan_fees:.2f}"
    })

if __name__ == '__main__':
    app.run(debug=True)
