from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains on all routes

@app.route('/api/calculate-college-cost', methods=['POST'])
def calculate_college_cost():
    data = request.json

    # Extract inputs and convert to floats
    try:
        cost_today = float(data.get('costToday', 0))
        increase_rate = float(data.get('increaseRate', 0)) / 100
        duration = int(data.get('duration', 0))
        savings_percent = float(data.get('savingsPercent', 0)) / 100
        savings_balance = float(data.get('savingsBalance', 0))
        return_rate = float(data.get('returnRate', 0)) / 100
        tax_rate = float(data.get('taxRate', 0)) / 100
        college_start = int(data.get('collegeStart', 0))
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid input values'}), 400

    # Calculate future annual cost at college start using compound interest formula
    future_annual_cost = cost_today * ((1 + increase_rate) ** college_start)

    # Calculate total college cost over duration considering cost increase each year
    total_college_cost = 0
    for year in range(duration):
        annual_cost = future_annual_cost * ((1 + increase_rate) ** year)
        total_college_cost += annual_cost

    # Calculate total savings needed (percent of costs from savings)
    total_savings_needed = total_college_cost * savings_percent

    # Calculate projected savings balance at college start after investment growth and tax
    # Assuming savings grow for 'college_start' years with after-tax return
    after_tax_return = return_rate * (1 - tax_rate)
    projected_savings_balance = savings_balance * ((1 + after_tax_return) ** college_start)

    # Calculate additional amount needed from savings
    additional_amount_needed = max(total_savings_needed - projected_savings_balance, 0)

    # Round results to 2 decimal places for currency display
    result = {
        'futureAnnualCost': round(future_annual_cost, 2),
        'totalCollegeCost': round(total_college_cost, 2),
        'totalSavingsNeeded': round(total_savings_needed, 2),
        'projectedSavingsBalance': round(projected_savings_balance, 2),
        'additionalAmountNeeded': round(additional_amount_needed, 2),
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
