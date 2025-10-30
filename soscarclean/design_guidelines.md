# Design Guidelines - Lavage Auto à Domicile (Loir-et-Cher)

## Design Approach
**Reference-Based Approach**: Drawing inspiration from service marketplace leaders like Uber, TaskRabbit, and local French service platforms. The design emphasizes trust, professionalism, and local presence while maintaining an approachable, family-friendly aesthetic.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: Deep Blue (220 85% 25%) for trust and professionalism
- Dark Mode: Lighter Blue (220 70% 65%) for readability
- Background: Clean whites/off-whites (210 15% 98%) in light mode, dark grays (220 15% 12%) in dark mode

**Accent Colors:**
- Fresh Green (155 65% 45%) for CTAs and success states
- Warm Orange (25 85% 55%) for urgency/limited time elements
- Neutral Grays: (220 10% 85%) for borders and secondary text

**French Touch:**
- Subtle references to French flag colors in small details (navbar, badges)
- Clean, elegant color application befitting French aesthetic sensibilities

### B. Typography
**Primary Font**: Inter or Poppins via Google Fonts
- Headings: 600-700 weight, larger sizes (text-2xl to text-5xl)
- Body: 400-500 weight, readable sizes (text-base to text-lg)
- Accent: 300 weight for elegant secondary text

**French Localization**: Ensure proper handling of French accents and typography conventions

### C. Layout System
**Tailwind Spacing**: Consistent use of 4, 6, 8, 12, 16 units
- Sections: py-16 to py-24 for generous breathing room
- Component spacing: gap-6 to gap-8
- Container: max-width constraints with px-4 to px-8

### D. Component Library

**Navigation**:
- Clean header with company logo and phone number prominently displayed
- Sticky navigation with smooth scrolling to sections
- Mobile hamburger menu with full-screen overlay

**Hero Section**:
- Large, impactful imagery showcasing clean vehicles
- Clear value proposition: "Lavage professionnel à domicile dans le Loir-et-Cher"
- Prominent CTA button "Réserver maintenant"
- Trust indicators: local badges, testimonial count

**Service Cards**:
- Clean card design with service icons
- Pricing clearly displayed
- "À partir de X€" format for transparency

**Booking Form**:
- Multi-step or single-page form with clear progress
- Local address autocomplete for Loir-et-Cher communes
- Time slot picker with availability indicators
- Mobile-optimized inputs

**Admin Interface**:
- Clean table design for booking management
- Status badges with color coding
- Simple filters and search functionality

### E. Images
**Hero Image**: Large, professional photo of a pristine car being washed, preferably showing the mobile service van with local French countryside in background

**Service Images**: 
- Clean, bright photos of different vehicle types (citadine, berline, SUV, utilitaire)
- Before/after comparison shots
- Professional team member photos for trust

**Placement**:
- Hero: Full-width background image with overlay
- Services section: Icon + small supporting images
- Testimonials: Customer photos if available
- About section: Team/equipment photos

## Key Design Principles

1. **Local Trust**: Emphasize Loir-et-Cher presence throughout
2. **Mobile-First**: Prioritize mobile experience for on-the-go bookings
3. **French Standards**: Comply with French web accessibility (RGAA) and legal requirements
4. **Professional Cleanliness**: Design reflects the service quality
5. **Conversion Focus**: Clear CTAs and streamlined booking flow

## Responsive Considerations
- Hero text sizing: Larger on desktop, readable on mobile
- Service grid: 1 column mobile, 2-3 columns tablet/desktop
- Admin table: Horizontal scroll on mobile with key info prioritized
- Touch-friendly buttons: Minimum 44px tap targets

This design approach creates a trustworthy, professional presence that appeals to French customers seeking convenient, quality car washing services in their département.