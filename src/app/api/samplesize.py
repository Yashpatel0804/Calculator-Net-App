from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)  # Enable CORS to allow cross-origin requests

# Z-scores for different confidence levels
z_scores = {
    "90%": 1.645,
    "95%": 1.96,
    "99%": 2.576,
}

# Route to calculate Margin of Error
@app.route('/calculate_margin_of_error', methods=['POST'])
def calculate_margin_of_error():
    data = request.get_json()  # Get JSON data from the POST request
    app.logger.debug(f"Received data: {data}")  # Log received data for debugging

    # Extract parameters from the JSON data
    confidence_level = data.get('confidenceLevel')
    sample_size = data.get('sampleSize')
    population_size = data.get('populationSize')
    population_proportion = data.get('populationProportion')

    # Check if any parameter is missing or invalid
    if not all([confidence_level, sample_size, population_size, population_proportion]):
        app.logger.error("Missing or invalid input data")  # Log error if missing
        return jsonify({"error": "Missing or invalid input data"}), 400

    try:
        # Convert values to float as necessary
        z = z_scores.get(confidence_level)
        n = float(sample_size)
        N = float(population_size)
        p = float(population_proportion) / 100  # Convert percentage to decimal
    except ValueError:
        app.logger.error("Invalid number format in input data")  # Log any conversion errors
        return jsonify({"error": "Invalid number format in input data"}), 400

    # Validate the extracted values
    if not z or p < 0 or p > 1 or n <= 0 or N <= 0:
        app.logger.error("Invalid inputs or out-of-range values")  # Log error if values are invalid
        return jsonify({"error": "Invalid inputs or out-of-range values"}), 400

    # Calculate Margin of Error using the formula
    moe = z * math.sqrt((p * (1 - p)) / n)

    # Adjust for finite population if necessary
    if N and N > 0:
        moe *= math.sqrt((N - n) / (N - 1))

    result = f"Margin of Error: {moe * 100:.2f}%"  # Format result as percentage
    return jsonify({"marginOfErrorResult": result})

# Route to calculate Sample Size
@app.route('/calculate_sample_size', methods=['POST'])
def calculate_sample_size():
    data = request.get_json()  # Get JSON data from the POST request
    app.logger.debug(f"Received data: {data}")  # Log received data for debugging

    # Extract parameters from the JSON data
    confidence_level = data.get('confidenceLevel')
    margin_of_error_input = data.get('marginOfErrorInput')
    population_size = data.get('populationSize')
    population_proportion = data.get('populationProportion')

    # Check if any parameter is missing or invalid
    if not all([confidence_level, margin_of_error_input, population_size, population_proportion]):
        app.logger.error("Missing or invalid input data")  # Log error if missing
        return jsonify({"error": "Missing or invalid input data"}), 400

    try:
        # Convert values to float as necessary
        z = z_scores.get(confidence_level)
        e = float(margin_of_error_input) / 100  # Convert margin of error percentage to decimal
        p = float(population_proportion) / 100  # Convert percentage to decimal
        N = float(population_size)
    except ValueError:
        app.logger.error("Invalid number format in input data")  # Log any conversion errors
        return jsonify({"error": "Invalid number format in input data"}), 400

    # Validate the extracted values
    if not z or p < 0 or p > 1 or e <= 0 or N <= 0:
        app.logger.error("Invalid inputs or out-of-range values")  # Log error if values are invalid
        return jsonify({"error": "Invalid inputs or out-of-range values"}), 400

    # Calculate sample size using the formula
    n0 = (z * z * p * (1 - p)) / (e * e)
    n = n0

    # Adjust for finite population if necessary
    if N and N > 0:
        n = (N * n0) / (n0 + (N - 1))

    result = f"Required Sample Size: {math.ceil(n)}"  # Round up the result
    return jsonify({"sampleSizeResult": result})

# Run the Flask app
if __name__ == '__main__':
    app.run(debug=True)  # Enable debug mode for detailed error messages
