from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def is_valid_hex(value):
    try:
        int(value, 16)
        return True
    except ValueError:
        return False

@app.route('/api/hex-calculate', methods=['POST'])
def calculate_hex():
    data = request.get_json()
    hex1 = data.get('hex1')
    hex2 = data.get('hex2')
    operator = data.get('operator')

    if not (is_valid_hex(hex1) and is_valid_hex(hex2)):
        return jsonify({'error': 'Invalid hex values'}), 400

    a = int(hex1, 16)
    b = int(hex2, 16)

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
        return jsonify({'error': 'Invalid operator'}), 400

    return jsonify({
        'hexResult': hex(result)[2:].upper(),
        'decimalResult': result
    })

@app.route('/api/hex-to-decimal', methods=['POST'])
def hex_to_decimal():
    data = request.get_json()
    hex_value = data.get('hexValue')

    if not is_valid_hex(hex_value):
        return jsonify({'error': 'Invalid hex value'}), 400

    decimal_value = int(hex_value, 16)
    return jsonify({'decimalResult': decimal_value})

@app.route('/api/decimal-to-hex', methods=['POST'])
def decimal_to_hex():
    data = request.get_json()
    decimal_value = data.get('decimalValue')

    try:
        decimal = int(decimal_value)
        hex_value = hex(decimal)[2:].upper()
        return jsonify({'hexResult': hex_value})
    except ValueError:
        return jsonify({'error': 'Invalid decimal value'}), 400

if __name__ == '__main__':
    app.run(debug=True)
