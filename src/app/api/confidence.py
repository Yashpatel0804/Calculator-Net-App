from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

Z_SCORES = {
    90: 1.645,
    95: 1.96,
    99: 2.576,
}

@app.route('/api/confidence-interval', methods=['POST'])
def calculate_confidence_interval():
    data = request.json

    try:
        sample_size = int(data.get('sampleSize'))
        sample_mean = float(data.get('sampleMean'))
        standard_deviation = float(data.get('standardDeviation'))
        confidence_level = int(data.get('confidenceLevel'))

        if sample_size <= 0 or confidence_level not in Z_SCORES:
            return jsonify({'error': 'Invalid input values'}), 400

        z = Z_SCORES[confidence_level]
        margin_of_error = z * (standard_deviation / math.sqrt(sample_size))
        lower = sample_mean - margin_of_error
        upper = sample_mean + margin_of_error
        percent_error = (margin_of_error / sample_mean) * 100

        return jsonify({
            'lower': round(lower, 3),
            'upper': round(upper, 3),
            'marginOfError': round(margin_of_error, 3),
            'percentError': round(percent_error, 1)
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
