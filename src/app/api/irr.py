from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from React frontend

def calculate_xirr(cashflows, guess=0.1, tol=1e-6, max_iter=100):
    def xnpv(rate):
        d0 = cashflows[0][1]
        total = 0.0
        for amount, time in cashflows:
            total += amount / ((1 + rate) ** ((time - d0) / 12))
        return total

    def dxnpv(rate):
        d0 = cashflows[0][1]
        total = 0.0
        for amount, time in cashflows:
            frac = (time - d0) / 12
            total -= (frac * amount) / ((1 + rate) ** (frac + 1))
        return total

    rate = guess
    for _ in range(max_iter):
        value = xnpv(rate)
        deriv = dxnpv(rate)
        if deriv == 0:
            break
        new_rate = rate - value / deriv
        if abs(new_rate - rate) < tol:
            return new_rate
        rate = new_rate
    return None

@app.route('/calculate-irr', methods=['POST'])
def calculate_irr():
    data = request.json
    initial_investment = data.get('initialInvestment')
    years = data.get('years')
    months = data.get('months')
    ending_balance = data.get('endingBalance')
    recurring_amount = data.get('recurringAmount')
    recurring_type = data.get('recurringType')
    withdraw_type = data.get('withdrawType')

    total_months = years * 12 + months
    interval = 1 if recurring_type == 'monthly' else 12

    cashflows = []
    cashflows.append((-initial_investment, 0))

    cumulative_withdrawals = 0.0
    for i in range(interval, total_months + 1, interval):
        amt = float(recurring_amount)
        if withdraw_type == 'Withdraw':
            amt = -amt
            cumulative_withdrawals += -amt
        else:
            cumulative_withdrawals += amt
        cashflows.append((amt, i))

    cashflows.append((ending_balance, total_months))

    irr = calculate_xirr(cashflows)

    total_return = ending_balance - initial_investment + (cumulative_withdrawals if withdraw_type == 'Withdraw' else -cumulative_withdrawals)
    gross_return = (total_return / initial_investment) * 100 if initial_investment != 0 else 0

    response = {
        'irr': f"{irr * 100:.3f}%" if irr is not None else 'Calculation failed',
        'cumulative': f"${cumulative_withdrawals:,.2f}",
        'totalReturn': f"${total_return:,.2f}",
        'grossReturn': f"{gross_return:.3f}%"
    }
    return jsonify(response)

if __name__ == '__main__':
    app.run(debug=True)
