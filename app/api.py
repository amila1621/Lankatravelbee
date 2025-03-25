import logging

# Configure logging at the beginning of your file
logging.basicConfig(
    level=logging.DEBUG, 
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

from flask import Blueprint, jsonify, request
from .models import Tour, Car, Blog, TourSubCategory, TourParentCategory
from .extensions import db

api = Blueprint('api', __name__, url_prefix='/api')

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
        result.append({
            'id': tour.id,
            'title': tour.title,
            'subtitle': tour.subtitle,
            'slug': tour.slug,
            'duration': tour.duration,
            'image': tour.image,
            'category': tour.subcategory.parent_category.name,
            'subcategory': tour.subcategory.name
        })
    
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

    


# In app/api.py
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


# In app/api.py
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


# In app/api.py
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

# In app/api.py
@api.route('/quotes', methods=['POST', 'OPTIONS'])
def submit_quote():
    """Submit a quote request"""
    # Handle preflight request
    if request.method == 'OPTIONS':
        response = app.make_default_options_response()
        response.headers.add('Access-Control-Allow-Headers', 'Content-Type,X-CSRF-Token')
        response.headers.add('Access-Control-Allow-Methods', 'POST')
        response.headers.add('Access-Control-Allow-Credentials', 'true')
        return response
        
    try:
        logger.debug("Received quote request")
        data = request.json
        
        # Validate required fields
        required_fields = ['first_name', 'last_name', 'email', 'phone']
        for field in required_fields:
            if field not in data:
                logger.error(f"Missing required field: {field}")
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Create a new quote request
        new_quote = QuoteRequest(
            first_name=data['first_name'],
            last_name=data['last_name'],
            email=data['email'],
            phone=data['phone'],
            date_from=data.get('date_from'),
            date_to=data.get('date_to'),
            num_adults=data.get('num_adults', 1),
            num_children=data.get('num_children', 0),
            country=data.get('country', ''),
            message=data.get('message', ''),
            car_id=data.get('car_id'),
            tour_id=data.get('tour_id'),
            car_name=data.get('car_name', ''),
            tour_name=data.get('tour_name', '')
        )
        
        db.session.add(new_quote)
        db.session.commit()
        logger.debug(f"Quote request saved with ID: {new_quote.id}")
        
        return jsonify({'success': True, 'message': 'Quote request submitted successfully'})
    except Exception as e:
        import traceback
        logger.error(f"Error in submit_quote: {str(e)}")
        logger.error(traceback.format_exc())
        return jsonify({
            'error': 'Internal server error',
            'message': str(e),
            'type': str(type(e).__name__)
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


# In app/api.py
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