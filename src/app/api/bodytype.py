from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

def convert_to_inches(value, unit):
    val = float(value)
    return val / 2.54 if unit == 'cm' else val

@app.route('/calculate-body-shape', methods=['POST'])
def calculate_body_shape():
    data = request.get_json()

    bust = convert_to_inches(data['bust'], data['unit'])
    waist = convert_to_inches(data['waist'], data['unit'])
    high_hip = convert_to_inches(data['highHip'], data['unit'])  # currently not used
    hip = convert_to_inches(data['hip'], data['unit'])

    if not bust or not waist or not hip:
        return jsonify({'error': 'Invalid inputs'}), 400

    whr = round(waist / hip, 2)
    shape = ''

    if bust / hip > 1.05 and bust / waist > 1.5:
        shape = 'Inverted Triangle'
    elif hip / bust > 1.05 and hip / waist > 1.5:
        shape = 'Pear'
    elif abs(bust - hip) <= 1 and bust / waist >= 1.5:
        shape = 'Hourglass'
    elif abs(bust - hip) < 3 and bust / waist < 1.5:
        shape = 'Rectangle'
    else:
        shape = 'Undefined'

    return jsonify({'shape': shape, 'whr': whr})

if __name__ == '__main__':
    app.run(debug=True)
