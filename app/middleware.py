from functools import wraps
from flask import request, make_response, current_app

class CORSMiddleware:
    def __init__(self, app=None):
        self.app = app
        if app is not None:
            self.init_app(app)

    def init_app(self, app):
        app.after_request(self.add_cors_headers)

    def add_cors_headers(self, response):
        response.headers.add('Access-Control-Allow-Origin', '*')
        response.headers.add('Access-Control-Allow-Headers', 
                            'Content-Type, Authorization, X-Requested-With')
        response.headers.add('Access-Control-Allow-Methods',
                           'GET, POST, PUT, DELETE, OPTIONS')
        return response
