from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Example distribution periods (IRS Uniform Lifetime Table values)
distribution_periods = {
    2023: 24.7,
    2024: 24.6,
    2025: 24.6,
    2026: 24.5,
    2027: 24.4
}

@app.route('/api/calculate-rmd', methods=['POST'])
def calculate_rmd():
    data = request.get_json()

    birth_year = data.get('birthYear')
    rmd_year = data.get('rmdYear')
    balance = data.get('balance')
    spouse_primary = data.get('spousePrimary')
    spouse_birth_year = data.get('spouseBirthYear')
    return_rate = data.get('returnRate')

    # For simplicity, use static IRS table value (this should ideally be more dynamic)
    dist_period = distribution_periods.get(rmd_year, 24.6)

    # RMD = Account Balance / Distribution Period
    rmd = balance / dist_period

    return jsonify({
        'rmd': round(rmd, 2),
        'distributionPeriod': dist_period
    })

if __name__ == '__main__':
    app.run(debug=True)
