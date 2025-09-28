from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for cross-origin requests (e.g., from React frontend)

@app.route('/calculate_bond', methods=['POST'])
def calculate_bond():
    data = request.get_json()

    price = float(data.get('price', 0))
    face_value = float(data.get('faceValue', 100))
    yield_rate = float(data.get('yieldRate', 0))
    maturity = float(data.get('maturity', 0))
    coupon = float(data.get('coupon', 0))
    coupon_type = data.get('couponType', '%')
    frequency = data.get('frequency', 'annually')

    # Convert coupon based on type
    if coupon_type == '%':
        coupon = face_value * (coupon / 100)
    
    # Frequency factor
    if frequency == 'semiannually':
        frequency_factor = 2
    elif frequency == 'quarterly':
        frequency_factor = 4
    elif frequency == 'monthly':
        frequency_factor = 12
    else:
        frequency_factor = 1  # Annually

    # Calculate bond price (simplified)
    bond_price = 0
    for t in range(1, int(maturity) + 1):
        bond_price += coupon / (1 + yield_rate / 100 / frequency_factor) ** (frequency_factor * t)

    bond_price += face_value / (1 + yield_rate / 100 / frequency_factor) ** (frequency_factor * maturity)

    # Calculate bond yield (simplified)
    bond_yield = (coupon * frequency_factor + (face_value - bond_price) / maturity) / (bond_price)

    result = {
        'price': round(bond_price, 2),
        'yield': round(bond_yield * 100, 2),  # Annual yield in percentage
        'maturity': maturity,
        'coupon': round(coupon, 2)
    }

    return jsonify(result)


if __name__ == '__main__':
    app.run(debug=True)
