from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS to allow requests from different origins

def calculate_roi(invested, returned, from_date, to_date, use_dates):
    try:
        # Convert inputs to float for ROI calculation
        invested = float(invested)
        returned = float(returned)

        # Basic ROI formula
        roi = ((returned - invested) / invested) * 100

        # If dates are provided and use_dates is True, calculate annualized ROI
        if use_dates and from_date and to_date:
            from_date = datetime.strptime(from_date, "%Y-%m-%d")
            to_date = datetime.strptime(to_date, "%Y-%m-%d")
            time_period_years = (to_date - from_date).days / 365
            annualized_roi = ((returned / invested) ** (1 / time_period_years) - 1) * 100
            return {"roi": round(roi, 2), "annualizedROI": round(annualized_roi, 2)}

        # Return basic ROI if no dates are used
        return {"roi": round(roi, 2)}

    except Exception as e:
        return {"error": str(e)}

@app.route('/api/roi', methods=['POST'])
def roi():
    data = request.json
    invested = data.get('invested')
    returned = data.get('returned')
    from_date = data.get('fromDate')
    to_date = data.get('toDate')
    use_dates = data.get('useDates')

    result = calculate_roi(invested, returned, from_date, to_date, use_dates)

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
