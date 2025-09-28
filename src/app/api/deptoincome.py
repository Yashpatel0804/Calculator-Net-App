from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests for development

FREQ_TO_ANNUAL = {
    "Year": 1,
    "Month": 12,
}

@app.route('/calculate_dti', methods=['POST'])
def calculate_dti():
    data = request.get_json()

    income = data['income']
    income_freq = data['incomeFreq']
    debt = data['debt']
    debt_freq = data['debtFreq']

    # Calculate total annual income
    total_income_year = sum(float(income[key]) * FREQ_TO_ANNUAL[income_freq[key]] for key in income)
    total_income_month = total_income_year / 12

    # Calculate total annual debt
    total_debt_year = sum(float(debt[key]) * FREQ_TO_ANNUAL[debt_freq[key]] for key in debt)
    total_debt_month = total_debt_year / 12

    # Calculate DTI and Front-End DTI
    rent_monthly = float(debt.get('rent', 0))
    dti = (total_debt_month / total_income_month) * 100 if total_income_month else 0
    front_end_dti = (rent_monthly / total_income_month) * 100 if total_income_month else 0

    result = {
        "totalIncome": {
            "year": round(total_income_year, 2),
            "month": round(total_income_month, 2)
        },
        "totalDebt": {
            "year": round(total_debt_year, 2),
            "month": round(total_debt_month, 2)
        },
        "dti": round(dti, 2),
        "frontEndDti": round(front_end_dti, 2)
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
