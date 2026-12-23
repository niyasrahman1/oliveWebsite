# Olive Restaurant Website — Product Requirements Document (PRD)

**Document status:** Draft v1.0 — for client discovery and approval  
**Product:** Olive Restaurant Corporate & Multi-Branch Website  
**Platform:** Responsive web application  
**Recommended stack:** Next.js + TypeScript + Tailwind CSS  
**Prepared on:** 22 December 2026

> **Important:** This PRD is a complete planning baseline based on the requirements currently known. Olive Restaurant's logo, exact brand colors, branch list, menu data, contact details, language requirements, content, and final feature decisions have not yet been supplied. These are marked **TBD** and must be confirmed with the client before implementation. Do not treat assumptions in this document as approved client commitments.

---

## 1. Product Overview

Olive Restaurant requires a professional, search-engine-friendly website that presents the restaurant brand, its food, facilities, services, and multiple branches in one central online destination.

The first release is primarily an **informational and brand-presence website**. Visitors should be able to understand the restaurant, explore its menu and imagery, find the most relevant branch, view branch-specific details, get directions, and contact the restaurant.

The website should be designed so that future capabilities—such as table reservations, online ordering, careers, franchise enquiries, and content administration—can be added without rebuilding the core platform.

### 1.1 Product vision

Create a polished, trustworthy, mobile-first restaurant website that:

- Represents Olive Restaurant's brand consistently.
- Showcases all confirmed restaurant branches.
- Makes branch information easy to discover and maintain.
- Presents menu items and food photography clearly.
- Supports organic search visibility and local discovery.
- Converts visitors into calls, direction requests, enquiries, and (if approved) reservations.
- Provides a maintainable technical foundation for future expansion.

### 1.2 Product type

- Multi-page restaurant business website.
- Multi-location / multi-branch information architecture.
- SEO-focused public website.
- Optional CMS/admin system, subject to client approval.

### 1.3 Release scope

**Release 1 — Website launch**
- Public-facing pages.
- Restaurant and brand information.
- Menu presentation.
- Branch directory and individual branch pages.
- Gallery.
- Contact information and enquiry links.
- Technical SEO foundations.
- Responsive design and accessibility basics.

**Potential later releases**
- Admin dashboard / CMS.
- Table reservation workflow.
- Online ordering and payment.
- Careers application workflow.
- Franchise enquiry workflow.
- Customer accounts, loyalty, or other transactional features.

---

## 2. Goals and Success Metrics

### 2.1 Business goals

1. Establish a professional digital presence for Olive Restaurant.
2. Increase discovery of Olive Restaurant and its branches through search engines.
3. Help customers quickly find branch addresses, contact numbers, opening hours, and directions.
4. Present food offerings and restaurant ambience in a compelling way.
5. Increase high-intent actions such as calls, map-direction clicks, WhatsApp enquiries, and approved reservation enquiries.
6. Give the business a scalable platform for adding branches and updating content.

### 2.2 User goals

Visitors should be able to:

- Understand what Olive Restaurant offers.
- Learn about the restaurant and its identity.
- Browse menu categories and items.
- Find all branches in one place.
- View accurate details for a specific branch.
- Open directions in a map application.
- Call or message the relevant branch.
- Find opening hours and available facilities.
- View restaurant and food photographs.
- Submit an enquiry using an approved contact method.

### 2.3 Suggested KPIs

Baseline values should be captured after launch. Targets must be agreed with the client.

| KPI | Measurement |
|---|---|
| Organic search clicks | Google Search Console |
| Organic impressions | Google Search Console |
| Branded search visibility | Search Console query data |
| Branch-page organic traffic | Analytics landing-page reports |
| Call clicks | Analytics event tracking |
| Directions clicks | Analytics event tracking |
| WhatsApp clicks | Analytics event tracking |
| Contact form submissions | Form/analytics events |
| Core Web Vitals | PageSpeed Insights / Search Console |
| Index coverage | Search Console |
| Mobile usability | Device testing and Search Console where available |

SEO rankings and traffic cannot be guaranteed. Results depend on competition, content quality, business profile accuracy, website performance, links, and ongoing work.

---

## 3. Target Users and Personas

### 3.1 Local customer

**Needs:** Find a nearby Olive branch, check its hours, call, and get directions.  
**Primary device:** Mobile phone.  
**Important features:** Branch directory, branch detail page, click-to-call, maps, opening hours.

### 3.2 New customer

**Needs:** Understand the restaurant, food style, menu, quality, ambience, and facilities before visiting.  
**Important features:** Home page, About page, menu, gallery, reviews/testimonials if verified.

### 3.3 Returning customer

**Needs:** Quickly revisit menu, contact details, branch location, or current offers.  
**Important features:** Clear navigation, branch pages, menu, offers if included.

### 3.4 Business / corporate contact

**Needs:** Contact the restaurant regarding events, partnerships, careers, or franchise opportunities if offered.  
**Important features:** Contact page and relevant enquiry forms, subject to scope approval.

### 3.5 Restaurant content manager (if CMS is approved)

**Needs:** Update branch information, menus, photos, offers, and general content without developer assistance.  
**Important features:** Secure admin login, role permissions, validated forms, publish/unpublish controls.

---

## 4. Scope

### 4.1 In scope for Release 1

- Brand-led responsive website.
- Home page.
- About page.
- Menu page.
- Branch listing page.
- Reusable dynamic branch detail pages.
- Gallery page.
- Contact page.
- Optional Offers & Events page, if the client has content.
- Branch contact and map links.
- Social media links.
- Search engine metadata.
- XML sitemap and robots.txt.
- Structured data where eligible and factually supported.
- Image optimization.
- Analytics and Search Console setup, subject to account access.
- Production deployment and handover.

### 4.2 Out of scope unless separately approved

- Online food ordering and delivery management.
- Shopping cart and checkout.
- Payment gateway.
- Customer registration and login.
- Loyalty points or membership.
- Live order tracking.
- Table availability engine.
- Automated reservation confirmation.
- Delivery partner integrations.
- POS or inventory integrations.
- Native Android/iOS application.
- Automated review collection or review manipulation.
- Guaranteed Google ranking.
- Third-party booking or delivery subscriptions.

### 4.3 Scope decision register

| Feature | Initial status | Decision needed |
|---|---|---|
| Online ordering | Not included by default | Client confirmation |
| Table reservation | Not included by default | Client confirmation |
| WhatsApp contact | Proposed | Confirm number and branch routing |
| Admin dashboard | Optional | Decide who updates content |
| Multiple languages | TBD | Confirm languages |
| Offers/events | Optional | Confirm whether regularly updated |
| Careers | Optional | Confirm recruitment needs |
| Franchise enquiry | Optional | Confirm whether franchises are offered |
| Google reviews | Display only if approved and sourced correctly | Confirm method and permissions |

---

## 5. Information Architecture and Sitemap

The site should distinguish between global restaurant information and branch-specific information.

### 5.1 Proposed routes

| Page | Route | Priority | Notes |
|---|---|---:|---|
| Home | `/` | P0 | Main brand and conversion page |
| About | `/about` | P1 | Brand story and restaurant overview |
| Menu | `/menu` | P0 | Menu categories and items |
| Branches | `/branches` | P0 | Directory of all branches |
| Branch detail | `/branches/[slug]` | P0 | One page per branch |
| Gallery | `/gallery` | P1 | Food and ambience photography |
| Offers | `/offers` | P2 | Only if offers are maintained |
| Contact | `/contact` | P0 | General contact and enquiry information |
| FAQ | `/faq` | P2 | Common customer questions |
| Careers | `/careers` | P2 | If recruitment is supported |
| Franchise enquiry | `/franchise` | P3 | Only if applicable |
| Privacy policy | `/privacy-policy` | P1 | Required if forms/analytics collect data |
| Terms | `/terms` | P2 | If applicable |
| 404 | Framework not-found route | P1 | Helpful navigation back to site |

**P0:** Essential for initial launch.  
**P1:** Strongly recommended for launch.  
**P2/P3:** Optional or later release.

### 5.2 Navigation proposal

**Desktop header**
- Olive logo.
- Home.
- About.
- Menu.
- Branches.
- Gallery.
- Contact.
- Primary CTA: Find a Branch or Contact Us.

**Mobile navigation**
- Compact logo.
- Accessible menu toggle.
- Key links.
- Persistent or prominent call/find-branch action where appropriate.

Final navigation labels and order require client approval.

### 5.3 Footer

- Logo and short brand description.
- Main navigation links.
- Branch directory links.
- General contact information.
- Social media links.
- Opening-hours note if global hours are accurate.
- Privacy policy.
- Copyright notice.

Do not show a single global phone number or opening schedule if it could mislead visitors about individual branches.

---

## 6. Functional Requirements

### 6.1 Global layout and navigation

**FR-GEN-01:** Every public page must use a consistent header, navigation, and footer.  
**FR-GEN-02:** Navigation must work on desktop, tablet, and mobile.  
**FR-GEN-03:** The active page or section should be identifiable where appropriate.  
**FR-GEN-04:** Logo click must navigate to the home page.  
**FR-GEN-05:** All interactive controls must have clear labels and keyboard-accessible focus states.  
**FR-GEN-06:** Internal links must use valid routes; no placeholder links in production.

### 6.2 Home page

The home page should quickly communicate the Olive brand and guide visitors to the menu, branches, and contact information.

**Suggested sections**
1. Hero section with approved headline, supporting text, brand imagery, and CTA.
2. Short restaurant introduction.
3. Featured food/menu highlights.
4. Restaurant experience / key differentiators.
5. Branches preview with links to branch details.
6. Gallery preview.
7. Offers or events preview, if active.
8. Testimonials/reviews, only if authentic and approved.
9. Contact/location CTA.
10. Footer.

**Requirements**
- Content must be editable in code or CMS, depending on the approved content model.
- Hero imagery must be optimized and have appropriate alternative text.
- CTA buttons must route to real pages or approved external destinations.
- Avoid unsupported marketing claims such as “best in Kerala” unless substantiated and approved.

### 6.3 About page

**Suggested content**
- Restaurant story and background.
- Brand values and mission, if supplied.
- Cuisine or dining concept.
- Quality/service approach, if verified.
- Brand/restaurant photographs.
- CTA to explore menu or branches.

**Requirements**
- Use client-approved copy.
- Do not invent founding dates, awards, history, certifications, or claims.
- Use descriptive headings and semantic page structure.

### 6.4 Menu page

**Purpose:** Let customers understand what food is available before visiting or contacting a branch.

**Suggested data fields**
- Menu category.
- Item name.
- Description.
- Price (optional, client decision).
- Image (optional).
- Dietary/allergen labels (only when confirmed).
- Availability status (optional).
- Branch applicability.
- Display order.
- Featured flag.

**Functional requirements**
- Display menu categories clearly.
- Allow visitors to navigate between categories.
- Display item names and descriptions.
- Show prices only when supplied and approved.
- If prices vary by branch, make the variation clear.
- If menus vary by branch, allow visitors to select a branch or clearly label the applicable menu.
- Mark unavailable items only if the restaurant provides current availability data.
- Do not claim allergen-free, vegetarian, vegan, halal, or other dietary status without client verification.

**Key decision:** Is the menu common across all branches, or does each branch have its own menu and pricing?

### 6.5 Branch directory page

**Purpose:** Present every active Olive branch in one searchable, scannable directory.

**Suggested branch card content**
- Branch name.
- City/area.
- Address summary.
- Main image.
- Phone number (if approved for display).
- Opening hours summary.
- View Branch Details link.
- Get Directions link.

**Functional requirements**
- List all active branches supplied by the client.
- Each branch card must link to its own detail route.
- Branches should be ordered by a client-approved order or location grouping.
- If branch count becomes large, consider search/filter by city or area.
- Inactive/closed branches must not be presented as currently open.
- Do not show “open now” unless hours, timezone, holidays, and exceptional closures are reliably maintained.

### 6.6 Individual branch detail page

Each branch must have a unique, indexable page generated from a reusable template.

**Proposed page sections**
1. Branch name and location.
2. Branch hero image.
3. Full postal address.
4. Phone number and click-to-call action.
5. Opening hours by day.
6. Map embed or external directions link.
7. Branch-specific photographs.
8. Facilities and services.
9. Branch-specific menu or menu link.
10. Branch-specific offers, if applicable.
11. Customer review link or verified reviews, if approved.
12. Nearby/other Olive branches.
13. Contact CTA.

**Branch data model**
- `name`
- `slug`
- `status` (active, temporarily closed, permanently closed)
- `shortDescription`
- `fullDescription`
- `addressLine1`
- `addressLine2` (optional)
- `area`
- `city`
- `district` (if applicable)
- `state`
- `postalCode`
- `country`
- `latitude` and `longitude` (optional but recommended)
- `phone`
- `alternatePhone` (optional)
- `email` (optional)
- `whatsappNumber` (optional)
- `openingHours`
- `holidayHours` or closure notice (optional)
- `mapUrl`
- `mapEmbedUrl` (optional)
- `coverImage`
- `galleryImages`
- `facilities`
- `menuReference` or branch menu
- `seoTitle`
- `seoDescription`
- `canonicalUrl` (only if needed)
- `displayOrder`
- `createdAt`
- `updatedAt`

**Important:** Branches should be data-driven. Adding a new branch should not require creating a new page component or writing a new route manually.

### 6.7 Gallery page

**Purpose:** Showcase food, restaurant interiors, exteriors, events, and experiences.

**Requirements**
- Group images by category if there are enough assets.
- Use responsive image grids.
- Optimize image size and format.
- Provide meaningful alt text.
- Use a lightbox only if it improves usability and is accessible.
- Obtain permission to publish all supplied images.
- Avoid using stock images as if they depict Olive Restaurant.

### 6.8 Offers and events page (optional)

**Suggested fields**
- Title.
- Description.
- Image.
- Start date.
- End date.
- Applicable branches.
- Terms and conditions.
- Status (draft, published, expired).

**Requirements**
- Expired offers must be removed from active listings or clearly marked expired.
- Do not display an offer without confirmed dates and terms.
- If there are no current offers, hide the page or show an approved alternative.

### 6.9 Contact page

**Suggested content**
- General enquiry details.
- Main office/contact details, if applicable.
- Branch directory links.
- Contact form (optional).
- Social media links.
- Business hours, if applicable.

**Contact form fields (if approved)**
- Name.
- Email or phone (define whether one or both are required).
- Subject/category (optional).
- Message.
- Consent checkbox if needed.

**Requirements**
- Validate inputs on client and server.
- Validate and sanitize server-side.
- Add spam protection/rate limiting.
- Show clear success and error states.
- Do not expose private email credentials or API keys in browser code.
- Define who receives submissions and how they are handled before launch.
- Publish a privacy notice describing data use and retention.

### 6.10 WhatsApp, phone, and map actions

- Phone links should use `tel:` with verified numbers.
- WhatsApp links should use the correct verified business number and country code.
- Directions should use a verified Google Maps URL or coordinates.
- Each branch action must point to that branch, not a shared incorrect destination.
- Track CTA clicks only after analytics consent/configuration requirements are settled.

### 6.11 FAQ page (optional)

- Questions and answers must be supplied or approved by Olive.
- Use accessible accordion controls if collapsible.
- Structured FAQ data should only be added where it follows current search engine guidelines; do not promise a rich result.

---

## 7. CMS and Admin Requirements (Conditional)

A CMS/admin dashboard is **not confirmed**. The client must decide who will maintain content after launch.

### 7.1 Option A — Developer-managed content

- Content is maintained by the development team.
- No admin login.
- Lower initial complexity.
- Updates require a developer deployment or agreed content workflow.

### 7.2 Option B — Admin dashboard

If the client wants self-service updates, include a protected admin area.

**Potential modules**
1. Admin login/logout.
2. Dashboard overview.
3. Branch management.
4. Menu category management.
5. Menu item management.
6. Gallery management.
7. Offers/events management.
8. General website content management.
9. Contact enquiry management (if forms are enabled).
10. SEO title/description management.
11. User/role management, if multiple staff members need access.

### 7.3 Admin roles

Suggested roles:
- **Super Admin:** Full access to all content and settings.
- **Content Manager:** Manage approved website content.
- **Branch Manager:** Manage only assigned branch details, if required.

Role model and permissions require client approval.

### 7.4 Admin security

- Passwords must be hashed using a modern password hashing algorithm.
- Use secure session management.
- Protect admin routes and server actions/API endpoints.
- Apply authorization checks on the server, not only in the UI.
- Validate all submitted data.
- Rate-limit login attempts.
- Use secure cookies in production.
- Keep secrets in environment variables.
- Log important administrative changes where appropriate.
- Provide a process for account recovery and staff offboarding.

---

## 8. SEO Requirements

SEO is a core requirement, not a final-stage decoration. It must be considered in route design, content, rendering, performance, and data structure.

### 8.1 Technical SEO

- Use server-rendered or statically generated content where appropriate.
- Each indexable page must have a unique title and meta description.
- Use canonical URLs where duplicate or near-duplicate content requires them.
- Generate an XML sitemap containing canonical, indexable routes.
- Provide a valid `robots.txt`.
- Use clean, readable URLs.
- Use semantic HTML and a logical heading hierarchy.
- Ensure important content is present in the initial HTML response.
- Add Open Graph and social sharing metadata.
- Use descriptive image filenames where practical.
- Provide image alt text based on the image's actual content.
- Avoid indexing admin, preview, internal search, and other non-public utility routes.
- Configure redirects when URLs change.
- Avoid duplicate pages created by query parameters.
- Use HTTPS across the site.
- Set a consistent preferred hostname (www or non-www).

### 8.2 Local SEO and branch pages

Each branch page should contain unique, useful information:
- Branch name.
- Full verified address.
- Locality/city.
- Branch phone number.
- Opening hours.
- Unique description.
- Real photographs of that branch.
- Map/directions link.
- Relevant menu/facility information.

Do not create thin location pages that only swap the city name. Each page must offer genuine branch-specific value.

### 8.3 Structured data

Use Schema.org structured data only when the displayed information is accurate and eligible.

Potential types:
- `Restaurant` or a more specific suitable subtype for the business.
- `Organization` for the overall brand where appropriate.
- `BreadcrumbList` for page navigation.
- `WebSite` for site-level information.

For multi-branch businesses, represent individual locations accurately. Each branch's structured data should match its visible page content, including address, telephone, opening hours, URL, and geographic coordinates where available.

Do not invent:
- Aggregate ratings.
- Review counts.
- Price ranges.
- Cuisine claims.
- Opening hours.
- Awards.
- Menu items.
- Geographic coordinates.

Validate structured data using relevant search engine testing tools before launch. Structured data does not guarantee enhanced search appearance.

### 8.4 Content SEO

- Research target search terms after branch locations and cuisine are confirmed.
- Use natural language; avoid keyword stuffing.
- Create unique page titles and descriptions.
- Use descriptive headings.
- Include location terms naturally on branch pages.
- Provide helpful, original restaurant and menu descriptions.
- Keep business name, address, and phone data consistent with official business listings.
- Add internal links between menu, branches, and relevant pages.
- Optimize image alt text without stuffing keywords.

### 8.5 Google Business Profile

For each eligible branch:
- Confirm whether a Google Business Profile exists.
- Confirm owner access and verification status.
- Check business name, address, phone, hours, website URL, and category.
- Link each profile to the matching branch page where possible.
- Use the correct branch-specific map destination.
- Establish a process for updating holiday hours and closures.

Website implementation does not replace Google Business Profile management.

### 8.6 SEO acceptance checks

- Every indexable page has a unique title and description.
- Every active branch has a unique URL and useful page content.
- Canonical URLs resolve correctly.
- Sitemap is accessible and contains intended public URLs.
- Robots directives do not block intended pages.
- No broken internal links in launch-critical journeys.
- Structured data has no critical validation errors.
- Pages are crawlable and content is available without relying entirely on client-side rendering.
- Search Console property is verified and sitemap submitted, subject to client access.

---

## 9. UI/UX and Brand Requirements

### 9.1 Brand inputs required

The client must provide:
- Official logo in SVG or high-resolution transparent PNG.
- Brand color guidelines, if available.
- Existing brand fonts, if any.
- Brand usage rules, if any.
- Approved photography.
- Existing marketing materials for reference.

If no brand guide exists, the design team will derive a proposed color palette and typography system from the approved logo and submit it for approval.

### 9.2 Visual direction

Proposed direction: premium, modern, welcoming restaurant experience. This is a design recommendation, not a confirmed Olive brand preference.

The design should:
- Prioritize food photography and clear content.
- Maintain strong contrast and readable typography.
- Use consistent spacing, buttons, cards, and section layouts.
- Avoid excessive animations and distracting effects.
- Use a consistent visual identity across all branch pages.
- Be mobile-first.

### 9.3 Responsive breakpoints

Use the design system's responsive breakpoints consistently. Test at minimum:
- Small mobile.
- Large mobile.
- Tablet.
- Laptop.
- Wide desktop.

Do not rely only on fixed device widths; layouts should adapt fluidly.

### 9.4 Accessibility

Target WCAG 2.2 AA as a design and testing goal where practical.

- Sufficient text/background contrast.
- Keyboard-operable navigation and controls.
- Visible focus indicators.
- Form labels and clear error messages.
- Descriptive link text.
- Appropriate heading structure.
- Alternative text for meaningful images.
- Decorative images ignored by assistive technology.
- Reduced-motion support where animation is used.
- Touch targets suitable for mobile use.

---

## 10. Technical Architecture

### 10.1 Recommended stack

| Layer | Recommendation | Purpose |
|---|---|---|
| Framework | Next.js (App Router) | Routing, rendering, metadata |
| Language | TypeScript | Type safety |
| Styling | Tailwind CSS | Responsive styling |
| UI primitives | Shadcn UI / accessible primitives | Reusable components |
| Database | MongoDB | Content storage if dynamic CMS is required |
| ODM | Mongoose | MongoDB schema and data access |
| Image hosting | Cloudinary or approved image CDN | Image storage/transformation |
| Validation | Zod or equivalent | Input validation |
| Forms | Server-side form handling | Secure submissions |
| Hosting | Vercel or approved platform | Deployment |
| Source control | GitHub | Version control and collaboration |
| Analytics | GA4 or approved alternative | Visitor and conversion measurement |
| Search monitoring | Google Search Console | Indexing and search performance |

**Architecture decision:** A public website with mostly static content may not need MongoDB in the first release. If the client requires frequent self-service updates through an admin dashboard, a database-backed CMS becomes more valuable. Finalize this after the content-management decision.

### 10.2 Rendering strategy

Use the appropriate Next.js rendering mode per route:

- Home/About/Contact: Static generation or revalidation when content is stable.
- Menu: Static generation or revalidation depending on update frequency.
- Branch directory: Server-rendered or statically generated from branch data.
- Branch detail pages: Static generation with revalidation where practical, or server rendering when updates need to appear immediately.
- Admin: Protected, dynamic, non-indexable routes.
- Forms: Server-side processing.

Prefer Server Components for read-heavy public pages. Use Client Components only where interactivity requires them.

### 10.3 High-level architecture

```text
Visitor Browser
      |
      v
Next.js Website
  |-- Public pages
  |-- Dynamic branch routes
  |-- SEO metadata / sitemap
  |-- Server-side data access
  |-- Optional admin area
      |
      +------> MongoDB (if CMS is approved)
      |
      +------> Cloudinary / Image CDN
      |
      +------> Map links / approved map embed
      |
      +------> Email service (if contact form is approved)
      |
      +------> Analytics / Search Console
```

### 10.4 Suggested project structure

```text
olive-restaurant/
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── (website)/
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   │   └── page.tsx
│   │   │   ├── menu/
│   │   │   │   └── page.tsx
│   │   │   ├── branches/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx
│   │   │   ├── gallery/
│   │   │   │   └── page.tsx
│   │   │   ├── offers/
│   │   │   │   └── page.tsx
│   │   │   ├── contact/
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx
│   │   ├── admin/                 # Only if CMS is approved
│   │   ├── api/                   # Only where API routes are needed
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── not-found.tsx
│   │   └── layout.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── home/
│   │   ├── menu/
│   │   ├── branches/
│   │   ├── gallery/
│   │   ├── forms/
│   │   └── ui/
│   ├── lib/
│   │   ├── db/                    # If MongoDB is used
│   │   ├── seo/
│   │   ├── validation/
│   │   ├── utils/
│   │   └── constants/
│   ├── models/                    # If MongoDB/Mongoose is used
│   ├── services/
│   ├── types/
│   └── config/
├── .env.example
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

This is a suggested structure, not a requirement to create unused folders. Keep the implementation as simple as the approved scope allows.

---

## 11. Data Model Proposal (Conditional on CMS)

### 11.1 Branch

```ts
type BranchStatus = "active" | "temporarily_closed" | "permanently_closed";

interface Branch {
  name: string;
  slug: string;
  status: BranchStatus;
  shortDescription?: string;
  description?: string;
  address: {
    line1: string;
    line2?: string;
    area?: string;
    city: string;
    district?: string;
    state: string;
    postalCode?: string;
    country: string;
  };
  coordinates?: {
    latitude: number;
    longitude: number;
  };
  phone: string;
  alternatePhone?: string;
  whatsappNumber?: string;
  email?: string;
  openingHours: OpeningHour[];
  mapUrl?: string;
  coverImage?: Media;
  gallery: Media[];
  facilities: string[];
  menuIds?: string[];
  seo?: SEOFields;
  displayOrder: number;
  createdAt: Date;
  updatedAt: Date;
}
```

### 11.2 Opening hours

```ts
interface OpeningHour {
  day: "monday" | "tuesday" | "wednesday" |
       "thursday" | "friday" | "saturday" | "sunday";
  isClosed: boolean;
  opensAt?: string;  // 24-hour local time, e.g. "09:00"
  closesAt?: string; // 24-hour local time, e.g. "22:00"
  note?: string;
}
```

Support split shifts only if a branch actually uses them. Holiday hours and temporary closures should be modelled separately if the client needs to maintain them.

### 11.3 Menu category and item

```ts
interface MenuCategory {
  name: string;
  slug: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
}

interface MenuItem {
  name: string;
  slug: string;
  description?: string;
  image?: Media;
  price?: number;
  currency?: string;
  categoryId: string;
  applicableBranchIds?: string[];
  dietaryLabels?: string[]; // only verified labels
  isAvailable?: boolean;
  isFeatured: boolean;
  displayOrder: number;
}
```

### 11.4 Media

```ts
interface Media {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}
```

### 11.5 SEO fields

```ts
interface SEOFields {
  title?: string;
  description?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  socialImage?: string;
}
```

### 11.6 Offer (optional)

```ts
interface Offer {
  title: string;
  slug: string;
  description: string;
  image?: Media;
  startDate: Date;
  endDate: Date;
  applicableBranchIds: string[];
  terms?: string;
  status: "draft" | "published" | "expired";
}
```

The final schema must be reviewed against real client data and update workflows before implementation.

---

## 12. Non-Functional Requirements

### 12.1 Performance

- Optimize images and use responsive image delivery.
- Avoid shipping unnecessary JavaScript.
- Use lazy loading for below-the-fold images where appropriate.
- Avoid layout shifts by reserving image dimensions.
- Cache stable public content.
- Monitor Core Web Vitals.
- Target good real-world performance; a suggested goal is LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1 at the 75th percentile where measurable.

These are targets, not guarantees across every device and network.

### 12.2 Security

- HTTPS required.
- No secrets in client-side bundles or source control.
- Validate all user input on the server.
- Protect any admin functionality with authentication and authorization.
- Rate-limit public forms and authentication endpoints.
- Use secure headers and safe rendering practices.
- Keep dependencies updated.
- Back up database content if a database is used.
- Restrict database access to trusted services.
- Avoid collecting unnecessary personal information.

### 12.3 Reliability

- Production deployment should use a stable hosting environment.
- Configure error monitoring if approved.
- Have a documented rollback process.
- Back up content/database where applicable.
- Avoid broken external links and stale contact information.

### 12.4 Browser and device support

Support current stable versions of:
- Google Chrome.
- Safari.
- Microsoft Edge.
- Firefox.

Test common Android and iOS mobile browsers and responsive layouts.

### 12.5 Maintainability

- Use reusable components and typed data models.
- Keep content separate from presentation where appropriate.
- Document environment variables and deployment steps.
- Use Git branches and pull requests if multiple developers are working.
- Include setup and handover instructions.

---

## 13. Analytics and Measurement

Subject to client approval and applicable privacy requirements, measure:

- Page views and landing pages.
- Branch detail page views.
- Menu page/category interactions.
- Click-to-call events.
- Directions clicks.
- WhatsApp clicks.
- Contact form submissions.
- Reservation clicks if reservation links are added.

Do not collect sensitive personal information in analytics events. Configure consent and privacy notices as legally appropriate for the audience and tools used.

---

## 14. Content and Asset Requirements

The client is responsible for supplying or approving accurate business information and granting permission to use supplied assets.

### 14.1 Brand assets

- Official logo (SVG preferred).
- Alternate logo variations, if available.
- Brand colors or approval to derive them.
- Font files or approved font direction.
- Social media profile URLs.

### 14.2 Restaurant content

- Official restaurant name and spelling.
- About/story copy.
- Cuisine and service descriptions.
- Verified differentiators.
- Awards/certifications only if documented.
- Contact information.
- Official social links.

### 14.3 Branch content

For every branch:
- Official branch name.
- Full address.
- City/area and postal code.
- Phone number.
- Opening hours for each day.
- Holiday/closure information if available.
- Map URL or verified coordinates.
- Branch photographs.
- Facilities/services.
- Branch-specific menu or confirmation that the menu is common.

### 14.4 Menu content

- Categories.
- Item names.
- Descriptions.
- Approved prices and currency.
- Item photos.
- Branch availability.
- Verified dietary/allergen details if they are to be shown.

### 14.5 Photography

Recommended:
- Exterior photo for each branch.
- Interior/ambience photos.
- High-quality food photos.
- Team/experience photos if approved.
- Gallery images with permission to publish.

Do not use unrelated stock imagery as a representation of a real Olive branch or dish.

---

## 15. Privacy and Legal Considerations

- Publish an appropriate privacy policy if the site collects personal data or uses tracking tools.
- Collect only information required for the stated purpose.
- Explain how contact form submissions are used and who receives them.
- Define retention and deletion procedures for enquiries.
- Obtain permission for photographs of identifiable people where required.
- Use only licensed fonts, images, icons, and other assets.
- Ensure claims, offers, prices, and terms are approved by the business.
- Obtain client/legal review for final privacy and terms wording.

This PRD is not legal advice. The business should obtain appropriate legal guidance for its obligations.

---

## 16. Testing Strategy

### 16.1 Functional testing

- All navigation links work.
- Every page loads correctly.
- Every branch slug resolves to the correct branch.
- Branch phone links call the correct number.
- Directions links open the correct branch location.
- Menu categories and items display correctly.
- Images load and have appropriate alt text.
- Forms validate and show success/error feedback, if included.
- Inactive branches are handled correctly.
- Unknown routes show a useful 404 page.

### 16.2 Responsive testing

Test:
- Header and mobile menu.
- Hero sections.
- Menu layouts.
- Branch cards and branch detail pages.
- Gallery.
- Forms.
- Footer.
- Map embeds or map links.

### 16.3 SEO testing

- Unique metadata.
- Canonical URLs.
- Sitemap.
- Robots rules.
- Structured data.
- Indexability.
- Heading hierarchy.
- Image alt text.
- Internal links.
- Redirects.
- Search Console setup.

### 16.4 Accessibility testing

- Keyboard-only navigation.
- Focus visibility.
- Form labels and errors.
- Contrast.
- Screen-reader-friendly semantics.
- Image alternatives.
- Reduced-motion behaviour.

### 16.5 Performance testing

- Lighthouse/PageSpeed checks.
- Image payload sizes.
- Font loading.
- JavaScript bundle review.
- Core Web Vitals monitoring where field data becomes available.

---

## 17. Acceptance Criteria

The Release 1 website is ready for client acceptance when:

1. All approved P0 pages are complete.
2. All client-confirmed active branches are represented.
3. Each branch has a unique, working detail page.
4. Branch contact, address, hours, and map details match client-approved data.
5. Menu content matches the approved source.
6. The site works on supported desktop and mobile browsers.
7. No launch-critical navigation or CTA links are broken.
8. SEO metadata exists for every indexable page.
9. Sitemap and robots.txt are configured correctly.
10. Structured data, if used, matches visible page content.
11. Images are optimized and usage rights are confirmed.
12. Forms, if included, work securely and route submissions to the approved recipient.
13. Analytics/Search Console are configured if access is provided and setup is in scope.
14. Client has reviewed and approved the design and content.
15. Production deployment and handover documentation are complete.

---

## 18. Development Plan and Milestones

The schedule should be estimated after branch count, content readiness, CMS decision, and final feature scope are confirmed.

### Phase 1 — Discovery and requirement sign-off
- Client interview.
- Confirm brand, branch, menu, and content details.
- Confirm languages.
- Decide CMS/admin requirement.
- Decide optional features.
- Approve sitemap and scope.

**Deliverable:** Approved requirements and sitemap.

### Phase 2 — Branding and UI/UX
- Review logo and brand assets.
- Define color palette and typography.
- Create wireframes.
- Design desktop and mobile layouts.
- Review and revise with client.

**Deliverable:** Approved design system and page designs.

### Phase 3 — Technical foundation
- Create repository.
- Set up Next.js, TypeScript, and Tailwind.
- Configure linting and formatting.
- Define route and component architecture.
- Set up hosting preview environment.
- Set up database and image storage only if required.

**Deliverable:** Working project foundation.

### Phase 4 — Public website development
- Build global layout.
- Build home, about, menu, gallery, contact.
- Build branch directory and dynamic branch pages.
- Add approved CTA links and content.

**Deliverable:** Feature-complete public website.

### Phase 5 — CMS/backend (if approved)
- Database models.
- Admin authentication and authorization.
- Branch CRUD.
- Menu CRUD.
- Gallery and offer management.
- Form submission handling.
- Validation and security.

**Deliverable:** Approved content-management features.

### Phase 6 — SEO, analytics, and optimization
- Metadata.
- Sitemap and robots.
- Structured data.
- Image optimization.
- Performance checks.
- Analytics and Search Console.
- Redirect and canonical checks.

**Deliverable:** SEO and performance readiness.

### Phase 7 — QA, launch, and handover
- Functional, responsive, accessibility, and SEO tests.
- Client acceptance review.
- Production domain and deployment.
- Search Console submission.
- Documentation and training.
- Final handover.

**Deliverable:** Live production website and handover package.

---

## 19. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Branch information is incomplete | Incorrect location pages | Use a client-approved branch data sheet |
| Menu differs by branch | Misleading menu/prices | Confirm menu model before database design |
| Content/photos arrive late | Launch delay | Set content deadlines and track missing assets |
| No one owns content updates | Website becomes outdated | Decide CMS vs developer-managed workflow |
| Incorrect hours or map links | Customer frustration | Verify each branch with the client |
| Duplicate/thin branch pages | Weak SEO value | Require unique, useful branch information |
| Unapproved claims or imagery | Brand/legal risk | Require written client approval |
| CMS added late | Rework and schedule impact | Make CMS decision during discovery |
| Third-party map/API cost | Unexpected expense | Prefer direct map links or approve API budget |
| SEO expectations are unrealistic | Client dissatisfaction | Agree on measurable work, not ranking guarantees |

---

## 20. Assumptions and Open Questions

The following items remain unconfirmed and must be resolved before the final build plan is locked.

### 20.1 Business identity

- What is the exact official business name?
- What is the official website/domain, if already owned?
- What is the restaurant's cuisine and positioning?
- What is the approved brand story?
- Is there an existing brand guideline?

### 20.2 Logo and visual identity

- Obtain official logo files.
- Confirm primary and secondary brand colors.
- Confirm typography preferences.
- Confirm preferred design direction.
- Confirm whether the client has reference websites.

### 20.3 Branch network

- How many branches are currently operating?
- What are the official names and addresses?
- Are there branches temporarily closed or planned?
- Does every branch have its own phone number?
- Does every branch have separate opening hours?
- Does every branch have a separate Google Maps listing?
- Are branch facilities/services different?

### 20.4 Menu

- Is the menu common across all branches?
- Are prices the same across branches?
- Are prices to be shown on the website?
- Are menus supplied as PDF, images, spreadsheet, or text?
- Does the client need menu categories and item filtering?
- Who will maintain menu updates?

### 20.5 Languages

- English only?
- English and Malayalam?
- English, Malayalam, and Arabic?
- Who will provide and approve translations?

### 20.6 Admin and maintenance

- Who will update website content after launch?
- Is an admin dashboard required?
- How many staff members need access?
- Should branch managers update only their own branch?
- How often are menu, offers, and gallery content expected to change?

### 20.7 Conversion features

- Is WhatsApp contact required?
- Is a contact form required?
- Is table reservation required now or later?
- Is online ordering required now or later?
- Are careers or franchise enquiries relevant?

### 20.8 Hosting and operations

- Is a domain already registered?
- Is hosting already available?
- Who owns the hosting and third-party accounts?
- Who will pay for image storage, email, maps, and other services?
- Who will handle maintenance after launch?

---

## 21. Client Sign-off Checklist

Before development begins, obtain approval for:

- [ ] Business name and brand information.
- [ ] Logo and visual direction.
- [ ] Final sitemap and navigation.
- [ ] Branch count and verified branch data.
- [ ] Menu structure and branch-specific variations.
- [ ] Language requirements.
- [ ] CMS/admin decision.
- [ ] Optional feature decisions.
- [ ] Content and photography responsibilities.
- [ ] SEO scope and analytics access.
- [ ] Domain, hosting, and ongoing maintenance ownership.
- [ ] Project timeline and commercial terms.

---

## 22. Final Product Recommendation

Build Olive Restaurant as a **Next.js multi-branch restaurant website with reusable, data-driven branch pages and a strong technical/local SEO foundation**.

For the first release, prioritize:

1. High-quality brand presentation.
2. Clear menu showcase.
3. Complete branch directory.
4. Unique branch detail pages.
5. Accurate contact, hours, and directions.
6. Fast, accessible, mobile-first experience.
7. Search engine crawlability and local SEO.
8. A content update approach agreed with the client.

Do not add a complex backend simply because the project uses Next.js. If content is stable and developer-managed, a simpler architecture may be sufficient. If the client needs to update branches, menus, images, and offers independently, implement a secure CMS/admin workflow as a planned part of the project.

**The next project gate is client discovery:** collect the logo, branch data, menu information, content, and answers to the open questions. Then revise this draft into an approved, implementation-ready PRD with confirmed scope and acceptance criteria.

---

## Appendix A — Suggested Client Data Collection Template

### A. Restaurant details

- Official restaurant name:
- Short description:
- Cuisine / food categories:
- Brand story:
- Main contact number:
- General email:
- Website/domain:
- Social media URLs:

### B. Branch details (repeat for every branch)

- Branch name:
- Branch slug preference:
- Full address:
- City / area:
- Postal code:
- Phone:
- WhatsApp:
- Email:
- Google Maps URL:
- Latitude / longitude:
- Monday opening hours:
- Tuesday opening hours:
- Wednesday opening hours:
- Thursday opening hours:
- Friday opening hours:
- Saturday opening hours:
- Sunday opening hours:
- Facilities:
- Branch description:
- Branch photos:
- Current status:

### C. Menu details

- Menu common across branches?:
- Branch-specific menu?:
- Category list:
- Item names:
- Item descriptions:
- Prices:
- Currency:
- Images:
- Availability:
- Verified dietary/allergen information:

### D. Brand and design

- Logo file:
- Brand colors:
- Font preference:
- Reference websites:
- Preferred visual direction:
- Existing photography:

### E. Operations

- Content updater:
- Admin dashboard required?:
- Languages:
- Reservation required?:
- Online ordering required?:
- WhatsApp required?:
- Contact form required?:
- Careers/franchise pages required?:
- Domain/hosting status:
- Target launch date:
- Maintenance owner:

---

## Appendix B — Definition of Done

A task is complete only when:
- Its requirements are implemented.
- It works at supported screen sizes.
- It has appropriate loading, empty, and error states where relevant.
- It passes applicable functional tests.
- It has no known critical accessibility or security issue.
- Content and links are verified.
- SEO requirements are satisfied where applicable.
- Code is reviewed and committed.
- The client-facing behaviour matches the approved design and scope.
