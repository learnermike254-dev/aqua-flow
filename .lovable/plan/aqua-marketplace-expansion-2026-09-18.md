# AQUA Marketplace Expansion

## Goal
Evolve the current working AQUA demo into a polished Kenyan multi-station marketplace with complete buyer and seller journeys, persistent profiles, live Nairobi location tools, and a hybrid Django-ready data layer.

## What will be built

### Shared experience
- Refresh the AQUA visual system around clean white space, water blue, cyan accents, and dark charcoal typography.
- Add a sticky, responsive navigation with active states, mobile menu, cart count, notifications, and account controls.
- Create consistent buttons, form feedback, loading states, empty states, keyboard focus, and accessible labels.
- Add optimized product, seller, customer, and purification imagery rather than emoji-only visuals.

### Public marketplace
- Rebuild the home page with “Pure Water, Delivered Fast,” benefits, four-step ordering, featured sellers, featured products, and seller/customer calls to action.
- Add dedicated Browse, Product Detail, About, Support, FAQ, Privacy, and Terms pages with unique sharing metadata.
- Build browsing filters for location, station, water type, volume, price, rating, sorting, and pagination.
- Add seller profile summaries, product galleries, stock states, purification details, related products, and review breakdowns.

### Buyer journey
- Expand the persistent cart with promo codes and a structured checkout flow.
- Add saved/new delivery addresses with live Nairobi suggestions, delivery time slots, M-Pesa-first payment selection, card/bank transfer options, validation, and confirmation.
- Build a buyer dashboard with active delivery tracking, driver/ETA details, order history, addresses, payment methods, refill reminders, and editable review history.
- Keep cart and demo activity available across browser sessions.

### Seller journey
- Upgrade the current seller area with overview metrics, product and stock management, incoming order accept/reject actions, scheduling, delivery tracking, earnings reports, downloadable statements, review replies, and business settings.
- Preserve station onboarding and activation, while adding license, service-area, banking, hours, and notification fields.

### Accounts and data
- Enable managed authentication and full user profiles for names, phone numbers, addresses, preferences, and role-safe seller membership.
- Add signup, login, email verification state, forgot/reset password, session-aware navigation, and protected dashboards.
- Keep REST calls centralized and support live Django endpoints when configured, with realistic local fallbacks for unfinished endpoints.
- Maintain role authorization on the server; seller roles will not be trusted from browser storage.

### Maps and delivery
- Connect Google Maps for Nairobi address suggestions and map rendering.
- Add bounded, authenticated location lookups with debouncing and caching safeguards.
- Show live station/customer markers and a delivery route presentation while retaining a graceful fallback if mapping is unavailable.

## Technical approach
- Use separate TanStack routes for each shareable page and protected buyer/seller areas.
- Extend the current Context store for temporary UI state; persist durable profiles and account-owned data in Lovable Cloud.
- Model profiles, addresses, seller roles, stations, listings, orders, reviews, payment-method metadata, and refill preferences with row-level access rules.
- Use the existing API service as the single adapter: Django when `VITE_API_BASE_URL` responds, managed data or mock fixtures where the API is not yet available.
- Keep M-Pesa as the default payment presentation; no real money capture will be claimed until provider credentials and Django payment endpoints are supplied.

## Validation
- Verify the primary buyer and seller flows in the browser at desktop and mobile widths.
- Check cart persistence, validation, filters, checkout progress, order transitions, route links, keyboard use, loading/error states, and map behavior.
- Confirm every content page has unique title, description, Open Graph, and Twitter metadata.
