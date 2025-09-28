from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

STANDARD_DEDUCTION = {
    "Single": 13850,
    "Married Filing Jointly": 27700,
    "Married Filing Separately": 13850,
    "Head of Household": 20800
}

CHILD_TAX_CREDIT = 2000  # per qualifying child (under 17)
OTHER_DEPENDENT_CREDIT = 500  # per non-child dependent

@app.route('/calculate-tax', methods=['POST'])
def calculate_tax():
    data = request.json

    # Basic inputs
    status = data['fileStatus']
    income = (
        data['wages'] +
        data['interestIncome'] +
        data['ordinaryDividends'] +
        data['qualifiedDividends'] +
        data['passiveIncome'] +
        data['shortCapitalGain'] +
        data['longCapitalGain'] +
        data['otherIncome']
    )

    # Deductions
    deductions = (
        data['ira'] +
        data['realEstate'] +
        data['mortgage'] +
        data['charity'] +
        data['studentLoan'] +
        data['dependentCare'] +
        data['college1'] +
        data['college2'] +
        data['college3'] +
        data['college4'] +
        data['otherDeductibles']
    )
    standard = STANDARD_DEDUCTION.get(status, 0)
    total_deductions = max(standard, deductions)
    taxable_income = max(0, income - total_deductions)

    # Basic flat tax for simplification
    tax_rate = data.get('taxRate', 0.1) or 0.1
    estimated_tax = taxable_income * tax_rate

    # Tax credits
    child_credit = data['youngDependents'] * CHILD_TAX_CREDIT
    other_credit = data['otherDependents'] * OTHER_DEPENDENT_CREDIT
    total_credit = child_credit + other_credit

    final_tax = max(0, estimated_tax - total_credit)

    # Withholding
    withheld = (
        data['federalWithheld'] +
        data['stateWithheld'] +
        data['localWithheld']
    )

    refund_or_due = withheld - final_tax

    return jsonify({
        "taxable_income": round(taxable_income, 2),
        "estimated_tax": round(estimated_tax, 2),
        "final_tax": round(final_tax, 2),
        "withheld": round(withheld, 2),
        "refund_or_amount_due": round(refund_or_due, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
