from flask import Flask, jsonify, request
from flask_cors import CORS  # Import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS globally

@app.route('/calculate_refinance', methods=['POST'])
def calculate_refinance():
    data = request.json
    
    # Assuming refinance logic is simplified for this example
    current_loan_amount = data.get('currentLoanAmount')
    current_monthly_payment = data.get('currentMonthlyPayment')
    current_interest_rate = data.get('currentInterestRate')
    remaining_term_months = data.get('remainingTermMonths')
    new_loan_term_years = data.get('newLoanTermYears')
    new_interest_rate = data.get('newInterestRate')
    points = data.get('points')
    costs = data.get('costs')

    # Simplified logic for the refinance calculations (replace with real calculation logic)
    new_monthly_payment = current_monthly_payment * 0.9  # Assume 10% reduction
    savings_per_month = current_monthly_payment - new_monthly_payment
    months_faster = remaining_term_months - (new_loan_term_years * 12)
    lifetime_savings = savings_per_month * (new_loan_term_years * 12)
    break_even = costs / savings_per_month  # Time to recover upfront cost

    results = {
        "newMonthlyPayment": round(new_monthly_payment, 2),
        "savingsPerMonth": round(savings_per_month, 2),
        "monthsFaster": months_faster,
        "lifetimeSavings": round(lifetime_savings, 2),
        "breakEven": round(break_even, 2),
        "currentTotalPayments": round(current_monthly_payment * remaining_term_months, 2),
        "newTotalPayments": round(new_monthly_payment * (new_loan_term_years * 12), 2),
        "currentTotalInterest": round(current_loan_amount * current_interest_rate / 100 * remaining_term_months / 12, 2),
        "newTotalInterest": round(current_loan_amount * new_interest_rate / 100 * new_loan_term_years, 2),
    }
    
    return jsonify(results)

if __name__ == "__main__":
    app.run(debug=True)
