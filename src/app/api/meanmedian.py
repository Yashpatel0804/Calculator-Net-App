from flask import Flask, request, jsonify
from flask_cors import CORS
import math
from collections import Counter

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests

def calculate_mean(numbers):
    return round(sum(numbers) / len(numbers), 2)

def calculate_median(numbers):
    sorted_numbers = sorted(numbers)
    n = len(sorted_numbers)
    mid = n // 2
    if n % 2 == 0:
        return round((sorted_numbers[mid - 1] + sorted_numbers[mid]) / 2, 2)
    return sorted_numbers[mid]

def calculate_mode(numbers):
    freq = Counter(numbers)
    max_freq = max(freq.values())
    modes = [num for num, count in freq.items() if count == max_freq]
    return modes

def calculate_geometric_mean(numbers):
    product = 1
    for num in numbers:
        product *= num
    return round(math.pow(product, 1 / len(numbers)), 2)

@app.route('/api/stats', methods=['POST'])
def stats():
    try:
        data = request.get_json()
        raw_input = data.get('numbers', '')
        if not raw_input:
            return jsonify({"error": "No input provided"}), 400

        # Clean and convert input string to numbers
        numbers = [float(n.strip()) for n in raw_input.split(',') if n.strip() != '']
        if not numbers:
            return jsonify({"error": "No valid numbers found"}), 400

        stats = {
            "mean": calculate_mean(numbers),
            "median": calculate_median(numbers),
            "mode": ', '.join(map(str, calculate_mode(numbers))),
            "range": round(max(numbers) - min(numbers), 2),
            "geometricMean": calculate_geometric_mean(numbers),
            "largest": max(numbers),
            "smallest": min(numbers),
            "sum": round(sum(numbers), 2),
            "count": len(numbers),
            "sortedDataSet": ', '.join(map(str, sorted(numbers)))
        }

        return jsonify(stats)
    
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
