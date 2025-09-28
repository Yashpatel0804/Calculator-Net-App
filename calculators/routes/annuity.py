from flask import Blueprint, request, jsonify

annuity_blueprint = Blueprint('annuity', __name__)

@annuity_blueprint.route('/api/annuity-growth', methods=['POST'])
def annuity_growth():
    try:
        data = request.get_json()

        # Extract inputs safely with typecasting
        principal = float(data.get('principal', 0))
        annual_add = float(data.get('annualAdd', 0))
        monthly_add = float(data.get('monthlyAdd', 0))
        rate = float(data.get('rate', 0))
        years = int(data.get('years', 0))
        at_beginning = bool(data.get('atBeginning', True))

        r = rate / 100
        months = years * 12
        balance = principal
        total_additions = 0

        # Annual contributions loop
        for _ in range(years):
            if at_beginning:
                balance += annual_add
            balance *= (1 + r)
            if not at_beginning:
                balance += annual_add
            total_additions += annual_add

        # Monthly contributions loop
        monthly_balance = 0
        if monthly_add > 0:
            monthly_rate = r / 12
            for _ in range(months):
                if at_beginning:
                    monthly_balance += monthly_add
                monthly_balance *= (1 + monthly_rate)
                if not at_beginning:
                    monthly_balance += monthly_add
            total_additions += monthly_add * months

        end_balance = balance + monthly_balance
        interest = end_balance - principal - total_additions

        return jsonify({
            'principal': round(principal, 2),
            'totalAdditions': round(total_additions, 2),
            'interest': round(interest, 2),
            'endBalance': round(end_balance, 2)
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400
    