from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/discount', methods=['POST'])
def calculate_discount():
    data = request.get_json()
    try:
        price = float(data.get('price', 0))
        discount = float(data.get('discount', 0))
        discount_type = data.get('discountType', 'percent')

        if discount_type == 'percent':
            saved = price * (discount / 100)
        else:
            saved = discount

        final_price = price - saved
        return jsonify({
            'finalPrice': round(final_price, 2),
            'amountSaved': round(saved, 2)
        })
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid input'}), 400

if __name__ == '__main__':
    app.run(debug=True)
