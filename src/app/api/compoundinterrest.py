from flask import Flask, request, jsonify
import math

app = Flask(__name__)

# Function to calculate compound interest
def calculate_compound_interest(principal, interest_rate, time, input_compound, output_compound):
    # Convert the interest rate from percentage to decimal
    r = float(interest_rate) / 100.0
    t = float(time)

    # Frequency for each compound type
    compound_frequencies = {
        "daily": 365,
        "monthly": 12,
        "quarterly": 4,
        "annually": 1,
    }

    # Get the number of compounding periods per year
    n_input = compound_frequencies.get(input_compound, 1)  # Default to "annually" if invalid
    n_output = compound_frequencies.get(output_compound, 1)  # Default to "annually" if invalid

    # Compound interest formula: A = P(1 + r/n)^(nt)
    # First calculate the compound interest for the "inputCompound" frequency
    amount_input = principal * (1 + r / n_input) ** (n_input * t)

    # Then adjust it for the "outputCompound" frequency
    # We assume that the amount after the first compounding period is used for the output compounding frequency
    amount_output = amount_input * (1 + r / n_output) ** (n_output * t)

    return amount_output

@app.route('/calculate_compound_interest', methods=['POST'])
def calculate_interest():
    # Get the data from the POST request
    data = request.json

    principal = data.get("principal")
    interest_rate = data.get("interestRate")
    time = data.get("time")
    input_compound = data.get("inputCompound")
    output_compound = data.get("outputCompound")

    # Check if any of the required fields are missing
    if not all([principal, interest_rate, time, input_compound, output_compound]):
        return jsonify({"error": "Missing required parameters"}), 400

    # Calculate the compound interest
    try:
        result = calculate_compound_interest(principal, interest_rate, time, input_compound, output_compound)
        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
