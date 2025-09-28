from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow CORS for all origins

@app.route('/api/flat-commission', methods=['POST'])
def flat_commission():
    data = request.json
    try:
        sales_price = float(str(data.get('salesPrice', '0')).replace('$','').replace(',',''))
        commission_rate = float(data.get('commissionRate', 0))
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid input values'}), 400

    commission = sales_price * (commission_rate / 100)
    return jsonify({'commission': round(commission, 2)})

@app.route('/api/tiered-commission', methods=['POST'])
def tiered_commission():
    data = request.json
    try:
        sales_price = float(str(data.get('tieredSalesPrice', '0')).replace('$','').replace(',',''))
        tiers = data.get('tiers', [])
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid input values'}), 400

    total = 0
    breakdown = []

    for tier in tiers:
        try:
            from_val = float(str(tier.get('from', '0')).replace('$','').replace(',','')) if tier.get('from') else 0
            to_val = float(str(tier.get('to', '')).replace('$','').replace(',','')) if tier.get('to') else sales_price
            if to_val == 0:  # Empty 'to' means up to sales_price
                to_val = sales_price

            # Clamp to sales_price
            if from_val >= sales_price:
                continue
            if to_val > sales_price:
                to_val = sales_price

            amount = max(to_val - from_val, 0)
            rate = float(tier.get('rate', 0))
            type_ = tier.get('type', '%')

            if amount <= 0 or rate == 0:
                continue

            commission = amount * rate / 100 if type_ == '%' else rate
            total += commission

            breakdown.append({
                'range': f"${int(from_val):,} - ${int(to_val):,}",
                'commission': f"${int(commission):,}"
            })
        except Exception:
            continue

    return jsonify({
        'totalCommission': round(total, 2),
        'breakdown': breakdown
    })

if __name__ == '__main__':
    app.run(debug=True)
