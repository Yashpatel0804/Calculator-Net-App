from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/calculate_lease_vs_buy', methods=['POST'])
def calculate_lease_vs_buy():
    data = request.json

    auto_price = data.get('autoPrice', 0)
    lease_term = data.get('leaseTerm', 0)
    money_factor = data.get('moneyFactor', 0)
    down_payment = data.get('downPayment', 0)
    trade_in = data.get('tradeIn', 0)
    sales_tax = data.get('salesTax', 0)
    residual_value = data.get('residualValue', 0)

    # Lease calculations
    cap_cost = auto_price - down_payment - trade_in
    depreciation = (cap_cost - residual_value) / lease_term
    rent_charge = (cap_cost + residual_value) * money_factor
    base_monthly = depreciation + rent_charge
    tax = base_monthly * (sales_tax / 100)
    monthly_payment = base_monthly + tax

    upfront_tax = (cap_cost - residual_value) * (sales_tax / 100)
    total_lease_payments = monthly_payment * lease_term
    cost_after_lease = total_lease_payments + down_payment + upfront_tax
    apr = money_factor * 2400

    # Buy calculations (assuming fixed APR of 4.99%)
    loan_amount = auto_price - down_payment - trade_in
    monthly_interest_rate = 0.0499 / 12
    monthly_loan_payment = loan_amount * (monthly_interest_rate / (1 - (1 + monthly_interest_rate) ** -lease_term))
    total_loan_payments = monthly_loan_payment * lease_term
    loan_interest = total_loan_payments - loan_amount
    sales_tax_amount = auto_price * (sales_tax / 100)
    upfront_payment = down_payment + sales_tax_amount
    total_buy_cost = upfront_payment + total_loan_payments

    return jsonify({
        "lease": {
            "monthlyPayment": f"{monthly_payment:.2f}",
            "depreciation": f"{depreciation:.2f}",
            "interest": f"{rent_charge:.2f}",
            "tax": f"{tax:.2f}",
            "apr": f"{apr:.2f}",
            "upfrontTax": f"{upfront_tax:.2f}",
            "totalLeasePayments": f"{total_lease_payments:.2f}",
            "totalCost": f"{cost_after_lease:.2f}",
        },
        "buy": {
            "monthlyPayment": f"{monthly_loan_payment:.2f}",
            "salesTax": f"{sales_tax_amount:.2f}",
            "upfrontPayment": f"{upfront_payment:.2f}",
            "loanAmount": f"{loan_amount:.2f}",
            "totalLoanPayments": f"{total_loan_payments:.2f}",
            "loanInterest": f"{loan_interest:.2f}",
            "totalCost": f"{total_buy_cost:.2f}",
        }
    })

if __name__ == '__main__':
    app.run(debug=True)
