from flask import Blueprint, request, jsonify
import math

circle_blueprint = Blueprint('circle', __name__)

@circle_blueprint.route('/api/circle', methods=['POST'])
def circle():
    data = request.get_json()
    
    radius = data.get('radius')
    diameter = data.get('diameter')
    circumference = data.get('circumference')
    area = data.get('area')

    result = {}

    try:
        if radius is not None:
            r = float(radius)
            result['diameter'] = round(2 * r, 2)
            result['circumference'] = round(2 * math.pi * r, 2)
            result['area'] = round(math.pi * r * r, 2)

        elif diameter is not None:
            d = float(diameter)
            r = d / 2
            result['radius'] = round(r, 2)
            result['circumference'] = round(math.pi * d, 2)
            result['area'] = round(math.pi * r * r, 2)

        elif circumference is not None:
            c = float(circumference)
            r = c / (2 * math.pi)
            result['radius'] = round(r, 2)
            result['diameter'] = round(2 * r, 2)
            result['area'] = round(math.pi * r * r, 2)

        elif area is not None:
            a = float(area)
            r = math.sqrt(a / math.pi)
            result['radius'] = round(r, 2)
            result['diameter'] = round(2 * r, 2)
            result['circumference'] = round(2 * math.pi * r, 2)

        else:
            return jsonify({'error': 'Please provide at least one of the values (radius, diameter, circumference, area).'}), 400

        return jsonify(result)

    except ValueError:
        return jsonify({'error': 'Invalid input. Use only numeric values.'}), 400
    except Exception as e:
        return jsonify({'error': str(e)}), 500
