from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow CORS for local development

@app.route('/calculate_upfront_cash', methods=['POST'])
def calculate_upfront_cash():
    try:
        data = request.get_json()

        cash_available = float(data.get('cashAvailable', 0))
        down_payment_percent = float(data.get('downPaymentPercent', 20))
        include_closing_costs = bool(data.get('includeClosingCosts', True))
        closing_cost_percent = float(data.get('closingCostPercent', 3))
        interest_rate = float(data.get('interestRate', 6.692))
        loan_term = int(data.get('loanTerm', 30))

        # Step 1: Calculate closing costs
        closing_costs = cash_available * (closing_cost_percent / 100) if include_closing_costs else 0

        # Step 2: Calculate down payment from remaining cash
        down_payment = cash_available - closing_costs

        # Step 3: Estimate home price using down payment %
        home_price = down_payment / (down_payment_percent / 100)

        # Step 4: Calculate loan amount
        loan_amount = home_price - down_payment

        # Step 5: Calculate monthly mortgage payment using standard formula
        monthly_rate = interest_rate / 100 / 12
        n = loan_term * 12
        monthly_payment = (loan_amount * monthly_rate) / (1 - (1 + monthly_rate) ** -n)

        result = {
            "homePrice": round(home_price, 2),
            "downPayment": round(down_payment, 2),
            "closingCosts": round(closing_costs, 2),
            "loanAmount": round(loan_amount, 2),
            "monthlyPayment": round(monthly_payment, 2)
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
