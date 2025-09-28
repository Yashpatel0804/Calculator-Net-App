from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

@app.route('/api/vat', methods=['POST'])
def calculate_vat():
    data = request.get_json()

    try:
        vat_rate = float(data.get('vatRate', 0))
        net_price = float(data.get('netPrice', 0))

        tax_amount = net_price * (vat_rate / 100)
        gross_price = net_price + tax_amount

        return jsonify({
            'grossPrice': round(gross_price, 2),
            'taxAmount': round(tax_amount, 2)
        })

    except (TypeError, ValueError):
        return jsonify({'error': 'Invalid input'}), 400

if __name__ == '__main__':
    app.run(debug=True)
