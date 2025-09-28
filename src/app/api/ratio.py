from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains

@app.route('/api/ratio-x', methods=['POST'])
def calculate_ratio_x():
    data = request.get_json()
    a = data.get('a')
    b = data.get('b')
    c = data.get('c')

    try:
        a = float(a)
        b = float(b)
        c = float(c)
        x = (b * c) / a
        return jsonify({'x': round(x, 4)})
    except (ValueError, ZeroDivisionError):
        return jsonify({'error': 'Invalid input'}), 400

@app.route('/api/scale-ratio', methods=['POST'])
def scale_ratio():
    data = request.get_json()
    width = data.get('width')
    height = data.get('height')
    scale_factor = float(data.get('scale_factor'))
    scale_type = data.get('scale_type')

    try:
        width = float(width)
        height = float(height)

        if scale_type == 'shrink':
            new_width = width / scale_factor
            new_height = height / scale_factor
        else:
            new_width = width * scale_factor
            new_height = height * scale_factor

        return jsonify({
            'new_width': round(new_width, 2),
            'new_height': round(new_height, 2)
        })
    except (ValueError, ZeroDivisionError):
        return jsonify({'error': 'Invalid input'}), 400

if __name__ == '__main__':
    app.run(debug=True)
