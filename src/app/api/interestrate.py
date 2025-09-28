from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

def calculate_interest_rate(loan_amount, loan_years, loan_months, monthly_payment):
    # Convert years and months into total months
    total_months = int(loan_years) * 12 + int(loan_months)

    # Binary search to find the interest rate
    low, high = 0, 1  # Start with a small range for the interest rate
    tolerance = 1e-6  # The desired precision

    while high - low > tolerance:
        mid = (low + high) / 2
        # Monthly interest rate = mid (trial interest rate)
        rate = mid / 12  # Convert annual rate to monthly rate

        # Calculate monthly payment using the formula
        calculated_payment = loan_amount * (rate * (1 + rate) ** total_months) / ((1 + rate) ** total_months - 1)

        # Adjust the range based on the comparison between the calculated and given monthly payment
        if calculated_payment < monthly_payment:
            low = mid
        else:
            high = mid

    # The result is the interest rate as a percentage
    interest_rate = (low * 100)  # Return the rate as a percentage
    return interest_rate

@app.route('/api/interest-rate', methods=['POST'])
def interest_rate():
    data = request.get_json()

    loan_amount = float(data.get('loanAmount'))
    loan_years = int(data.get('loanYears'))
    loan_months = int(data.get('loanMonths'))
    monthly_payment = float(data.get('monthlyPayment'))

    # Calculate the interest rate using the provided data
    interest_rate = calculate_interest_rate(loan_amount, loan_years, loan_months, monthly_payment)

    return jsonify({"interestRate": round(interest_rate, 2)})

if __name__ == '__main__':
    app.run(debug=True)
