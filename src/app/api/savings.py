from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

compound_map = {
    "annually": 1,
    "semiannually": 2,
    "quarterly": 4,
    "monthly": 12,
    "weekly": 52,
    "biweekly": 26,
    "semimonthly": 24,
    "daily": 365,
    "continuously": -1
}

@app.route('/api/savings', methods=['POST'])
def calculate_savings():
    data = request.json
    P = float(data.get("initialDeposit", 0))
    annual_contrib = float(data.get("annualContribution", 0))
    annual_growth = float(data.get("annualIncrease", 0)) / 100
    monthly_contrib = float(data.get("monthlyContribution", 0))
    monthly_growth = float(data.get("monthlyIncrease", 0)) / 100
    r = float(data.get("interestRate", 0)) / 100
    compound = data.get("compound", "annually").lower()
    years = int(data.get("years", 0))
    tax_rate = float(data.get("taxRate", 0)) / 100

    n = compound_map.get(compound, 1)

    future_value = P
    for year in range(1, years + 1):
        if n == -1:  # continuous compounding
            future_value *= pow(2.71828, r)
        else:
            future_value *= (1 + r / n) ** n

        # Add annual contribution
        future_value += annual_contrib
        annual_contrib *= (1 + annual_growth)

        # Add monthly contributions for the year
        for month in range(12):
            future_value += monthly_contrib
            monthly_contrib *= (1 + monthly_growth / 12)

    # Subtract tax
    after_tax = future_value * (1 - tax_rate)

    return jsonify({
        "totalSavings": round(after_tax, 2),
        "finalBeforeTax": round(future_value, 2),
        "taxPaid": round(future_value - after_tax, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
