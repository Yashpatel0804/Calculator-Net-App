from flask import Blueprint, request, jsonify
import math

righttri_blueprint = Blueprint('righttri', __name__)

@righttri_blueprint.route('/api/triangle-calculate', methods=['POST'])
def calculate_right_triangle():
    data = request.get_json()

    try:
        a = float(data.get("a", 0))
        c = float(data.get("c", 0))
    except (ValueError, TypeError):
        return jsonify({"error": "Invalid input. 'a' and 'c' must be numbers."}), 400

    if c <= a or a <= 0 or c <= 0:
        return jsonify({"error": "Invalid values. Ensure that 0 < a < c."}), 400

    try:
        b = math.sqrt(c**2 - a**2)
        alpha_rad = math.asin(a / c)
        beta_rad = math.acos(a / c)
        alpha_deg = alpha_rad * (180 / math.pi)
        beta_deg = beta_rad * (180 / math.pi)
        h = (a * b) / c
        area = 0.5 * a * b
        perimeter = a + b + c
        inradius = area / (0.5 * perimeter)
        circumradius = c / 2

        return jsonify({
            "b": round(b, 2),
            "alpha": f"{round(alpha_deg, 2)}°",
            "beta": f"{round(beta_deg, 2)}°",
            "h": round(h, 2),
            "area": round(area, 2),
            "perimeter": round(perimeter, 2),
            "inradius": round(inradius, 2),
            "circumradius": round(circumradius, 2)
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 400
