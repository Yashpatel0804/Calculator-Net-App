from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains (for local dev)

@app.route('/api/calculate-loan', methods=['POST'])
def calculate_loan():
    data = request.json

    try:
        P = float(data.get('loanAmount', 0))
        r = float(data.get('interestRate', 0)) / 100
        termYears = float(data.get('termYears', 0)) or 0
        termMonths = float(data.get('termMonths', 0)) or 0
        n = (termYears * 12) + termMonths

        originationFee = float(data.get('originationFee', 0)) or 0
        docFee = float(data.get('docFee', 0)) or 0
        otherFee = float(data.get('otherFee', 0)) or 0

        if P <= 0 or r <= 0 or n <= 0:
            return jsonify({'error': 'Loan amount, interest rate and term must be greater than zero'}), 400

        monthlyRate = r / 12
        payment = P * monthlyRate / (1 - (1 + monthlyRate) ** -n)
        totalPayment = payment * n
        interest = totalPayment - P

        origFeeAmount = P * (originationFee / 100)
        totalFees = origFeeAmount + docFee + otherFee

        totalWithFees = totalPayment + totalFees
        aprRate = ((totalWithFees - P) / P) / (n / 12) * 100

        result = {
            'payment': round(payment, 2),
            'totalPayment': round(totalPayment, 2),
            'interest': round(interest, 2),
            'totalWithFees': round(totalWithFees, 2),
            'aprRate': round(aprRate, 3)
        }
        return jsonify(result)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
