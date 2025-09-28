from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

def calculate_lcm(numbers):
    def gcd(a, b):
        return math.gcd(a, b)
    
    def lcm(a, b):
        return abs(a * b) // gcd(a, b)
    
    result = numbers[0]
    for num in numbers[1:]:
        result = lcm(result, num)
    return result

@app.route('/api/lcm', methods=['POST'])
def lcm_endpoint():
    data = request.get_json()
    numbers = data.get('numbers')

    if not isinstance(numbers, list) or len(numbers) < 2:
        return jsonify({'error': 'Please provide at least two positive integers.'}), 400
    
    try:
        numbers = [int(n) for n in numbers if int(n) > 0]
    except:
        return jsonify({'error': 'Invalid input. All numbers must be positive integers.'}), 400

    if len(numbers) < 2:
        return jsonify({'error': 'At least two valid positive integers required.'}), 400

    result = calculate_lcm(numbers)
    return jsonify({'lcm': result})

if __name__ == '__main__':
    app.run(debug=True)
