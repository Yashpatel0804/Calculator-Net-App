from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def calculate_monthly_payment(principal, annual_rate, years):
    """Calculate monthly payment with compound interest formula"""
    monthly_rate = annual_rate / 100 / 12
    months = years * 12
    if monthly_rate == 0:
        return principal / months
    payment = principal * (monthly_rate * (1 + monthly_rate) ** months) / ((1 + monthly_rate) ** months - 1)
    return payment

@app.route('/api/boat-loan-total', methods=['POST'])
def boat_loan_total():
    data = request.json
    boat_price = data.get("boatPrice", 0)
    loan_term = data.get("loanTerm", 5)
    interest_rate = data.get("interestRate", 0)
    down_payment = data.get("downPayment", 0)
    trade_in = data.get("tradeIn", 0)
    sales_tax = data.get("salesTax", 0)
    fees = data.get("fees", 0)
    include_fees = data.get("includeFees", False)

    # Calculate tax and upfront payment
    tax_amount = (boat_price - down_payment - trade_in) * (sales_tax / 100)
    upfront = down_payment + trade_in + (0 if include_fees else fees) + tax_amount

    # Loan principal calculation
    loan_principal = boat_price - down_payment - trade_in
    if include_fees:
        loan_principal += fees + tax_amount

    # Calculate monthly payment
    monthly_payment = calculate_monthly_payment(loan_principal, interest_rate, loan_term)
    total_payments = monthly_payment * loan_term * 12
    interest_paid = total_payments - loan_principal
    total_cost = upfront + total_payments

    result = {
        "heading": "Loan Summary",
        "loanAmount": round(loan_principal, 2),
        "tax": round(tax_amount, 2),
        "upfront": round(upfront, 2),
        "totalPayments": round(total_payments, 2),
        "interest": round(interest_paid, 2),
        "totalCost": round(total_cost, 2),
    }

    return jsonify(result)

@app.route('/api/boat-loan-monthly', methods=['POST'])
def boat_loan_monthly():
    data = request.json
    monthly_payment = data.get("monthlyPayment", 0)
    loan_term = data.get("loanTerm", 5)
    interest_rate = data.get("interestRate", 0)
    down_payment = data.get("downPayment", 0)
    trade_in = data.get("tradeIn", 0)
    sales_tax = data.get("salesTax", 0)
    fees = data.get("fees", 0)
    include_fees = data.get("includeFees", False)

    # Reverse calculate loan principal from monthly payment
    months = loan_term * 12
    monthly_rate = interest_rate / 100 / 12

    if monthly_rate == 0:
        loan_principal = monthly_payment * months
    else:
        loan_principal = monthly_payment * ((1 + monthly_rate) ** months - 1) / (monthly_rate * (1 + monthly_rate) ** months)

    # Calculate tax and upfront payment
    tax_amount = (loan_principal) * (sales_tax / 100)
    upfront = down_payment + trade_in + (0 if include_fees else fees) + tax_amount

    if include_fees:
        loan_principal -= (fees + tax_amount)

    total_payments = monthly_payment * months
    interest_paid = total_payments - loan_principal
    total_cost = upfront + total_payments

    result = {
        "heading": "Loan Summary",
        "loanAmount": round(loan_principal, 2),
        "tax": round(tax_amount, 2),
        "upfront": round(upfront, 2),
        "totalPayments": round(total_payments, 2),
        "interest": round(interest_paid, 2),
        "totalCost": round(total_cost, 2),
    }

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
    