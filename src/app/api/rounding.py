from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/round-number', methods=['POST'])
def round_number():
    data = request.get_json()

    try:
        num = float(data.get('number'))
        precision = data.get('precision', '').strip()
    except (TypeError, ValueError):
        return jsonify({'error': 'Invalid number or precision'}), 400

    precision_map = {
        # Decimal places
        'Tenths(1)': 10,
        'Hundredths(2)': 100,
        'Thousands(3)': 1000,
        'Ten Thousands(4)': 10000,
        'Hundredths Thousands(5)': 100000,

        # Whole number rounding
        'Ones(1)': 1,
        'Tens(-1)': 0.1,
        'Hundredths(-2)': 0.01,
        'Thousandths(-3)': 0.001,
        'Millions(-6)': 0.000001,

        # Fractional rounding
        '1/2': 2,
        '1/4': 4,
        '1/8': 8,
        '1/16': 16,
        '1/32': 32,
        '1/64': 64,
    }

    if precision not in precision_map:
        return jsonify({'error': f'Unsupported precision: {precision}'}), 400

    multiplier = precision_map[precision]

    # Determine rounding direction (for small or large units)
    if precision.startswith('1/'):  # fractions
        rounded = round(num * multiplier) / multiplier
    elif '(' in precision and '-' in precision:  # large number rounding
        rounded = round(num * multiplier) / multiplier
    else:  # decimals
        rounded = round(num * multiplier) / multiplier

    return jsonify({
        'original': num,
        'precision': precision,
        'rounded': rounded
    })

if __name__ == '__main__':
    app.run(debug=True)
