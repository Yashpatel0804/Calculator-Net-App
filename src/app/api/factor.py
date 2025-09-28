from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from frontend

def get_factors(n):
    return [i for i in range(1, n+1) if n % i == 0]

def get_factor_pairs(n):
    return [[i, n // i] for i in range(1, int(n**0.5)+1) if n % i == 0]

def get_prime_factors(n):
    result = []
    num = n
    i = 2
    while i <= num:
        if num % i == 0:
            result.append(i)
            num = num // i
        else:
            i += 1
    return result

@app.route('/api/factors', methods=['POST'])
def calculate_factors():
    data = request.get_json()
    try:
        number = int(data.get("number"))
        if number <= 0:
            return jsonify({"error": "Number must be positive"}), 400

        response = {
            "number": number,
            "factors": get_factors(number),
            "factor_pairs": get_factor_pairs(number),
            "prime_factors": get_prime_factors(number)
        }
        return jsonify(response), 200

    except (ValueError, TypeError):
        return jsonify({"error": "Invalid input"}), 400

if __name__ == '__main__':
    app.run(debug=True)
