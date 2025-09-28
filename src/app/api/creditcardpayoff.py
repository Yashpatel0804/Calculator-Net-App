from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow CORS for all domains for local dev; adjust in production

def calculate_payoff(cards, budget):
    # Clone card data, add tracking info
    for i, card in enumerate(cards):
        card['index'] = i
        card['paymentSchedule'] = []
        card['totalInterest'] = 0
        card['totalPayments'] = 0
        card['months'] = 0

    # Sort cards by balance (snowball)
    cards.sort(key=lambda c: c['balance'])

    month = 1
    while any(card['balance'] > 0 for card in cards):
        available_budget = budget

        for i, card in enumerate(cards):
            if card['balance'] <= 0:
                continue

            monthly_rate = card['interestRate'] / 100 / 12
            interest = card['balance'] * monthly_rate
            card['totalInterest'] += interest

            min_pay = card['minPayment']
            if card['balance'] + interest < min_pay:
                min_pay = card['balance'] + interest

            payment = min(min_pay, available_budget)
            # Snowball method: extra budget goes to lowest balance card first
            if i == 0 and available_budget > min_pay:
                payment = min(card['balance'] + interest, available_budget)

            card['balance'] += interest
            card['balance'] -= payment
            if card['balance'] < 0.01:
                card['balance'] = 0

            available_budget -= payment
            card['totalPayments'] += payment
            card['months'] += 1

            msg = f"pay ${payment:.2f} until month #{month}" + (" to payoff." if card['balance'] <= 0 else "")
            card['paymentSchedule'].append(msg)

            if available_budget <= 0:
                break

        month += 1

    # Restore original order
    cards.sort(key=lambda c: c['index'])

    # Round and format results
    for card in cards:
        card['totalInterest'] = round(card['totalInterest'], 2)
        card['totalPayments'] = round(card['totalPayments'], 2)
        card['months'] = card['months']
        card['paymentSchedule'] = card['paymentSchedule']

    return cards

@app.route('/api/calculate', methods=['POST'])
def api_calculate():
    data = request.get_json()
    cards = data.get('cards', [])
    budget = data.get('budget', 0)

    # Validate input
    if not cards or budget <= 0:
        return jsonify({'error': 'Invalid input'}), 400

    try:
        result = calculate_payoff(cards, budget)
        return jsonify(result)
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
