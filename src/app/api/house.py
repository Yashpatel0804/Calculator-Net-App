from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend

@app.route('/api/affordability', methods=['POST'])
def calculate_affordability():
    data = request.json

    income = data['income']
    loan_term = data['loanTerm']
    interest_rate = data['interestRate']
    monthly_debt = data['monthlyDebtPayback']
    down_payment = data['downPayment']
    property_tax = data['propertyTax']
    hoa_fee = data['hoaFee']
    insurance = data['insurance']
    dti_ratio = data['dtiRatio']

    monthly_income = income / 12
    front_end_ratio = 0.28
    back_end_ratio = 0.36

    max_housing_payment = monthly_income * front_end_ratio
    max_total_debt = monthly_income * back_end_ratio

    usable_housing_payment = min(max_housing_payment, max_total_debt - monthly_debt)

    r = (interest_rate / 100) / 12
    n = loan_term * 12
    expected_mortgage_payment = usable_housing_payment
    loan_amount = expected_mortgage_payment * ((1 - (1 + r) ** -n) / r)

    down_payment_percent = down_payment / 100
    house_price = loan_amount / (1 - down_payment_percent)
    down_payment_amount = house_price - loan_amount

    closing_cost = house_price * 0.03
    property_tax_annual = house_price * (property_tax / 100)
    hoa_annual = house_price * (hoa_fee / 100)
    insurance_annual = house_price * (insurance / 100)
    maintenance_annual = house_price * 0.015

    total_one_time_payment = down_payment_amount + closing_cost
    total_monthly_cost = expected_mortgage_payment + property_tax_annual / 12 + hoa_annual / 12 + insurance_annual / 12 + maintenance_annual / 12

    return jsonify({
        "housePrice": round(house_price),
        "loanAmount": round(loan_amount),
        "downPaymentAmount": round(down_payment_amount),
        "closingCost": round(closing_cost),
        "totalOneTimePayment": round(total_one_time_payment),
        "frontEndRatio": 28,
        "backEndRatio": 36,
        "monthlyMortgage": round(expected_mortgage_payment),
        "propertyTaxAnnual": round(property_tax_annual),
        "hoaAnnual": round(hoa_annual),
        "insuranceAnnual": round(insurance_annual),
        "maintenanceAnnual": round(maintenance_annual),
        "totalMonthlyCost": round(total_monthly_cost)
    })

if __name__ == '__main__':
    app.run(debug=True)
