from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from your frontend

# Dummy CPI data (only partial example, real CPI data should be loaded properly)
# For simplicity, let's define average CPI per year 1913-2025 as a dict:
cpi_data = {
    1913: 9.9,
    1914: 10.0,
    1915: 10.1,
    # ... (add all years)
    2023: 300.0,
    2024: 305.0,
    2025: 310.0,
}

months = {
    "January": 1, "February": 2, "March": 3, "April": 4, "May": 5, "June": 6,
    "July": 7, "August": 8, "September": 9, "October": 10, "November": 11, "December": 12
}

@app.route('/api/inflation-calc-cpi', methods=['POST'])
def inflation_calc_cpi():
    data = request.json
    amount = float(data.get('amount', 0))
    year_from = int(data.get('year_from'))
    month_from = data.get('month_from', 'January')
    year_to = int(data.get('year_to'))
    month_to = data.get('month_to', 'January')

    # Use year CPI only (for simplicity, ignoring month CPI variation)
    cpi_from = cpi_data.get(year_from)
    cpi_to = cpi_data.get(year_to)
    if cpi_from is None or cpi_to is None:
        return jsonify({'error': 'CPI data not available for given years'}), 400

    equivalent = amount * (cpi_to / cpi_from)
    return jsonify({'equivalent': round(equivalent, 2)})

@app.route('/api/forward-flat-rate', methods=['POST'])
def forward_flat_rate():
    data = request.json
    amount = float(data.get('amount', 0))
    inflation_rate = float(data.get('inflation_rate', 0)) / 100
    years = float(data.get('years', 0))

    # Future Value = amount * (1 + inflation_rate) ^ years
    future_value = amount * ((1 + inflation_rate) ** years)
    return jsonify({'future_value': round(future_value, 2)})

@app.route('/api/backward-flat-rate', methods=['POST'])
def backward_flat_rate():
    data = request.json
    amount = float(data.get('amount', 0))
    inflation_rate = float(data.get('inflation_rate', 0)) / 100
    years_ago = float(data.get('years_ago', 0))

    # Present Value (some years ago) = amount / (1 + inflation_rate) ^ years_ago
    past_value = amount / ((1 + inflation_rate) ** years_ago)
    return jsonify({'past_value': round(past_value, 2)})

if __name__ == '__main__':
    app.run(debug=True)
