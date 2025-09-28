# routes/__init__.py

# Import all route files here (we’ll add them as you go)
from .age import age_bp
from .amortization import amortization_bp
from routes.date import date_calculator_bp
from .basic import basic_blueprint
from .annuity import annuity_blueprint
from .brasize import brasize_blueprint
from .hourcalc import hourcalc_blueprint
from .circle import circle_blueprint
from .pythagorean import pythagorean_blueprint
from routes.triangle import triangle_blueprint
from routes.righttri import righttri_blueprint




def register_blueprints(app):
    app.register_blueprint(age_bp)
    app.register_blueprint(amortization_bp)
    app.register_blueprint(date_calculator_bp)
    app.register_blueprint(basic_blueprint)
    app.register_blueprint(annuity_blueprint)
    app.register_blueprint(brasize_blueprint)
    app.register_blueprint(hourcalc_blueprint)
    app.register_blueprint(circle_blueprint)
    app.register_blueprint(pythagorean_blueprint)
    app.register_blueprint(triangle_blueprint)
    app.register_blueprint(righttri_blueprint)


