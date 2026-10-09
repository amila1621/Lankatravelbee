from flask import Blueprint, make_response, send_file, send_from_directory, jsonify, request
from flask import current_app
from app.models import Tour, Blog, TourParentCategory, TourSubCategory
from urllib.parse import urljoin
from datetime import datetime, timedelta
import xml.etree.ElementTree as ET
from xml.dom import minidom
from app import db
from sqlalchemy import func, or_
import os
from flask_wtf.csrf import generate_csrf

main = Blueprint('main', __name__)

# Serve static files from dist directory for the React app
@main.route('/')
def serve_dist_index():
    dist_dir = os.path.join(current_app.root_path, '..', 'dist')
    index_file = os.path.join(dist_dir, 'index.html')
    
    # Check if the index.html file exists
    if os.path.exists(index_file):
        return send_from_directory(dist_dir, 'index.html')
    else:
        # Fallback to a simple message if no frontend is built
        return '<h1>Welcome to Lanka Travel Bee</h1><p>Admin panel is available at <a href="/admin">/admin</a></p>'

# Serve other static files from dist
@main.route('/<path:path>')
def serve_dist_files(path):
    dist_dir = os.path.join(current_app.root_path, '..', 'dist')
    
    # Skip admin routes - they should be handled by admin blueprint
    if path.startswith('admin'):
        from flask import abort
        abort(404)
    
    # First check if the path exists in dist
    if os.path.exists(os.path.join(dist_dir, path)):
        return send_from_directory(dist_dir, path)
    
    # If index.html exists, use it for React routing
    index_file = os.path.join(dist_dir, 'index.html')
    if os.path.exists(index_file):
        return send_from_directory(dist_dir, 'index.html')
    else:
        # Fallback for missing frontend
        from flask import abort
        abort(404)

def get_popular_tours():
    return Tour.query.order_by(Tour.views.desc()).limit(10).all()

@main.route('/sitemap.xml')
def sitemap():
    try:
        """Generate sitemap.xml. Makes a list of urls and date modified."""
        pages = []
        ten_days_ago = datetime.now() - timedelta(days=10)
        
        # Static routes - only include API routes
        for rule in current_app.url_map.iter_rules():
            if "GET" in rule.methods and len(rule.arguments) == 0:
                # Exclude admin routes, static routes, and API routes (as they're not for direct web access)
                if not rule.rule.startswith('/admin') and not rule.rule.startswith('/static'):
                    pages.append([rule.rule, ten_days_ago])

        # Dynamic routes - get data for sitemap
        tours = Tour.query.all()
        blogs = Blog.query.all()
        tour_categories = TourParentCategory.query.all()

        # Build the base URL
        base_url = request.url_root.rstrip('/')

        # Add important frontend routes to sitemap (adjust these according to your React app's routes)
        pages.append([f"{base_url}/", ten_days_ago])
        pages.append([f"{base_url}/car-rentals", ten_days_ago])
        pages.append([f"{base_url}/about", ten_days_ago])
        pages.append([f"{base_url}/contact", ten_days_ago])
        pages.append([f"{base_url}/blog", ten_days_ago])

        # Tour category pages
        for category in tour_categories:
            url = f"{base_url}/tour-packages/{category.slug}"
            pages.append([url, ten_days_ago])

        # Tour pages
        for tour in tours:
            url = f"{base_url}/tour/{tour.slug}"
            pages.append([url, ten_days_ago])

        # Blog pages
        for blog in blogs:
            url = f"{base_url}/blog/{blog.slug}"
            pages.append([url, ten_days_ago])

        # Generate XML sitemap
        urlset = ET.Element("urlset")
        urlset.set("xmlns", "http://www.sitemaps.org/schemas/sitemap/0.9")

        for url, date in pages:
            url_elem = ET.SubElement(urlset, "url")
            loc = ET.SubElement(url_elem, "loc")
            loc.text = url
            lastmod = ET.SubElement(url_elem, "lastmod")
            lastmod.text = date.strftime("%Y-%m-%d")

        xml_content = minidom.parseString(ET.tostring(urlset)).toprettyxml(indent="  ")
        
        response = make_response(xml_content)
        response.headers["Content-Type"] = "application/xml"    

        return response
    except Exception as e:
        current_app.logger.error(f"Error generating sitemap: {str(e)}")
        return "An error occurred while generating the sitemap", 500

# Service Worker for Progressive Web App functionality
@main.route('/service-worker.js')
def service_worker():
    # Get the path to your service-worker.js file
    sw_path = os.path.join(current_app.root_path, 'static', 'js', 'service-worker.js')
    
    # Create response with the file
    response = make_response(send_file(sw_path))
    
    # Set correct headers
    response.headers['Content-Type'] = 'application/javascript'
    response.headers['Service-Worker-Allowed'] = '/'
    response.headers['Cache-Control'] = 'no-cache'
    
    # Set CORS headers if needed
    response.headers['Access-Control-Allow-Origin'] = '*'
    
    return response

# Route for offline page
@main.route('/offline.html')
def offline():
    return send_file('templates/offline.html')

# Error handlers
@main.errorhandler(404)
def page_not_found(e):
    # For API requests, return JSON response
    if request.path.startswith('/api/'):
        return jsonify(error="Not found", message=str(e)), 404
    
    # For other requests, serve the React app's index.html if it exists
    dist_dir = os.path.join(current_app.root_path, '..', 'dist')
    index_file = os.path.join(dist_dir, 'index.html')
    
    if os.path.exists(index_file):
        return send_from_directory(dist_dir, 'index.html')
    else:
        # Fallback to simple 404 page
        return '<h1>404 - Page Not Found</h1><p><a href="/admin">Go to Admin Panel</a></p>', 404

@main.errorhandler(500)
def server_error(e):
    # For API requests, return JSON response
    if request.path.startswith('/api/'):
        return jsonify(error="Server error", message=str(e)), 500
    
    # For other requests, serve a suitable error page
    dist_dir = os.path.join(current_app.root_path, '..', 'dist')
    index_file = os.path.join(dist_dir, 'index.html')
    
    if os.path.exists(index_file):
        return send_from_directory(dist_dir, 'index.html')
    else:
        # Fallback to simple error page
        return '<h1>500 - Server Error</h1><p><a href="/admin">Go to Admin Panel</a></p>', 500

@main.route('/get-csrf-token')
def get_csrf_token():
    """Generate and return a CSRF token for the frontend"""
    token = generate_csrf()
    return jsonify({'csrf_token': token})