from app import create_app, db
from app.models import SpecialExcursion

def add_special_excursions_table():
    app = create_app()
    with app.app_context():
        try:
            # Create all tables (this will create only missing tables)
            db.create_all()
            print("Special excursions table has been created successfully.")
        except Exception as e:
            print(f"Error creating table: {e}")
            # Alternative approach using raw SQL
            try:
                sql = """
                CREATE TABLE IF NOT EXISTS special_excursions (
                    id SERIAL PRIMARY KEY,
                    title VARCHAR(100) NOT NULL,
                    subtitle VARCHAR(200),
                    description TEXT,
                    image VARCHAR(255),
                    price REAL,
                    duration VARCHAR(50),
                    max_participants INTEGER,
                    location VARCHAR(100),
                    meeting_point VARCHAR(100),
                    inclusions TEXT,
                    exclusions TEXT,
                    additional_info TEXT,
                    slug VARCHAR(200) NOT NULL UNIQUE,
                    is_active BOOLEAN DEFAULT TRUE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    tour_id INTEGER,
                    CONSTRAINT fk_special_excursions_tour_id 
                        FOREIGN KEY (tour_id) REFERENCES tour(id) ON DELETE SET NULL
                );
                """
                db.engine.execute(sql)
                print("Special excursions table created using raw SQL.")
            except Exception as sql_error:
                print(f"Error with raw SQL: {sql_error}")

if __name__ == '__main__':
    add_special_excursions_table()
