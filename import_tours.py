#!/usr/bin/env python
"""
Script to import tour data with column mapping to handle schema differences.
"""

import subprocess
import re
import tempfile
import os

def import_tours_with_mapping():
    """Import tour data by mapping the old schema to the new schema."""
    
    print("Reading the dump file...")
    with open("dump (22).sql", 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Find all tour INSERT statements
    # The pattern matches INSERT INTO public.tour VALUES (...)
    tour_inserts = re.findall(r'INSERT INTO public\.tour VALUES \([^;]*\);', content, re.MULTILINE)
    
    print(f"Found {len(tour_inserts)} tour INSERT statements")
    
    # Create a temporary file with corrected INSERT statements
    with tempfile.NamedTemporaryFile(mode='w', suffix='.sql', delete=False) as temp_file:
        # First, disable foreign key checks
        temp_file.write("-- Temporarily disable foreign key checks\n")
        temp_file.write("SET session_replication_role = replica;\n\n")
        
        # Process each tour INSERT statement
        for i, insert_stmt in enumerate(tour_inserts):
            # Parse the values from the INSERT statement
            # This is complex because the values contain text with commas and quotes
            try:
                # Extract the values part (everything between VALUES ( and );)
                values_match = re.search(r'VALUES \((.*)\);', insert_stmt, re.DOTALL)
                if values_match:
                    values_str = values_match.group(1)
                    
                    # This is tricky because of nested quotes and commas in the text
                    # We need to parse the CSV-like structure carefully
                    values = parse_values(values_str)
                    
                    if len(values) >= 11:  # Need at least id, title, subtitle, description, itinerary, image, subcategory_id, slug
                        # Create INSERT with explicit column names to match current schema
                        # Current schema: id, title, subtitle, description, itinerary, inclusions, exclusions, additional_info, image, views, subcategory_id, slug, duration
                        # The dump seems to have: id, title, subtitle, description, itinerary, inclusions, exclusions, additional_info, image, ?, subcategory_id, slug, duration
                        # (there might be an extra field like 'type' that's not in current schema)
                        
                        # Adjust for schema differences
                        tour_id = values[0]
                        title = values[1] if len(values) > 1 else "''"
                        subtitle = values[2] if len(values) > 2 else "''"
                        description = values[3] if len(values) > 3 else "''"
                        itinerary = values[4] if len(values) > 4 else "''"
                        inclusions = values[5] if len(values) > 5 else "''"
                        exclusions = values[6] if len(values) > 6 else "''"
                        additional_info = values[7] if len(values) > 7 else "''"
                        image = values[8] if len(values) > 8 else "''"
                        
                        # Handle the potential extra field (might be 'type' field)
                        offset = 0
                        if len(values) > 11:  # If there are more than expected, there's an extra field
                            # Skip the extra field (likely 'type')
                            offset = 1
                        
                        views = values[9 + offset] if len(values) > (9 + offset) else "0"
                        subcategory_id = values[10 + offset] if len(values) > (10 + offset) else "1"  # Default to 1
                        slug = values[11 + offset] if len(values) > (11 + offset) else f"'tour-{tour_id}'"
                        duration = values[12 + offset] if len(values) > (12 + offset) else "''"
                        
                        # Create the corrected INSERT statement
                        corrected_insert = f"INSERT INTO tour (id, title, subtitle, description, itinerary, inclusions, exclusions, additional_info, image, views, subcategory_id, slug, duration) VALUES ({tour_id}, {title}, {subtitle}, {description}, {itinerary}, {inclusions}, {exclusions}, {additional_info}, {image}, {views}, {subcategory_id}, {slug}, {duration});"
                        
                        temp_file.write(corrected_insert + "\n")
                    else:
                        print(f"Skipping tour {i+1}, insufficient values: {len(values)}")
                        print(f"Values: {values}")
            except Exception as e:
                print(f"Error parsing tour {i+1}: {e}")
        
        # Re-enable foreign key checks
        temp_file.write("\n-- Re-enable foreign key checks\n")
        temp_file.write("SET session_replication_role = DEFAULT;\n")
        
        temp_filename = temp_file.name
    
    print(f"Created temporary file: {temp_filename}")
    
    # Import the corrected tour data
    print("Importing corrected tour data...")
    result = subprocess.run([
        'psql', 
        '-d', 'lkgetaways', 
        '-U', 'admin', 
        '-h', 'localhost', 
        '-f', temp_filename,
        '--set', 'ON_ERROR_STOP=0'
    ], capture_output=True, text=True)
    
    if result.returncode != 0:
        print(f"Tour data import completed with errors:\n{result.stderr}")
    else:
        print("Tour data imported successfully!")
    
    # Clean up
    os.unlink(temp_filename)

def parse_values(values_str):
    """Parse the values string accounting for nested quotes and commas."""
    values = []
    current_value = ""
    in_quotes = False
    quote_char = None
    i = 0
    
    while i < len(values_str):
        char = values_str[i]
        
        if not in_quotes:
            if char == "'" or char == '"':
                in_quotes = True
                quote_char = char
                current_value += char
            elif char == ',':
                values.append(current_value.strip())
                current_value = ""
            else:
                current_value += char
        else:
            current_value += char
            if char == quote_char:
                # Check if this is an escaped quote (doubled)
                if i + 1 < len(values_str) and values_str[i + 1] == quote_char:
                    # This is an escaped quote, add the next one too
                    current_value += values_str[i + 1]
                    i += 1  # Skip the next quote since we've already added it
                else:
                    # End of quoted string
                    in_quotes = False
                    quote_char = None
            elif char == '\\':
                # Handle backslash escapes
                if i + 1 < len(values_str):
                    current_value += values_str[i + 1]
                    i += 1  # Skip the next character since we've already added it
        i += 1
    
    # Add the last value
    if current_value.strip():
        values.append(current_value.strip())
    
    return values

if __name__ == "__main__":
    import_tours_with_mapping()
    
    # Verify the import
    import subprocess
    result = subprocess.run([
        'psql', 
        '-d', 'lkgetaways', 
        '-U', 'admin', 
        '-h', 'localhost', 
        '-c', 'SELECT COUNT(*) FROM tour;'
    ], capture_output=True, text=True)
    
    print(f"\nTours count after import: {result.stdout.strip()}")