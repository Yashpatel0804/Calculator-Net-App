from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow all origins to access the API

@app.route('/api/fha-loan', methods=['POST'])
def calculate_fha_loan():
    data = request.json
    home_price = data['homePrice']
    down_payment = data['downPayment']
    loan_term = data['loanTerm']
    interest_rate = data['interestRate']
    upfront_mip = data['upfrontMip']
    annual_mip = data['annualMip']
    property_tax_rate = data['propertyTaxRate']
    home_insurance = data['homeInsurance']
    hoa_fee = data['hoaFee']
    other_costs = data['otherCosts']
    start_date = data['startDate']

    # Sample calculation logic for FHA loan (basic example)
    down_payment_amount = (down_payment / 100) * home_price
    loan_amount = home_price - down_payment_amount
    annual_payment = loan_amount * (interest_rate / 100)  # Simplified calculation
    monthly_payment = annual_payment / 12

    # Sample response structure
    result = {
        "monthlyPayment": monthly_payment,
        "totalMortgage": loan_amount + (loan_amount * (interest_rate / 100) * loan_term),
        "propertyTax": (property_tax_rate / 100) * home_price / 12,
        "propertyTaxTotal": (property_tax_rate / 100) * home_price,
        "insurance": home_insurance / 12,
        "insuranceTotal": home_insurance,
        "annualMIP": (annual_mip / 100) * loan_amount / 12,
        "annualMIPTotal": (annual_mip / 100) * loan_amount,
        "hoaFee": hoa_fee / 12,
        "hoaFeeTotal": hoa_fee,
        "otherCosts": other_costs / 12,
        "otherCostsTotal": other_costs,
        "totalOutOfPocket": monthly_payment + (property_tax_rate / 100) * home_price / 12 + home_insurance / 12 + hoa_fee / 12 + other_costs / 12,
        "totalOutOfPocketAll": monthly_payment + (property_tax_rate / 100) * home_price + home_insurance + hoa_fee + other_costs,
        "loanAmount": loan_amount,
        "baseLoanAmount": loan_amount - (upfront_mip / 100) * home_price,
        "downPayment": down_payment_amount,
        "upfrontMip": (upfront_mip / 100) * home_price,
        "totalInterest": annual_payment * loan_term - loan_amount,
        "payoffDate": start_date  # This is simplified, you can calculate an actual payoff date
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
