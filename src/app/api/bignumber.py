from flask import Flask, request, jsonify
from flask_cors import CORS
from decimal import Decimal, getcontext

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend access

getcontext().prec = 100  # Set decimal precision

def factorial(n):
    if n < 0:
        raise ValueError("Factorial not defined for negative numbers")
    result = Decimal(1)
    for i in range(2, n + 1):
        result *= i
    return result

def gcd(a, b):
    a = abs(a)
    b = abs(b)
    while b != 0:
        a, b = b, a % b
    return a

def lcm(a, b):
    return abs(a * b) // gcd(a, b)

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.json
    operation = data.get('operation')
    x = Decimal(data.get('x', 0))
    y = Decimal(data.get('y', 0))

    try:
        if operation == 'add':
            result = x + y
        elif operation == 'subtract':
            result = x - y
        elif operation == 'multiply':
            result = x * y
        elif operation == 'divide':
            if y == 0:
                raise ZeroDivisionError("Cannot divide by zero")
            result = x / y
        elif operation == 'mod':
            result = x % y
        elif operation == 'pow':
            result = x ** int(y)
        elif operation == 'sqrt':
            if x < 0:
                raise ValueError("Square root of negative number")
            result = x.sqrt()
        elif operation == 'square':
            result = x ** 2
        elif operation == 'factorial':
            result = factorial(int(x))
        elif operation == 'gcd':
            result = gcd(int(x), int(y))
        elif operation == 'lcm':
            result = lcm(int(x), int(y))
        else:
            return jsonify({'error': 'Unknown operation'}), 400

        return jsonify({'result': str(round(result, 2))})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
