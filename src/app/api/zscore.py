from flask import Flask, request, jsonify
import math

app = Flask(__name__)

def standard_normal_cdf(z):
    # Using the error function to calculate CDF
    return 0.5 * (1 + math.erf(z / math.sqrt(2)))

@app.route('/api/zscore', methods=['POST'])
def calculate_zscore():
    data = request.get_json()
    x = data.get('x')
    mu = data.get('mu')
    sigma = data.get('sigma')

    if None in (x, mu, sigma) or sigma == 0:
        return jsonify({'error': 'Invalid input'}), 400

    z = (x - mu) / sigma
    return jsonify({'z': round(z, 4)})

@app.route('/api/probabilities', methods=['POST'])
def probabilities_from_z():
    data = request.get_json()
    z = data.get('z')

    if z is None:
        return jsonify({'error': 'Invalid input'}), 400

    cdf = standard_normal_cdf(z)
    less_than_z = cdf
    greater_than_z = 1 - cdf
    between_0_z = abs(cdf - 0.5)1
    between_neg_z_z = 2 * between_0_z
    outside_neg_z_z = 1 - between_neg_z_z

    return jsonify({
        'lessThanZ': round(less_than_z, 5),
        'greaterThanZ': round(greater_than_z, 5),
        'between0andZ': round(between_0_z, 5),
        'betweenNegZandZ': round(between_neg_z_z, 5),
        'outsideNegZtoZ': round(outside_neg_z_z, 5),
    })

@app.route('/api/between', methods=['POST'])
def between_two_zs():
    data = request.get_json()
    z1 = data.get('z1')
    z2 = data.get('z2')

    if None in (z1, z2):
        return jsonify({'error': 'Invalid input'}), 400

    lower = min(z1, z2)
    upper = max(z1, z2)
    probability = standard_normal_cdf(upper) - standard_normal_cdf(lower)

    return jsonify({'betweenZ1Z2': round(probability, 5)})

if __name__ == '__main__':
    app.run(debug=True)
