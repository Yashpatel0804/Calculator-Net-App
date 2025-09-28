from flask import Blueprint, request, jsonify
import math

amortization_bp = Blueprint('amortization', __name__)

@amortization_bp.route('/amortization', methods=['POST'])
def calculate_amortization():
    data = request.get_json()
    print("Received:", data)

    try:
        loan_amount = float(data.get('loanAmount', 0))
        loan_term_years = int(data.get('loanTermYears', 0))
        loan_term_months = int(data.get('loanTermMonths', 0))
        interest_rate = float(data.get('interestRate', 0))

        if loan_amount <= 0:
            return jsonify({"error": "Loan amount must be greater than 0"}), 400

        total_months = loan_term_years * 12 + loan_term_months
        if total_months <= 0:
            return jsonify({"error": "Loan term must be at least 1 month"}), 400

        monthly_rate = interest_rate / 100 / 12

        if monthly_rate == 0:
            monthly_payment = loan_amount / total_months
        else:
            monthly_payment = (loan_amount * monthly_rate) / (1 - math.pow(1 + monthly_rate, -total_months))

        total_payment = monthly_payment * total_months
        total_interest = total_payment - loan_amount

        return jsonify({
            'monthlyPayment': round(monthly_payment, 2),
            'totalPayment': round(total_payment, 2),
            'totalInterest': round(total_interest, 2)
        }), 200

    except Exception as e:
        return jsonify({'error': f"Invalid input: {str(e)}"}), 400
