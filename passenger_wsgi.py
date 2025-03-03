import os
import sys

# Add the current directory to the Python path
sys.path.insert(0, os.path.dirname(__file__))

# Import the create_app function
from app import create_app

# Create the application instance
application = create_app()