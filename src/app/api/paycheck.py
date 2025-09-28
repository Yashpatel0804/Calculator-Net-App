from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/paycheck', methods=['POST'])
def calculate_paycheck():
    data = request.json
    salary = data.get('salary', 0)
    pay_frequency = data.get('payFrequency', 'Bi-weekly')
    pretax = data.get('pretax', 0)
    deductions = data.get('deductions', 0)
    itemized = data.get('itemized', 0)
    state_tax_rate = data.get('stateTaxRate', 0)
    city_tax_rate = data.get('cityTaxRate', 0)

    pay_periods = 26 if pay_frequency == 'Bi-weekly' else 12
    gross = salary / pay_periods
    federal_tax = round(gross * 0.08185, 2)
    ss_tax = round(gross * 0.062, 2)
    medicare = round(gross * 0.0145, 2)
    state_tax = round(gross * (state_tax_rate / 100), 2)
    city_tax = round(gross * (city_tax_rate / 100), 2)
    pretax_deduct = round(pretax / pay_periods, 2)

    final_check = round(
        gross - federal_tax - ss_tax - medicare - state_tax - city_tax - pretax_deduct,
        2
    )

    return jsonify({
        "gross": round(gross, 2),
        "federalTax": federal_tax,
        "ssTax": ss_tax,
        "medicare": medicare,
        "stateTax": state_tax,
        "cityTax": city_tax,
        "pretaxDeduct": pretax_deduct,
        "finalCheck": final_check,
        "deductions": deductions,
        "itemized": itemized
    })

if __name__ == '__main__':
    app.run(debug=True)
