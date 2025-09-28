from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests (React <> Flask)

@app.route('/calculate_fixed_rate', methods=['POST'])
def calculate_fixed_rate():
    data = request.json
    asset_value = float(data.get('assetValue', 0))
    residual_value = float(data.get('residualValue', 0))
    lease_years = int(data.get('leaseYears', 0))
    lease_months = int(data.get('leaseMonths', 0))
    interest_rate = float(data.get('interestRate', 0))

    principal = asset_value - residual_value
    months = lease_years * 12 + lease_months
    monthly_rate = interest_rate / 100 / 12

    if monthly_rate == 0:
        monthly_payment = principal / months
    else:
        monthly_payment = (principal * monthly_rate) / (1 - (1 + monthly_rate) ** -months)

    total_payment = monthly_payment * months
    total_interest = total_payment - principal

    return jsonify({
        'monthly': round(monthly_payment, 2),
        'total': round(total_payment, 2),
        'interest': round(total_interest, 2)
    })

@app.route('/calculate_fixed_pay', methods=['POST'])
def calculate_fixed_pay():
    data = request.json
    asset_value = float(data.get('assetValue', 0))
    residual_value = float(data.get('residualValue', 0))
    lease_years = int(data.get('leaseYears', 0))
    lease_months = int(data.get('leaseMonths', 0))
    monthly_payment = float(data.get('monthlyPayment', 0))

    principal = asset_value - residual_value
    months = lease_years * 12 + lease_months

    # Binary search for monthly interest rate
    low, high = 0, 1
    for _ in range(100):
        mid = (low + high) / 2
        if mid == 0:
            calc_payment = principal / months
        else:
            calc_payment = (principal * mid) / (1 - (1 + mid) ** -months)
        if calc_payment > monthly_payment:
            high = mid
        else:
            low = mid

    monthly_rate = (low + high) / 2
    annual_rate = monthly_rate * 12 * 100
    total_payment = monthly_payment * months
    total_interest = total_payment - principal

    return jsonify({
        'rate': round(annual_rate, 3),
        'total': round(total_payment, 2),
        'interest': round(total_interest, 2)
    })

if __name__ == '__main__':
    app.run(debug=True)
