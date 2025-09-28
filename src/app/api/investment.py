from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS to allow requests from different origins

@app.route('/api/investment', methods=['POST'])
def calculate_investment():
    data = request.json
    try:
        # Extract input data from the request
        initial_investment = data.get('initialInvestment', 0)
        monthly_contribution = data.get('monthlyContribution', 0)
        annual_interest_rate = data.get('annualInterestRate', 0)
        years = data.get('years', 0)

        # Convert the interest rate to a decimal
        interest_rate = annual_interest_rate / 100

        # Calculate the number of months
        total_months = years * 12

        # Use the formula for compound interest with monthly contributions:
        # Future Value = P(1 + r/n)^(nt) + PMT(((1 + r/n)^(nt) - 1) / (r/n))

        monthly_rate = interest_rate / 12
        future_value = initial_investment * (1 + monthly_rate) ** total_months

        # Add the monthly contributions, which compound monthly
        for i in range(total_months):
            future_value += monthly_contribution * (1 + monthly_rate) ** (total_months - i)

        return jsonify({
            'futureValue': round(future_value, 2)
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
