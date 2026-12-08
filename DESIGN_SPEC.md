# Design Specification Blueprint
## Reference Analysis (`https://www.florawellnesscafe.com/`) → Adapted for **Chelvies Coffee | Jhansi**

---

## 1. Layout & Architecture

- **Canvas Structure**: Warm archival editorial magazine layout set on a single continuous parchment canvas (`#f2ecd9`) with subtle paper grain texture and hand-drawn wavy horizontal dividers separating every major section.
- **Max-Widths & Spacing Scale**:
  - Outer site gutter: `28px–36px` (`clamp(16px, 2.5vw, 36px)`) on desktop (`1440px` baseline).
  - Framed media & editorial container max-width: `1380px` (`100%` within site gutters for full-bleed framed hero and carousel; `1360px` max inner grid).
  - Vertical section rhythm: `48px–72px` vertical padding around wavy organic dividers.
- **Header & Navigation Behavior**:
  - **Top Dismissible Announcement Bar**: Full-width Venetian crimson strip (`#b53530`), height `34px`, centered serif lowercase/editorial announcement in `#f2ecd9` with a right-aligned `×` close button.
  - **Main Header**: Single-row 3-zone bar (`height ~80px`) sitting seamlessly on the parchment canvas at top of page; transitions smoothly to a sticky solid parchment bar (`rgba(242, 236, 217, 0.96)` with `backdrop-filter: blur(8px)` and `1px solid rgba(95, 30, 27, 0.14)` bottom rule) once scrolled past `60px`.
    - **Left**: Flowing calligraphic script brand wordmark (*Chelvies Coffee*) paired with a compact italic serif tagline (*A Specialty Coffee House · Civil Lines, Jhansi*).
    - **Center**: Uppercase typewriter monospace navigation links (`MENU`, `STORY`, `GALLERY`, `RESERVE`, `ORDER`, `CONTACT`).
    - **Right**: Uppercase monospace utility controls (`ORDER BAG [0]` drawer trigger + `SEARCH` quick-filter toggle).
- **Section Order (`index.html`)**:
  1. **Framed Full-Width Hero Slideshow**: Inset landscape photography showcase (interior arched floral alcove, green terrace seating, signature café table spread) with smooth crossfade, slide controls, and zero visual clutter over the photo.
  2. **Editorial Intro Split**: 2-column asymmetric split — Left: large italic serif `<h1>` (*"More than just your Civil Lines café"*); Right: warm serif brand statement + crimson stamp CTA (`OUR STORY`) + original crimson cup-and-marigold line sketch + wavy divider.
  3. **Explore Our Menu (3-Column Editorial Menu Board)**: Left column: italic `<h3>`, short intro, and tall portrait photograph of Cranberry Coffee Punch & Coffee On The Rocks; Middle & Right columns: 2×2 tabular price boards (`Signature Cold Coffees`, `Hot Brews & Classics`, `Native French Bakery`, `Café Kitchen`) with interactive quick-add `+` actions + croissant-and-cup crimson sketch + wavy divider.
  4. **Full-Bleed Editorial Feature Banner ("Evenings at Chelvies")**: Wide inset golden-hour terrace photograph with left-aligned cream serif headline, uppercase opening hours kicker (`DAILY 11:00 AM – 12:00 AM`), and atmospheric evening copy over a measured gradient scrim + wavy divider.
  5. **Asymmetric Reserve-a-Table Split ("Save Your Corner")**: Left: tall vertical arched floral alcove photograph with subtle crimson hand-drawn botanical accent; Right: uppercase address kicker, italic `<h2>`, cozy description, and working inline quick-reservation form + wavy divider.
  6. **Horizontal Editorial Carousel ("Inside Chelvies")**: Header bar with italic `<h3>` left and `VIEW FULL GALLERY` stamp CTA right, above a 4-column swipeable/arrow-driven photo carousel with category filters and click-to-zoom lightbox + wavy divider.
  7. **Visit, Order & Story Showcase (3-Column Editorial Split)**: Left: *"Find Us in Jhansi"* details (address, honest no-parking note, opening hours, `063070 35623`, `4.7 ★ from 529 Google Reviews`, Zomato & Directions stamp CTAs, bistro-table sketch); Right 2 columns: Interactive Civil Lines Map card + *"The Office of Your Dreams"* Story card.
- **Footer Structure (Dual-Band)**:
  - **Upper Band (`#5f1e1b` Deep Oxblood)**: 3-column layout — Left: mailing list signup with underline-only input & `SUBMIT`, plus playful vertical `BACK TO TOP` hand-drawn illustration; Middle: `CONTACT` address, hours, phone, Instagram & Zomato links; Right: `SITE MAP` navigation + circular `CC` monogram emblem.
  - **Lower Band (`#b53530` Crimson Strip)**: Centered uppercase mono copyright bar.
- **Multi-Page Static Structure**:
  - `/index.html` (Home)
  - `/pages/menu.html` (Full Menu & Direct Online Order)
  - `/pages/about.html` (Story, Craft, Reviews & Hours)
  - `/pages/gallery.html` (Interior, Terrace, Drinks & Bakery Gallery)
  - `/pages/reserve.html` (Table Reservations, Map & Contact)

---

## 2. Typography

Closest free Google Fonts equivalents to `florawellnesscafe.com`'s Adobe Caslon Pro + Office Times Round Mono + Scto Grotesk B:

| Role | Reference Font | Google Font Match | Size (Desktop / Mobile) | Weight / Style | Line-Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Script Wordmark | Custom Calligraphic Logo | `Pinyon Script` | `40px` / `32px` | `400` normal | `1.0` | `0` |
| `h1` Editorial Hero | Adobe Caslon Pro Italic | `EB Garamond` | `44px–48px` / `34px` | `400` italic | `0.96` | `-0.01em` |
| `h2` Feature Heading | Adobe Caslon Pro Italic | `EB Garamond` | `34px–38px` / `28px` | `400` italic | `0.98` | `-0.01em` |
| `h3` Section Heading | Adobe Caslon Pro Italic | `EB Garamond` | `28px` / `24px` | `400` italic | `1.02` | `-0.01em` |
| `h4` Uppercase Kicker | Scto Grotesk B | `Plus Jakarta Sans` | `14px–15px` | `500` uppercase | `1.3` | `-0.02em` |
| Body Prose (`p`) | Adobe Caslon Pro Roman | `EB Garamond` | `17px` (`16px–18px`) | `400` normal | `1.42` | `-0.01em` |
| Menu Category `th` | Adobe Caslon Pro Italic | `EB Garamond` | `21px` | `400` italic | `1.25` | `-0.01em` |
| Menu Item `td` | Scto Grotesk B | `Plus Jakarta Sans` | `14.5px` | `500` uppercase | `1.35` | `-0.02em` |
| Menu Sub-note | Office Times Round Mono | `Courier Prime` | `12px` | `400` normal | `1.35` | `0` |
| Nav & Stamp CTAs | Office Times Round Mono | `Courier Prime` | `13px–14px` | `400` uppercase | `1.2` | `0.04em` |
| Footer Labels & Legal | Office Times Round Mono | `Courier Prime` | `11.5px` | `400` uppercase | `1.4` | `0.06em` |

---

## 3. Color Palette (Exact Hex Values)

- **Parchment Canvas Background**: `#f2ecd9`
- **Subtle Elevated Parchment Surface**: `#ebe3cc`
- **Primary Ink & Deep Oxblood Footer**: `#5f1e1b`
- **Muted Burgundy Secondary Ink**: `#7a3b36`
- **Venetian Crimson (Announcement Bar & Copyright Strip)**: `#b53530`
- **Vermilion Stamp Accent (Primary CTA Buttons)**: `#ce4c46`
- **CTA Button Hover State**: `#5f1e1b` (fills to deep oxblood with `#f2ecd9` text)
- **Warm Marigold Highlight (Subtle accents / stars)**: `#c97b2c`
- **Hairline Dividers**: `rgba(95, 30, 27, 0.22)`
- **Cream Text on Dark Surfaces**: `#f2ecd9`

---

## 4. Imagery Style

- **Photo Treatment**: Warm 35mm analog film color grading with sunlit amber, natural oak, lush botanical greens, and ruby-orange drink tones that harmonize seamlessly with `#f2ecd9` parchment.
- **Borders & Radius**: Sharp editorial framing (`border-radius: 0px`) matching Flora Café's magazine aesthetic — zero rounded bubbly cards.
- **Aspect Ratios**:
  - Hero Slideshow: `16:9` landscape (`max-height: 620px`, `object-fit: cover`)
  - Menu Drink Portrait & Reserve Alcove Photo: `3:4` vertical editorial portrait
  - Evenings Full-Width Banner: `21:9` / `16:7` wide cinematic crop with measured left scrim (`linear-gradient(90deg, rgba(35,12,10,0.72) 0%, rgba(35,12,10,0.28) 55%, rgba(35,12,10,0.08) 100%)`)
  - Gallery Carousel & Story Cards: `4:3` and `3:4` uniform grid tiles
- **Hand-Drawn Accents**: Custom original crimson (`#b53530`) inline SVG line sketches (coffee cup & marigold, croissant & espresso saucer, bistro table, wavy horizontal section dividers) placed asymmetrically at section margins.

---

## 5. Animations & Interactions

- **Page-Load Choreography**: Hero frame fades in softly (`opacity 0 → 1`, `700ms cubic-bezier(0.22, 1, 0.36, 1)`) followed by intro typography reveal (`120ms` stagger).
- **Hero Crossfade Slideshow**: Automatic `5.5s` gentle opacity crossfade (`800ms ease`) between 3 café scenes with manual prev/next arrows, dot indicators, and pause-on-hover.
- **Scroll Reveals**: `IntersectionObserver` triggers subtle upward drift (`translateY(18px) → 0`, `opacity 0 → 1`, `650ms cubic-bezier(0.22, 1, 0.36, 1)`) per section and staggered child cards (`70ms` step), honoring `prefers-reduced-motion: reduce`.
- **Hover Micro-Interactions (`<= 200ms`)**:
  - Nav links: crisp burgundy bottom hairline sweeps left-to-right (`180ms`).
  - Crimson stamp buttons (`#ce4c46`): transition smoothly to `#5f1e1b` with subtle `-1px` lift.
  - Gallery & Story photos: gentle `scale(1.03)` inside `overflow: hidden` frames (`500ms ease`).
  - Menu rows: subtle parchment highlight + quick `+ ADD` trigger reveal on hover/focus.
  - Back-to-top footer sketch: subtle vertical bounce on hover + smooth scroll to top.
- **Interactive Vanilla JS Workflows**:
  - Dismissible top announcement bar (`sessionStorage`)
  - Sticky header transition on scroll
  - Slide-over **Order Bag** drawer with live subtotal, item quantity steppers, pickup checkout form, and order receipt generation (`localStorage`)
  - Interactive **Table Reservation** booking form with validation, instant booking confirmation code, and saved bookings view (`localStorage`)
  - Category / Dietary / Search filtering on Menu and Gallery pages + keyboard-accessible Gallery Lightbox modal (`Escape`, `ArrowLeft`, `ArrowRight`)

---

## 6. Responsive Behavior

- **Desktop (`>= 1024px`, 1440px baseline)**: Full 3-zone header, 2-column intro, 3-column menu board (photo + 2×2 tables), asymmetric 2-column reservation split, 4-card gallery carousel, 3-column bottom visit/map/story split, 3-column oxblood footer.
- **Tablet (`768px – 1023px`)**: Menu board shifts to stacked intro/photo above 2-column tables; gallery carousel shows 2 cards; bottom visit/map/story shifts to 2 columns.
- **Mobile (`<= 767px`, verified at `390×844`)**:
  - Compact header (`height <= 64px`) with script logo left, `BAG [0]` + minimal 2-line hamburger toggle right (total sticky height `< 12%` of mobile viewport).
  - Full-screen parchment mobile slide-down navigation drawer with large tappable (`>= 44px`) links.
  - Hero switches to crisp portrait-friendly `4:5` aspect crop; all multi-column splits stack cleanly with `20px` horizontal gutters and zero horizontal overflow (`scrollWidth === innerWidth`).
