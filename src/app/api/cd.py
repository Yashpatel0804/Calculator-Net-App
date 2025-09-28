from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

compound_map = {
    "annually": 1,
    "semiannually": 2,
    "quarterly": 4,
    "monthly": 12,
    "daily": 365
}

@app.route('/api/calculate-cd', methods=['POST'])
def calculate_cd():
    try:
        data = request.get_json()

        deposit = float(data.get("deposit", 0))
        interest_rate = float(data.get("interestRate", 0)) / 100
        compound = data.get("compound", "annually")
        years = int(data.get("years", 0))
        months = int(data.get("months", 0))
        tax_rate = float(data.get("taxRate", 0)) / 100

        total_years = years + (months / 12)
        n = compound_map.get(compound, 1)

        final_amount = deposit * (1 + interest_rate / n) ** (n * total_years)
        interest_earned = final_amount - deposit
        after_tax_interest = interest_earned * (1 - tax_rate)
        after_tax_amount = deposit + after_tax_interest

        return jsonify({
            "finalAmount": round(final_amount, 2),
            "interestEarned": round(interest_earned, 2),
            "afterTaxInterest": round(after_tax_interest, 2),
            "afterTaxAmount": round(after_tax_amount, 2)
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
