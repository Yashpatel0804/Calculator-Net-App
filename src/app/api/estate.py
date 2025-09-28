from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains (for dev only)

@app.route('/api/estate-calc', methods=['POST'])
def estate_calc():
    data = request.json
    # Extract values, default 0 if missing
    realEstate = float(data.get('realEstate', 0))
    investments = float(data.get('investments', 0))
    savings = float(data.get('savings', 0))
    vehicles = float(data.get('vehicles', 0))
    retirement = float(data.get('retirement', 0))
    insurance = float(data.get('insurance', 0))
    otherAssets = float(data.get('otherAssets', 0))
    debts = float(data.get('debts', 0))
    funeral = float(data.get('funeral', 0))
    charity = float(data.get('charity', 0))
    estateTaxes = float(data.get('estateTaxes', 0))
    gifted = float(data.get('gifted', 0))

    total_assets = realEstate + investments + savings + vehicles + retirement + insurance + otherAssets
    total_liabilities = debts + funeral + charity + estateTaxes
    net_estate_value = total_assets - total_liabilities - gifted

    return jsonify({
        'netEstateValue': net_estate_value
    })

if __name__ == '__main__':
    app.run(debug=True)
