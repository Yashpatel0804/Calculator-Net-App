from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS to allow requests from different origins

@app.route('/api/compound-interest', methods=['POST'])
def calculate_compound_interest():
    data = request.json
    try:
        # Extract the input data from the request
        initial_investment = data.get('initialInvestment', 0)
        annual_contribution = data.get('annualContribution', 0)
        monthly_contribution = data.get('monthlyContribution', 0)
        interest_rate = data.get('interestRate', 0)
        investment_length_years = data.get('investmentLengthYears', 0)
        investment_length_months = data.get('investmentLengthMonths', 0)
        tax_rate = data.get('taxRate', 0)
        inflation_rate = data.get('inflationRate', 0)
        compound_frequency = data.get('compoundFrequency', 'annually')
        contribution_timing = data.get('contributionTiming', 'beginning')

        # Convert interest rate and tax rate to decimals
        interest_rate /= 100
        tax_rate /= 100
        inflation_rate /= 100

        # Convert years and months into total months
        total_months = investment_length_years * 12 + investment_length_months

        # Frequency mapping for compound interest calculation
        frequency_map = {
            'annually': 1,
            'semiannually': 2,
            'quarterly': 4,
            'monthly': 12,
            'daily': 365
        }
        compounds_per_year = frequency_map.get(compound_frequency, 1)

        # Compound interest formula
        # A = P * (1 + r/n)^(nt)
        principal = initial_investment + (annual_contribution * investment_length_years) + (monthly_contribution * investment_length_years * 12)
        rate_per_period = interest_rate / compounds_per_year
        periods = compounds_per_year * total_months / 12

        future_value = principal * (1 + rate_per_period) ** periods

        # Calculate total contributions
        total_contributions = annual_contribution * investment_length_years + monthly_contribution * 12 * investment_length_years

        # Calculate tax and inflation-adjusted values
        after_tax_value = future_value * (1 - tax_rate)
        inflation_adjusted_value = future_value / ((1 + inflation_rate) ** investment_length_years)

        # Prepare the result to send back to the client
        result = {
            'futureValue': round(future_value, 2),
            'totalContributions': round(total_contributions, 2),
            'afterTaxValue': round(after_tax_value, 2),
            'inflationAdjustedValue': round(inflation_adjusted_value, 2),
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
