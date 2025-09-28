from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/calculate_auto_loan', methods=['POST'])
def calculate_auto_loan():
    data = request.get_json()

    auto_price = data['autoPrice']
    loan_term = data['loanTerm']
    interest_rate = data['interestRate']
    cash_incentives = data['cashIncentives']
    down_payment = data['downPayment']
    trade_in_value = data['tradeInValue']
    amount_owed = data['amountOwed']
    sales_tax = data['salesTax']
    fees = data['fees']
    include_taxes = data['includeTaxes']

    # Calculate the values as per your logic
    sale_tax_amount = auto_price * (sales_tax / 100)
    upfront_payment = down_payment + fees
    loan_amount = auto_price - down_payment - cash_incentives - trade_in_value + amount_owed
    total_loan_amount = loan_amount + (sale_tax_amount if include_taxes else 0)

    # Monthly payment calculation
    monthly_interest = interest_rate / 100 / 12
    if monthly_interest > 0:
        monthly_payment = (total_loan_amount * monthly_interest) / (1 - (1 + monthly_interest) ** -loan_term)
    else:
        monthly_payment = total_loan_amount / loan_term

    # Total payments
    total_payments = monthly_payment * loan_term
    total_interest = total_payments - total_loan_amount
    total_cost = total_payments + sale_tax_amount + upfront_payment

    # Send response back
    return jsonify({
        'saleTaxAmount': sale_tax_amount,
        'upfrontPayment': upfront_payment,
        'totalLoanAmount': total_loan_amount,
        'monthlyPayment': monthly_payment,
        'totalPayments': total_payments,
        'totalInterest': total_interest,
        'totalCost': total_cost
    })

if __name__ == '__main__':
    app.run(debug=True)
