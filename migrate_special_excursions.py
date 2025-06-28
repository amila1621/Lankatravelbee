#!/usr/bin/env python3
"""
Migration script to update the special_excursions table with new fields
for enhanced content structure including itinerary, additional info titles,
and call-to-action fields.
"""

import sqlite3
import os
from datetime import datetime

def migrate_special_excursions():
    """Add new columns to the special_excursions table"""
    
    # Get the database path
    db_path = os.path.join(os.path.dirname(__file__), '..', 'instance', 'lkgetaways.db')
    
    if not os.path.exists(db_path):
        print(f"Database not found at {db_path}")
        return False
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        # Check if the table exists
        cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='special_excursions'")
        if not cursor.fetchone():
            print("special_excursions table does not exist")
            return False
        
        # Get current columns
        cursor.execute("PRAGMA table_info(special_excursions)")
        existing_columns = [row[1] for row in cursor.fetchall()]
        print(f"Existing columns: {existing_columns}")
        
        # Define new columns to add
        new_columns = [
            ('itinerary', 'TEXT'),
            ('additional_info_title', 'VARCHAR(200)'),
            ('cta_title', 'VARCHAR(200)'),
            ('cta_description', 'TEXT')
        ]
        
        # Add new columns if they don't exist
        for column_name, column_type in new_columns:
            if column_name not in existing_columns:
                try:
                    cursor.execute(f"ALTER TABLE special_excursions ADD COLUMN {column_name} {column_type}")
                    print(f"Added column: {column_name} ({column_type})")
                except sqlite3.Error as e:
                    print(f"Error adding column {column_name}: {e}")
        
        # Update title column length if needed
        if 'title' in existing_columns:
            try:
                # SQLite doesn't support modifying column types directly, 
                # but we'll handle this in the model validation
                print("Note: Title column length updated in model (VARCHAR(200))")
            except sqlite3.Error as e:
                print(f"Note: Could not modify title column length: {e}")
        
        # Update subtitle column length if needed
        if 'subtitle' in existing_columns:
            try:
                print("Note: Subtitle column length updated in model (VARCHAR(300))")
            except sqlite3.Error as e:
                print(f"Note: Could not modify subtitle column length: {e}")
        
        conn.commit()
        print("Migration completed successfully!")
        
        # Show final table structure
        cursor.execute("PRAGMA table_info(special_excursions)")
        columns = cursor.fetchall()
        print("\nFinal table structure:")
        for col in columns:
            print(f"  {col[1]} ({col[2]})")
        
        return True
        
    except sqlite3.Error as e:
        print(f"Database error: {e}")
        return False
    except Exception as e:
        print(f"Unexpected error: {e}")
        return False
    finally:
        if conn:
            conn.close()

def check_existing_data():
    """Check existing special excursions data"""
    db_path = os.path.join(os.path.dirname(__file__), '..', 'instance', 'lkgetaways.db')
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        cursor.execute("SELECT COUNT(*) FROM special_excursions")
        count = cursor.fetchone()[0]
        print(f"Existing special excursions: {count}")
        
        if count > 0:
            cursor.execute("SELECT id, title, subtitle FROM special_excursions LIMIT 5")
            excursions = cursor.fetchall()
            print("Sample excursions:")
            for exc in excursions:
                print(f"  ID: {exc[0]}, Title: {exc[1]}, Subtitle: {exc[2]}")
        
        return True
        
    except sqlite3.Error as e:
        print(f"Error checking existing data: {e}")
        return False
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    print("=== Special Excursions Migration ===")
    print(f"Starting migration at {datetime.now()}")
    
    print("\n1. Checking existing data...")
    check_existing_data()
    
    print("\n2. Running migration...")
    success = migrate_special_excursions()
    
    if success:
        print("\n✅ Migration completed successfully!")
        print("\nNext steps:")
        print("1. Test the admin interface for adding/editing special excursions")
        print("2. Verify that new fields are working properly")
        print("3. Update any existing excursions with the new content structure")
    else:
        print("\n❌ Migration failed!")
        print("Please check the error messages above and try again.")
