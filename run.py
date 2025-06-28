from app import create_app
import os

# Check if dist directory exists, create it if not
dist_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dist')
if not os.path.exists(dist_dir):
    os.makedirs(dist_dir)
    print(f"Created missing directory: {dist_dir}")

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, port=5001)  # Changed port to 5001

