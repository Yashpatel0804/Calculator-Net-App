from flask import Flask, request, jsonify

app = Flask(__name__)

# Factorial function
def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

# API route to handle the permutation and combination calculation
@app.route('/api/perm-comb', methods=['POST'])
def perm_comb():
    data = request.get_json()
    n = data.get('n')
    r = data.get('r')
    
    if not n or not r or r > n or n < 0 or r < 0:
        return jsonify({'error': 'Invalid input: Ensure 0 <= r <= n and values are non-negative'}), 400

    # Calculate Permutation (nPr)
    permutation = factorial(n) / factorial(n - r)
    
    # Calculate Combination (nCr)
    combination = factorial(n) / (factorial(r) * factorial(n - r))

    return jsonify({
        'permutation': permutation,
        'combination': combination
    })

if __name__ == '__main__':
    app.run(debug=True)
    