#!/usr/bin/env python3
"""
Script to populate special excursions from the PostgreSQL dump data
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app import create_app
from app.models import SpecialExcursion
from app.extensions import db
from datetime import datetime

def populate_special_excursions():
    """Populate special excursions with data from PostgreSQL dump"""
    
    app = create_app()
    
    with app.app_context():
        # Clear existing special excursions
        SpecialExcursion.query.delete()
        
        # Data from PostgreSQL dump
        excursions_data = [
            {
                'id': 2,
                'title': 'Jaffna Town Excursion',
                'subtitle': 'Ride through the heart of Jaffna on the rich journey end.',
                'description': '''Welcome to the jewel of Northern Sri Lanka! This Jaffna excursion brings out a rich mixture of ancient heritage, vibrant culture, and scenic beauty with Lanka Getaways. Leave your Cordelia Cruise behind and step into a world where every nook conveys stories of resilience, tradition, and charm. Our well-designed itinerary assures one to be amidst action by booking the essence of Jaffna itself in promising an unforgettable adventure at this cruise stop.''',
                'image': None,
                'price': None,
                'duration': '',
                'max_participants': None,
                'location': '',
                'meeting_point': '',
                'inclusions': '',
                'exclusions': '',
                'additional_info': '''Lanka Getaways is not just an excursion, it is a personalized experience, getting a real feel for what's truly inside of Jaffna. Be assured that our professional team works towards your comfort and satisfaction, thus making your excursion as enriching and enjoyable as possible in Jaffna. You can enjoy Jaffna's hidden gems and popular attractions at your pace, with customized itineraries, attention to detail, expert guidance from our partners who understand and love this vibrant region.

Make this Cordelia cruise stop truly unforgettable with Lanka Getaways as you explore Jaffna and its vibrant culture, history, and nature's bounty.

Book your excursion today and create lasting memories on this bewitching Sri Lankan island.''',
                'slug': 'jaffna-town-excursion',
                'is_active': True,
                'created_at': datetime(2025, 6, 15, 8, 35, 17, 590403),
                'updated_at': datetime(2025, 6, 15, 8, 35, 17, 590411),
                'tour_id': None,
                'itinerary': '''Tour Highlights

Nallur Kandaswamy Temple

Begin by visiting one of the most sacred Hindu shrines in Sri Lanka, the Nallur Kandaswamy Temple. This sacred place has been built with highly impressive Dravidian architecture and dashing sculptures with very warm, multicolored cultural practices.

Jaffna Public Library

Next, visit the famous Jaffa Public Library, a symbol of resilience and rebirth. This library, located in a building with enthralling architecture and boasting a large collection of ancient manuscripts and modern literature, in itself stands as a testimony to the unconquerable spirit of Jaffna.

Jaffna Fort

Explore Jaffna Fort and be transported back in time to the 17th century among its majestic walls. Wander through ruins of colonial history, coupled with breathtaking views of panoramic landscapes.

Jaffna Market

Engage with lively local life at Jaffna Market. Interact with friendly vendors, sample some strange varieties of fruits, and shop for traditional handicrafts and spices to soak in local culture.

Casuarina Beach

Have some leisure time at the rather quiet and glimmering water stretches of Casuarina Beach. Stroll along the beaches or have a refreshing swim in the ocean as you enjoy the tranquility of this beach stretch.

6. Rio Ice Cream
Get your sweet tooth cravings at the popular Rio Ice Cream parlor. Savor the excellent and mouth-watering flavors that have made Rio one of the top spots among locals and travelers alike.

Jaffna Archaeological Museum

Visit the Jaffna Archaeological Museum to know more about the historical culture of this land. The displays are brimming with ancient antiquities, cultural fragments, and historical treasures.

Taste Jaffna Mud Crabs

Finally, let your tour end with a delicious treat; the longest list of culinary enjoyments includes the taste of Jaffna Mud Crabs. Relish this homegrown delicacy, famous for its peculiar taste and freshness of meat, extremely tender.''',
                'additional_info_title': 'Why Choose Lanka Getaways for Your Jaffna Stop?',
                'cta_title': 'For more information or to book Your Jaffna City Tour, contact us now!',
                'cta_description': ''
            },
            {
                'id': 3,
                'title': 'Galle City Tour',
                'subtitle': 'Unfold Coastal Charms of Galle with Lanka Getaways!',
                'description': '''Step off Cordelia Cruise and wander into Galle, a coastal gem of Sri Lanka that is drenched in history and scenic wonders and assures you a blend of history, culture, and beauty. Let Lanka Getaways take you on a Galle City Tour, where every street and shore whispers tales of colonial grandeur, local life, and seaside serenity. Our thoughtfully planned itinerary will give you the best of times, full of discovery and delight, and that is what shall truly be an outstanding cruise-stop.''',
                'image': None,
                'price': None,
                'duration': '',
                'max_participants': None,
                'location': '',
                'meeting_point': '',
                'inclusions': '',
                'exclusions': '',
                'additional_info': '',
                'slug': 'galle-city-tour',
                'is_active': True,
                'created_at': datetime(2025, 6, 15, 14, 50, 37, 496613),
                'updated_at': datetime(2025, 6, 15, 14, 50, 37, 496619),
                'tour_id': None,
                'itinerary': '''Highlights of the Tour 

Galle Fort

Begin the Galle city tour with its crowning jewel: the Galle Fort, a UNESCO World Heritage Site. Take a stroll inside this living museum where cobblestone lanes and buildings of colonial architecture blend into an idyllic portrait with its Portuguese and Dutch history. The panoramic views of the ocean play along while old-fashioned shops, cafes, and museums invite you to have a look at them. 

Unawatuna Beach

Dedicate some time for complete relaxation at Unawatuna, one of the most famous and beautiful beaches in Sri Lanka. Swim in turquoise waters, bask in golden sunshine, or take a leisurely wander along palm-fringed shorelines.

Dutch Reformed Church

This indeed is a wonder of the 17th century and is located inside the fort, thus worth a visit. Notice its colonial architecture and serene atmosphere while learning from your hosts the rich history of this oldest Protestant church on the island.

Maritime Museum

Get to know the legacy left behind by the seafaring past of Galle through visits to the engaging Maritime Museum, which unravels shipwrecks and recovered marine artifacts detailing exhibits of ancient routes of navigation that once did connect Galle to the world.

Lighthouse-Galle

Next, visit the Galle Lighthouse, situated at the southern end of the fort, well above its walls—views of the Indian Ocean from one vantage point after another; all in all, this is a good location for a nice photo session. 
All Saints Church

Visit an Anglican place of worship in Gothic style—the All Saints Church—more famous for its exquisitely beautiful stained glass windows and the atmosphere of calm infusing its environs. This is most certainly a monument to Galle's great priestly past.

Gem Museum

Visit the Gem Museum and indulge in the beauty of Sri Lanka's beautiful gems. Witness the finer display of this very industry existing on the island, together with its display of precious stones. You may even want to pick up a special souvenir upon visiting.

Turtle Hatchery

Visit one of the Turtle Hatcheries for more insight on the sea turtles conservation program. Get up close with these magnificent creatures; do so by supporting the work put in at this place for their protection and rehabilitation.

Savor Local Cuisine

Not to forget, Galle is abound with old-fashioned restaurants; hop in for local flavors. Let the taste buds run out of excitement with traditional Sri Lankan cuisine, full of flavor—be it spicy curries or the freshness of seafood.

Snorkeling & Diving (On Extra Charges)

The adventurous can take up snorkeling and diving as extra activities to discover Galle's colorful underwater world off its coastlines. Colorful coral reefs and marine life come alive at an extra cost worth every bit of it. 

Old Dutch Hospital

Take a stroll around the Old Dutch Hospital that has since been restored as a modern shopping and dining arcade. Refresh or dine in this beautifully restored colonial building.

Handunugoda Tea Estate

Finally, familiarize yourself with the diversified environs at Handunugoda Tea Estate, producers of award-winning artisanal teas. You will take a guided tour around, know about the process, and have a sample of the finest possible teas available there in Sri Lanka.''',
                'additional_info_title': '',
                'cta_title': 'Book your Galle City Tour today and discover the charming glamour of Sri Lanka\'s southern gem.',
                'cta_description': ''
            },
            {
                'id': 4,
                'title': 'Trincomalee City Tour',
                'subtitle': 'Discover the Wonders of Trincomalee with Lanka Getaways!',
                'description': '''Welcome to Trincomalee, the coastal paradise of Sri Lanka, complete with perfect beaches, crystal-clear waters, and vibrant marine life. During your stop with Cordelia Cruises, Lanka Getaways gives you once-in-a-lifetime opportunity to visit this lovely town. We have structured our Trincomalee City Tour to give you definite inky highlights of the rich cultural heritage while soaking in some marine adventures that will be etched in your memory forever.''',
                'image': None,
                'price': None,
                'duration': '',
                'max_participants': None,
                'location': '',
                'meeting_point': '',
                'inclusions': '',
                'exclusions': '',
                'additional_info': '',
                'slug': 'trincomalee-city-tour',
                'is_active': True,
                'created_at': datetime(2025, 6, 15, 14, 52, 18, 361386),
                'updated_at': datetime(2025, 6, 15, 14, 52, 18, 361395),
                'tour_id': None,
                'itinerary': '''Highlighted Places

Thirukoneswaram Temple

Satisfy your sense of adventure by visiting the beautiful Thirukoneswaram Temple mounted upon Swami Rock. This sacred site features a grand view of the Indian Ocean and a serene atmosphere. Much is architecturally observed in the ancient Hindu temple architecture while one basks in serenity within this holy place.

Fort Frederick

Visit this 17th-century colonial fort, Fort Frederick, and uncover its history. Walk along the well-preserved fortifications and learn from the interesting anecdotes about its strategic importance and delegates or rulers through different colonial powers.

Trincomalee War Cemetery

The Trincomalee War Cemetery is a very well-maintained cemetery of Allied soldiers who died during the War. Reflecting on touching history while in serene surroundings, this sober place captures it all.

Kanniya Hot Water Springs

Treat yourself to the remedial charm of Kanniya Hot Water Springs. It's got seven natural springs, all seeming almost remedial in nature. Soak your feet briskly in warm water and feel the serenity of the surroundings at this quirky attraction.

Marble Beach

Marble Beach: Spend some tranquil moments on this beach, with soft white sand and gently lapping crystal clear waters. Swim, sunbathe, or simply, by whatever way, get enchanted by the scenery, by all means, this beach is to relax.


Pathirakali Amman Temple

With vibrantly colored and decorated in Dravidian architectural style, this building houses an intricately detailed masterpiece in carvings. Get engaged in spirituality and cultural heritage inside this highly revered temple.

Optional Marine Adventure

Whale & Dolphin Watching

Take an exciting Whale & Dolphin Watching trip in a private boat. Get close views of Dolphins playing and leaping gracefully and Whales, the largest mammals, living in their own natural habitat. Capture brilliant images in your cameras and store lasting memory of this marvelous marine safari. 

This package also include:

• Refreshments on board with snacks and water bottles.
• A complimentary ride to Thirukoneswaram Temple for a tranquil end to your day.''',
                'additional_info_title': '',
                'cta_title': 'Book a Trincomalee City Tour today for the best out of your voyage across Sri Lanka.',
                'cta_description': ''
            }
        ]
        
        # Add each excursion
        for excursion_data in excursions_data:
            excursion = SpecialExcursion(**excursion_data)
            db.session.add(excursion)
        
        # Commit the changes
        db.session.commit()
        
        print(f"Successfully populated {len(excursions_data)} special excursions!")
        
        # Print summary
        for excursion in SpecialExcursion.query.all():
            print(f"- {excursion.id}: {excursion.title} ({excursion.slug})")

if __name__ == '__main__':
    populate_special_excursions()
