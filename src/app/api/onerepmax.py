from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/one-rep-max', methods=['POST'])
def calculate_one_rep_max():
    data = request.get_json()

    try:
        weight = float(data['weight'])
        reps = int(data['reps'])
        unit = data['unit']
        desired_unit = data['desiredUnit']
        formula = data['formula']

        if reps < 1 or reps > 10:
            return jsonify({'error': 'Reps must be between 1 and 10'}), 400

        one_rm = 0

        if formula == 'epley':
            one_rm = weight * (1 + reps / 30)
        elif formula == 'brzycki':
            one_rm = weight * (36 / (37 - reps))
        elif formula == 'lombardi':
            one_rm = weight * (reps ** 0.10)
        else:
            return jsonify({'error': 'Invalid formula'}), 400

        # Convert units if needed
        if unit != desired_unit:
            if desired_unit == 'kg':
                one_rm /= 2.20462
            else:
                one_rm *= 2.20462

        return jsonify({
            'one_rep_max': round(one_rm, 1),
            'unit': desired_unit
        })

    except (KeyError, ValueError, TypeError):
        return jsonify({'error': 'Invalid input'}), 400

if __name__ == '__main__':
    app.run(debug=True)
