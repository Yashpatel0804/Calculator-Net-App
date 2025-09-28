from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/rent-vs-buy', methods=['POST'])
def rent_vs_buy():
    data = request.json

    # Extract required values
    home_price = float(data.get('home_price', 0))
    down_payment_pct = float(data.get('down_payment_pct', 0))
    interest_rate = float(data.get('interest_rate', 0)) / 100
    loan_term = int(data.get('loan_term', 30))
    property_tax_pct = float(data.get('property_tax_pct', 0)) / 100
    maintenance_pct = float(data.get('maintenance_pct', 0)) / 100
    appreciation_pct = float(data.get('appreciation_pct', 0)) / 100
    insurance = float(data.get('insurance', 0))
    rent = float(data.get('rent', 0))
    rent_increase = float(data.get('rent_increase', 0)) / 100
    years = 5  # Default period to compare

    # Calculate buying costs
    loan_amount = home_price * (1 - down_payment_pct / 100)
    monthly_interest = interest_rate / 12
    num_payments = loan_term * 12
    mortgage_payment = loan_amount * (monthly_interest * (1 + monthly_interest) ** num_payments) / ((1 + monthly_interest) ** num_payments - 1)
    total_mortgage_paid = mortgage_payment * 12 * years
    property_tax_total = home_price * property_tax_pct * years
    maintenance_total = home_price * maintenance_pct * years
    total_buy_cost = total_mortgage_paid + property_tax_total + maintenance_total + insurance * years

    # Calculate renting cost
    total_rent_cost = 0
    current_rent = rent
    for i in range(years):
        total_rent_cost += current_rent * 12
        current_rent *= (1 + rent_increase)

    result = {
        "total_buy_cost": round(total_buy_cost, 2),
        "total_rent_cost": round(total_rent_cost, 2),
        "recommendation": "Buy" if total_buy_cost < total_rent_cost else "Rent"
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
