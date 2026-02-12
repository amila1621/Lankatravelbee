#!/usr/bin/env python
"""
Script to import only the data from the SQL dump, skipping schema definitions.
"""

import subprocess
import re
import tempfile
import os

def extract_data_from_dump(input_file, output_file):
    """
    Extract only the data (INSERT statements) from the SQL dump file.
    """
    print("Extracting data from dump file...")
    
    with open(input_file, 'r', encoding='utf-8') as infile:
        content = infile.read()
    
    # Split the content into lines
    lines = content.split('\n')
    
    # Find the start of the data section (after all the schema definitions)
    # We'll look for lines that start with INSERT
    data_lines = []
    copying_section = False
    
    for line in lines:
        # Skip header comments and schema definitions
        if line.strip().startswith('--'):
            continue
        if line.strip().startswith('SET ') or line.strip().startswith('SELECT pg_catalog.set_config'):
            continue
        if line.strip().startswith('CREATE ') or line.strip().startswith('ALTER '):
            continue
        if line.strip().startswith('COMMENT ON ') or line.strip().startswith('REVOKE ') or line.strip().startswith('GRANT '):
            continue
        
        # Look for COPY commands and their data sections
        if line.strip().startswith('COPY'):
            copying_section = True
            continue  # Skip the COPY command itself
        
        if copying_section and line.strip() == '\\.':
            copying_section = False
            continue  # Skip the end marker
        
        if copying_section:
            continue  # Skip the data in COPY format
        
        # Include INSERT statements and other data-related lines
        if line.strip().upper().startswith('INSERT ') or line.strip() == '' or line.strip().endswith(';'):
            # Fix common issues in the data
            fixed_line = line
            
            # Fix date issues in quote_request - ensure dates are properly quoted
            if 'quote_request' in fixed_line and 'INSERT' in fixed_line.upper():
                # This is a complex regex to fix date values that are treated as integers
                # Look for date patterns that are not properly quoted in the INSERT
                fixed_line = re.sub(r'(\b\d{4}-\d{2}-\d{2}\b)', r"'\1'", fixed_line)
            
            data_lines.append(fixed_line)
    
    # Write the data to the output file
    with open(output_file, 'w', encoding='utf-8') as outfile:
        outfile.write('\n'.join(data_lines))
    
    print(f"Data extraction completed. {len(data_lines)} lines written to {output_file}")

def import_data_only(dump_file):
    """Import only the data from the extracted file."""
    print(f"Importing data from: {dump_file}")
    
    result = subprocess.run([
        'psql', 
        '-d', 'lkgetaways', 
        '-U', 'admin', 
        '-h', 'localhost', 
        '-f', dump_file,
        '--set', 'ON_ERROR_STOP=1'
    ], capture_output=True, text=True)
    
    if result.returncode != 0:
        print(f"Data import failed with error:\n{result.stderr}")
        return False
    else:
        print("Data imported successfully!")
        return True

def main():
    input_file = "dump (22).sql"
    temp_file = "data_only.sql"
    
    # Extract data from the dump
    extract_data_from_dump(input_file, temp_file)
    
    # Import the data
    if import_data_only(temp_file):
        print("\nData import completed successfully!")
        
        # Verify import
        print("\nVerifying import...")
        verify_result = subprocess.run([
            'psql', 
            '-d', 'lkgetaways', 
            '-U', 'admin', 
            '-h', 'localhost', 
            '-c', 'SELECT \'car\' as table_name, COUNT(*) FROM car UNION ALL SELECT \'tour\', COUNT(*) FROM tour UNION ALL SELECT \'blog\', COUNT(*) FROM blog UNION ALL SELECT \'user\', COUNT(*) FROM "user" UNION ALL SELECT \'quote_request\', COUNT(*) FROM quote_request ORDER BY table_name;'
        ], capture_output=True, text=True)
        
        print("Import verification:")
        print(verify_result.stdout)
    else:
        print("\nData import failed.")
    
    # Clean up
    if os.path.exists(temp_file):
        os.remove(temp_file)
        print(f"Temporary file {temp_file} cleaned up.")

if __name__ == "__main__":
    main()