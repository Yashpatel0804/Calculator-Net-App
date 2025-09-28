from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/simple-interest', methods=['POST'])
def calculate_interest():
    data = request.get_json()
    try:
        principal = float(data.get('principal', 0) or 0)
        rate = float(data.get('rate', 0) or 0)
        rate_type = data.get('rateType', 'per year')
        term = float(data.get('term', 0) or 0)
        term_type = data.get('termType', 'years')
        end_balance = float(data.get('endBalance', 0) or 0)
        calculate = data.get('calculate')

        # Normalize term to years
        if term_type == 'months':
            term /= 12
        # Normalize rate to yearly
        if rate_type == 'per month':
            rate *= 12

        result = None

        if calculate == 'Balance':
            interest = principal * rate * term / 100
            result = round(principal + interest, 2)
        elif calculate == 'Principal':
            interest = end_balance - (principal if principal else 0)
            result = round(end_balance / (1 + (rate * term / 100)), 2)
        elif calculate == 'Term':
            interest = end_balance - principal
            result = round((interest * 100) / (principal * rate), 2)
        elif calculate == 'Rate':
            interest = end_balance - principal
            result = round((interest * 100) / (principal * term), 2)
        else:
            return jsonify({'error': 'Invalid calculation type'}), 400

        return jsonify({'result': result})

    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)
