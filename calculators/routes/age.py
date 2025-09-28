# routes/age.py

from flask import Blueprint, request, jsonify
from datetime import datetime

age_bp = Blueprint('age', __name__)

@age_bp.route('/age', methods=['POST'])
def calculate_age():
    data = request.get_json()

    if not data or 'birthDate' not in data:
        return jsonify({"error": "Missing birthDate"}), 400

    try:
        birth_date = datetime.strptime(data['birthDate'], "%Y-%m-%d")
        today = datetime.today()

        if birth_date > today:
            return jsonify({"error": "Birth date cannot be in the future"}), 400

        delta = today - birth_date
        total_days = delta.days

        years = int(total_days // 365.25)
        remaining_days = total_days - int(years * 365.25)
        months = int(remaining_days // 30.4375)
        days = int(remaining_days - months * 30.4375)

        return jsonify({
            "years": years,
            "months": months,
            "days": days,
            "totalDays": total_days
        }), 200

    except ValueError:
        return jsonify({"error": "Invalid date format"}), 400
