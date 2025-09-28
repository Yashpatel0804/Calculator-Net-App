from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from your frontend

@app.route('/calculate-rent', methods=['POST'])
def calculate_rent():
    data = request.get_json()
    income = data.get('income', 0)
    monthly_debt = data.get('monthlyDebt', 0)  # you can add logic later if needed
    income_type = data.get('incomeType', 'per year')

    # Convert income to monthly if needed
    if income_type == 'per year':
        monthly_income = income / 12
    else:
        monthly_income = income

    # Calculation logic
    max_rent = monthly_income * 0.36
    recommended_rent = monthly_income * 0.28

    return jsonify({
        'maxRent': round(max_rent, 2),
        'recommendedRent': round(recommended_rent, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
