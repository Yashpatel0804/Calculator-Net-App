from flask import Flask, request, jsonify
from flask_cors import CORS
import math

app = Flask(__name__)
CORS(app)

@app.route('/statistics-calculate', methods=['POST'])
def calculate_statistics():
    data = request.get_json()
    input_str = data.get('numbers', '')
    
    try:
        numbers = [float(x.strip()) for x in input_str.split(',') if x.strip()]
    except ValueError:
        return jsonify({'error': 'Invalid input'}), 400

    if not numbers:
        return jsonify({'error': 'No valid numbers provided'}), 400

    n = len(numbers)
    sorted_nums = sorted(numbers)
    total_sum = sum(numbers)
    mean = total_sum / n

    if n % 2 == 0:
        median = (sorted_nums[n//2 - 1] + sorted_nums[n//2]) / 2
    else:
        median = sorted_nums[n//2]

    mode_map = {}
    mode = None
    max_count = 0
    for num in numbers:
        mode_map[num] = mode_map.get(num, 0) + 1
        if mode_map[num] > max_count:
            max_count = mode_map[num]
            mode = num

    smallest = min(numbers)
    largest = max(numbers)
    range_ = largest - smallest

    try:
        geometric_mean = math.pow(math.prod(numbers), 1 / n)
    except ValueError:
        geometric_mean = None

    variance = sum((x - mean) ** 2 for x in numbers) / n
    std_dev = math.sqrt(variance)
    sample_variance = sum((x - mean) ** 2 for x in numbers) / (n - 1) if n > 1 else None
    sample_std_dev = math.sqrt(sample_variance) if sample_variance is not None else None

    result = {
        'count': n,
        'sum': total_sum,
        'mean': mean,
        'median': median,
        'mode': f"{mode}, appeared {max_count} times",
        'smallest': smallest,
        'largest': largest,
        'range': range_,
        'geometricMean': geometric_mean,
        'variance': variance,
        'stdDev': std_dev,
        'sampleVariance': sample_variance,
        'sampleStdDev': sample_std_dev,
        'sorted': sorted_nums
    }

    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
