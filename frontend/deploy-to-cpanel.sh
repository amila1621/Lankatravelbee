#!/bin/bash

# Configuration - replace with your actual details
FTP_HOST="http://itint.site/cpanel"
FTP_USER="itinysaq"
FTP_PASS="AoD8oJENsRUg"
REMOTE_DIR="/itinysaq/lankatravelbee.com/dist"  # Typically the web root in cPanel
LOCAL_DIR="dist"          # The directory containing your built files

# Colors for terminal output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if lftp is installed
if ! command -v lftp &> /dev/null; then
    echo -e "${RED}Error: lftp is not installed. Please install it first.${NC}"
    echo "On macOS: brew install lftp"
    echo "On Ubuntu/Debian: sudo apt-get install lftp"
    exit 1
fi

# Check if the local directory exists
if [ ! -d "$LOCAL_DIR" ]; then
    echo -e "${RED}Error: Directory $LOCAL_DIR does not exist.${NC}"
    echo "Please run the build process first."
    exit 1
fi

echo -e "${YELLOW}Starting deployment to cPanel...${NC}"

# Upload files using lftp
lftp -c "
open -u $FTP_USER,$FTP_PASS $FTP_HOST
lcd $LOCAL_DIR
mirror -R --delete --verbose ./ $REMOTE_DIR
bye
"

# Check if the transfer was successful
if [ $? -eq 0 ]; then
    echo -e "${GREEN}Deployment completed successfully!${NC}"
    echo -e "Files have been uploaded to $FTP_HOST/$REMOTE_DIR"
else
    echo -e "${RED}Deployment failed. Please check your credentials and try again.${NC}"
    exit 1
fi
