from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

@app.route('/api/amortized', methods=['POST'])
def amortized():
    data = request.json
    P = data['amount']
    r = data['rate'] / 100 / 12
    n = data['years'] * 12
    monthly = (P * r) / (1 - math.pow(1 + r, -n))
    total = monthly * n
    return jsonify({
        'monthly': round(monthly, 2),
        'total': round(total, 2),
        'interest': round(total - P, 2)
    })

@app.route('/api/deferred', methods=['POST'])
def deferred():
    data = request.json
    P = data['amount']
    r = data['rate'] / 100
    FV = P * math.pow(1 + r, data['years'])
    return jsonify({
        'futureValue': round(FV, 2),
        'interest': round(FV - P, 2)
    })

@app.route('/api/bond', methods=['POST'])
def bond():
    data = request.json
    FV = data['futureValue']
    r = data['rate'] / 100
    PV = FV / math.pow(1 + r, data['years'])
    return jsonify({
        'presentValue': round(PV, 2),
        'interest': round(FV - PV, 2)
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
