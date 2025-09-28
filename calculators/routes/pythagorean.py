from flask import Blueprint, request, jsonify
import math

pythagorean_blueprint = Blueprint('pythagorean', __name__)

@pythagorean_blueprint.route('/api/pythagorean', methods=['POST'])
def calculate_pythagorean():
    data = request.get_json()
    a = float(data.get('a')) if data.get('a') else None
    b = float(data.get('b')) if data.get('b') else None
    c = float(data.get('c')) if data.get('c') else None

    result = {}

    try:
        if a and b and not c:
            c = round(math.sqrt(a ** 2 + b ** 2), 2)
            result['formula'] = f'c = √({a}² + {b}²)'
            result['result'] = c
        elif a and c and not b:
            if c <= a:
                raise ValueError("c must be greater than a")
            b = round(math.sqrt(c ** 2 - a ** 2), 2)
            result['formula'] = f'b = √({c}² - {a}²)'
            result['result'] = b
        elif b and c and not a:
            if c <= b:
                raise ValueError("c must be greater than b")
            a = round(math.sqrt(c ** 2 - b ** 2), 2)
            result['formula'] = f'a = √({c}² - {b}²)'
            result['result'] = a
        else:
            return jsonify({'error': 'Please provide exactly 2 values out of a, b, and c'}), 400
    except ValueError as e:
        return jsonify({'error': str(e)}), 400

    return jsonify(result)
    