from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend access

@app.route('/square-root', methods=['POST'])
def square_root():
    try:
        data = request.get_json()
        number = float(data.get('number'))
        result = round(math.sqrt(number), 2)
        return jsonify({'result': result})
    except Exception:
        return jsonify({'error': 'Invalid input'}), 400

@app.route('/cube-root', methods=['POST'])
def cube_root():
    try:
        data = request.get_json()
        number = float(data.get('number'))
        result = round(math.copysign(abs(number) ** (1. / 3), number), 2)
        return jsonify({'result': result})
    except Exception:
        return jsonify({'error': 'Invalid input'}), 400

@app.route('/general-root', methods=['POST'])
def general_root():
    try:
        data = request.get_json()
        number = float(data.get('number'))
        degree = float(data.get('degree'))
        
        if degree == 0:
            return jsonify({'error': 'Degree cannot be zero'}), 400
        
        result = round(math.copysign(abs(number) ** (1. / degree), number), 2)
        return jsonify({'result': result})
    except Exception:
        return jsonify({'error': 'Invalid input'}), 400

def main():
    print("Starting Roots API...")
    app.run(debug=True, port=5009)  # Running on a different port

if __name__ == '__main__':
    main()
