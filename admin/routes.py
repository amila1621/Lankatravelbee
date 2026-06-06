from flask import Blueprint, render_template, redirect, url_for, flash, request, current_app, jsonify
from flask_login import login_user, login_required, logout_user, current_user
from urllib.parse import urlparse
from app.models import User, Car, Tour, Booking, VehicleCategory, TourDay, BlogQueue
from .forms import LoginForm, CarForm, TourForm, BlogForm
from app import db, is_maintenance_mode
from werkzeug.utils import secure_filename
from flask_wtf import FlaskForm
from app.models import Blog, SpecialExcursion
from app.models import TourParentCategory, TourSubCategory
from .forms import TourParentCategoryForm, TourSubCategoryForm, SpecialExcursionForm
from slugify import slugify 
import os
from . import admin_blueprint
import logging

logger = logging.getLogger(__name__)

@admin_blueprint.route('/')
@login_required
def index():
    logger.info(f"Admin index accessed by user: {current_user}")
    logger.info(f"User authenticated: {current_user.is_authenticated}")
    return render_template('admin_dashboard.html')

@admin_blueprint.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        logger.info(f"User already authenticated: {current_user.username}")
        return redirect(url_for('admin_blueprint.index'))
    form = LoginForm()
    
    logger.info(f"Login attempt: Method={request.method}, Form valid={form.validate_on_submit()}")
    if request.method == 'POST':
        logger.info(f"Login form data: {request.form}")
        logger.info(f"Form errors: {form.errors}")
    
    if form.validate_on_submit():
        user = User.query.filter_by(username=form.username.data).first()
        logger.info(f"User lookup: {form.username.data} -> {user}")
        
        if user is None or not user.check_password(form.password.data):
            logger.warning(f"Invalid login attempt for user: {form.username.data}")
            flash('Invalid username or password', 'danger')
            return redirect(url_for('admin_blueprint.login'))
        
        logger.info(f"Logging in user: {user.username}")
        login_user(user)
        logger.info(f"User logged in successfully: {current_user.is_authenticated}")
        
        next_page = request.args.get('next')
        if not next_page or urlparse(next_page).netloc != '':
            next_page = url_for('admin_blueprint.index')
        logger.info(f"Redirecting to: {next_page}")
        return redirect(next_page)
    return render_template('login.html', title='Sign In', form=form)

@admin_blueprint.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('main.home'))

@admin_blueprint.route('/cars', methods=['GET', 'POST'])
@login_required
def manage_cars():
    form = CarForm()
    if form.validate_on_submit():
        filename = None
        if form.image.data:
            filename = secure_filename(form.image.data.filename)
            form.image.data.save(os.path.join(current_app.config['UPLOAD_FOLDER'], filename))
        
        category = VehicleCategory[form.category.data]
        
        car = Car(
            name=form.name.data,
            capacity=form.capacity.data,
            price_per_day=form.price_per_day.data,
            image=filename,
            category=category,
            has_ac=form.has_ac.data,
            has_usb=form.has_usb.data,
            has_player=form.has_player.data,
            has_bluetooth=form.has_bluetooth.data,
            luggage_space=form.luggage_space.data
        )
        try:
            db.session.add(car)
            db.session.commit()
            flash('Car added successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_cars'))
        except Exception as e:
            db.session.rollback()
            flash(f'Error adding car: {str(e)}', 'error')
            current_app.logger.error(f"Error adding car: {str(e)}")
    
    cars = Car.query.all()
    return render_template('manage_cars.html', form=form, cars=cars)

@admin_blueprint.route('/cars/edit/<int:id>', methods=['GET', 'POST'])
@login_required
def edit_car(id):
    car = Car.query.get_or_404(id)
    form = CarForm(obj=car)
    
    if request.method == 'POST':
        # If no new image is being uploaded, exclude image field from validation
        if not form.image.data or not hasattr(form.image.data, 'filename') or not form.image.data.filename:
            form.image.data = None
            
        if form.validate_on_submit():
            try:
                # Update basic fields first
                car.name = form.name.data
                car.capacity = form.capacity.data
                car.price_per_day = form.price_per_day.data
                car.category = VehicleCategory[form.category.data]
                car.has_ac = form.has_ac.data
                car.has_usb = form.has_usb.data
                car.has_player = form.has_player.data
                car.has_bluetooth = form.has_bluetooth.data
                car.luggage_space = form.luggage_space.data
                
                # Handle image upload only if a new image is provided
                if form.image.data and hasattr(form.image.data, 'filename') and form.image.data.filename:
                    filename = secure_filename(form.image.data.filename)
                    image_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
                    form.image.data.save(image_path)
                    
                    # Delete old image if it exists
                    if car.image:
                        old_image_path = os.path.join(current_app.config['UPLOAD_FOLDER'], car.image)
                        if os.path.exists(old_image_path):
                            try:
                                os.remove(old_image_path)
                            except Exception as e:
                                current_app.logger.warning(f"Could not delete old image: {str(e)}")
                    
                    car.image = filename
                
                # Make sure to commit changes to the database
                db.session.commit()
                flash('Car updated successfully', 'success')
                return redirect(url_for('admin_blueprint.manage_cars'))
                
            except Exception as e:
                db.session.rollback()
                current_app.logger.error(f"Error updating car: {str(e)}", exc_info=True)
                flash(f'Error updating car: {str(e)}', 'error')
        else:
            current_app.logger.warning(f"Form validation failed: {form.errors}")
            for field, errors in form.errors.items():
                for error in errors:
                    field_label = getattr(form, field).label.text if hasattr(getattr(form, field), 'label') else field
                    flash(f"{field_label}: {error}", 'error')
    
    return render_template('edit_car.html', form=form, car=car)

@admin_blueprint.route('/cars/delete/<int:id>', methods=['POST'])
@login_required
def delete_car(id):
    form = FlaskForm()
    if form.validate_on_submit():
        car = Car.query.get_or_404(id)
        try:
            db.session.delete(car)
            db.session.commit()
            flash('Car deleted successfully', 'success')
        except Exception as e:
            db.session.rollback()
            flash(f'Error deleting car: {str(e)}', 'error')
            current_app.logger.error(f"Error deleting car: {str(e)}")
    return redirect(url_for('admin_blueprint.manage_cars'))

@admin_blueprint.route('/tours')
@login_required
def manage_tours():
    multi_day_tours = Tour.query.all()
    form = FlaskForm()
    return render_template('manage_tours.html', multi_day_tours=multi_day_tours, form=form)

@admin_blueprint.route('/tours/add', methods=['GET', 'POST'])
@login_required
def add_tour():
    form = TourForm()
    if form.validate_on_submit():
        try:
            filename = None
            if form.image.data:
                filename = secure_filename(form.image.data.filename)
                form.image.data.save(os.path.join(current_app.config['UPLOAD_FOLDER'], filename))
            
            subcategory = TourSubCategory.query.get(form.subcategory.data)
            parent_category = subcategory.parent_category if subcategory else None
            
            title = f"{form.title.data} - {parent_category.name}" if parent_category else form.title.data
            
            tour = Tour(
                title=title,
                subtitle=form.subtitle.data,
                description=form.description.data,
                itinerary=form.itinerary.data,
                inclusions=form.inclusions.data,
                exclusions=form.exclusions.data,
                additional_info=form.additional_info.data,
                image=filename,
                subcategory_id=form.subcategory.data,
                duration=form.duration.data,
            )
            
            for index, day_form in enumerate(form.tour_days):
                tour_day = TourDay(
                    title=day_form.form.title.data,
                    description=day_form.form.description.data,
                    day_number=index + 1
                )
                tour.tour_days.append(tour_day)
            
            db.session.add(tour)
            db.session.commit()
            flash('Tour added successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_tours'))
        except Exception as e:
            db.session.rollback()
            flash(f'Error adding tour: {str(e)}', 'error')
            current_app.logger.error(f"Error adding tour: {str(e)}")
    
    if form.errors:
        for field, errors in form.errors.items():
            for error in errors:
                field_label = getattr(form, field).label.text if hasattr(getattr(form, field), 'label') else field
                flash(f"{field_label}: {error}", 'error')
    
    return render_template('add_tour.html', form=form)

@admin_blueprint.route('/tours/edit/<int:id>', methods=['GET', 'POST'])
@login_required
def edit_tour(id):
    tour = Tour.query.get_or_404(id)
    form = TourForm(obj=tour)
    
    if form.validate_on_submit():
        try:
            # Handle file upload first
            if form.image.data and hasattr(form.image.data, 'filename'):
                filename = secure_filename(form.image.data.filename)
                file_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
                form.image.data.save(file_path)
                
                # Delete old image if it exists
                if tour.image:
                    old_image_path = os.path.join(current_app.config['UPLOAD_FOLDER'], tour.image)
                    if os.path.exists(old_image_path):
                        try:
                            os.remove(old_image_path)
                        except Exception as e:
                            logger.warning(f"Could not delete old image: {str(e)}")
                
                tour.image = filename

            # Update other fields
            tour.title = form.title.data
            tour.subtitle = form.subtitle.data
            tour.description = form.description.data
            tour.itinerary = form.itinerary.data
            tour.inclusions = form.inclusions.data
            tour.exclusions = form.exclusions.data
            tour.additional_info = form.additional_info.data
            tour.subcategory_id = form.subcategory.data
            tour.duration = form.duration.data

            # Handle tour days
            # First, remove existing tour days
            for day in tour.tour_days:
                db.session.delete(day)
            
            # Add new tour days
            for index, day_form in enumerate(form.tour_days):
                tour_day = TourDay(
                    title=day_form.form.title.data or "Untitled",
                    description=day_form.form.description.data or "No description provided",
                    day_number=index + 1
                )
                tour.tour_days.append(tour_day)

            db.session.commit()
            flash('Tour updated successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_tours'))
            
        except Exception as e:
            db.session.rollback()
            logger.exception(f"Error updating tour: {str(e)}")
            flash(f'Error updating tour: {str(e)}', 'error')
    
    if form.errors:
        for field, errors in form.errors.items():
            for error in errors:
                flash(f"{getattr(form, field).label.text}: {error}", 'error')
    
    return render_template('edit_tour.html', form=form, tour=tour)

@admin_blueprint.route('/tours/delete/<int:id>', methods=['POST'])
@login_required
def delete_tour(id):
    form = FlaskForm()
    if form.validate_on_submit():
        tour = Tour.query.get_or_404(id)
        try:
            db.session.delete(tour)
            db.session.commit()
            flash('Tour deleted successfully', 'success')
        except Exception as e:
            db.session.rollback()
            flash(f'Error deleting tour: {str(e)}', 'error')
            current_app.logger.error(f"Error deleting tour: {str(e)}")
    return redirect(url_for('admin_blueprint.manage_tours'))

@admin_blueprint.route('/bookings')
@login_required
def manage_bookings():
    bookings = Booking.query.all()
    return render_template('manage_bookings.html', bookings=bookings)

@admin_blueprint.route('/bookings/view/<int:id>')
@login_required
def view_booking(id):
    booking = Booking.query.get_or_404(id)
    return render_template('view_booking.html', booking=booking)

@admin_blueprint.route('/bookings/delete/<int:id>', methods=['POST'])
@login_required
def delete_booking(id):
    form = FlaskForm()
    if form.validate_on_submit():
        booking = Booking.query.get_or_404(id)
        try:
            db.session.delete(booking)
            db.session.commit()
            flash('Booking deleted successfully', 'success')
        except Exception as e:
            db.session.rollback()
            flash(f'Error deleting booking: {str(e)}', 'error')
            current_app.logger.error(f"Error deleting booking: {str(e)}")
    return redirect(url_for('admin_blueprint.manage_bookings'))

@admin_blueprint.route('/quote-requests')
@login_required
def quote_requests():
    requests = Booking.query.order_by(Booking.created_at.desc()).all()
    return render_template('quote_requests.html', requests=requests)

@admin_blueprint.route('/toggle_maintenance')
@login_required
def toggle_maintenance():
    current_app.config['MAINTENANCE_MODE'] = not current_app.config.get('MAINTENANCE_MODE', False)
    status = "enabled" if current_app.config['MAINTENANCE_MODE'] else "disabled"
    flash(f'Maintenance mode {status}', 'success')
    return redirect(url_for('admin_blueprint.index'))

@admin_blueprint.errorhandler(404)
def not_found_error(error):
    return render_template('404.html'), 404

@admin_blueprint.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return render_template('500.html'), 500

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in current_app.config['ALLOWED_EXTENSIONS']

@admin_blueprint.route('/upload', methods=['POST'])
@login_required
def upload_file():
    if 'file' not in request.files:
        flash('No file part', 'error')
        return redirect(request.url)
    file = request.files['file']
    if file.filename == '':
        flash('No selected file', 'error')
        return redirect(request.url)
    if file and allowed_file(file.filename):
        filename = secure_filename(file.filename)
        file.save(os.path.join(current_app.config['UPLOAD_FOLDER'], filename))
        flash('File successfully uploaded', 'success')
        return redirect(url_for('admin_blueprint.index'))
    else:
        flash('Allowed file types are txt, pdf, png, jpg, jpeg, gif', 'error')
        return redirect(request.url)    

@admin_blueprint.route('/blogs')
@login_required
def manage_blogs():
    logger.info("Entering manage_blogs function")
    blogs = Blog.query.order_by(Blog.created_at.desc()).all()
    form = FlaskForm()  # Create a form for CSRF protection in delete buttons
    logger.info(f"Retrieved {len(blogs)} blog posts")
    return render_template('manage_blogs.html', blogs=blogs, form=form)

@admin_blueprint.route('/blogs/add', methods=['GET', 'POST'])
@login_required
def add_blog():
    logger.info("Entering add_blog function")
    logger.info(f"Request method: {request.method}")
    logger.info(f"Form data: {request.form}")
    logger.info(f"Files: {request.files}")
    
    form = BlogForm()
    
    if request.method == 'POST':
        logger.info("Processing POST request")
        
        if form.validate_on_submit():
            logger.info("Form validated successfully")
            try:
                def safe_slugify(text):
                    return slugify(text) if 'slugify' in globals() else text.replace(" ", "-").lower()
                
                # Generate base slug
                base_slug = safe_slugify(form.title.data)
                
                # Check if slug exists and make it unique if needed
                slug = base_slug
                counter = 1
                while Blog.query.filter_by(slug=slug).first():
                    slug = f"{base_slug}-{counter}"
                    counter += 1
                    logger.info(f"Slug already exists, trying new slug: {slug}")
                
                blog = Blog(
                    title=form.title.data,
                    content=form.content.data,
                    meta_description=form.meta_description.data,
                    meta_keywords=form.meta_keywords.data,
                    slug=slug  # Use the unique slug
                )
                
                if form.feature_image.data:
                    feature_image = save_image(form.feature_image.data)
                    blog.feature_image = feature_image
                    logger.info(f"Feature image saved: {feature_image}")
                
                for i in range(1, 4):
                    image_field = getattr(form, f'gallery_image_{i}')
                    if image_field.data:
                        image_filename = save_image(image_field.data)
                        setattr(blog, f'gallery_image_{i}', image_filename)
                        logger.info(f"Gallery image {i} saved: {image_filename}")
                
                db.session.add(blog)
                db.session.commit()
                logger.info('Blog post added successfully')
                flash('Blog post added successfully', 'success')
                return redirect(url_for('admin_blueprint.manage_blogs'))
            except Exception as e:
                logger.exception(f"Error adding blog post: {str(e)}")
                db.session.rollback()
                flash(f'Error adding blog post: {str(e)}', 'error')
        else:
            logger.warning(f"Form validation failed. Errors: {form.errors}")
            for field, errors in form.errors.items():
                for error in errors:
                    flash(f"{getattr(form, field).label.text}: {error}", 'error')
    
    logger.info("Rendering add_blog template")
    return render_template('add_blog.html', form=form)

@admin_blueprint.route('/blogs/edit/<int:id>', methods=['GET', 'POST'])
@login_required
def edit_blog(id):
    logger.info(f"Entering edit_blog function for blog id: {id}")
    logger.info(f"Request method: {request.method}")
    logger.info(f"Form data: {request.form}")
    logger.info(f"Files: {request.files}")
    
    blog = Blog.query.get_or_404(id)
    form = BlogForm(obj=blog)
    
    if request.method == 'POST':
        logger.info("Processing POST request")
        
        # Skip file field validation if no new files are uploaded
        if not form.feature_image.data or not hasattr(form.feature_image.data, 'filename'):
            form.feature_image.data = None
            
        for i in range(1, 4):
            image_field = getattr(form, f'gallery_image_{i}')
            if not image_field.data or not hasattr(image_field.data, 'filename'):
                image_field.data = None
        
        if form.validate_on_submit():
            logger.info("Form validated successfully")
            try:
                # Update basic fields
                blog.title = form.title.data
                blog.content = form.content.data
                blog.meta_description = form.meta_description.data
                blog.meta_keywords = form.meta_keywords.data
                
                # Generate base slug
                base_slug = slugify(blog.title)
                
                # Check if slug exists and make it unique if needed
                # Only check for duplicates if the slug has changed
                if base_slug != blog.slug:
                    slug = base_slug
                    counter = 1
                    while Blog.query.filter(Blog.slug == slug, Blog.id != blog.id).first():
                        slug = f"{base_slug}-{counter}"
                        counter += 1
                        logger.info(f"Slug already exists, trying new slug: {slug}")
                    
                    blog.slug = slug
                
                # Handle feature image upload only if a new file is provided
                if form.feature_image.data and hasattr(form.feature_image.data, 'filename'):
                    feature_image = save_image(form.feature_image.data)
                    blog.feature_image = feature_image
                    logger.info(f"Feature image updated: {feature_image}")
                
                # Handle gallery images upload only if new files are provided
                for i in range(1, 4):
                    image_field = getattr(form, f'gallery_image_{i}')
                    if image_field.data and hasattr(image_field.data, 'filename'):
                        image_filename = save_image(image_field.data)
                        setattr(blog, f'gallery_image_{i}', image_filename)
                        logger.info(f"Gallery image {i} updated: {image_filename}")
                
                db.session.commit()
                logger.info('Blog post updated successfully')
                flash('Blog post updated successfully', 'success')
                return redirect(url_for('admin_blueprint.manage_blogs'))
            except Exception as e:
                logger.exception(f"Error updating blog post: {str(e)}")
                db.session.rollback()
                flash(f'Error updating blog post: {str(e)}', 'error')
        else:
            logger.warning(f"Form validation failed. Errors: {form.errors}")
            for field, errors in form.errors.items():
                for error in errors:
                    flash(f"{getattr(form, field).label.text}: {error}", 'error')
    
    logger.info("Rendering edit_blog template")
    return render_template('edit_blog.html', form=form, blog=blog)

@admin_blueprint.route('/blogs/delete/<int:id>', methods=['POST'])
@login_required
def delete_blog(id):
    logger.info(f"Entering delete_blog function for blog id: {id}")
    blog = Blog.query.get_or_404(id)
    try:
        db.session.delete(blog)
        db.session.commit()
        logger.info(f"Blog post with id {id} deleted successfully")
        flash('Blog post deleted successfully', 'success')
    except Exception as e:
        logger.exception(f"Error deleting blog post: {str(e)}")
        db.session.rollback()
        flash(f'Error deleting blog post: {str(e)}', 'error')
    return redirect(url_for('admin_blueprint.manage_blogs'))

def save_image(image):
    """
    Save an image to the uploads folder and return the filename
    """
    if not image:
        return None
        
    # Create a secure filename to prevent path traversal attacks
    filename = secure_filename(image.filename)
    
    # Ensure upload folder exists
    upload_folder = current_app.config['UPLOAD_FOLDER']
    if not os.path.exists(upload_folder):
        os.makedirs(upload_folder)
    
    # Save the file
    image_path = os.path.join(upload_folder, filename)
    logger.info(f"Saving image to: {image_path}")
    
    try:
        image.save(image_path)
        logger.info(f"Successfully saved image: {filename}")
        return filename
    except Exception as e:
        logger.error(f"Error saving image {filename}: {str(e)}")
        raise

@admin_blueprint.route('/tour-categories', methods=['GET', 'POST'])
@login_required
def manage_tour_categories():
    parent_form = TourParentCategoryForm(prefix="parent")
    sub_form = TourSubCategoryForm(prefix="sub")

    if request.method == 'POST':
        if 'parent-submit' in request.form and parent_form.validate_on_submit():
            category = TourParentCategory(name=parent_form.name.data)
            try:
                db.session.add(category)
                db.session.commit()
                flash('Parent category added successfully', 'success')
                return redirect(url_for('admin_blueprint.manage_tour_categories'))
            except Exception as e:
                db.session.rollback()
                flash(f'Error adding parent category: {str(e)}', 'error')
                logger.error(f"Error adding parent category: {str(e)}")
        
        elif 'sub-submit' in request.form and sub_form.validate_on_submit():
            try:
                subcategory = TourSubCategory(
                    name=sub_form.name.data,
                    parent_category_id=sub_form.parent_category.data
                )
                if sub_form.image.data:
                    image_filename = save_image(sub_form.image.data)
                    subcategory.image = image_filename
                db.session.add(subcategory)
                db.session.commit()
                flash('Subcategory added successfully', 'success')
                return redirect(url_for('admin_blueprint.manage_tour_categories'))
            except Exception as e:
                db.session.rollback()
                flash(f'Error adding subcategory: {str(e)}', 'error')
                logger.error(f"Error adding subcategory: {str(e)}")
        else:
            # Log form validation errors
            if 'parent-submit' in request.form and not parent_form.validate():
                logger.warning(f"Parent form validation failed: {parent_form.errors}")
                for field, errors in parent_form.errors.items():
                    for error in errors:
                        flash(f"Parent category - {getattr(parent_form, field).label.text}: {error}", 'error')
            
            if 'sub-submit' in request.form and not sub_form.validate():
                logger.warning(f"Subcategory form validation failed: {sub_form.errors}")
                for field, errors in sub_form.errors.items():
                    for error in errors:
                        flash(f"Subcategory - {getattr(sub_form, field).label.text}: {error}", 'error')

    parent_categories = TourParentCategory.query.options(db.joinedload(TourParentCategory.subcategories)).order_by(TourParentCategory.name).all()

    return render_template('manage_tour_categories.html', 
                           parent_form=parent_form, 
                           sub_form=sub_form, 
                           parent_categories=parent_categories)

@admin_blueprint.route('/tour-categories/edit-parent/<int:id>', methods=['GET', 'POST'])
@login_required
def edit_parent_category(id):
    category = TourParentCategory.query.get_or_404(id)
    form = TourParentCategoryForm(obj=category)

    if form.validate_on_submit():
        category.name = form.name.data
        category.slug = slugify(form.name.data)
        try:
            db.session.commit()
            flash('Parent category updated successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_tour_categories'))
        except Exception as e:
            db.session.rollback()
            flash(f'Error updating parent category: {str(e)}', 'error')

    return render_template('edit_parent_category.html', form=form, category=category)

@admin_blueprint.route('/tour-categories/delete-parent/<int:id>', methods=['POST'])
@login_required
def delete_parent_category(id):
    category = TourParentCategory.query.get_or_404(id)
    try:
        db.session.delete(category)
        db.session.commit()
        flash('Parent category deleted successfully', 'success')
    except Exception as e:
        db.session.rollback()
        flash(f'Error deleting parent category: {str(e)}', 'error')
    return redirect(url_for('admin_blueprint.manage_tour_categories'))

@admin_blueprint.route('/tour-categories/edit-sub/<int:id>', methods=['GET', 'POST'])
@login_required
def edit_subcategory(id):
    subcategory = TourSubCategory.query.get_or_404(id)
    form = TourSubCategoryForm(obj=subcategory)

    if form.validate_on_submit():
        subcategory.name = form.name.data
        subcategory.slug = slugify(form.name.data)
        subcategory.parent_category_id = form.parent_category.data
        if form.image.data:
            image_filename = save_image(form.image.data)
            subcategory.image = image_filename
        try:
            db.session.commit()
            flash('Subcategory updated successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_tour_categories'))
        except Exception as e:
            db.session.rollback()
            flash(f'Error updating subcategory: {str(e)}', 'error')

    return render_template('edit_subcategory.html', form=form, subcategory=subcategory)

@admin_blueprint.route('/tour-categories/delete-sub/<int:id>', methods=['POST'])
@login_required
def delete_subcategory(id):
    subcategory = TourSubCategory.query.get_or_404(id)
    try:
        db.session.delete(subcategory)
        db.session.commit()
        flash('Subcategory deleted successfully', 'success')
    except Exception as e:
        db.session.rollback()
        flash(f'Error deleting subcategory: {str(e)}', 'error')
    return redirect(url_for('admin_blueprint.manage_tour_categories'))

# Special Excursion Management Routes
@admin_blueprint.route('/special-excursions')
@login_required
def manage_special_excursions():
    excursions = SpecialExcursion.query.all()
    form = FlaskForm()
    return render_template('manage_special_excursions.html', excursions=excursions, form=form)

@admin_blueprint.route('/special-excursions/add', methods=['GET', 'POST'])
@login_required
def add_special_excursion():
    form = SpecialExcursionForm()
    
    logger.info(f"Form submission: Method={request.method}, Valid={form.validate_on_submit()}")
    if request.method == 'POST':
        logger.info(f"Form data: {request.form}")
        logger.info(f"Form errors: {form.errors}")
    
    if form.validate_on_submit():
        try:
            logger.info("Form validation passed, starting excursion creation...")
            filename = None
            if form.image.data:
                logger.info(f"Processing image upload: {form.image.data.filename}")
                filename = secure_filename(form.image.data.filename)
                form.image.data.save(os.path.join(current_app.config['UPLOAD_FOLDER'], filename))
                logger.info(f"Image saved as: {filename}")
            
            # Generate slug from title
            logger.info(f"Generating slug for title: {form.title.data}")
            slug = SpecialExcursion.generate_slug(form.title.data)
            logger.info(f"Generated slug: {slug}")
            
            logger.info("Creating SpecialExcursion object...")
            excursion = SpecialExcursion(
                title=form.title.data,
                subtitle=form.subtitle.data,
                description=form.description.data,
                itinerary=form.itinerary.data,
                price=form.price.data,
                duration=form.duration.data,
                max_participants=form.max_participants.data,
                location=form.location.data,
                meeting_point=form.meeting_point.data,
                inclusions=form.inclusions.data,
                exclusions=form.exclusions.data,
                additional_info=form.additional_info.data,
                additional_info_title=form.additional_info_title.data,
                cta_title=form.cta_title.data,
                cta_description=form.cta_description.data,
                image=filename,
                is_active=form.is_active.data,
                tour_id=form.tour_id.data,
                slug=slug
            )
            
            logger.info(f"Created excursion object: {excursion}")
            logger.info("Adding to database session...")
            db.session.add(excursion)
            logger.info("Committing to database...")
            db.session.commit()
            logger.info("Successfully committed to database")
            flash('Special Excursion added successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_special_excursions'))
        except Exception as e:
            logger.error(f"Exception in try block: {str(e)}", exc_info=True)
            db.session.rollback()
            flash(f'Error adding special excursion: {str(e)}', 'error')
    else:
        logger.info("Form validation failed")
    
    if form.errors:
        for field, errors in form.errors.items():
            for error in errors:
                field_label = getattr(form, field).label.text if hasattr(getattr(form, field), 'label') else field
                flash(f"{field_label}: {error}", 'error')
    
    return render_template('add_special_excursion.html', form=form)

@admin_blueprint.route('/special-excursions/edit/<int:id>', methods=['GET', 'POST'])
@login_required
def edit_special_excursion(id):
    excursion = SpecialExcursion.query.get_or_404(id)
    form = SpecialExcursionForm(obj=excursion)
    
    if form.validate_on_submit():
        try:
            # Handle file upload first
            if form.image.data and hasattr(form.image.data, 'filename'):
                filename = secure_filename(form.image.data.filename)
                file_path = os.path.join(current_app.config['UPLOAD_FOLDER'], filename)
                form.image.data.save(file_path)
                
                # Delete old image if it exists
                if excursion.image:
                    old_image_path = os.path.join(current_app.config['UPLOAD_FOLDER'], excursion.image)
                    if os.path.exists(old_image_path):
                        try:
                            os.remove(old_image_path)
                        except Exception as e:
                            logger.warning(f"Could not delete old image: {str(e)}")
                
                excursion.image = filename

            # Update other fields
            old_title = excursion.title
            excursion.title = form.title.data
            excursion.subtitle = form.subtitle.data
            excursion.description = form.description.data
            excursion.itinerary = form.itinerary.data
            excursion.price = form.price.data
            excursion.duration = form.duration.data
            excursion.max_participants = form.max_participants.data
            excursion.location = form.location.data
            excursion.meeting_point = form.meeting_point.data
            excursion.inclusions = form.inclusions.data
            excursion.exclusions = form.exclusions.data
            excursion.additional_info = form.additional_info.data
            excursion.additional_info_title = form.additional_info_title.data
            excursion.cta_title = form.cta_title.data
            excursion.cta_description = form.cta_description.data
            excursion.is_active = form.is_active.data
            excursion.tour_id = form.tour_id.data
            
            # Update slug if title changed
            if old_title != form.title.data:
                excursion.slug = SpecialExcursion.generate_slug(form.title.data)

            db.session.commit()
            flash('Special Excursion updated successfully', 'success')
            return redirect(url_for('admin_blueprint.manage_special_excursions'))
            
        except Exception as e:
            db.session.rollback()
            logger.exception(f"Error updating special excursion: {str(e)}")
            flash(f'Error updating special excursion: {str(e)}', 'error')
    
    if form.errors:
        for field, errors in form.errors.items():
            for error in errors:
                field_label = getattr(form, field).label.text if hasattr(getattr(form, field), 'label') else field
                flash(f"{field_label}: {error}", 'error')
    
    return render_template('edit_special_excursion.html', form=form, excursion=excursion)

@admin_blueprint.route('/special-excursions/delete/<int:id>', methods=['POST'])
@login_required
def delete_special_excursion(id):
    # Skip CSRF validation for special excursion operations
    if request.method == 'POST':
        excursion = SpecialExcursion.query.get_or_404(id)
        try:
            # Delete image file if it exists
            if excursion.image:
                image_path = os.path.join(current_app.config['UPLOAD_FOLDER'], excursion.image)
                if os.path.exists(image_path):
                    os.remove(image_path)
                    
            db.session.delete(excursion)
            db.session.commit()
            flash('Special Excursion deleted successfully', 'success')
        except Exception as e:
            db.session.rollback()
            flash(f'Error deleting special excursion: {str(e)}', 'error')
            current_app.logger.error(f"Error deleting special excursion: {str(e)}")
    return redirect(url_for('admin_blueprint.manage_special_excursions'))

@admin_blueprint.route('/upload_image_ckeditor', methods=['POST'])
@login_required
def upload_image_ckeditor():
    """Handle image upload from CKEditor 5"""
    logger.info("Handling CKEditor image upload")
    
    if 'upload' not in request.files:
        logger.warning("No file part in the request")
        return jsonify({'error': {'message': 'No file part'}}), 400
    
    file = request.files['upload']
    
    if file.filename == '':
        logger.warning("No selected file")
        return jsonify({'error': {'message': 'No selected file'}}), 400
    
    if file and allowed_file(file.filename):
        try:
            filename = save_image(file)
            
            if not filename:
                logger.error("Failed to save image")
                return jsonify({'error': {'message': 'Could not save file'}}), 500
            
            url = url_for('static', filename=f'uploads/{filename}', _external=True)
            logger.info(f"Image uploaded successfully: {url}")
            
            return jsonify({
                'url': url,
                'uploaded': True
            })
        except Exception as e:
            logger.exception(f"Error during image upload: {str(e)}")
            return jsonify({'error': {'message': str(e)}}), 500
    else:
        logger.warning(f"File type not allowed: {file.filename}")
        return jsonify({'error': {'message': 'File type not allowed'}}), 400

# ---------------------------------------------------------------------------
# Auto Blog Queue
# ---------------------------------------------------------------------------

@admin_blueprint.route('/blog-queue', methods=['GET', 'POST'])
@login_required
def manage_blog_queue():
    if request.method == 'POST':
        raw = request.form.get('titles', '')
        titles = [t.strip() for t in raw.splitlines() if t.strip()]
        added = 0
        for title in titles:
            existing = BlogQueue.query.filter_by(title=title, status='pending').first()
            if not existing:
                db.session.add(BlogQueue(title=title))
                added += 1
        db.session.commit()
        flash(f'{added} title(s) added to queue.', 'success')
        return redirect(url_for('admin_blueprint.manage_blog_queue'))

    items = BlogQueue.query.order_by(BlogQueue.created_at.desc()).all()
    return render_template('manage_blog_queue.html', items=items)


@admin_blueprint.route('/blog-queue/delete/<int:id>', methods=['POST'])
@login_required
def delete_queue_item(id):
    item = BlogQueue.query.get_or_404(id)
    if item.status == 'pending':
        db.session.delete(item)
        db.session.commit()
        flash('Queue item removed.', 'success')
    else:
        flash('Only pending items can be deleted.', 'warning')
    return redirect(url_for('admin_blueprint.manage_blog_queue'))


@admin_blueprint.route('/blog-queue/run/<int:id>', methods=['POST'])
@login_required
def run_queue_item(id):
    from threading import Thread
    from app.auto_blog.pipeline import run_blog_pipeline

    item = BlogQueue.query.get_or_404(id)
    if item.status != 'pending':
        flash('Only pending items can be run.', 'warning')
        return redirect(url_for('admin_blueprint.manage_blog_queue'))

    app = current_app._get_current_object()
    Thread(target=run_blog_pipeline, args=(id, app), daemon=True).start()
    flash(f'Pipeline started for "{item.title}". Check back in a few minutes.', 'success')
    return redirect(url_for('admin_blueprint.manage_blog_queue'))
