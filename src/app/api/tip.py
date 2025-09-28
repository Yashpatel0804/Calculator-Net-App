from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/calculate-tip", methods=["POST"])
def calculate_tip():
    data = request.get_json()

    try:
        bill = float(data.get("bill", 0))
        tip_percentage = float(data.get("tipPercentage", 15))
        num_people = int(data.get("numPeople", 1))

        if bill <= 0 or num_people <= 0:
            return jsonify({"error": "Invalid input values"}), 400

        tip = (bill * tip_percentage) / 100
        total = bill + tip
        per_person = total / num_people

        return jsonify({
            "tipAmount": round(tip, 2),
            "totalAmount": round(total, 2),
            "amountPerPerson": round(per_person, 2)
        })
    except (ValueError, TypeError):
        return jsonify({"error": "Invalid input data"}), 400

if __name__ == "__main__":
    app.run(debug=True)
