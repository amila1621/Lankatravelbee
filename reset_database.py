#!/usr/bin/env python
"""
Script to clean/reset the database by dropping all tables and recreating them.
"""

from app import create_app
from app.extensions import db
import os

def reset_database():
    print("Creating application...")
    app = create_app()
    
    print("Entering application context...")
    with app.app_context():
        print("Dropping all tables...")
        db.drop_all()
        print("All tables dropped successfully!")
        
        print("Creating all tables...")
        db.create_all()
        print("All tables recreated successfully!")
        
        # Check if there are any tables in the database
        inspector = db.inspect(db.engine)
        tables = inspector.get_table_names()
        print(f"Tables in database after reset: {tables}")
        
        print("\nDatabase reset completed successfully!")

if __name__ == "__main__":
    reset_database()