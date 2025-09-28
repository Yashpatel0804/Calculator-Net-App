from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains

@app.route('/slope-distance', methods=['POST'])
def slope_distance():
    data = request.get_json()
    x1 = float(data.get('x1'))
    y1 = float(data.get('y1'))
    x2 = float(data.get('x2'))
    y2 = float(data.get('y2'))

    dx = x2 - x1
    dy = y2 - y1

    if dx == 0:
        slope = 'undefined'
        line_eq = f"x = {x1}"
    else:
        slope_val = dy / dx
        slope = round(slope_val, 4)
        intercept = y1 - slope_val * x1
        line_eq = f"y = {slope}x + {round(intercept, 6)}"

    distance = round((dx ** 2 + dy ** 2) ** 0.5, 6)

    return jsonify({
        'slope': slope,
        'distance': distance,
        'lineEq': line_eq
    })


@app.route('/point-slope-distance', methods=['POST'])
def point_slope_distance():
    data = request.get_json()
    x1 = float(data.get('x1'))
    y1 = float(data.get('y1'))
    distance = float(data.get('distance'))
    slope = data.get('slope')
    angle = data.get('angle')

    m = None
    if slope is not None and slope != '':
        m = float(slope)
    elif angle is not None and angle != '':
        m = float(angle)
        # Convert angle degrees to slope
        import math
        m = math.tan(math.radians(m))
    else:
        return jsonify({'error': 'Either slope or angle must be provided'}), 400

    import math
    dx = distance / (math.sqrt(1 + m ** 2))
    dy = m * dx

    x2 = x1 + dx
    y2 = y1 + dy

    line_theta = math.degrees(math.atan(m))
    intercept = y1 - m * x1

    y_int = round(intercept, 6)
    try:
        x_int = round(-intercept / m, 6)
    except ZeroDivisionError:
        x_int = None  # Vertical line

    line_eq = f"y = {round(m,4)}x + {y_int}"

    return jsonify({
        'x2': round(x2, 6),
        'y2': round(y2, 6),
        'dx': round(dx, 6),
        'dy': round(dy, 6),
        'theta': round(line_theta, 6),
        'lineEq': line_eq,
        'yIntercept': y_int,
        'xIntercept': x_int
    })


if __name__ == '__main__':
    app.run(port=5000)
