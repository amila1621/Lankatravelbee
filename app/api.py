import logging

# Configure logging at the beginning of your file
logging.basicConfig(
    level=logging.DEBUG, 
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

from flask import Blueprint, jsonify, request, current_app
from flask_wtf.csrf import CSRFProtect
from .models import Tour, Car, Blog, TourSubCategory, TourParentCategory, PodiRideBooking, SpecialExcursion
from .extensions import db
# Use Flask-Mail instead of raw smtplib
from flask_mail import Mail, Message
import os
from datetime import datetime

api = Blueprint('api', __name__, url_prefix='/api')

# Ensure all API routes are exempted from CSRF
@api.before_request
def csrf_exempt_api():
    if hasattr(current_app.extensions.get('csrf', None), 'exempt'):
        view_func = current_app.view_functions.get(request.endpoint)
        if view_func:
            view_func = current_app.extensions['csrf'].exempt(view_func)
    
    # Log all API requests with detailed information
    logger.debug(f"API Request: {request.method} {request.path}")
    logger.debug(f"Headers: {dict(request.headers)}")
    if request.is_json:
        logger.debug(f"JSON Data: {request.json}")
    elif request.form:
        logger.debug(f"Form Data: {dict(request.form)}")
    
    # Handle preflight requests
    if request.method == 'OPTIONS':
        response = current_app.make_default_options_response()
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
        return response

# Error handling
@api.errorhandler(404)
def resource_not_found(e):
    return jsonify(error=str(e)), 404

@api.errorhandler(500)
def internal_server_error(e):
    return jsonify(error=str(e)), 500

@api.route('/tours')
def get_tours():
    """Get all tours with optional filtering"""
    category = request.args.get('category')
    subcategory = request.args.get('subcategory')
    
    query = Tour.query
    
    if category:
        query = query.join(TourSubCategory).join(TourParentCategory).filter(
            TourParentCategory.slug == category
        )
    
    if subcategory:
        query = query.join(TourSubCategory).filter(
            TourSubCategory.slug == subcategory
        )
    
    tours = query.all()
    result = []
    
    for tour in tours:
        try:
            category_name = tour.subcategory.parent_category.name if tour.subcategory and tour.subcategory.parent_category else 'General'
            subcategory_name = tour.subcategory.name if tour.subcategory else 'Standard'
            
            result.append({
                'id': tour.id,
                'title': tour.title,
                'subtitle': tour.subtitle,
                'slug': tour.slug,
                'duration': tour.duration,
                'image': tour.image,
                'category': category_name,
                'subcategory': subcategory_name
            })
        except Exception as e:
            logger.error(f"Error processing tour {tour.id}: {str(e)}")
            continue
    
    return jsonify(result)

@api.route('/tour/<slug>')
def get_tour(slug):
    """Get detailed information for a specific tour"""
    try:
        logger.debug(f"Fetching tour with slug: {slug}")
        tour = Tour.query.filter_by(slug=slug).first_or_404()
        
        # Log each step for debugging
        logger.debug(f"Tour found: {tour.id} - {tour.title}")
        
        # Increment the view count safely
        if hasattr(tour, 'views'):
            tour.views += 1
            db.session.commit()
        
        # Create the result dictionary with explicit null handling
        result = {
            'id': tour.id,
            'title': tour.title,
            'subtitle': tour.subtitle if tour.subtitle else "",
            'description': tour.description if tour.description else "",
            'itinerary': tour.itinerary if tour.itinerary else "",  # Add null handling here
            'inclusions': tour.inclusions if tour.inclusions else "",
            'exclusions': tour.exclusions if tour.exclusions else "",
            'additional_info': tour.additional_info if tour.additional_info else "",
            'image': tour.image if tour.image else "",
            'duration': tour.duration if tour.duration else "",
            'category': "Uncategorized",
            'category_slug': "",
            'subcategory': "Uncategorized",
            'subcategory_slug': "",
            'days': []
        }
        
        # Only try to access subcategory if the tour has one and related fields
        try:
            if tour.subcategory_id and hasattr(tour, 'subcategory'):
                # Get the subcategory from the relationship
                subcategory = tour.subcategory
                if subcategory:
                    result['subcategory'] = subcategory.name
                    result['subcategory_slug'] = subcategory.slug
                    
                    # Try to get parent category if available
                    if hasattr(subcategory, 'parent_category') and subcategory.parent_category:
                        parent_category = subcategory.parent_category
                        if parent_category:
                            result['category'] = parent_category.name
                            result['category_slug'] = parent_category.slug
        except Exception as subcategory_error:
            print(f"Error accessing subcategory: {str(subcategory_error)}")
            # Continue without the subcategory info
        
        # Try to access tour_days if the relationship exists
        try:
            if hasattr(tour, 'tour_days') and tour.tour_days:
                days_list = []
                for day in tour.tour_days:
                    days_list.append({
                        'day_number': day.day_number,
                        'title': day.title,
                        'description': day.description
                    })
                result['days'] = days_list
        except Exception as days_error:
            print(f"Error accessing tour days: {str(days_error)}")
            # Continue without the days info
        
        print(f"DEBUG: Successfully built tour data for: {slug}")
        return jsonify(result)
        
    except Exception as e:
        import traceback
        print(f"ERROR in get_tour: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/cars')
def get_cars():
    """Get all cars with optional filtering"""
    try:
        print("Fetching cars from database...")
        category = request.args.get('category')
        query = Car.query
        
        if category:
            query = query.filter(Car.category == category)
        
        cars = query.all()
        print(f"Found {len(cars)} cars")
        
        if not cars:
            return jsonify({'cars': [], 'message': 'No cars found'}), 200
            
        result = []
        for car in cars:
            try:
                car_data = {
                    'id': car.id,
                    'name': str(car.name) if car.name else '',
                    'seats': int(car.capacity) if car.capacity else 0,
                    'price_per_day': float(car.price_per_day) if car.price_per_day else 0.0,
                    'image_url': str(car.image) if car.image else '',
                    'category': str(car.category.value) if car.category else 'Uncategorized',
                    'features': {
                        'ac': bool(car.has_ac),
                        'usb': bool(car.has_usb),
                        'player': bool(car.has_player),
                        'bluetooth': bool(car.has_bluetooth),
                        'luggage_space': bool(car.luggage_space is not None and car.luggage_space != '')
                    }
                }
                result.append(car_data)
            except Exception as e:
                print(f"Error processing car {car.id}: {str(e)}")
                continue
        
        return jsonify({'cars': result})
    
    except Exception as e:
        import traceback
        print(f"Error in get_cars: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/car/<int:car_id>')
def get_car(car_id):
    """Get detailed information for a specific car"""
    car = Car.query.get_or_404(car_id)
    
    result = {
        'id': car.id,
        'name': car.name,
        'capacity': car.capacity,
        'price_per_day': car.price_per_day,
        'image': car.image,
        'category': car.category,
        'has_ac': car.has_ac,
        'has_usb': car.has_usb,
        'has_player': car.has_player,
        'has_bluetooth': car.has_bluetooth,
        'luggage_space': car.luggage_space
    }
    
    return jsonify(result)

@api.route('/blogs')
def get_blogs():
    """Get all blogs with pagination"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    blogs = Blog.query.order_by(Blog.created_at.desc()).paginate(page=page, per_page=per_page, error_out=False)
    
    result = {
        'items': [],
        'total': blogs.total,
        'pages': blogs.pages,
        'page': blogs.page
    }
    
    for blog in blogs.items:
        result['items'].append({
            'id': blog.id,
            'title': blog.title,
            'slug': blog.slug,
            'feature_image': blog.feature_image,
            'meta_description': blog.meta_description,
            'created_at': blog.created_at.strftime('%Y-%m-%d'),
            'updated_at': blog.updated_at.strftime('%Y-%m-%d')
        })
    
    return jsonify(result)

@api.route('/blog/<slug>')
def get_blog(slug):
    """Get detailed information for a specific blog post"""
    blog = Blog.query.filter_by(slug=slug).first_or_404()
    
    result = {
        'id': blog.id,
        'title': blog.title,
        'slug': blog.slug,
        'content': blog.content,
        'feature_image': blog.feature_image,
        'gallery_image_1': blog.gallery_image_1,
        'gallery_image_2': blog.gallery_image_2,
        'gallery_image_3': blog.gallery_image_3,
        'meta_description': blog.meta_description,
        'meta_keywords': blog.meta_keywords,
        'created_at': blog.created_at.strftime('%Y-%m-%d'),
        'updated_at': blog.updated_at.strftime('%Y-%m-%d')
    }
    
    return jsonify(result)

@api.route('/tour-categories')
def get_tour_categories():
    """Get all tour categories with their subcategories"""
    categories = TourParentCategory.query.filter_by(display_in_menu=True).all()
    result = []
    
    for category in categories:

        tour_count = db.session.query(Tour).join(
            TourSubCategory, Tour.subcategory_id == TourSubCategory.id
        ).filter(
            TourSubCategory.parent_category_id == category.id
        ).count()

        subcategories = []
        for subcategory in category.subcategories:
            subcategory_tour_count = db.session.query(Tour).filter(
                Tour.subcategory_id == subcategory.id
            ).count()

            subcategories.append({
                'id': subcategory.id,
                'name': subcategory.name,
                'slug': subcategory.slug,
                'image': subcategory.image,
                'tourCount': subcategory_tour_count
            })
            
        result.append({
            'id': category.id,
            'name': category.name,
            'slug': category.slug,
            'subcategories': subcategories,
             'tourCount': tour_count,
        })
    
    return jsonify(result)

# Import the QuoteRequest and Contact models
from .models import QuoteRequest, Contact

@api.route('/quotes', methods=['POST', 'OPTIONS'])
def submit_quote():
    """Submit a quote request"""
    # Handle preflight request with a simpler approach
    if request.method == 'OPTIONS':
        return '', 204  # No content response for OPTIONS is standard
        
    try:
        logger.debug("Received quote request")
        # Log request headers for debugging
        logger.debug(f"Content-Type: {request.content_type}")
        logger.debug(f"Headers: {dict(request.headers)}")
        
        # Check if we have JSON data
        if not request.is_json:
            logger.error("Request is not JSON")
            return jsonify({'error': 'Request must be JSON', 'success': False}), 400
        
        data = request.json
        logger.debug(f"Request data: {data}")
        
        # Validate required fields based on actual DB schema
        required_fields = ['first_name', 'last_name', 'email', 'phone', 'num_adults', 'date_from', 'date_to', 'country']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            logger.error(f"Missing required fields: {missing_fields}")
            error_response = jsonify({
                'error': f'Missing required fields: {", ".join(missing_fields)}', 
                'success': False
            })
            return error_response, 400
        
        # Create the model data with only fields that exist in the database
        model_data = {
            'first_name': data['first_name'],
            'last_name': data['last_name'],
            'email': data['email'],
            'phone': data['phone'],
            'num_adults': data['num_adults'],
            'num_children': data.get('num_children', 0),
            'date_from': data['date_from'],
            'date_to': data['date_to'],
            'country': data['country'],
            'message': data.get('message', '')
        }
        
        # Add car_id and tour_id if provided
        if 'car_id' in data and data.get('car_id'):
            model_data['car_id'] = data['car_id']
            
        if 'tour_id' in data and data.get('tour_id'):
            model_data['tour_id'] = data['tour_id']
        
        # Create a new quote request
        new_quote = QuoteRequest(**model_data)
        db.session.add(new_quote)
        db.session.commit()
        logger.debug(f"Quote request saved with ID: {new_quote.id}")
        
        # Send email notification with all data including car_name/tour_name 
        # even though they're not saved to the database
        try:
            send_quote_notification_email(data)
        except Exception as email_error:
            logger.error(f"Failed to send email: {email_error}")
            # Continue even if email fails
        
        response = jsonify({'success': True, 'message': 'Quote request submitted successfully'})
        return response
    except Exception as e:
        import traceback
        logger.error(f"Error in submit_quote: {str(e)}")
        logger.error(traceback.format_exc())
        
        # Roll back the transaction in case of error
        db.session.rollback()
        
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__),
            'success': False
        }), 500

def send_quote_notification_email(data):
    """Send an email notification with the quote request details using Flask-Mail"""
    try:
        # Log mail configuration for debugging
        logger.info("Mail configuration:")
        logger.info(f"MAIL_SERVER: {current_app.config.get('MAIL_SERVER', 'not set')}")
        logger.info(f"MAIL_PORT: {current_app.config.get('MAIL_PORT', 'not set')}")
        logger.info(f"MAIL_USE_SSL: {current_app.config.get('MAIL_USE_SSL', 'not set')}")
        logger.info(f"MAIL_USERNAME: {'set' if current_app.config.get('MAIL_USERNAME') else 'not set'}")
        logger.info(f"MAIL_PASSWORD: {'set' if current_app.config.get('MAIL_PASSWORD') else 'not set'}")
        logger.info(f"MAIL_DEFAULT_SENDER: {current_app.config.get('MAIL_DEFAULT_SENDER', 'not set')}")
        
        # Get the Flask-Mail instance from the current app
        mail = Mail(current_app)
        
        # Configure email addresses
        sender_email = current_app.config.get('MAIL_DEFAULT_SENDER', 'info@itint.site')
        recipient_email = 'info@lankatravelbee.com'
        
        # Log the email attempt
        logger.info(f"Attempting to send email from {sender_email} to {recipient_email}")
        
        # Format dates if available
        date_from = data.get('date_from', '')
        date_to = data.get('date_to', '')
        if date_from:
            try:
                date_from = datetime.fromisoformat(date_from.replace('Z', '+00:00')).strftime('%Y-%m-%d')
            except:
                pass
        if date_to:
            try:
                date_to = datetime.fromisoformat(date_to.replace('Z', '+00:00')).strftime('%Y-%m-%d')
            except:
                pass
        
        # Email body
        body = f"""
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> {data.get('first_name', '')} {data.get('last_name', '')}</p>
        <p><strong>Email:</strong> {data.get('email', '')}</p>
        <p><strong>Phone:</strong> {data.get('phone', '')}</p>
        <p><strong>Country:</strong> {data.get('country', '')}</p>
        <p><strong>Travel Dates:</strong> {date_from} to {date_to}</p>
        <p><strong>Group Size:</strong> {data.get('num_adults', 1)} Adults, {data.get('num_children', 0)} Children</p>
        
        <h3>Request Details:</h3>
        <p>{data.get('message', '')}</p>
        
        <h3>Requested Services:</h3>
        <p><strong>Car Name:</strong> {data.get('car_name', 'N/A')}</p>
        <p><strong>Tour Name:</strong> {data.get('tour_name', 'N/A')}</p>
        """
        
        # Create a message
        subject = f"New Quote Request from {data['first_name']} {data['last_name']}"
        msg = Message(subject=subject, 
                      sender=sender_email,
                      recipients=[recipient_email],
                      html=body)
        
        # Send the email using Flask-Mail
        try:
            logger.info("About to send email...")
            mail.send(msg)
            logger.info(f"Email notification successfully sent to {recipient_email}")
            return True
        except Exception as email_err:
            logger.error(f"Failed to send email: {str(email_err)}")
            logger.error(f"Error type: {type(email_err).__name__}")
            # Check if this might be an authentication issue
            if "authentication" in str(email_err).lower() or "auth" in str(email_err).lower():
                logger.error("This appears to be an authentication issue. Please check:")
                logger.error("1. Make sure MAIL_USERNAME and MAIL_PASSWORD are correctly set in your environment.")
                logger.error("2. Verify your credentials with your email provider.")
            
            # Fall back to direct SMTP connection for debugging
            try:
                logger.info("Attempting direct SMTP connection as fallback...")
                import smtplib
                from email.mime.text import MIMEText
                from email.mime.multipart import MIMEMultipart
                
                smtp_server = current_app.config.get('MAIL_SERVER', 'itint.site')
                smtp_port = current_app.config.get('MAIL_PORT', 465)
                username = current_app.config.get('MAIL_USERNAME', 'info@itint.site')
                password = current_app.config.get('MAIL_PASSWORD', 'your_email_password')
                
                # Create direct MIME message
                mime_msg = MIMEMultipart()
                mime_msg['From'] = sender_email
                mime_msg['To'] = recipient_email
                mime_msg['Subject'] = subject
                mime_msg.attach(MIMEText(body, 'html'))
                
                # Log connection attempt
                logger.info(f"Connecting to {smtp_server}:{smtp_port} with SSL")
                
                # Connect with SSL
                server = smtplib.SMTP_SSL(smtp_server, smtp_port)
                server.set_debuglevel(1)  # Enable debug output
                logger.info("SMTP connection established, attempting login...")
                server.login(username, password)
                logger.info("Login successful, sending email...")
                server.send_message(mime_msg)
                server.quit()
                logger.info("Fallback email successfully sent!")
                return True
            except Exception as smtp_err:
                logger.error(f"Fallback SMTP also failed: {str(smtp_err)}")
                return False
                
    except Exception as e:
        logger.error(f"Failed to create email notification: {str(e)}")
        # Don't raise the exception, as we don't want the API call to fail if email sending fails
        return False

# Add a test endpoint for mail functionality
@api.route('/test-mail', methods=['GET'])
def test_mail():
    """Test endpoint for mail functionality"""
    try:
        # Create test data
        test_data = {
            'first_name': 'Test',
            'last_name': 'User',
            'email': 'test@example.com',
            'phone': '1234567890',
            'country': 'Test Country',
            'num_adults': 2,
            'num_children': 1,
            'date_from': '2023-08-01',
            'date_to': '2023-08-10',
            'message': 'This is a test message from the mail test endpoint',
            'car_name': 'Test Car',
            'tour_name': 'Test Tour'
        }
        
        # Send test email
        success = send_quote_notification_email(test_data)
        
        if success:
            return jsonify({
                'success': True,
                'message': 'Test email sent successfully'
            })
        else:
            return jsonify({
                'success': False,
                'message': 'Failed to send test email. Check server logs for details.'
            }), 500
            
    except Exception as e:
        import traceback
        logger.error(f"Error in test_mail: {str(e)}")
        logger.error(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'success': False
        }), 500

# Keep the existing function for backward compatibility
@api.route('/request-quote', methods=['POST'])
def request_quote():
    """Submit a quote request (legacy endpoint)"""
    return submit_quote()

@api.route('/contact', methods=['POST'])
def contact_submission():
    """Submit a contact form"""
    data = request.json
    
    # Validate required fields
    required_fields = ['name', 'email', 'subject', 'message']
    for field in required_fields:
        if field not in data:
            return jsonify({'error': f'Missing required field: {field}'}), 400
    
    # Create a new contact submission
    new_contact = Contact(
        name=data['name'],
        email=data['email'],
        subject=data['subject'],
        message=data['message']
    )
    
    db.session.add(new_contact)
    db.session.commit()
    
    return jsonify({'success': True, 'message': 'Contact form submitted successfully'})



@api.route('/search-suggestions')
def search_suggestions():
    """Get search suggestions based on query"""
    query = request.args.get('q', '')
    
    if not query or len(query) < 2:
        return jsonify([])
    
    # Search in tours
    tour_results = Tour.query.filter(Tour.title.ilike(f'%{query}%')).limit(5).all()
    tour_suggestions = [{'type': 'tour', 'title': tour.title, 'slug': tour.slug} for tour in tour_results]
    
    # Search in blogs
    blog_results = Blog.query.filter(Blog.title.ilike(f'%{query}%')).limit(5).all()
    blog_suggestions = [{'type': 'blog', 'title': blog.title, 'slug': blog.slug} for blog in blog_results]
    
    # Combine results
    results = tour_suggestions + blog_suggestions
    
    return jsonify(results)

@api.route('/category-tours/<int:category_id>')
def get_category_tours(category_id):
    """Get tours by category ID with pagination"""
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 12, type=int)
        
        # Query tours by category
        query = Tour.query.join(TourSubCategory).join(TourParentCategory).filter(
            TourParentCategory.id == category_id
        )
        
        # Get total count
        total_tours = query.count()
        
        # Get paginated results
        tours = query.paginate(page=page, per_page=per_page, error_out=False)
        
        result = {
            'tours': [],
            'total': total_tours,
            'pages': tours.pages,
            'current_page': page,
            'has_more': page < tours.pages
        }
        
        for tour in tours.items:
            result['tours'].append({
                'id': tour.id,
                'title': tour.title,
                'subtitle': tour.subtitle,
                'slug': tour.slug,
                'duration': tour.duration,
                'image': tour.image,
                'category': tour.subcategory.parent_category.name,
                'subcategory': tour.subcategory.name,
                'price': tour.price if hasattr(tour, 'price') else None
            })
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        print(f"Error in get_category_tours: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/tour-categories/<string:parent_slug>/subcategories')
def get_subcategories_by_parent(parent_slug):
    """Get subcategories for a specific parent category by slug"""
    try:
        # Find the parent category by slug
        parent_category = TourParentCategory.query.filter_by(slug=parent_slug).first_or_404()
        
        # Get its subcategories
        subcategories = parent_category.subcategories
        
        result = {
            'parent': {
                'id': parent_category.id,
                'name': parent_category.name,
                'slug': parent_category.slug
            },
            'subcategories': []
        }
        
        for subcategory in subcategories:
            # Count tours in this subcategory
            tour_count = Tour.query.filter_by(subcategory_id=subcategory.id).count()
            
            result['subcategories'].append({
                'id': subcategory.id,
                'name': subcategory.name,
                'slug': subcategory.slug,
                'image': subcategory.image,
                'tourCount': tour_count
            })
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        print(f"Error in get_subcategories_by_parent: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/tour-packages/<string:category_slug>')
def get_tours_by_category_slug(category_slug):
    """Get tours by category slug"""
    try:
        # Find the parent category by slug
        parent_category = TourParentCategory.query.filter_by(slug=category_slug).first_or_404()
        
        # Get subcategory IDs for this parent
        subcategory_ids = [sc.id for sc in parent_category.subcategories]
        
        # Find all tours belonging to these subcategories
        tours = Tour.query.filter(Tour.subcategory_id.in_(subcategory_ids)).all()
        
        result = []
        for tour in tours:
            result.append({
                'id': tour.id,
                'title': tour.title,
                'subtitle': tour.subtitle if tour.subtitle else "",
                'slug': tour.slug,
                'duration': tour.duration if tour.duration else "",
                'image': tour.image if tour.image else "",
                'subcategory': tour.subcategory.name if tour.subcategory else "Uncategorized",
                'price': tour.price if hasattr(tour, 'price') else None
            })
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        print(f"Error in get_tours_by_category_slug: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/tours/featured')
def get_featured_tours():
    """Get featured or popular tours"""
    try:
        limit = request.args.get('limit', 6, type=int)
        
        # Get tours with highest views
        tours = Tour.query.order_by(Tour.views.desc()).limit(limit).all()
        
        result = []
        for tour in tours:
            result.append({
                'id': tour.id,
                'title': tour.title,
                'subtitle': tour.subtitle if tour.subtitle else "",
                'slug': tour.slug,
                'duration': tour.duration if tour.duration else "",
                'image': tour.image if tour.image else "",
                'subcategory': tour.subcategory.name if tour.subcategory else "Uncategorized",
                'price': tour.price if hasattr(tour, 'price') else None
            })
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        print(f"Error in get_featured_tours: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/tours/search')
def search_tours():
    """Search tours by keyword"""
    try:
        query = request.args.get('query', '')
        
        if not query or len(query) < 2:
            return jsonify([])
        
        # Search in tour titles and descriptions
        tours = Tour.query.filter(
            db.or_(
                Tour.title.ilike(f'%{query}%'),
                Tour.description.ilike(f'%{query}%')
            )
        ).all()
        
        result = []
        for tour in tours:
            result.append({
                'id': tour.id,
                'title': tour.title,
                'subtitle': tour.subtitle if tour.subtitle else "",
                'slug': tour.slug,
                'duration': tour.duration if tour.duration else "",
                'image': tour.image if tour.image else "",
                'subcategory': tour.subcategory.name if tour.subcategory else "Uncategorized"
            })
                
        return jsonify(result)
        
    except Exception as e:
        import traceback
        print(f"Error in search_tours: {str(e)}")
        print(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
        }), 500

@api.route('/debug-db-tables', methods=['GET'])
def debug_db_tables():
    """Debug endpoint to check database structure"""
    try:
        # This endpoint should only be accessible in development
        if not current_app.debug:
            return jsonify({'error': 'Endpoint only available in debug mode'}), 403
            
        from sqlalchemy import inspect
        inspector = inspect(db.engine)
        
        # Get all table names
        tables = inspector.get_table_names()
        
        result = {}
        for table in tables:
            columns = []
            for column in inspector.get_columns(table):
                column_info = {
                    'name': column['name'],
                    'type': str(column['type']),
                    'nullable': column['nullable']
                }
                columns.append(column_info)
                
            foreign_keys = []
            for fk in inspector.get_foreign_keys(table):
                fk_info = {
                    'constrained_columns': fk['constrained_columns'],
                    'referred_table': fk['referred_table'],
                    'referred_columns': fk['referred_columns']
                }
                foreign_keys.append(fk_info)
                
            result[table] = {
                'columns': columns,
                'foreign_keys': foreign_keys
            }
            
        return jsonify({
            'success': True,
            'tables': result
        })
    except Exception as e:
        import traceback
        logger.error(f"Error in debug_db_tables: {str(e)}")
        logger.error(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__),
            'success': False
        }), 500

@api.route('/podi-ride-bookings', methods=['GET', 'POST', 'OPTIONS'])
def create_podi_ride_booking():
    """Handle Podi Ride bookings"""
    
    # Log the request info
    logger.debug(f"Request to podi-ride-bookings: {request.method}")
    logger.debug(f"Request headers: {dict(request.headers)}")
    
    # Handle OPTIONS request for CORS preflight
    if request.method == 'OPTIONS':
        response = current_app.make_default_options_response()
        return response
        
    # Handle GET requests if needed
    if request.method == 'GET':
        # Return list of bookings or other info
        return jsonify({'message': 'Use POST to create a booking', 'success': True}), 200
        
    # From here on, we're handling POST
    try:
        # Check if we have JSON data
        if not request.is_json:
            logger.error("Request is not JSON")
            logger.debug(f"Request body: {request.data.decode('utf-8')}")
            return jsonify({'error': 'Request must be JSON', 'success': False}), 400
        
        data = request.json
        logger.debug(f"Request data: {data}")
        
        # Validate required fields
        required_fields = ['name', 'email', 'phone', 'route', 'date']
        missing_fields = [field for field in required_fields if not data.get(field)]
        
        if missing_fields:
            logger.error(f"Missing required fields: {missing_fields}")
            return jsonify({
                'error': f'Missing required fields: {", ".join(missing_fields)}',
                'success': False
            }), 400
        
        # Parse and validate the date
        try:
            booking_date = datetime.strptime(data['date'], '%Y-%m-%d').date()
        except ValueError:
            return jsonify({'error': 'Invalid date format. Use YYYY-MM-DD', 'success': False}), 400

        # Log database connection information
        logger.info(f"Database URI: {current_app.config.get('SQLALCHEMY_DATABASE_URI', 'Not set')}")
        
        # Try a diagnostic query first
        try:
            # Get the table schema to check if the table exists
            db_table_query = db.session.execute("SELECT table_name FROM information_schema.tables WHERE table_schema='public'")
            tables = [row[0] for row in db_table_query]
            logger.info(f"Available tables in database: {tables}")
            
            if 'podi_ride_bookings' in tables:
                column_query = db.session.execute(
                    "SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'podi_ride_bookings'"
                )
                columns = {row[0]: row[1] for row in column_query}
                logger.info(f"Columns in podi_ride_bookings: {columns}")
        except Exception as schema_error:
            logger.error(f"Error querying database schema: {str(schema_error)}")
        
        # Try database insert with careful error handling and fallback
        booking_saved = False
        try:
            # Create new booking with minimal fields
            new_booking = PodiRideBooking(
                name=data['name'],
                email=data['email'],
                phone=data['phone'],
                route=data['route'],
                date=booking_date,
                status='pending'
            )
            
            db.session.add(new_booking)
            db.session.commit()
            booking_id = new_booking.id
            booking_saved = True
            logger.info(f"Successfully saved booking to database with ID: {booking_id}")
        except Exception as db_error:
            db.session.rollback()
            booking_saved = False
            logger.error(f"Failed to save booking to database: {str(db_error)}")
            logger.error(f"Error type: {type(db_error).__name__}")
            
            # Special handling for certain error types
            if 'InsufficientPrivilege' in str(type(db_error).__name__) or 'permission denied' in str(db_error).lower():
                logger.error("Permission error detected - will continue with email only")
            else:
                # For unexpected errors, log the full trace but continue with email
                import traceback
                logger.error(f"Traceback: {traceback.format_exc()}")
            
            # Continue with email notification despite database error
        
        # Send email notification to administrators (regardless of DB success)
        email_sent = False
        try:
            # Create a message
            msg = Message(
                subject=f"New Podi Ride Booking: {data['route']}",
                sender=current_app.config.get('MAIL_DEFAULT_SENDER'),
                recipients=[current_app.config.get('ADMIN_EMAIL', 'info@lankatravelbee.com')]
            )
            
            # Email body - include DB status info
            msg.html = f"""
            <h3>New Podi Ride Booking</h3>
            <p>A new booking has been made for the following route: <strong>{data['route']}</strong></p>
            <p><strong>Customer Details:</strong></p>
            <ul>
                <li>Name: {data['name']}</li>
                <li>Email: {data['email']}</li>
                <li>Phone: {data['phone']}</li>
                <li>Date: {data['date']}</li>
            </ul>
            <p><strong>Database Status:</strong> {'Saved to database' if booking_saved else 'NOT saved to database - please save manually'}</p>
            """
            
            # Send the email
            mail = Mail(current_app)
            mail.send(msg)
            email_sent = True
            logger.info("Email notification sent successfully for booking")
            
            # Also send confirmation to customer
            try:
                customer_msg = Message(
                    subject=f"Your Podi Ride Booking Confirmation: {data['route']}",
                    sender=current_app.config.get('MAIL_DEFAULT_SENDER'),
                    recipients=[data['email']]
                )
                
                customer_msg.html = f"""
                <h3>Thank You for Your Booking!</h3>
                <p>Dear {data['name']},</p>
                <p>We have received your booking request for the following Podi Ride:</p>
                <ul>
                    <li><strong>Route:</strong> {data['route']}</li>
                    <li><strong>Date:</strong> {data['date']}</li>
                </ul>
                <p>Our team will contact you shortly to confirm your booking details and provide any additional information.</p>
                <p>If you have any questions, please don't hesitate to contact us.</p>
                <p>Thank you for choosing Lanka Travel Bee!</p>
                <p>Best regards,<br>The Lanka Travel Bee Team</p>
                """
                
                mail.send(customer_msg)
                logger.info(f"Confirmation email sent to customer: {data['email']}")
            except Exception as e:
                logger.error(f"Failed to send customer confirmation email: {str(e)}")
        except Exception as e:
            # Log the error but continue
            email_sent = False
            logger.error(f"Failed to send email notification: {str(e)}")
        
        # Create a detailed result message
        message = "Your booking request has been submitted successfully. "
        if booking_saved:
            message += "Our records have been updated and "
        message += "we will contact you shortly with confirmation details."
        
        # Always return a success response for consistent UX
        return jsonify({
            'success': True,
            'message': message,
            'booking_saved': booking_saved,
            'email_sent': email_sent
        }), 201
        
    except Exception as e:
        logger.error(f"Error processing Podi Ride booking: {str(e)}")
        logger.error(f"Exception type: {type(e).__name__}")
        import traceback
        logger.error(f"Traceback: {traceback.format_exc()}")
        
        # Always return a JSON response even on error
        return jsonify({
            'error': 'An error occurred while processing your booking',
            'message': 'Our team has been notified. Please try again later or contact us directly.',
            'success': False
        }), 500

# Add API health check endpoint
@api.route('/healthcheck', methods=['GET'])
def healthcheck():
    """API Health check endpoint"""
    config_info = {
        'debug': current_app.debug,
        'testing': current_app.testing,
        'secret_key_set': bool(current_app.config.get('SECRET_KEY')),
        'database_uri_set': bool(current_app.config.get('SQLALCHEMY_DATABASE_URI')),
        'mail_config_set': bool(current_app.config.get('MAIL_SERVER')),
        'environment': current_app.config.get('ENV', 'production'),
    }
    
    return jsonify({
        'status': 'ok',
        'timestamp': datetime.now().isoformat(),
        'config': config_info,
        'success': True
    })

@api.route('/inquiries', methods=['GET'])
def get_inquiries():
    """Get submitted inquiries (quote requests) with pagination and filtering
    
    Query parameters:
    - page: Page number (default: 1)
    - per_page: Number of items per page (default: 20)
    - status: Filter by status if implemented (optional)
    - start_date: Filter by created_at from this date (format: YYYY-MM-DD)
    - end_date: Filter by created_at until this date (format: YYYY-MM-DD)
    - search: Search in name or email fields
    """
    try:
        # Get query parameters
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        status = request.args.get('status')
        start_date = request.args.get('start_date')
        end_date = request.args.get('end_date')
        search = request.args.get('search')
        
        # Start building the query
        query = QuoteRequest.query.order_by(QuoteRequest.created_at.desc())
        
        # Apply filters if provided
        if status:
            query = query.filter(QuoteRequest.status == status)
            
        if start_date:
            try:
                start_date_obj = datetime.strptime(start_date, '%Y-%m-%d').date()
                query = query.filter(db.func.date(QuoteRequest.created_at) >= start_date_obj)
            except ValueError:
                pass
                
        if end_date:
            try:
                end_date_obj = datetime.strptime(end_date, '%Y-%m-%d').date()
                query = query.filter(db.func.date(QuoteRequest.created_at) <= end_date_obj)
            except ValueError:
                pass
                
        if search:
            search_term = f"%{search}%"
            query = query.filter(
                db.or_(
                    QuoteRequest.first_name.ilike(search_term),
                    QuoteRequest.last_name.ilike(search_term),
                    QuoteRequest.email.ilike(search_term),
                    QuoteRequest.country.ilike(search_term)
                )
            )
            
        # Get total count before pagination
        total_count = query.count()
        
        # Apply pagination
        inquiries = query.paginate(page=page, per_page=per_page, error_out=False)
        
        # Format the response
        result = {
            'items': [],
            'total': total_count,
            'pages': inquiries.pages,
            'page': page,
            'per_page': per_page
        }
        
        # Add items
        for inquiry in inquiries.items:
            # Format dates for consistent output
            created_at = inquiry.created_at.strftime('%Y-%m-%d %H:%M:%S') if inquiry.created_at else None
            date_from = inquiry.date_from.strftime('%Y-%m-%d') if inquiry.date_from else None
            date_to = inquiry.date_to.strftime('%Y-%m-%d') if inquiry.date_to else None
            
            # Get related car and tour info if available
            car_name = inquiry.car.name if inquiry.car else None
            tour_name = inquiry.tour.title if inquiry.tour else None
            
            item = {
                'id': inquiry.id,
                'first_name': inquiry.first_name,
                'last_name': inquiry.last_name,
                'email': inquiry.email,
                'phone': inquiry.phone,
                'country': inquiry.country,
                'num_adults': inquiry.num_adults,
                'num_children': inquiry.num_children,
                'date_from': date_from,
                'date_to': date_to,
                'message': inquiry.message,
                'created_at': created_at,
                'car_id': inquiry.car_id,
                'tour_id': inquiry.tour_id,
                'car_name': car_name,
                'tour_name': tour_name
            }
            
            result['items'].append(item)
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        logger.error(f"Error in get_inquiries: {str(e)}")
        logger.error(traceback.format_exc())
        
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__),
            'success': False
        }), 500

# Also add an endpoint to get a single inquiry by ID
@api.route('/inquiries/<int:inquiry_id>', methods=['GET'])
def get_inquiry(inquiry_id):
    """Get a specific inquiry by ID"""
    try:
        inquiry = QuoteRequest.query.get_or_404(inquiry_id)
        
        # Format dates for consistent output
        created_at = inquiry.created_at.strftime('%Y-%m-%d %H:%M:%S') if inquiry.created_at else None
        date_from = inquiry.date_from.strftime('%Y-%m-%d') if inquiry.date_from else None
        date_to = inquiry.date_to.strftime('%Y-%m-%d') if inquiry.date_to else None
        
        # Get related car and tour info if available
        car_name = inquiry.car.name if inquiry.car else None
        tour_name = inquiry.tour.title if inquiry.tour else None
        
        result = {
            'id': inquiry.id,
            'first_name': inquiry.first_name,
            'last_name': inquiry.last_name,
            'email': inquiry.email,
            'phone': inquiry.phone,
            'country': inquiry.country,
            'num_adults': inquiry.num_adults,
            'num_children': inquiry.num_children,
            'date_from': date_from,
            'date_to': date_to,
            'message': inquiry.message,
            'created_at': created_at,
            'car_id': inquiry.car_id,
            'tour_id': inquiry.tour_id,
            'car_name': car_name,
            'tour_name': tour_name
        }
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        logger.error(f"Error in get_inquiry: {str(e)}")
        logger.error(traceback.format_exc())
        
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__),
            'success': False
        }), 500

@api.route('/special-excursions')
def get_special_excursions():
    """Get all special excursions with pagination"""
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    
    # Only return active excursions
    excursions = SpecialExcursion.query.filter_by(is_active=True).order_by(SpecialExcursion.created_at.desc()).paginate(page=page, per_page=per_page, error_out=False)
    
    result = {
        'items': [],
        'total': excursions.total,
        'pages': excursions.pages,
        'page': excursions.page
    }
    
    for excursion in excursions.items:
        result['items'].append({
            'id': excursion.id,
            'title': excursion.title,
            'subtitle': excursion.subtitle,
            'slug': excursion.slug,
            'image': excursion.image,
            'price': excursion.price,
            'duration': excursion.duration,
            'location': excursion.location,
            'created_at': excursion.created_at.strftime('%Y-%m-%d'),
            'updated_at': excursion.updated_at.strftime('%Y-%m-%d')
        })
    
    return jsonify(result)

@api.route('/special-excursion/<slug>')
def get_special_excursion(slug):
    """Get detailed information for a specific special excursion"""
    try:
        excursion = SpecialExcursion.query.filter_by(slug=slug, is_active=True).first_or_404()
        
        result = {
            'id': excursion.id,
            'title': excursion.title,
            'subtitle': excursion.subtitle if excursion.subtitle else "",
            'description': excursion.description if excursion.description else "",
            'itinerary': excursion.itinerary if excursion.itinerary else "",
            'image': excursion.image if excursion.image else "",
            'price': excursion.price if excursion.price else 0,
            'duration': excursion.duration if excursion.duration else "",
            'max_participants': excursion.max_participants if excursion.max_participants else 0,
            'location': excursion.location if excursion.location else "",
            'meeting_point': excursion.meeting_point if excursion.meeting_point else "",
            'inclusions': excursion.inclusions if excursion.inclusions else "",
            'exclusions': excursion.exclusions if excursion.exclusions else "",
            'additional_info': excursion.additional_info if excursion.additional_info else "",
            'additional_info_title': excursion.additional_info_title if excursion.additional_info_title else "",
            'cta_title': excursion.cta_title if excursion.cta_title else "",
            'cta_description': excursion.cta_description if excursion.cta_description else "",
            'slug': excursion.slug,
            'created_at': excursion.created_at.strftime('%Y-%m-%d'),
            'updated_at': excursion.updated_at.strftime('%Y-%m-%d')
        }
        
        # Add related tour information if available
        if excursion.tour:
            result['related_tour'] = {
                'id': excursion.tour.id,
                'title': excursion.tour.title,
                'slug': excursion.tour.slug
            }
        
        return jsonify(result)
        
    except Exception as e:
        import traceback
        logger.error(f"Error in get_special_excursion: {str(e)}")
        logger.error(traceback.format_exc())
        
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__),
            'success': False
        }), 500