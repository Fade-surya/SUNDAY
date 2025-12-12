# Sunday Ecommerce Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern ecommerce leaders (Shopify, Etsy, Amazon) with a clean, trust-building aesthetic that emphasizes product photography and streamlined shopping experience.

## Core Design Principles
1. **Product-First**: Visual hierarchy prioritizes product imagery and clear pricing
2. **Trust & Clarity**: Clean layouts, readable typography, obvious CTAs
3. **Efficient Shopping**: Minimal friction from browse to checkout

## Typography System

**Font Families** (Google Fonts):
- Primary: Inter (clean, modern sans-serif for UI and body)
- Accent: Cabinet Grotesk or Sora (for headings and branding)

**Hierarchy**:
- Hero/H1: 4xl to 5xl (bold)
- Section Headers/H2: 3xl (semibold)
- Product Titles: xl to 2xl (medium)
- Body Text: base (regular)
- Captions/Meta: sm (regular)
- Price Display: lg to xl (semibold)

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Micro spacing: 2, 4
- Component padding: 6, 8
- Section spacing: 12, 16, 20, 24

**Container Strategy**:
- Max-width: 7xl for main content areas
- Product grids: max-w-6xl
- Cart/Checkout: max-w-3xl

## Component Library

### Homepage

**Navigation Header**:
- Logo left-aligned
- Main navigation (Shop, Categories, About)
- Search bar centered (expandable on mobile)
- Icons right: Cart (with badge), Admin login
- Sticky on scroll with subtle shadow

**Hero Section** (50-60vh):
- Full-width product lifestyle image
- Overlay text: "Sunday" tagline + primary CTA
- CTA button with backdrop blur effect

**Featured Products Grid**:
- 4 columns desktop (grid-cols-4), 2 mobile (grid-cols-2)
- Product cards: Image, title, price, quick-add button
- Hover: subtle lift effect (transform scale)

**Category Navigation**:
- Horizontal scrollable pills/chips on mobile
- Grid layout on desktop
- Icons + category names

**Instagram Feed Section**:
- Grid of 6-8 recent posts (grid-cols-3 md:grid-cols-4)
- "Follow us @Sunday" header
- Link to Instagram profile

**Footer**:
- 3-column layout: About/Links, Customer Service, Social
- Newsletter signup form
- Payment method icons
- Copyright and policies

### Product Listing Page

**Layout**:
- Sidebar filters (collapsible on mobile): Categories, Price range, Ratings
- Main grid: 3-4 columns desktop, 2 mobile
- Sort dropdown: Price, Rating, New arrivals

**Product Cards**:
- Square aspect ratio images (aspect-square)
- Product title (2 line clamp)
- Star rating display
- Price (bold) + original price (strikethrough if sale)
- Quick view button on hover

### Product Detail Page

**Split Layout**:
- Left: Image gallery (60%) - Main image + thumbnail strip below
- Right: Product info (40%) - Title, price, rating, description, size/variant selectors, Add to Cart CTA

**Tabs Section** (below fold):
- Description, Specifications, Reviews
- Tab content in contained max-w-4xl

### Shopping Cart

**Layout**:
- Cart items list (image thumbnail, title, price, quantity stepper, remove)
- Right sidebar: Order summary card (sticky)
- Summary: Subtotal, shipping, total, Checkout CTA
- Empty state: Illustration + "Continue Shopping" link

### Admin Dashboard

**Sidebar Navigation** (fixed left, 240px):
- Logo/Brand
- Menu items: Products, Orders, Admins, Settings
- Active state indicator

**Main Content Area**:
- Page header: Title + primary action button
- Data tables: Clean rows, alternating subtle backgrounds
- Action buttons: Edit (icon), Delete (icon)
- Forms: Single column, clear labels above inputs, full-width submit button

**Product Management**:
- Image upload area with drag-and-drop zone
- Form fields: Title, Description (textarea), Price, Category (dropdown), Stock
- Image preview thumbnails with remove option

## Icon System
**Heroicons** (outline for navigation, solid for actions):
- Shopping cart, user, search, chevrons
- Plus/minus for cart quantity
- Pencil (edit), trash (delete)
- Star (ratings), check (success)

## Component Patterns

**Buttons**:
- Primary: px-8 py-3, rounded-lg, font-medium
- Secondary: border, px-6 py-2
- Icon buttons: p-2, rounded-full

**Input Fields**:
- Standard: border, rounded-md, px-4 py-2.5
- Focus: ring effect
- Labels: text-sm, mb-2, font-medium

**Cards**:
- Product: rounded-lg, overflow-hidden, shadow-sm on hover
- Info cards: p-6, border, rounded-lg

**Badges**:
- Sale/New: px-2 py-1, text-xs, rounded, font-semibold
- Cart count: absolute positioned, rounded-full, min-w-5

## Images

**Required Images**:
1. **Hero**: Lifestyle product photography (aspirational, curated aesthetic)
2. **Product Images**: Clean white/neutral backgrounds, multiple angles
3. **Category Cards**: Representative product groupings
4. **Instagram Grid**: User-generated content style
5. **Empty States**: Friendly illustrations for cart/no results

**Image Specifications**:
- Hero: 1920x1080 minimum
- Products: Square (800x800 recommended)
- Thumbnails: 200x200
- Instagram: Square crop

## Responsive Breakpoints
- Mobile: Base (full-width, stacked)
- Tablet: md (grid-cols-2)
- Desktop: lg (grid-cols-3/4, sidebar visible)