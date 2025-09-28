from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)  # Allow CORS for all domains

def future_value(pv, pmt, r, n):
    if r == 0:
        return pv + pmt * n
    return pv * math.pow(1 + r, n) + pmt * ((math.pow(1 + r, n) - 1) / r)

@app.route('/api/roth-ira', methods=['POST'])
def calculate_roth_ira():
    data = request.json
    current_balance = data.get('currentBalance', 0)
    annual_contribution = data.get('annualContribution', 0)
    rate_of_return = data.get('rateOfReturn', 0) / 100
    current_age = data.get('currentAge', 0)
    retirement_age = data.get('retirementAge', 0)
    tax_rate = data.get('taxRate', 0) / 100

    years = retirement_age - current_age

    roth_balance = future_value(current_balance, annual_contribution, rate_of_return, years)
    total_principal = current_balance + annual_contribution * years
    roth_interest = roth_balance - total_principal

    taxable_interest_rate = rate_of_return * (1 - tax_rate)
    taxable_balance = future_value(current_balance, annual_contribution, taxable_interest_rate, years)
    taxable_interest = taxable_balance - total_principal
    total_tax = taxable_interest * tax_rate

    return jsonify({
        'rothBalance': f"{roth_balance:.2f}",
        'taxableBalance': f"{taxable_balance:.2f}",
        'totalPrincipal': f"{total_principal:.2f}",
        'rothInterest': f"{roth_interest:.2f}",
        'taxableInterest': f"{taxable_interest:.2f}",
        'totalTax': f"{total_tax:.2f}",
    })

if __name__ == '__main__':
    app.run(debug=True)
