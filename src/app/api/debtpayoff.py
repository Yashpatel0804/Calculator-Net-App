from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

def calculate_payoff(debts, extra_payments, fixed_payment):
    per_month_extra = extra_payments.get('perMonth', 0)
    per_year_extra = extra_payments.get('perYear', 0)
    one_time_extra = extra_payments.get('oneTime', 0)
    one_time_month = extra_payments.get('oneTimeMonth', 1)

    debts = [
        {
            'name': d['name'],
            'balance': float(d['balance']),
            'payment': float(d['payment']),
            'rate': float(d['rate']),
            'paid_off': False,
            'total_interest_paid': 0.0
        }
        for d in debts if d['balance'] > 0
    ]

    month = 0
    total_interest_paid = 0.0

    if not debts:
        return {
            'months': 0,
            'total_interest_paid': 0.0,
            'debts': debts
        }

    while any(d['balance'] > 0 for d in debts):
        month += 1

        yearly_extra_this_month = per_year_extra if month % 12 == 1 else 0
        one_time_extra_this_month = one_time_extra if month == one_time_month else 0
        total_extra = per_month_extra + yearly_extra_this_month + one_time_extra_this_month

        if fixed_payment:
            min_payments = sum(d['payment'] for d in debts if d['balance'] > 0)
            total_payment = min_payments + total_extra
        else:
            total_payment = None

        debts.sort(key=lambda x: x['rate'], reverse=True)
        leftover = 0.0

        for debt in debts:
            if debt['balance'] <= 0:
                debt['paid_off'] = True
                continue

            monthly_interest_rate = debt['rate'] / 100 / 12
            interest = debt['balance'] * monthly_interest_rate

            debt['balance'] += interest
            debt['total_interest_paid'] += interest
            total_interest_paid += interest

            if fixed_payment:
                prop = debt['payment'] / min_payments if min_payments > 0 else 0
                payment_amount = prop * total_payment + leftover

                if payment_amount > debt['balance']:
                    leftover = payment_amount - debt['balance']
                    payment_amount = debt['balance']
                else:
                    leftover = 0
            else:
                payment_amount = debt['payment']
                if total_extra > 0:
                    extras_total = sum(d['payment'] for d in debts if d['balance'] > 0)
                    payment_amount += (debt['payment'] / extras_total) * total_extra

                if payment_amount > debt['balance']:
                    payment_amount = debt['balance']

            debt['balance'] -= payment_amount
            if debt['balance'] <= 0:
                debt['paid_off'] = True
                debt['balance'] = 0

        if month > 600:
            break

    result_debts = [
        {
            'name': d['name'],
            'total_interest_paid': round(d['total_interest_paid'], 2)
        }
        for d in debts
    ]

    return {
        'months': month,
        'total_interest_paid': round(total_interest_paid, 2),
        'debts': result_debts
    }

@app.route('/api/calculate', methods=['POST'])
def calculate():
    data = request.json
    debts = data.get('debts', [])
    extra_payments = data.get('extraPayments', {})
    fixed_payment = data.get('fixedPayment', True)
    result = calculate_payoff(debts, extra_payments, fixed_payment)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
