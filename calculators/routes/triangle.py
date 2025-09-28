from flask import Blueprint, request, jsonify
import math

triangle_blueprint = Blueprint('triangle_blueprint', __name__)

@triangle_blueprint.route('/api/triangle-calculate', methods=['POST'])
def triangle_calculate():
    try:
        data = request.get_json()

        angleC = float(data.get('angleC', 60))
        sideA = float(data.get('sideA', 1))
        sideB = float(data.get('sideB', 1))
        angleA = data.get('angleA')
        angleB = data.get('angleB')
        angleUnit = data.get('angleUnit', 'degree')

        angleA = float(angleA) if angleA not in [None, ''] else None
        angleB = float(angleB) if angleB not in [None, ''] else None
        C = angleC
        totalAngles = 180

        if angleA is None and angleB is not None:
            angleA = totalAngles - C - angleB
        elif angleB is None and angleA is not None:
            angleB = totalAngles - C - angleA

        angleCRadians = math.radians(C) if angleUnit == 'degree' else C

        c = math.sqrt(sideA**2 + sideB**2 - 2 * sideA * sideB * math.cos(angleCRadians))

        perimeter = sideA + sideB + c
        s = perimeter / 2
        area = math.sqrt(s * (s - sideA) * (s - sideB) * (s - c))
        height = (2 * area) / sideA if sideA else 0
        inradius = area / s if s else 0
        circumradius = (sideA * sideB * c) / (4 * area) if area else 0

        Ax, Ay = 0, 0
        Bx, By = sideA, 0
        Cx = sideB * math.cos(angleCRadians)
        Cy = sideB * math.sin(angleCRadians)

        result_string = f"""
Angles:
  ∠A = {angleA:.2f}°
  ∠B = {angleB:.2f}°
  ∠C = {C:.2f}°

Sides:
  a = {sideA}
  b = {sideB}
  c = {c:.2f}

Properties:
  Area = {area:.5f}
  Perimeter = {perimeter:.2f}
  Semiperimeter = {s:.2f}
  Height (from A) = {height:.5f}
  Inradius = {inradius:.5f}
  Circumradius = {circumradius:.5f}

Vertices:
  A = [{Ax}, {Ay}]
  B = [{Bx}, {By}]
  C = [{Cx:.2f}, {Cy:.2f}]
""".strip()

        return jsonify({"result": result_string})

    except Exception as e:
        return jsonify({"error": str(e)}), 400
