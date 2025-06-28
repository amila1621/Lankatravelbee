#!/usr/bin/env python3
"""Check if any special excursions exist in the database"""

import sys
sys.path.append('/Users/amilasmac/Desktop/py-projects/BEEUPDATED/web01')

from app import create_app
from app.extensions import db
from app.models import SpecialExcursion

def check_special_excursions():
    """Check special excursions in database"""
    app = create_app()
    
    with app.app_context():
        try:
            excursions = SpecialExcursion.query.all()
            print(f"Total special excursions in database: {len(excursions)}")
            
            for excursion in excursions:
                print(f"- ID: {excursion.id}, Title: {excursion.title}, Slug: {excursion.slug}")
                
        except Exception as e:
            print(f"Error: {str(e)}")

if __name__ == "__main__":
    check_special_excursions()
