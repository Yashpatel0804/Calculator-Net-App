from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend requests

@app.route('/api/calculate-tax', methods=['POST'])
def calculate_tax():
    data = request.get_json()
    try:
        before_tax = float(data.get('beforeTax', 0))
        tax_rate = float(data.get('taxRate', 0))

        tax_amount = before_tax * (tax_rate / 100)
        after_tax = before_tax + tax_amount

        return jsonify({
            'taxAmount': round(tax_amount, 2),
            'afterTax': round(after_tax, 2)
        })

    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid input'}), 400

if __name__ == '__main__':
    app.run(debug=True)
