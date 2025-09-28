from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from frontend

def binary_to_decimal(binary_str):
    try:
        return int(binary_str, 2)
    except ValueError:
        return None

def decimal_to_binary(decimal_str):
    try:
        return bin(int(decimal_str))[2:]
    except ValueError:
        return None

@app.route('/binary-calc', methods=['POST'])
def binary_calc():
    data = request.get_json()
    binary1 = data.get('binary1', '')
    binary2 = data.get('binary2', '')
    operator = data.get('operator', '')

    a = binary_to_decimal(binary1)
    b = binary_to_decimal(binary2)

    if a is None or b is None:
        return jsonify({'error': 'Invalid binary input'}), 400

    try:
        if operator == '+':
            result = a + b
        elif operator == '-':
            result = a - b
        elif operator == '*':
            result = a * b
        elif operator == '/':
            if b == 0:
                return jsonify({'error': 'Division by zero'}), 400
            result = a // b
        else:
            return jsonify({'error': 'Unsupported operator'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500

    return jsonify({
        'binaryResult': bin(result)[2:],
        'decimalResult': result
    })

@app.route('/binary-to-decimal', methods=['POST'])
def convert_binary_to_decimal():
    data = request.get_json()
    binary = data.get('binary', '')
    decimal = binary_to_decimal(binary)
    if decimal is None:
        return jsonify({'error': 'Invalid binary value'}), 400
    return jsonify({'decimal': decimal})

@app.route('/decimal-to-binary', methods=['POST'])
def convert_decimal_to_binary():
    data = request.get_json()
    decimal = data.get('decimal', '')
    binary = decimal_to_binary(decimal)
    if binary is None:
        return jsonify({'error': 'Invalid decimal value'}), 400
    return jsonify({'binary': binary})

if __name__ == '__main__':
    app.run(debug=True)
