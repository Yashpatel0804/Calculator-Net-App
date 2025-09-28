from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)  # Allows React frontend to call this API

@app.route('/calculate-annuity', methods=['POST'])
def calculate_annuity():
    data = request.get_json()

    mode = data.get("mode")
    principal = float(data.get("principal", 0))
    rate = float(data.get("rate", 0)) / 100 / 12  # Monthly interest
    years = float(data.get("years", 0))
    payment = float(data.get("payment", 0))

    if mode == "fixedLength":
        n = years * 12
        if rate == 0:
            monthly = principal / n
        else:
            monthly = (principal * rate) / (1 - math.pow(1 + rate, -n))
        total = monthly * n
        interest = total - principal
        return jsonify({
            "monthly": monthly,
            "total": total,
            "interest": interest,
            "periods": n
        })

    elif mode == "fixedPayment":
        if rate == 0:
            n = principal / payment
        else:
            numerator = math.log(payment / (payment - principal * rate))
            denominator = math.log(1 + rate)
            n = numerator / denominator
        total = payment * n
        interest = total - principal
        return jsonify({
            "monthly": payment,
            "total": total,
            "interest": interest,
            "periods": n
        })

    return jsonify({"error": "Invalid mode"}), 400

if __name__ == '__main__':
    app.run(debug=True)
