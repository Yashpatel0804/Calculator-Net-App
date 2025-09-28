from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests

# Arithmetic Sequence Endpoint
@app.route('/sequence/arithmetic', methods=['POST'])
def arithmetic_sequence():
    data = request.get_json()
    try:
        a1 = float(data['a1'])
        d = float(data['d'])
        n = int(data['n'])
        value = a1 + (n - 1) * d
        return jsonify({'n': n, 'value': value})
    except (KeyError, ValueError):
        return jsonify({'error': 'Invalid input for arithmetic sequence'}), 400

# Geometric Sequence Endpoint
@app.route('/sequence/geometric', methods=['POST'])
def geometric_sequence():
    data = request.get_json()
    try:
        a = float(data['a'])
        r = float(data['r'])
        n = int(data['n'])
        value = a * (r ** (n - 1))
        return jsonify({'n': n, 'value': value})
    except (KeyError, ValueError):
        return jsonify({'error': 'Invalid input for geometric sequence'}), 400

# Fibonacci Sequence Endpoint
@app.route('/sequence/fibonacci', methods=['POST'])
def fibonacci_sequence():
    data = request.get_json()
    try:
        n = int(data['n'])
        if n < 0:
            return jsonify({'error': 'n must be non-negative'}), 400
        if n == 0:
            return jsonify({'n': 0, 'value': 0})
        if n == 1:
            return jsonify({'n': 1, 'value': 1})

        a, b = 0, 1
        for _ in range(2, n + 1):
            a, b = b, a + b
        return jsonify({'n': n, 'value': b})
    except (KeyError, ValueError):
        return jsonify({'error': 'Invalid input for Fibonacci sequence'}), 400

if __name__ == '__main__':
    app.run(debug=True)
