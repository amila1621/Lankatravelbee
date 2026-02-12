"""
Temporary patch for SQLAlchemy bug where 'insert_into' is referenced but not defined.
This fixes the NameError: name 'insert_into' is not defined in SQLAlchemy's compiler.
"""

import sys
from pathlib import Path

def patch_sqlalchemy():
    """
    Patch the SQLAlchemy compiler to fix the insert_into bug
    """
    try:
        # Find SQLAlchemy installation path
        import sqlalchemy
        sql_lib_path = Path(sqlalchemy.__file__).parent
        
        # Path to the compiler file that contains the bug
        compiler_file = sql_lib_path / "sql" / "compiler.py"
        
        if not compiler_file.exists():
            print(f"Compiler file not found at: {compiler_file}")
            return False
            
        # Read the file
        with open(compiler_file, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Check if the bug exists (the line with 'insert_into')
        if 'insert_into' in content and 'is_embedded_select = compound_index is not None or insert_into' in content:
            print("Found the bug in SQLAlchemy compiler, applying patch...")
            
            # Replace the buggy line with the correct one
            patched_content = content.replace(
                'is_embedded_select = compound_index is not None or insert_into',
                'is_embedded_select = compound_index is not None or insert_inhref'
            )
            
            # Write the patched content back
            with open(compiler_file, 'w', encoding='utf-8') as f:
                f.write(patched_content)
                
            print("SQLAlchemy compiler patched successfully!")
            return True
        else:
            print("Bug pattern not found in compiler file")
            # Try to find the exact problematic line
            import re
            matches = re.findall(r'is_embedded_select = .*insert_into', content)
            if matches:
                print(f"Found problematic lines: {matches}")
            return False
            
    except Exception as e:
        print(f"Error patching SQLAlchemy: {e}")
        import traceback
        traceback.print_exc()
        return False

if __name__ == "__main__":
    patch_sqlalchemy()