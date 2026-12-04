# Project memory

## Product intent & audience

- Multi-page (7 routes) marketing/appointment website for Singla Nursing Home, a healthcare facility in Ludhiana, Punjab, India.
- Audience: prospective patients and families seeking general physician/chest care and maternity/women's health services; local patients around Ludhiana (G T Road / Salem Tabri).
- Content policy: only supplied business info; no invented statistics, awards, testimonials, experience claims, or facilities.
- Pages: Home, About Us, Our Doctors, Medical Services, Hospital Facilities, Maternity & Women's Care, Contact/Book Appointment.

## Brand personality & voice

- Welcoming, trustworthy, premium healthcare tone; professional and reassuring, not clinical or generic.
- Clear patient-facing language for services and appointment booking.

## Visual design & UX direction

- Palette: white base, forest green primary, soft sage support, subtle warm gold accents; bright, elegant feel.
- Typography: modern with elegant serif-style headlines paired with clean sans body text.
- Spacious layouts, refined buttons, clean navigation, professional healthcare photography throughout.
- Consistent branding/header/footer across all pages; mobile hamburger menu.
- Accessible, fully responsive desktop + mobile layouts; polished homepage hero and fully developed inner pages.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX) with Tailwind; Lucide React icons; `@/` path alias to `src/`.
- Hash-based routing (`/#/doctors`) so pages work regardless of hosting.
- Appointment/contact form persists to database via an `appointments` table with security rules; submissions private, with validation and on-screen confirmation.
- Phone numbers clickable: 0161-5050500 / 98150-25040; embedded map + "Get Directions" for the Ludhiana address.
- Uses stock/professional healthcare imagery fetched at build time.

## Open questions & assumptions

- Deployment target/host for hash routing not yet specified.
- Whether the appointment form should notify staff (e.g., email/SMS) is unresolved.
- Exact business hours not provided; contact page omits them.