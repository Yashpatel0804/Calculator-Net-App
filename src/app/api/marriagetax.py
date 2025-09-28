from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Simple federal tax brackets for Single (2024)
TAX_BRACKETS = [
    (11000, 0.10),
    (44725, 0.12),
    (95375, 0.22),
    (182100, 0.24),
    (231250, 0.32),
    (578125, 0.35),
    (float('inf'), 0.37)
]

# Joint brackets (for comparison)
JOINT_BRACKETS = [
    (22000, 0.10),
    (89450, 0.12),
    (190750, 0.22),
    (364200, 0.24),
    (462500, 0.32),
    (693750, 0.35),
    (float('inf'), 0.37)
]

STANDARD_DEDUCTION = {
    "Single": 13850,
    "Head of Household": 20800,
    "Married Filing Jointly": 27700
}

def calculate_tax(income, brackets):
    tax = 0
    previous_limit = 0
    for limit, rate in brackets:
        if income > limit:
            tax += (limit - previous_limit) * rate
            previous_limit = limit
        else:
            tax += (income - previous_limit) * rate
            break
    return round(tax, 2)

def process_spouse_data(spouse):
    try:
        income = sum(float(spouse.get(k, 0) or 0) for k in ["salary", "interest", "rentalIncome", "capitalGains"])
        deduction = 0
        if spouse.get("standardDeduction", "yes") == "yes":
            deduction = STANDARD_DEDUCTION.get(spouse.get("filingStatus", "Single"), 13850)
        else:
            deduction = float(spouse.get("itemizedDeductions", 0) or 0)

        taxable_income = max(income - deduction, 0)
        tax = calculate_tax(taxable_income, TAX_BRACKETS)

        return {
            "grossIncome": income,
            "deduction": deduction,
            "taxableIncome": taxable_income,
            "estimatedTax": tax
        }
    except Exception as e:
        raise ValueError(f"Error in processing spouse data: {str(e)}")

@app.route('/api/marriage-tax', methods=['POST'])
def calculate_marriage_tax():
    data = request.get_json()
    spouse1 = data.get('spouse1', {})
    spouse2 = data.get('spouse2', {})

    try:
        s1_data = process_spouse_data(spouse1)
        s2_data = process_spouse_data(spouse2)

        combined_income = s1_data["grossIncome"] + s2_data["grossIncome"]
        combined_deduction = 0

        if spouse1["standardDeduction"] == "yes" and spouse2["standardDeduction"] == "yes":
            combined_deduction = STANDARD_DEDUCTION["Married Filing Jointly"]
        else:
            combined_deduction = s1_data["deduction"] + s2_data["deduction"]

        joint_taxable = max(combined_income - combined_deduction, 0)
        joint_tax = calculate_tax(joint_taxable, JOINT_BRACKETS)

        note = ""
        if joint_tax < (s1_data["estimatedTax"] + s2_data["estimatedTax"]):
            note = f"You may save ${round((s1_data['estimatedTax'] + s2_data['estimatedTax']) - joint_tax, 2)} in taxes by filing jointly."
        else:
            note = f"You may pay ${round(joint_tax - (s1_data['estimatedTax'] + s2_data['estimatedTax']), 2)} more in taxes by filing jointly."

        return jsonify({
            "Spouse1 Income": round(s1_data["grossIncome"], 2),
            "Spouse2 Income": round(s2_data["grossIncome"], 2),
            "Combined Income": round(combined_income, 2),
            "Spouse1 Tax": round(s1_data["estimatedTax"], 2),
            "Spouse2 Tax": round(s2_data["estimatedTax"], 2),
            "Joint Tax": round(joint_tax, 2),
            "Note": note
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
