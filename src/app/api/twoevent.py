from flask import Flask, request, jsonify
import math

app = Flask(__name__)

# Function to calculate basic probability
def calculate_basic_probability(pa, pb):
    intersection = pa * pb
    union = pa + pb - intersection
    only_a = pa - intersection
    only_b = pb - intersection
    neither = 1 - union
    not_a = 1 - pa
    not_b = 1 - pb
    return {
        "intersection": intersection,
        "union": union,
        "onlyA": only_a,
        "onlyB": only_b,
        "neither": neither,
        "notA": not_a,
        "notB": not_b
    }

# Function to calculate advanced probability
def calculate_advanced_probability(pa, pa_and_b):
    pb = pa_and_b / pa
    pa_not = 1 - pa
    pb_not = 1 - pb
    pa_or_b = pa + pb - pa_and_b
    pa_xor_b = pa + pb - 2 * pa_and_b
    neither = 1 - pa_or_b
    return {
        "pb": round(pb, 4),
        "paNot": round(pa_not, 4),
        "pbNot": round(pb_not, 4),
        "paOrB": round(pa_or_b, 4),
        "paXorB": round(pa_xor_b, 4),
        "neither": round(neither, 4)
    }

# Function to calculate probability of a series of independent events
def calculate_events_probability(p_a, p_b, r_a, r_b):
    pa_r = math.pow(p_a, r_a)
    pa_not_r = math.pow(1 - p_a, r_a)
    pa_at_least_once = 1 - pa_not_r

    pb_r = math.pow(p_b, r_b)
    pb_not_r = math.pow(1 - p_b, r_b)
    pb_at_least_once = 1 - pb_not_r

    both = pa_at_least_once * pb_at_least_once
    neither = pa_not_r * pb_not_r
    a_not_b = pa_at_least_once * pb_not_r
    b_not_a = pa_not_r * pb_at_least_once

    return {
        "pa_r": pa_r,
        "pa_not_r": pa_not_r,
        "pa_at_least_once": pa_at_least_once,
        "pb_r": pb_r,
        "pb_not_r": pb_not_r,
        "pb_at_least_once": pb_at_least_once,
        "both": both,
        "neither": neither,
        "a_not_b": a_not_b,
        "b_not_a": b_not_a
    }

# Function to calculate Normal Distribution probabilities
def erf(x):
    sign = -1 if x < 0 else 1
    x = abs(x)
    a1 = 0.254829592
    a2 = -0.284496736
    a3 = 1.421413741
    a4 = -1.453152027
    a5 = 1.061405429
    p = 0.3275911
    t = 1 / (1 + p * x)
    y = 1 - (((a5 * t + a4) * t + a3) * t + a2) * t * math.exp(-x * x)
    return sign * y

def normal_cdf(x, mean, std_dev):
    return 0.5 * (1 + erf((x - mean) / (math.sqrt(2) * std_dev)))

@app.route('/calculate_basic_probability', methods=['POST'])
def basic_probability():
    data = request.get_json()
    pa = data['pa']
    pb = data['pb']
    if not (0 <= pa <= 1 and 0 <= pb <= 1):
        return jsonify({"error": "Probabilities should be between 0 and 1"}), 400

    result = calculate_basic_probability(pa, pb)
    return jsonify(result)

@app.route('/calculate_advanced_probability', methods=['POST'])
def advanced_probability():
    data = request.get_json()
    pa = data['pa']
    pa_and_b = data['paAndB']
    if not (0 <= pa <= 1 and 0 <= pa_and_b <= 1):
        return jsonify({"error": "Probabilities should be between 0 and 1"}), 400

    result = calculate_advanced_probability(pa, pa_and_b)
    return jsonify(result)

@app.route('/calculate_events_probability', methods=['POST'])
def events_probability():
    data = request.get_json()
    p_a = data['pA']
    p_b = data['pB']
    r_a = data['rA']
    r_b = data['rB']
    
    if not (0 <= p_a <= 1 and 0 <= p_b <= 1):
        return jsonify({"error": "Probabilities should be between 0 and 1"}), 400

    result = calculate_events_probability(p_a, p_b, r_a, r_b)
    return jsonify(result)

@app.route('/calculate_normal_distribution', methods=['POST'])
def normal_distribution():
    data = request.get_json()
    mean = data['mean']
    std_dev = data['stdDev']
    left = data['left']
    right = data['right']

    left_p = normal_cdf(left, mean, std_dev)
    right_p = normal_cdf(right, mean, std_dev)
    between = right_p - left_p
    below_left = left_p
    above_right = 1 - right_p
    outside = below_left + above_right

    return jsonify({
        "between": round(between, 5),
        "belowLeft": round(below_left, 5),
        "aboveRight": round(above_right, 5),
        "outside": round(outside, 5)
    })

if __name__ == '__main__':
    app.run(debug=True)
