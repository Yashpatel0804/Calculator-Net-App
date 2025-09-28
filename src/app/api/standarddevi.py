from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

@app.route('/calculate-stddev', methods=['POST'])
def calculate_stddev():
    data = request.get_json()
    numbers_str = data.get('numbers', '')
    method = data.get('method', 'population')

    try:
        # Parse input numbers
        numbers = [float(x.strip()) for x in numbers_str.split(',') if x.strip() != '']
        
        if not numbers:
            return jsonify({'error': 'No valid numbers provided.'}), 400

        mean = sum(numbers) / len(numbers)

        if method == 'population':
            variance = sum((x - mean) ** 2 for x in numbers) / len(numbers)
        elif method == 'sample':
            if len(numbers) < 2:
                return jsonify({'error': 'Sample size must be at least 2.'}), 400
            variance = sum((x - mean) ** 2 for x in numbers) / (len(numbers) - 1)
        else:
            return jsonify({'error': 'Invalid method'}), 400

        stddev = round(math.sqrt(variance), 4)

        return jsonify({
            'standardDeviation': stddev,
            'method': method,
            'count': len(numbers)
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500
    

if __name__ == '__main__':
    app.run(debug=True)
