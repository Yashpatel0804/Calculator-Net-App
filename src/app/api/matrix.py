from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow CORS for all origins

@app.route('/api/matrix', methods=['POST'])
def matrix_operation():
    data = request.get_json()
    matrix_a = data.get('matrixA', [])
    matrix_b = data.get('matrixB', [])
    operation = data.get('operation', '')

    if not matrix_a or not matrix_b or len(matrix_a) != 4 or len(matrix_b) != 4:
        return jsonify({"error": "Both matrices must be 4x4."}), 400

    try:
        result = [[0 for _ in range(4)] for _ in range(4)]

        if operation == 'add':
            for i in range(4):
                for j in range(4):
                    result[i][j] = matrix_a[i][j] + matrix_b[i][j]

        elif operation == 'sub':
            for i in range(4):
                for j in range(4):
                    result[i][j] = matrix_a[i][j] - matrix_b[i][j]

        elif operation == 'mul':
            for i in range(4):
                for j in range(4):
                    result[i][j] = sum(matrix_a[i][k] * matrix_b[k][j] for k in range(4))

        elif operation == 'div':
            for i in range(4):
                for j in range(4):
                    b_val = matrix_b[i][j]
                    result[i][j] = matrix_a[i][j] / b_val if b_val != 0 else 0

        else:
            return jsonify({"error": "Invalid operation"}), 400

        return jsonify({"result": result})

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)
