# AUREVA – Frontend Development README

**Project:** AUREVA – Private Villa Collection  
**Tagline:** Stay Beyond the Ordinary.  
**Project Type:** Luxury Villa Booking & Management Platform  
**Target Market:** United Kingdom and International Luxury Travellers  
**Frontend Stack:** React, TypeScript, Vite  
**Development AI:** Gemini 4 Hydrogen

---

## 1. Project Overview

AUREVA is a premium digital platform for a curated collection of 18 luxury villas in the United Kingdom.

The platform should deliver a high-end hospitality experience through:

- Premium villa discovery and booking.
- Cinematic property presentations.
- Interactive first-person video walkthroughs.
- Guest account and booking management.
- Villa operations and housekeeping management.
- Centralised administration.

This is not a generic property listing website or an Airbnb clone. It should feel like an exclusive luxury hospitality brand.

### Primary Objective

Build a visually exceptional, responsive, accessible, and scalable frontend that encourages direct bookings while supporting the client's existing Airbnb, Booking.com, and other OTA distribution channels.

---

## 2. Instructions for Gemini 4 Hydrogen

Act as a senior frontend architect, luxury hospitality UI/UX designer, and experienced React developer.

Build the AUREVA frontend using production-quality code.

### Mandatory development rules

1. Analyse the existing project structure before creating or modifying files.
2. Reuse existing components and dependencies wherever appropriate.
3. Do not unnecessarily replace working code.
4. Use reusable, modular components.
5. Use TypeScript with strict typing.
6. Maintain consistent design tokens across all portals.
7. Create responsive layouts for desktop, tablet, and mobile.
8. Implement real navigation and functional interactions.
9. Avoid placeholder buttons that do nothing.
10. Do not invent backend API responses or claim integrations are operational.
11. Keep API integration separate from UI components.
12. Use realistic demonstration data only when backend data is unavailable.
13. Include loading, empty, error, and success states.
14. Follow accessibility best practices.
15. Keep the implementation maintainable and scalable.

**Important:** Do not attempt to build every feature in one giant component. Develop the application module by module.

---

## 3. Brand Identity and Design System

### Brand positioning

AUREVA represents exclusivity, privacy, comfort, exceptional service, and carefully selected luxury accommodation.

### Colour palette

| Colour | Hex | Usage |
|---|---|---|
| Deep Charcoal | `#171916` | Primary dark backgrounds |
| Warm Ivory | `#F7F5EF` | Main background |
| Champagne Gold | `#C6A46A` | Accent and highlights |
| Soft Stone | `#E7E3DA` | Cards and surfaces |
| Muted Sage | `#858B78` | Secondary accent |
| Dark Slate | `#343832` | Body text and dark sections |
| Pure White | `#FFFFFF` | Light surfaces |

### Typography

Use a sophisticated editorial typography system.

- Headings: Cormorant Garamond or Playfair Display.
- Body: Inter or Manrope.
- Navigation: Inter Medium.
- Buttons: Inter Medium.

### Design principles

- Luxury editorial aesthetic.
- Large cinematic property photography.
- Generous whitespace.
- Elegant typography.
- Minimal borders and subtle shadows.
- Smooth transitions and refined micro-interactions.
- Avoid excessive gradients, bright colours, and unnecessary animations.
- Avoid generic dashboard templates.
- Maintain consistent button, card, form, and navigation styles.

### Visual references

Use the following websites for design inspiration, not direct copying:

- https://www.onefinestay.com/
- https://www.plumguide.com/
- https://www.airbnb.com/
- https://www.oliverstravels.com/

---

## 4. Recommended Technology Stack

| Category | Technology |
|---|---|
| Framework | React |
| Language | TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| Animation | Framer Motion |
| Advanced animation | GSAP |
| Icons | Lucide React |
| Forms | React Hook Form |
| Validation | Zod |
| API management | Axios |
| Server state | TanStack Query |
| Video playback | HTML5 Video / Video.js |
| Charts | Recharts |
| Date selection | React Day Picker |
| Code quality | ESLint + Prettier |

Before installing anything, inspect `package.json` and reuse compatible existing dependencies.

---

## 5. Application Architecture

Build three separate user experiences within one consistent frontend ecosystem.

### A. Public Website

Routes:

- `/`
- `/villas`
- `/villas/:slug`
- `/experiences`
- `/destinations`
- `/journal`
- `/about`
- `/contact`
- `/login`
- `/register`

### B. Guest Portal

Routes:

- `/guest/dashboard`
- `/guest/bookings`
- `/guest/bookings/:id`
- `/guest/wishlist`
- `/guest/profile`
- `/guest/concierge`
- `/guest/guide`
- `/guest/support`

### C. Operator Portal

Routes:

- `/operator/dashboard`
- `/operator/calendar`
- `/operator/bookings`
- `/operator/housekeeping`
- `/operator/laundry`
- `/operator/inventory`
- `/operator/maintenance`
- `/operator/guest-requests`
- `/operator/tasks`
- `/operator/profile`

### D. Admin Portal

Routes:

- `/admin/dashboard`
- `/admin/properties`
- `/admin/properties/:id`
- `/admin/bookings`
- `/admin/calendar`
- `/admin/staff`
- `/admin/housekeeping`
- `/admin/inventory`
- `/admin/laundry`
- `/admin/maintenance`
- `/admin/payments`
- `/admin/marketing`
- `/admin/analytics`
- `/admin/reports`
- `/admin/settings`
- `/admin/audit-logs`

Use route guards and role-based access control. The backend must ultimately enforce permissions; frontend route protection alone is not security.

---

## 6. Public Website – UI Requirements

### Homepage

Create a cinematic luxury homepage with:

1. Premium announcement bar.
2. Elegant transparent or minimal navigation.
3. Full-screen villa hero photography or video.
4. Headline: "A Private World, Beyond the Ordinary."
5. Supporting text introducing the AUREVA collection.
6. Primary CTA: "Explore the Collection."
7. Secondary CTA: "Discover AUREVA."
8. Villa discovery/search section.
9. Featured villa collection.
10. Interactive video experience introduction.
11. Curated experiences.
12. Brand story.
13. Guest testimonials.
14. Journal/editorial content.
15. Newsletter subscription.
16. Premium footer.

### Villas Listing Page

Include:

- Editorial page heading.
- Search and availability controls.
- Guest count.
- Date selection.
- Location filters.
- Property type filters.
- Guest capacity filters.
- Amenity filters.
- Sorting.
- Villa cards with premium photography.
- Pagination or load more.
- Responsive filter drawer on mobile.

Each villa card should show:

- Property photograph.
- Property name.
- Location.
- Guest capacity.
- Bedroom count.
- Bathroom count.
- Starting price, when available.
- Short description.
- View Villa CTA.

### Villa Detail Page

Each villa page should include:

- Cinematic image gallery.
- Property name and location.
- Short introduction.
- Guest capacity.
- Bedrooms and bathrooms.
- Key amenities.
- Interactive walkthrough CTA.
- Availability calendar.
- Pricing breakdown.
- Booking panel.
- Property description.
- Room and floor details.
- House rules.
- Check-in/check-out information.
- Accessibility details.
- Cancellation policy.
- Nearby attractions.
- Guest reviews.
- Similar properties.

Use a sticky booking panel on desktop and an appropriate mobile booking bar.

---

## 7. Interactive Video Walkthrough

This is one of AUREVA's key differentiators.

Build a guided first-person video navigation experience. It is a collection of connected video clips, not a free-roaming 3D environment.

### User experience

- Guest opens a villa walkthrough.
- A first-person video plays.
- Directional controls appear over the video.
- Guest chooses left, right, or straight.
- The next connected video loads.
- Guest can move between rooms and floors.
- Room and floor information remains visible.

### Required controls

- Play / Pause.
- Mute / Unmute.
- Fullscreen.
- Left navigation.
- Right navigation.
- Straight navigation.
- Back to previous room.
- Floor selector.
- Room selector.
- Exit walkthrough.
- Loading indicator.
- Video error recovery.

### Technical requirements

Represent walkthroughs as connected nodes and edges.

A node contains:

- Node ID.
- Property ID.
- Floor ID.
- Room ID.
- Video URL.
- Poster URL.
- Display name.

An edge contains:

- Source node.
- Destination node.
- Direction.
- Button label.

Use a data-driven navigation structure instead of hardcoding video transitions.

### Performance

- Lazy-load videos.
- Preload likely next clips.
- Use poster images.
- Support responsive playback.
- Handle network failures.
- Provide a standard gallery fallback.

---

## 8. Guest Portal

Build a premium guest dashboard.

### Dashboard

Show:

- Welcome message.
- Upcoming stay.
- Booking status.
- Check-in information.
- Villa information.
- Quick actions.
- Concierge requests.
- Recent notifications.

### Booking Management

- Upcoming bookings.
- Past bookings.
- Booking details.
- Payment status.
- Cancellation status.
- Invoice access.
- Booking modification request.

### Guest Services

- Request housekeeping.
- Request additional towels.
- Request laundry.
- Request transport.
- Request private chef.
- Submit a maintenance issue.
- Contact concierge.

### Digital Guest Guide

Include:

- Property information.
- Wi-Fi details.
- Check-in instructions.
- House rules.
- Emergency contacts.
- Appliance instructions.
- Local recommendations.

Never expose private property or guest information to unauthorised users.

---

## 9. Operator Portal

Create an operational dashboard focused on efficiency and clarity.

### Dashboard

Display:

- Today's arrivals.
- Today's departures.
- Occupied villas.
- Vacant villas.
- Cleaning pending.
- Cleaning in progress.
- Inspections pending.
- Maintenance alerts.
- Open guest requests.

### Housekeeping

Provide:

- Daily cleaning schedule.
- Villa assignment.
- Staff assignment.
- Cleaning checklist.
- Task status.
- Photo evidence.
- Inspection approval.
- Rework request.

Workflow:

`Pending → Assigned → In Progress → Completed → Inspection → Approved`

### Laundry Management

- Laundry collection.
- Washing status.
- Drying status.
- Folding status.
- Delivery status.
- Linen quantities.
- Damaged linen records.

### Inventory

- Item list.
- Current stock.
- Minimum stock.
- Stock movements.
- Purchase records.
- Damaged items.
- Low-stock alerts.

### Maintenance

- Maintenance requests.
- Issue description.
- Property and room.
- Priority.
- Photo upload.
- Assigned technician.
- Job status.
- Completion notes.

---

## 10. Admin Portal

Build an executive-level administration interface.

### Dashboard

Show:

- Total properties.
- Total bookings.
- Occupancy overview.
- Revenue overview.
- Direct booking performance.
- OTA booking overview.
- Upcoming arrivals.
- Upcoming departures.
- Outstanding tasks.
- Operational alerts.

### Property Management

- Create property.
- Edit property.
- Property information.
- Rooms and floors.
- Amenities.
- Gallery management.
- Video management.
- Property availability.
- Pricing and policies.

### Reservation Management

- All bookings.
- Booking details.
- Booking source.
- Payment status.
- Reservation status.
- Guest details.
- Cancellation records.
- Refund status.

### Staff Management

- Create staff accounts.
- Assign roles.
- Assign properties.
- Activate/deactivate accounts.
- Manage permissions.

### Reports and Analytics

- Revenue reports.
- Occupancy reports.
- Booking source reports.
- Direct versus OTA bookings.
- Housekeeping performance.
- Maintenance performance.
- Guest satisfaction.

Use charts, tables, filters, export controls, and date-range selectors.

---

## 11. Component Architecture

Use reusable components.

Suggested structure:

```text
src/
├── app/
│   ├── App.tsx
│   ├── router.tsx
│   └── providers/
├── assets/
│   ├── images/
│   ├── videos/
│   └── fonts/
├── components/
│   ├── ui/
│   ├── common/
│   ├── navigation/
│   ├── property/
│   ├── booking/
│   ├── walkthrough/
│   ├── charts/
│   └── forms/
├── layouts/
│   ├── PublicLayout.tsx
│   ├── GuestLayout.tsx
│   ├── OperatorLayout.tsx
│   └── AdminLayout.tsx
├── features/
│   ├── auth/
│   ├── properties/
│   ├── bookings/
│   ├── walkthrough/
│   ├── guest/
│   ├── housekeeping/
│   ├── laundry/
│   ├── inventory/
│   ├── maintenance/
│   ├── staff/
│   └── analytics/
├── hooks/
├── services/
├── types/
├── schemas/
├── utils/
├── constants/
└── styles/
```

Keep business logic out of presentation components. Use feature-level modules and shared components wherever possible.

---

## 12. API Integration Preparation

The frontend must be ready for backend integration.

Create a central API client:

```text
src/services/api/
├── client.ts
├── auth.api.ts
├── properties.api.ts
├── bookings.api.ts
├── payments.api.ts
├── walkthrough.api.ts
├── housekeeping.api.ts
├── inventory.api.ts
├── maintenance.api.ts
└── analytics.api.ts
```

Use environment variables:

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

Requirements:

- Centralised API configuration.
- Typed request and response interfaces.
- Authentication handling.
- Consistent error handling.
- Loading states.
- API timeout handling.
- TanStack Query for server-state management.

Do not store authentication tokens in localStorage as a substitute for secure session management. Coordinate authentication with the backend.

---

## 13. Responsive Design

Support:

- Desktop: 1440px and above.
- Laptop: 1024px–1439px.
- Tablet: 768px–1023px.
- Mobile: 320px–767px.

### Mobile requirements

- Collapsible navigation.
- Touch-friendly controls.
- Responsive image galleries.
- Mobile booking panel.
- Responsive tables.
- Mobile-friendly operator tasks.
- Full-screen walkthrough experience.
- No horizontal overflow.

---

## 14. Animation and Interaction

Use Framer Motion for:

- Page transitions.
- Navigation animations.
- Card hover effects.
- Modal transitions.
- Section reveals.
- Dropdown interactions.

Use GSAP only where more advanced timeline animation is justified.

Animations should be elegant and subtle. Respect `prefers-reduced-motion`.

Avoid excessive animation that affects performance or accessibility.

---

## 15. SEO and Performance

Implement:

- Semantic HTML.
- Unique page titles.
- Meta descriptions.
- Open Graph metadata.
- Canonical URLs.
- Descriptive image alt text.
- Structured data where appropriate.
- Lazy-loaded images.
- Responsive image sizes.
- Code splitting.
- Route-level lazy loading.
- Optimised font loading.
- Video poster images.
- Appropriate caching.

The public property pages must be indexable. Private guest, operator, and admin pages should not be indexed.

---

## 16. Accessibility

Target WCAG 2.2 AA.

Implement:

- Keyboard navigation.
- Visible focus states.
- Accessible form labels.
- Appropriate colour contrast.
- Screen-reader-friendly controls.
- Accessible dialogs.
- Descriptive button labels.
- Captions or equivalent information for meaningful video content.
- Reduced-motion support.

---

## 17. Development Phases

Build in the following order.

### Phase 1 – Foundation

- Project configuration.
- Design tokens.
- Typography.
- Shared UI components.
- Routing.
- Layouts.

### Phase 2 – Public Website

- Homepage.
- Villas listing.
- Villa details.
- Experiences.
- About.
- Contact.

### Phase 3 – Interactive Experience

- Video player.
- Navigation graph.
- Room navigation.
- Floor navigation.
- Responsive video experience.

### Phase 4 – Guest Portal

- Authentication screens.
- Dashboard.
- Bookings.
- Guest services.
- Digital guest guide.

### Phase 5 – Operator Portal

- Dashboard.
- Calendar.
- Housekeeping.
- Laundry.
- Inventory.
- Maintenance.

### Phase 6 – Admin Portal

- Dashboard.
- Properties.
- Bookings.
- Staff.
- Payments.
- Reports.
- Analytics.

### Phase 7 – Quality Assurance

- Responsive testing.
- Accessibility testing.
- Route testing.
- Form validation.
- Error states.
- Performance optimisation.
- API integration testing.

---

## 18. Frontend Acceptance Criteria

The frontend is ready for backend integration when:

- All defined routes work.
- All portals have consistent layouts.
- Navigation is functional.
- Forms have validation.
- UI components are reusable.
- Responsive layouts work.
- Walkthrough navigation works with test video data.
- Loading and error states are implemented.
- Role-specific navigation is implemented.
- API calls are centralised.
- No critical console errors remain.
- No obvious broken links or inactive controls remain.
- Public pages have appropriate SEO metadata.
- Accessibility has been reviewed.

---

## 19. Final Instruction to Gemini 4 Hydrogen

Start by inspecting the existing repository and reporting:

1. Current framework and dependencies.
2. Existing folder structure.
3. Reusable components.
4. Missing frontend modules.
5. Potential architecture issues.

Then propose a short implementation plan.

After approval, implement the frontend phase by phase.

Prioritise the visual quality of the public homepage and villa detail pages, followed by the interactive video walkthrough. Maintain the same AUREVA brand identity throughout the guest, operator, and admin portals.

**The final result must look and behave like a premium UK luxury hospitality platform, not a generic property management dashboard.**