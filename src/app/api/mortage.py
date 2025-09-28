from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)

def calculate_annual_cost(value, unit, home_price):
    return (value / 100) * home_price if unit == '%' else value

@app.route('/api/mortgage', methods=['POST'])
def calculate_mortgage():
    data = request.json

    home_price = data['homePrice']
    down_payment = data['downPayment']
    down_payment_unit = data['downPaymentUnit']
    loan_term = data['loanTerm']
    interest_rate = data['interestRate']
    property_tax = data['propertyTax']
    property_tax_unit = data['propertyTaxUnit']
    home_insurance = data['homeInsurance']
    home_insurance_unit = data['homeInsuranceUnit']
    pmi_insurance = data['pmiInsurance']
    pmi_insurance_unit = data['pmiInsuranceUnit']
    hoa_fee = data['hoaFee']
    hoa_fee_unit = data['hoaFeeUnit']
    other_costs = data['otherCosts']
    other_costs_unit = data['otherCostsUnit']

    down_payment_value = (down_payment / 100) * home_price if down_payment_unit == '%' else down_payment
    loan_amount = home_price - down_payment_value

    monthly_interest_rate = interest_rate / 100 / 12
    total_payments = loan_term * 12

    monthly_mortgage_payment = (
        loan_amount * monthly_interest_rate
    ) / (1 - (1 + monthly_interest_rate) ** -total_payments)

    total_mortgage_payment = monthly_mortgage_payment * total_payments
    total_interest = total_mortgage_payment - loan_amount

    monthly_property_tax = calculate_annual_cost(property_tax, property_tax_unit, home_price) / 12
    monthly_insurance = calculate_annual_cost(home_insurance, home_insurance_unit, home_price) / 12
    monthly_pmi = calculate_annual_cost(pmi_insurance, pmi_insurance_unit, home_price) / 12
    monthly_hoa = calculate_annual_cost(hoa_fee, hoa_fee_unit, home_price) / 12
    monthly_other_costs = calculate_annual_cost(other_costs, other_costs_unit, home_price) / 12

    total_monthly_out = (
        monthly_mortgage_payment + monthly_property_tax +
        monthly_insurance + monthly_pmi + monthly_hoa + monthly_other_costs
    )
    total_out_pocket = total_monthly_out * total_payments + down_payment_value

    payoff_date = datetime.now().replace(day=1).replace(year=datetime.now().year + loan_term)
    payoff_date_str = payoff_date.strftime('%b %Y')

    return jsonify({
        "monthlyMortgagePayment": f"{monthly_mortgage_payment:.2f}",
        "totalMortgagePayment": f"{total_mortgage_payment:.2f}",
        "totalInterest": f"{total_interest:.2f}",
        "monthlyPropertyTax": f"{monthly_property_tax:.2f}",
        "monthlyInsurance": f"{monthly_insurance:.2f}",
        "monthlyPMI": f"{monthly_pmi:.2f}",
        "monthlyHOA": f"{monthly_hoa:.2f}",
        "monthlyOtherCosts": f"{monthly_other_costs:.2f}",
        "totalMonthlyOut": f"{total_monthly_out:.2f}",
        "totalOutPocket": f"{total_out_pocket:.2f}",
        "loanAmount": f"{loan_amount:.2f}",
        "downPayment": f"{down_payment_value:.2f}",
        "totalPayments": total_payments,
        "payoffDate": payoff_date_str
    })

if __name__ == '__main__':
    app.run(debug=True)
