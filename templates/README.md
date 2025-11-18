# Money Nocode Builder - Templates

This directory contains pre-built templates that users can choose from when generating their applications. Each template includes:

- **template.json**: Configuration file with metadata and features
- **app/**: Sample page implementations
- **components/**: Reusable components specific to the template

## Available Templates

### 1. Blog Template
**Category**: Blog
**Complexity**: Beginner
**Price**: Free

A full-featured blog platform with MDX support, SEO optimization, and comment system.

**Features**:
- MDX Blog Posts
- SEO Optimization
- Comment System
- Tag & Category Management
- RSS Feed
- Dark Mode
- Search Functionality
- Social Sharing

**Tech Stack**: Next.js 14, TailwindCSS, MDX, PostgreSQL, Prisma

---

### 2. E-commerce Store
**Category**: E-commerce
**Complexity**: Intermediate
**Price**: $29

Complete online store with shopping cart, checkout, and payment processing.

**Features**:
- Product Catalog
- Shopping Cart
- Stripe Integration
- Order Management
- Inventory Tracking
- Customer Accounts
- Wishlist
- Product Reviews
- Discount Codes
- Admin Dashboard

**Tech Stack**: Next.js 14, TailwindCSS, PostgreSQL, Prisma, Stripe, S3

---

### 3. Portfolio
**Category**: Portfolio
**Complexity**: Beginner
**Price**: Free

Professional portfolio website for developers and designers.

**Features**:
- Project Showcase
- About Me Section
- Skills & Technologies
- Work Experience Timeline
- Blog Integration
- Contact Form
- Testimonials
- Dark Mode
- Responsive Design
- SEO Optimized

**Tech Stack**: Next.js 14, TailwindCSS, Framer Motion, MDX, React Hook Form

---

### 4. SaaS Landing Page
**Category**: Landing Page
**Complexity**: Beginner
**Price**: Free

Modern SaaS landing page with pricing, features, and authentication.

**Features**:
- Hero Section with CTA
- Feature Showcase
- Pricing Tables
- Testimonials
- FAQ Section
- Email Capture
- Authentication
- Analytics Integration
- SEO Optimized
- Mobile Responsive

**Tech Stack**: Next.js 14, TailwindCSS, NextAuth.js, PostgreSQL, Prisma

---

### 5. Admin Dashboard
**Category**: Dashboard
**Complexity**: Intermediate
**Price**: $19

Full-featured admin dashboard with analytics and data visualization.

**Features**:
- Analytics Dashboard
- User Management
- Data Tables
- Charts & Graphs
- Settings Panel
- Notifications
- Search & Filters
- Export Data
- Role-based Access
- Dark Mode

**Tech Stack**: Next.js 14, TailwindCSS, Recharts, TanStack Table, PostgreSQL, Prisma

---

## Template Structure

Each template follows this structure:

```
template-name/
├── template.json         # Template configuration
├── app/                  # Next.js app directory
│   ├── page.tsx         # Main page
│   ├── layout.tsx       # Layout component
│   └── ...              # Additional pages
├── components/          # React components
│   ├── Component1.tsx
│   └── Component2.tsx
├── lib/                 # Utility functions
├── public/              # Static assets
└── README.md           # Template documentation
```

## How Templates Are Used

1. User selects a template from the template marketplace
2. AI code generator uses the template as a base
3. User's natural language prompt customizes the template
4. Generated code includes all template features + customizations
5. User can deploy immediately or further customize

## Adding New Templates

To add a new template:

1. Create a new directory in `/templates`
2. Add `template.json` with all required fields
3. Create sample pages in `app/` directory
4. Add reusable components in `components/`
5. Write comprehensive README.md
6. Update this file with the new template
7. Add template to Prisma seed data

## Template Configuration

Each `template.json` must include:

```json
{
  "name": "Template Name",
  "category": "blog|ecommerce|portfolio|landing|dashboard",
  "description": "Brief description",
  "version": "1.0.0",
  "features": ["Feature 1", "Feature 2"],
  "techStack": {
    "frontend": "Next.js 14",
    "styling": "TailwindCSS",
    ...
  },
  "structure": {
    "pages": [],
    "components": [],
    "api": []
  },
  "pricing": 0,
  "estimatedBuildTime": "5 minutes",
  "complexity": "beginner|intermediate|advanced"
}
```

## License

All templates are included with the Money Nocode Builder platform and are available for use by platform users according to their subscription tier.
