from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS so React can call your API

@app.route('/fixed-cash-flow', methods=['POST'])
def fixed_cash_flow():
    data = request.get_json()
    try:
        initial_investment = float(data.get('initialInvestment', 0))
        cash_flow = float(data.get('cashFlow', 0))
        growth_type = data.get('growthType', 'Increase')
        growth_rate = float(data.get('growthRate', 0)) / 100.0
        years = int(data.get('years', 0))
        discount_rate = float(data.get('discountRate', 0)) / 100.0

        present_value = 0
        for year in range(1, years + 1):
            if growth_type.lower() == 'increase':
                cf = cash_flow * ((1 + growth_rate) ** (year - 1))
            else:
                cf = cash_flow * ((1 - growth_rate) ** (year - 1))
            pv = cf / ((1 + discount_rate) ** year)
            present_value += pv

        total_value = present_value + initial_investment

        return jsonify({
            'present_value': present_value,
            'total_value': total_value
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 400


@app.route('/irregular-cash-flow', methods=['POST'])
def irregular_cash_flow():
    data = request.get_json()
    try:
        initial_investment = float(data.get('initialInvestment', 0))
        discount_rate = float(data.get('discountRate', 0)) / 100.0
        cash_flows = data.get('cashFlows', [])

        present_value = 0
        for i, cf in enumerate(cash_flows):
            try:
                cf_val = float(cf)
            except:
                cf_val = 0
            pv = cf_val / ((1 + discount_rate) ** (i + 1))
            present_value += pv

        total_value = present_value + initial_investment

        return jsonify({
            'present_value': present_value,
            'total_value': total_value
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 400


if __name__ == '__main__':
    app.run(port=5000, debug=True)
