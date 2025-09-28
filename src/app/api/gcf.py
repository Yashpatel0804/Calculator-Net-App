from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend integration

def gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def find_gcf(numbers):
    from functools import reduce
    return reduce(gcd, numbers)

@app.route('/api/gcf', methods=['POST'])
def calculate_gcf():
    data = request.get_json()
    try:
        numbers = data.get('numbers', [])
        if not isinstance(numbers, list) or len(numbers) < 2:
            return jsonify({"error": "Please provide at least two positive integers."}), 400

        # Clean and validate numbers
        cleaned = [int(num) for num in numbers if isinstance(num, int) and num > 0]
        if len(cleaned) < 2:
            return jsonify({"error": "Only positive integers are allowed."}), 400

        result = find_gcf(cleaned)
        return jsonify({"gcf": result}), 200

    except Exception as e:
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

if __name__ == '__main__':
    app.run(debug=True)
