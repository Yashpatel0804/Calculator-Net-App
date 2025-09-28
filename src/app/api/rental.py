from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/real-estate", methods=["POST"])
def real_estate_calculator():
    data = request.get_json()

    purchase_price = data.get("purchasePrice", 0)
    use_loan = data.get("useLoan", True)
    down_payment_percent = data.get("downPaymentPercent", 0)
    interest_rate = data.get("interestRate", 0)
    loan_term = data.get("loanTerm", 30)
    closing_cost = data.get("closingCost", 0)

    property_tax = data.get("propertyTax", 0)
    insurance = data.get("insurance", 0)
    hoa = data.get("hoa", 0)
    maintenance = data.get("maintenance", 0)
    other_costs = data.get("otherCosts", 0)

    tax_increase = data.get("taxIncrease", 0)
    insurance_increase = data.get("insuranceIncrease", 0)
    hoa_increase = data.get("hoaIncrease", 0)
    maintenance_increase = data.get("maintenanceIncrease", 0)
    other_increase = data.get("otherIncrease", 0)

    monthly_rent = data.get("monthlyRent", 0)
    other_income = data.get("otherIncome", 0)
    income_increase = data.get("incomeIncrease", 0)
    vacancy_rate = data.get("vacancyRate", 0)
    management_fee = data.get("managementFee", 0)

    appreciation = data.get("appreciation", 0)
    holding_years = data.get("holdingYears", 0)
    cost_to_sell = data.get("costToSell", 0)

    down_payment = (down_payment_percent / 100) * purchase_price
    loan_amount = purchase_price - down_payment if use_loan else 0
    r = interest_rate / 100 / 12
    n = loan_term * 12

    monthly_mortgage = (loan_amount * r * (1 + r) ** n) / ((1 + r) ** n - 1) if use_loan else 0
    annual_mortgage = monthly_mortgage * 12

    first_year_income = (monthly_rent + other_income) * 12
    first_year_vacancy = (vacancy_rate / 100) * first_year_income

    net_operating_income = (
        first_year_income
        - first_year_vacancy
        - property_tax
        - insurance
        - hoa
        - maintenance
        - other_costs
    )

    cash_flow = net_operating_income - annual_mortgage

    total_income = 0
    total_expenses = 0
    for year in range(holding_years):
        income = (monthly_rent + other_income) * ((1 + income_increase / 100) ** year) * 12
        vacancy = (vacancy_rate / 100) * income
        total_income += income - vacancy

        expenses = sum([
            property_tax * ((1 + tax_increase / 100) ** year),
            insurance * ((1 + insurance_increase / 100) ** year),
            hoa * ((1 + hoa_increase / 100) ** year),
            maintenance * ((1 + maintenance_increase / 100) ** year),
            other_costs * ((1 + other_increase / 100) ** year)
        ])
        total_expenses += expenses

    total_mortgage = annual_mortgage * holding_years
    future_value = purchase_price * ((1 + appreciation / 100) ** holding_years)
    cost_to_sell_amount = (cost_to_sell / 100) * future_value
    net_sale_proceeds = future_value - cost_to_sell_amount
    total_investment = down_payment + closing_cost
    total_profit = net_sale_proceeds + (total_income - total_expenses) - total_mortgage - total_investment

    irr = 18.42  # Placeholder
    cash_on_cash = (cash_flow * holding_years / total_investment) * 100 if total_investment else 0
    cap_rate = (net_operating_income / purchase_price) * 100 if purchase_price else 0

    return jsonify({
        "irr": irr,
        "totalProfit": total_profit,
        "cashOnCash": cash_on_cash,
        "capRate": cap_rate,
        "totalIncome": total_income,
        "totalMortgage": total_mortgage,
        "totalExpenses": total_expenses,
        "netOperatingIncome": net_operating_income,
        "firstYear": {
            "income": first_year_income,
            "mortgage": annual_mortgage,
            "vacancy": first_year_vacancy,
            "tax": property_tax,
            "insurance": insurance,
            "maintenance": maintenance,
            "other": other_costs,
            "cashFlow": cash_flow,
            "noi": net_operating_income,
        }
    })

if __name__ == "__main__":
    app.run(debug=True)
