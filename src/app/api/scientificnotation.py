from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

def convert_to_scientific_notation(num):
    """Converts number to scientific notation, E-notation, engineering notation, and real number."""
    scientific = f"{num:.6e}"
    engineering = f"{num / 1000:.6e}"  # Engineering notation (adjusting scale)
    e_notation = f"{num:.6e}"
    real = f"{num:.6f}"
    
    return {
        'scientific': scientific,
        'engineering': engineering,
        'eNotation': e_notation,
        'real': real
    }

@app.route('/convert', methods=['POST'])
def convert():
    data = request.get_json()
    input_number = float(data['input'])
    result = convert_to_scientific_notation(input_number)
    return jsonify(result)

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    a = float(data['a'])
    b = float(data['b'])
    c = float(data['c'])
    d = float(data['d'])
    operation = data['operation']
    precision = int(data['precision'])

    if operation == 'add':
        result = a * (10 ** b) + c * (10 ** d)
    elif operation == 'sub':
        result = a * (10 ** b) - c * (10 ** d)
    elif operation == 'mul':
        result = (a * c) * (10 ** (b + d))
    elif operation == 'div':
        result = (a / c) * (10 ** (b - d))
    elif operation == 'pow':
        result = (a * (10 ** b)) ** (c * (10 ** d))
    elif operation == 'sqrt':
        result = math.sqrt(a * (10 ** b))
    elif operation == 'square':
        result = (a * (10 ** b)) ** 2

    return jsonify({'result': f"{result:.{precision}f}"})

if __name__ == '__main__':
    app.run(debug=True)
