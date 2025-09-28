from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)  # Allow cross-origin from frontend (localhost:3000, etc.)

def solve_quadratic(a, b, c):
    discriminant = b**2 - 4*a*c
    if discriminant > 0:
        root1 = (-b + math.sqrt(discriminant)) / (2*a)
        root2 = (-b - math.sqrt(discriminant)) / (2*a)
        return [f"x = {root1}", f"x = {root2}"]
    elif discriminant == 0:
        root = -b / (2*a)
        return [f"x = {root}"]
    else:
        real_part = -b / (2*a)
        imag_part = math.sqrt(-discriminant) / (2*a)
        return [f"x = {real_part} + {imag_part}i", f"x = {real_part} - {imag_part}i"]

@app.route('/solve-quadratic', methods=['POST'])
def solve():
    data = request.json
    try:
        a = float(data.get('a'))
        b = float(data.get('b'))
        c = float(data.get('c'))
    except (TypeError, ValueError):
        return jsonify({'error': 'Invalid input. Please ensure a, b, and c are numbers.'}), 400

    if a == 0:
        return jsonify({'error': 'Coefficient "a" must not be zero for a quadratic equation.'}), 400

    result = solve_quadratic(a, b, c)
    return jsonify({'roots': result})

if __name__ == '__main__':
    app.run(debug=True)
