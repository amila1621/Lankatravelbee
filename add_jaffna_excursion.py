#!/usr/bin/env python3
"""
Script to add the Jaffna Town Excursion with Cordelia Cruises to the database
"""

import sys
import os

# Add the project directory to the Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from app import create_app, db
from app.models import SpecialExcursion

def add_jaffna_excursion():
    """Add the Jaffna Town Excursion to the database"""
    
    # Jaffna excursion data based on your content
    jaffna_data = {
        'title': 'Jaffna Town Excursion Tour With Cordelia Cruises Lanka Getaways',
        'subtitle': 'Ride through the heart of Jaffna on the rich journey end.',
        'description': '''Welcome to the jewel of Northern Sri Lanka! This Jaffna excursion brings out a rich mixture of ancient heritage, vibrant culture, and scenic beauty with Lanka Getaways. Leave your Cordelia Cruise behind and step into a world where every nook conveys stories of resilience, tradition, and charm. Our well-designed itinerary assures one to be amidst action by booking the essence of Jaffna itself in promising an unforgettable adventure at this cruise stop.''',
        'itinerary': '''<h2>Itinerary for the Jaffna City Tour</h2>

<h3>Tour Highlights</h3>

<h4>1. Nallur Kandaswamy Temple</h4>
<p>Begin by visiting one of the most sacred Hindu shrines in Sri Lanka, the Nallur Kandaswamy Temple. This sacred place has been built with highly impressive Dravidian architecture and dashing sculptures with very warm, multicolored cultural practices.</p>

<h4>2. Jaffna Public Library</h4>
<p>Next, visit the famous Jaffna Public Library, a symbol of resilience and rebirth. This library, located in a building with enthralling architecture and boasting a large collection of ancient manuscripts and modern literature, in itself stands as a testimony to the unconquerable spirit of Jaffna.</p>

<h4>3. Jaffna Fort</h4>
<p>Explore Jaffna Fort and be transported back in time to the 17th century among its majestic walls. Wander through ruins of colonial history, coupled with breathtaking views of panoramic landscapes.</p>

<h4>4. Jaffna Market</h4>
<p>Engage with lively local life at Jaffna Market. Interact with friendly vendors, sample some strange varieties of fruits, and shop for traditional handicrafts and spices to soak in local culture.</p>

<h4>5. Casuarina Beach</h4>
<p>Have some leisure time at the rather quiet and glimmering water stretches of Casuarina Beach. Stroll along the beaches or have a refreshing swim in the ocean as you enjoy the tranquility of this beach stretch.</p>

<h4>6. Rio Ice Cream</h4>
<p>Get your sweet tooth cravings at the popular Rio Ice Cream parlor. Savor the excellent and mouth-watering flavors that have made Rio one of the top spots among locals and travelers alike.</p>

<h4>7. Jaffna Archaeological Museum</h4>
<p>Visit the Jaffna Archaeological Museum to know more about the historical culture of this land. The displays are brimming with ancient antiquities, cultural fragments, and historical treasures.</p>

<h4>8. Taste Jaffna Mud Crabs</h4>
<p>Finally, let your tour end with a delicious treat; the longest list of culinary enjoyments includes the taste of Jaffna Mud Crabs. Relish this homegrown delicacy, famous for its peculiar taste and freshness of meat, extremely tender.</p>''',
        'price': 89.0,
        'duration': 'Full Day (8-10 hours)',
        'max_participants': 25,
        'location': 'Jaffna, Northern Sri Lanka',
        'meeting_point': 'Cordelia Cruise Terminal / Jaffna Port',
        'inclusions': '''<ul>
<li>Professional English-speaking guide</li>
<li>Air-conditioned transportation</li>
<li>Entrance fees to all mentioned attractions</li>
<li>Bottled water throughout the tour</li>
<li>Rio Ice Cream tasting</li>
<li>Traditional Jaffna Mud Crab meal</li>
<li>All taxes and service charges</li>
</ul>''',
        'exclusions': '''<ul>
<li>Personal expenses and souvenirs</li>
<li>Additional food and beverages not mentioned</li>
<li>Gratuities for guide and driver</li>
<li>Travel insurance</li>
<li>Camera fees at certain locations</li>
</ul>''',
        'additional_info': '''<h3>Important Information</h3>
<ul>
<li><strong>Dress Code:</strong> Modest clothing required for temple visits (covering shoulders and knees)</li>
<li><strong>Weather:</strong> Tour operates in all weather conditions. Please dress appropriately</li>
<li><strong>Walking:</strong> Moderate walking required at historical sites and market areas</li>
<li><strong>Photography:</strong> Photography allowed in most locations, some restrictions at temples</li>
<li><strong>Languages:</strong> Tour conducted in English with Tamil/Sinhala translation available</li>
<li><strong>Accessibility:</strong> Some locations may not be fully accessible for wheelchairs</li>
<li><strong>Age Restriction:</strong> Suitable for all ages, children under 2 are free</li>
</ul>

<h3>What to Bring</h3>
<ul>
<li>Comfortable walking shoes</li>
<li>Sun hat and sunscreen</li>
<li>Camera</li>
<li>Small backpack for personal items</li>
<li>Cash for personal purchases</li>
</ul>''',
        'additional_info_title': 'Essential Information & Tips',
        'cta_title': 'Make this Cordelia cruise stop truly unforgettable',
        'cta_description': 'Experience Jaffna\'s vibrant culture, history, and nature\'s bounty with Lanka Getaways. Book your excursion today and create lasting memories on this bewitching Sri Lankan island.',
        'is_active': True,
        'slug': 'jaffna-town-excursion-cordelia-cruises'
    }
    
    app = create_app()
    
    with app.app_context():
        # Check if the excursion already exists
        existing = SpecialExcursion.query.filter_by(slug=jaffna_data['slug']).first()
        
        if existing:
            print(f"Jaffna excursion already exists with ID: {existing.id}")
            print("Updating existing excursion...")
            
            # Update the existing excursion
            for key, value in jaffna_data.items():
                if key != 'slug':  # Don't update the slug
                    setattr(existing, key, value)
            
            try:
                db.session.commit()
                print("✅ Successfully updated Jaffna Town Excursion!")
                print(f"   - ID: {existing.id}")
                print(f"   - Title: {existing.title}")
                print(f"   - Slug: {existing.slug}")
                print(f"   - Price: ${existing.price}")
                print(f"   - Duration: {existing.duration}")
                return existing
            except Exception as e:
                db.session.rollback()
                print(f"❌ Error updating excursion: {str(e)}")
                return None
        else:
            # Create new excursion
            print("Creating new Jaffna Town Excursion...")
            
            jaffna_excursion = SpecialExcursion(**jaffna_data)
            
            try:
                db.session.add(jaffna_excursion)
                db.session.commit()
                print("✅ Successfully added Jaffna Town Excursion!")
                print(f"   - ID: {jaffna_excursion.id}")
                print(f"   - Title: {jaffna_excursion.title}")
                print(f"   - Slug: {jaffna_excursion.slug}")
                print(f"   - Price: ${jaffna_excursion.price}")
                print(f"   - Duration: {jaffna_excursion.duration}")
                return jaffna_excursion
            except Exception as e:
                db.session.rollback()
                print(f"❌ Error adding excursion: {str(e)}")
                return None

if __name__ == '__main__':
    excursion = add_jaffna_excursion()
    if excursion:
        print(f"\n🎉 Jaffna excursion is now available at: /special-excursion/{excursion.slug}")
        print("You can also manage it through the admin panel at: /admin/special-excursions")
    else:
        print("❌ Failed to add/update the excursion. Please check the error messages above.")
