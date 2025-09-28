from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def future_value(pv, pmt, r, n):
    return pv * (1 + r) ** n + pmt * (((1 + r) ** n - 1) / r)

@app.route('/api/ira', methods=['POST'])
def calculate_ira():
    data = request.json
    current_balance = float(data.get("currentBalance", 0))
    annual_contribution = float(data.get("annualContribution", 0))
    rate_of_return = float(data.get("rateOfReturn", 0)) / 100
    current_age = int(data.get("currentAge", 0))
    retirement_age = int(data.get("retirementAge", 0))
    current_tax_rate = float(data.get("currentTaxRate", 0)) / 100
    retirement_tax_rate = float(data.get("retirementTaxRate", 0)) / 100

    years = retirement_age - current_age

    trad_balance = future_value(current_balance, annual_contribution, rate_of_return, years)
    roth_balance = future_value(current_balance, annual_contribution * (1 - current_tax_rate), rate_of_return, years)
    taxable_balance = future_value(current_balance, annual_contribution * (1 - current_tax_rate),
                                   rate_of_return * (1 - retirement_tax_rate), years)
    trad_after_tax = trad_balance * (1 - retirement_tax_rate)

    return jsonify({
        "tradBalance": round(trad_balance, 2),
        "rothBalance": round(roth_balance, 2),
        "taxableBalance": round(taxable_balance, 2),
        "tradAfterTax": round(trad_after_tax, 2),
        "tradVsRoth": round(trad_after_tax - roth_balance, 2),
        "rothVsTaxable": round(roth_balance - taxable_balance, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
