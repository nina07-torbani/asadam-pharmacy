# ASADAM PHARMACY - Official Website

A modern, responsive, high-performance web platform for **ASADAM PHARMACY**, a retail healthcare and pharmaceutical enterprise located at Satellite Junction - off Medie Accra highway, Greater Accra Region, Ghana.

---

## 🌟 Business Overview
- **Business Name**: ASADAM PHARMACY
- **Activity**: Retails of pharmaceutical products and healthcare services
- **Location**: Satellite Junction - off Medie Accra highway, Ghana
- **Contact Hotline & WhatsApp**: `+(233) 556608282` (Direct WhatsApp: `https://wa.me/233556608282`)
- **Core Principles & Values**: Excellence, Reliability, Superior Service, and Compassion
- **Brand Palette**: Medical Deep Blue (`#0A4D9E`), Clean Health White (`#FFFFFF`), Warm Golden Yellow (`#F59E0B`), WhatsApp Emerald (`#25D366`), and Subtle Slate Accents.

---

## 🚀 Technology Stack
- **HTML5**: Semantic, accessible markup with OpenGraph, ARIA attributes, and SEO meta tags.
- **CSS3 & Tailwind CSS**: Responsive utility layout via Tailwind CDN complemented by custom styles (`css/styles.css`) for subtle glassmorphism, glowing badges, keyframes, and smooth scrolling.
- **Vanilla JavaScript**: Pure, framework-free JS (`js/main.js`) handling navigation drawers, sticky headers, ScrollSpy, number counter animations, multi-step prescription modals, live pharmacy opening status, form validation, direct WhatsApp message formatting & dispatching, and toast notifications.

---

## 💬 WhatsApp Integration Features
- **Direct Contact Submission to WhatsApp**: When a user fills out the Contact Form (Name, Email, Phone, Company, Service, Message) and hits Submit, the form validates the inputs, compiles a clean, formatted prescription/inquiry message, and automatically launches WhatsApp directly targeting **`+233 556608282`**.
- **Prescription Modal WhatsApp Flow**: The "Get Started / Refill Rx" modal gathers the patient's name, phone, requested medicines, and fulfillment preference (pickup or highway delivery) and forwards the structured order straight to the pharmacy's WhatsApp.
- **Floating WhatsApp Quick Button**: Persistent floating action icon on the bottom right of the screen for instant, one-click chatting with the on-duty pharmacist.
- **Fallback Direct Links**: Success confirmation modals include direct links to re-open the chat in case the browser blocked pop-ups.

---

## 📑 Website Sections Included
1. **Top Emergency Bar & Navigation**: Logo, contact link, operating hours, and active navigation links (Home, About, Services, Why Us, Process, Projects, Testimonials, Contact, and "Get Started / Refill Rx").
2. **Hero Section**: Strong headline, patient trust indicators, primary & secondary CTAs, live pharmacist status card, and floating authenticity badges.
3. **About Section**: Community story, mission statement, 4 core pillars (Excellence, Reliability, Superior Service, Compassion), and animated live statistics.
4. **Services Section (6 Cards)**:
   - Prescription Dispensing & Medication Therapy Management (MTM)
   - Over-The-Counter (OTC) Medicines & Daily Wellness
   - Chronic Disease Management & Diagnostic Screenings (BP & Blood Glucose)
   - Express Delivery & Highway Curbside Pickup
   - Clinical Consultations & Triage
   - Medical Supplies & First Aid Equipment
5. **Why Choose Us Section (5 Reasons)**: Genuine FDA-certified medications, qualified pharmacists, prime highway accessibility, fair pricing, and compassionate follow-up.
6. **Our 5-Step Process**: Consultation/Intake → Clinical Review → Precision Dispensing → Patient Counseling → Secure Handover or Highway Delivery.
7. **Community Projects & Initiatives**:
   - Medie-Accra Highway Cardiovascular Screening Project
   - Satellite Junction Basic Schools Deworming & First Aid Drive
   - Maternal & Infant Nutritional Support Outreach
   - Senior Chronic Medication Adherence & Reminder Program
8. **Testimonials**: 3 authentic client reviews from Medie, Satellite Junction, and highway commuters with star ratings.
9. **High-Conversion CTA Banner**: Direct phone dialer and quick prescription refill trigger.
10. **Contact Section**: Form with Full Name, Email, Phone, Company, Service Type, Message, and validation feedback, alongside complete location details and operating hours.
11. **Footer**: Navigation, legal disclaimer, operating schedule, and emergency lines.
12. **Interactive Modals & Utilities**:
    - Multi-Step Prescription Refill & Consultation Modal
    - Contact Form Success Dialog
    - Dynamic Toast Notification System
    - Back-to-Top Floating Button
    - Live Opening Status indicator

---

## 💻 How to Run Locally
1. Simply double-click `index.html` or open it with any web browser (Chrome, Edge, Firefox, Safari).
2. Alternatively, run a local web server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
