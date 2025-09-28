from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/api/pv_future_money', methods=['POST'])
def pv_future_money():
    data = request.get_json()
    fv = float(data.get('futureValue', 0))
    rate = float(data.get('interestRate', 0)) / 100
    n = float(data.get('periods', 0))

    # Present Value = FV / (1 + r)^n
    pv = fv / ((1 + rate) ** n)
    return jsonify({'presentValue': round(pv, 2)})

@app.route('/api/pv_periodic_deposits', methods=['POST'])
def pv_periodic_deposits():
    data = request.get_json()
    pmt = float(data.get('deposit', 0))
    rate = float(data.get('interestRate', 0)) / 100
    n = float(data.get('periods', 0))
    timing = data.get('pmtTiming', 'end')

    if rate == 0:
        pv = pmt * n
    else:
        pv = pmt * ((1 - (1 + rate) ** -n) / rate)
        if timing == 'beginning':
            pv *= (1 + rate)

    return jsonify({'presentValue': round(pv, 2)})

if __name__ == '__main__':
    app.run(debug=True)