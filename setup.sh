#!/bin/bash

echo "🚀 Money Nocode Builder - Setup Script"
echo "========================================"
echo ""

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check Node.js version
echo -e "${BLUE}Checking Node.js version...${NC}"
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}Error: Node.js 18 or higher is required${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js version OK${NC}"
echo ""

# Install dependencies
echo -e "${BLUE}Installing dependencies...${NC}"
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}Error: Failed to install dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Setup backend environment
echo -e "${BLUE}Setting up backend environment...${NC}"
if [ ! -f "apps/backend/.env" ]; then
    cp apps/backend/.env.example apps/backend/.env
    echo -e "${GREEN}✓ Created apps/backend/.env${NC}"
    echo -e "${RED}⚠ Please edit apps/backend/.env and add your API keys${NC}"
else
    echo -e "${GREEN}✓ apps/backend/.env already exists${NC}"
fi
echo ""

# Setup database
echo -e "${BLUE}Setting up database...${NC}"
read -p "Do you want to run database migrations? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd apps/backend
    npx prisma generate
    npx prisma migrate dev --name init
    cd ../..
    echo -e "${GREEN}✓ Database setup complete${NC}"
fi
echo ""

# Build packages
echo -e "${BLUE}Building packages...${NC}"
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}Error: Build failed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Build complete${NC}"
echo ""

# Success message
echo -e "${GREEN}========================================"
echo "✨ Setup Complete!"
echo "========================================${NC}"
echo ""
echo "Next steps:"
echo "1. Edit apps/backend/.env and add your API keys"
echo "2. Run 'npm run dev' to start development servers"
echo "3. Frontend: http://localhost:3000"
echo "4. Backend: http://localhost:4000"
echo "5. API Docs: http://localhost:4000/api/docs"
echo ""
echo "For more information, see README.md"
echo ""
