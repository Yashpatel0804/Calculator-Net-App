from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS to allow requests from your frontend

@app.route('/api/percent-error', methods=['POST'])
def calculate_percent_error():
    data = request.get_json()

    try:
        observed = float(data.get('observed'))
        true_value = float(data.get('true_value'))

        if true_value == 0:
            return jsonify({"error": "True value must not be zero."}), 400

        percent_error = ((observed - true_value) / true_value) * 100
        return jsonify({
            "observed": observed,
            "true_value": true_value,
            "percent_error": round(percent_error, 2)
        })

    except (ValueError, TypeError):
        return jsonify({"error": "Invalid input. Please enter valid numbers."}), 400


if __name__ == '__main__':
    app.run(debug=True)
