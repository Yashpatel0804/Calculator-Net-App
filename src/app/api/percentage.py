from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from frontend

@app.route('/api/percentage', methods=['POST'])
def calculate_percentage():
    try:
        data = request.get_json()
        number = float(data.get('number', 0))
        percentage = float(data.get('percentage', 0))

        result = (number * percentage) / 100
        return jsonify({
            'result': round(result, 2),
            'decimal': round(result / 100, 4)
        })
    except (ValueError, TypeError):
        return jsonify({'error': 'Invalid input.'}), 400

def main():
    print("Starting Percentage API...")
    app.run(debug=True, port=5006)  # Running on a different port

if __name__ == '__main__':
    main()
