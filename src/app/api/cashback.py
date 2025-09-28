from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

def calculate_monthly_payment(loan_amount, rate, months):
    if rate == 0:
        return loan_amount / months
    r = rate / 100 / 12
    return loan_amount * r / (1 - (1 + r) ** -months)

@app.route('/api/calculate-cashback-vs-lowrate', methods=['POST'])
def calculate_cashback_vs_lowrate():
    data = request.json

    auto_price = float(data['autoPrice'])
    loan_term = int(data['loanTerm'])
    down_payment = float(data['downPayment'])
    trade_in_value = float(data['tradeInValue'])
    sales_tax = float(data['salesTax'])
    fees = float(data['fees'])
    include_fees = data['includeFees']

    cash_back = float(data['cashBack'])
    high_rate = float(data['highRate'])
    low_rate = float(data['lowRate'])

    base_price = auto_price
    price_after_down_and_trade = base_price - down_payment - trade_in_value
    fee = fees
    tax_rate = sales_tax / 100

    # Cash Back Offer
    loan_amount_cashback = price_after_down_and_trade - cash_back + (fee if include_fees else 0)
    sales_tax_cashback = (base_price - cash_back) * tax_rate
    monthly_pay_cashback = calculate_monthly_payment(loan_amount_cashback, high_rate, loan_term)
    total_payments_cashback = monthly_pay_cashback * loan_term
    interest_cashback = total_payments_cashback - loan_amount_cashback
    total_cost_cashback = base_price + sales_tax_cashback + (0 if include_fees else fee) + interest_cashback

    # Low Interest Offer
    loan_amount_lowrate = price_after_down_and_trade + (fee if include_fees else 0)
    sales_tax_lowrate = base_price * tax_rate
    monthly_pay_lowrate = calculate_monthly_payment(loan_amount_lowrate, low_rate, loan_term)
    total_payments_lowrate = monthly_pay_lowrate * loan_term
    interest_lowrate = total_payments_lowrate - loan_amount_lowrate
    total_cost_lowrate = base_price + sales_tax_lowrate + (0 if include_fees else fee) + interest_lowrate

    savings = total_cost_cashback - total_cost_lowrate

    return jsonify({
        "loanAmountWithCashBack": round(loan_amount_cashback, 2),
        "saleTaxWithCashBack": round(sales_tax_cashback, 2),
        "monthlyPayCashBack": round(monthly_pay_cashback, 2),
        "totalPaymentsCashBack": round(total_payments_cashback, 2),
        "totalInterestCashBack": round(interest_cashback, 2),
        "totalCostCashBack": round(total_cost_cashback, 2),

        "loanAmountWithLowRate": round(loan_amount_lowrate, 2),
        "saleTaxWithLowRate": round(sales_tax_lowrate, 2),
        "monthlyPayLowRate": round(monthly_pay_lowrate, 2),
        "totalPaymentsLowRate": round(total_payments_lowrate, 2),
        "totalInterestLowRate": round(interest_lowrate, 2),
        "totalCostLowRate": round(total_cost_lowrate, 2),

        "savings": round(savings, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
