from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow requests from React frontend

# Simulated exchange rates (you can integrate with a real API)
EXCHANGE_RATES = {
    'USD': {'EUR': 0.92, 'USD': 1.0},
    'EUR': {'USD': 1.09, 'EUR': 1.0}
}

@app.route('/api/convert', methods=['POST'])
def convert_currency():
    data = request.json
    amount = float(data.get('amount', 0))
    from_currency = data.get('fromCurrency')
    to_currency = data.get('toCurrency')
    custom_rate = data.get('customRate')

    if custom_rate:
        rate = float(custom_rate)
    else:
        try:
            rate = EXCHANGE_RATES[from_currency][to_currency]
        except KeyError:
            return jsonify({'error': 'Invalid currency code'}), 400

    result = amount * rate
    return jsonify({'convertedAmount': round(result, 2)})

if __name__ == '__main__':
    app.run(debug=True)
