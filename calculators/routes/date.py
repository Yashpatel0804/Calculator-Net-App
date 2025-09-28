# routes/date.py

from flask import Blueprint, request, jsonify
from datetime import datetime, timedelta
from dateutil.relativedelta import relativedelta

date_calculator_bp = Blueprint('date_calculator', __name__)

def parse_date(date_str):
    return datetime.strptime(date_str, "%Y-%m-%d")

def is_weekend(date):
    return date.weekday() >= 5  # Saturday (5), Sunday (6)

@date_calculator_bp.route("/calculate-date-diff", methods=["POST"])
def calculate_date_diff():
    data = request.get_json()

    try:
        start_date = parse_date(data["startDate"])
        end_date = parse_date(data["endDate"])
        include_end_day = data.get("includeEndDay", False)
        business_days_only = data.get("calculateBusinessDays", False)

        if include_end_day:
            end_date += timedelta(days=1)

        total_days = (end_date - start_date).days

        if business_days_only:
            current = start_date
            business_days = 0
            while current < end_date:
                if not is_weekend(current):
                    business_days += 1
                current += timedelta(days=1)
            total_days = business_days

        diff = relativedelta(end_date, start_date)
        years = diff.years
        months = diff.months
        days_remaining = diff.days

        weeks = days_remaining // 7
        days = days_remaining % 7

        return jsonify({
            "years": years,
            "months": months,
            "weeks": weeks,
            "days": days,
            "totalDays": total_days
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400

@date_calculator_bp.route("/calculate-future-date", methods=["POST"])
def calculate_future_date():
    data = request.get_json()

    try:
        start_date = parse_date(data["startDate"])
        years = int(data.get("yearsToAdd", 0))
        months = int(data.get("monthsToAdd", 0))
        weeks = int(data.get("weeksToAdd", 0))
        days = int(data.get("daysToAdd", 0))

        result_date = start_date + relativedelta(years=years, months=months)
        result_date += timedelta(weeks=weeks, days=days)

        return jsonify({
            "futureDate": result_date.strftime("%Y-%m-%d")
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 400
