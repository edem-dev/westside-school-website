# Westside School — Design Notes

Phase 1 recon. Source of truth: `Desktop/projects/web-designs/westside`
(`Westside School – Desktop Screens.html`, `westside-logo.jpeg`, `westside-compound.jpeg`).

The source HTML is a design canvas bundling 18 desktop screens (1440px) in a compressed manifest.
Each screen was unpacked and read in full. It contains one shared stylesheet plus per-screen markup
and inline style overrides. Desktop values below are taken directly from that stylesheet and markup.

## Installed versions

| Package | Version |
| --- | --- |
| next | 16.5.3 |
| react | 19.3.1 |
| react-dom | 19.3.1 |
| tailwindcss | 4.3.3 |
| @tailwindcss/turbopack | 4.3.3 |
| typescript | ^5 |
| eslint | ^10 |
| eslint-config-next | 16.5.3 |

Next.js defaults kept: App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`,
no `src/` directory, `@/*` alias to the project root.

## Source assets

| File | Use |
| --- | --- |
| `westside-logo.jpeg` | Logo badge in navbar and footer (circular, navy border). |
| `westside-compound.jpeg` | Homepage hero "School photo" in the arch frame. |

Both copied to `public/` unchanged. Other design photo slots are labelled tinted placeholders
(`PhotoFrame` with no `src`), ready to be swapped for real images later.

## Design tokens

### Colour

| Token | Value | Use |
| --- | --- | --- |
| `navy` | `#0F1B3D` | Text, buttons, borders, dark CTA band |
| `neon` | `#2E9BFF` | Accent, badges, feature card, neon buttons, step numbers |
| `coral` | `#F2706B` | Marquee strip, squiggle underline, 404 numeral |
| `pink` | `#FFB3C7` | Card tint |
| `yellow` | `#FFD98A` | Card tint |
| `lilac` | `#D6C5FF` | Card tint |
| `pale` | `#BFE0FF` | Card tint / form card |
| `tint` | `#E4F1FF` | Photo placeholders, footer, enquiry card |
| `muted` | `#3B4766` | Body copy |
| `cta-muted` | `#C9D6F5` | Body copy on navy CTA band |
| `white` | `#FFFFFF` | Page background, cards, arrows |

Rule: text on neon blue is always navy, never white.

### Typography (Nunito)

Weights loaded: 500, 700, 800, 900. Body default 500; nav 700; labels/tags/stickers/buttons 800;
headings 900.

| Token | Mobile (clamp) | Desktop | Line height | Tracking | Weight |
| --- | --- | --- | --- | --- | --- |
| `h1` | 44px → 76px | 76px | 1.02 | -2px (-0.026em) | 900 |
| `h2` | 30px → 44px | 44px | 1.1 | -1px (-0.023em) | 900 |
| `h3` | 20px → 22px | 22px | normal | 0 | 900 |
| `body` | 16px → 18px | 18px | 1.55 | 0 | 500 |
| `small` | 15px → 16px | 16px | 1.55 | 0 | 500 |
| `meta` | 14px → 15px | 15px | 1.55 | 0 | 500 |
| `meta-strong` | 14px | 14px | 1.55 | 0 | 800 |
| `label` | 14px | 14px | normal | 0 | 800 |
| `tag` | 13px | 13px | normal | 0 | 800 |
| `sticker` | 13px → 15px | 15px | normal | 0 | 800 |
| `nav` | 15px | 15px | 1.2 | 0 | 700 |
| `eyebrow` | 14px | 14px | normal | 0 | 800 |
| `decorative-thanks` | clamp 52px → 96px | 96px | 1.02 | -1px (-0.021em) | 900 |
| `decorative-404` | clamp 96px → 200px | 200px | 1 | -6px (-0.03em) | 900 |

Line-height rule: the design stylesheet only sets explicit line heights on `h1` (1.02), `h2` (1.1)
and `p` (1.55). Everything else (h3, labels, tags, stickers, badges, buttons, inputs, photo labels)
inherits Chrome's `line-height: normal`. In Nunito that resolves to a **1.375** ratio
(16px → 22px, 14px → 19px, 13px → 18px). Tailwind's `leading-normal` is 1.5 and is therefore wrong
for those boxes — use the arbitrary value `leading-[normal]` wherever the design relies on the
browser default (form labels/fields, key-date rows, feature card icon line, thank-you icon row,
hero proof title, photo placeholder label). Sub-pixel tracking on large display text is expressed
in `em` so it scales with the clamp.

### Shape, border and shadow

| Token | Value |
| --- | --- |
| Pill / chip / badge / button radius | `999px` |
| Card radius | `28px`, `2px` navy border, `28px` padding |
| Feature card radius | `44px` (hero photo card, CTA band, news feature) |
| List row radius | `24px`, `2px` navy border, `20px 24px` padding |
| Photo frame border | `3px` navy |
| Photo frame radii | arch: fully rounded top, `24px` bottom; rounded: `16/18/20/24/28/32px` |
| Input radius | `14px`, `2px` navy border, `48px` height |
| Sticker | `2px` navy border, hard shadow `0 4px 0 #0F1B3D` |
| Navbar | pill, shadow `0 8px 30px rgba(15,27,61,.12)` |
| Small tile radius (date/file) | `16px`–`20px` |

### Layout

| Token | Mobile | Tablet (md) | Desktop (lg) |
| --- | --- | --- | --- |
| Container max width | 1200px | 1200px | 1200px |
| Container side padding | 20px | 24px | 24px |
| Section spacing / top padding | 56px | 72px | 96px |
| Page header top padding | 40px | 56px | 64px |
| Navbar top margin | 16px | 24px | 24px |
| Hero / split gap | 32–40px | 48px | 56px / 64px |
| Grid gap | 16–20px | 24px | 20–24px |

## Screen → sections table

| # | Route | Source screen | Sections (in order) |
| --- | --- | --- | --- |
| 1 | `/` | Home | Navbar · Hero (badge, h1 + squiggle, copy, 2 buttons, avatar row, neon arch photo card + 3 stickers + sun) · coral marquee · Announcements header + 3 coloured cards · FAQ split (first answer open) · navy CTA band · Footer |
| 2 | `/about` | About Us | Navbar · Split hero (badge, h1, copy, neon photo card 4:3) · "What we stand for" 3 coloured values cards · Founders header + 3 arch photo cards · navy CTA band · Footer |
| 3 | `/admissions` | Admissions | Navbar · Split header (badge, h1, copy, 4 level tags) + tinted enquiry form card · "How to apply" 4 numbered step cards · Key dates card (yellow) + What to bring card (lilac) with form button · Footer |
| 4 | `/news` | Announcements | Navbar · Page header + filter chips · Neon featured announcement card (photo + text + Read more) · 6 white news cards in 3 columns · Load more · Footer |
| 5 | `/programmes` | Programmes | Navbar · Page header · 4 coloured programme cards in 2 columns with age tags · navy CTA band · Footer |
| 6 | `/events` | Events | Navbar · Page header · Filter chips · 5 event rows (coloured date tile, title, meta, tag) · 3 term date cards · Footer |
| 7 | `/gallery` | Gallery | Navbar · Page header · Filter chips · 8 photo placeholders in 4-column mixed ratio grid · Load more · Footer |
| 8 | `/staff` | Staff | Navbar · Page header · 8 staff cards (arch photos, name, role) in 4 columns · Footer |
| 9 | `/downloads` | Downloads | Navbar · Page header · Filter chips · 6 document rows (file tile, title, meta, Download button) · Footer |
| 10 | `/faqs` | FAQs | Navbar · Page header · Filter chips · Two-column FAQ list (first answer open, 8 questions) · navy CTA band "Still have a question?" · Footer |
| 11 | `/contact` | Contact | Navbar · Page header · Split: 4 contact info cards (2×2) + map placeholder / pale-blue message form card · Footer |
| 12 | `/book-a-tour` | BookTour | Navbar · Page header · Split: 3 numbered coloured cards / pale-blue tour form card · Footer |
| 13 | `/life-at-school` | LifeAtSchool | Navbar · Page header · 6 activity cards with photo placeholders in 3 columns · navy CTA band · Footer |
| 14 | `/facilities-and-safety` | Facilities | Navbar · Page header · Wide 21:9 campus photo placeholder · 6 feature cards with sparkle icons in 3 columns · Footer |
| 15 | `/careers` | Careers | Navbar · Page header · 3 vacancy rows (tag, title, meta, Apply button) · Yellow "Send your CV" card · Footer |
| 16 | `/policies` | Policies | Navbar · Page header · 6 policy cards in 3 columns (title, updated meta, Read policy) · Footer |
| 17 | `/thank-you` | ThankYou | Navbar · Centred confirmation: 2 neon sparkles, large "Thank you!", copy, 2 buttons · Footer |
| 18 | 404 | NotFound | Navbar · Centred coral 404 numeral, heading, copy, 2 buttons · Footer |

Shared markup across all 18 screens: floating pill navbar (logo, 6 links, Book a tour button) and
tinted footer (logo + name, 4 links, copyright).

## Component plan

- Tier 1 `components/ui/`: Button, Badge, Sticker, Tag, Chip, Logo, Container, Heading,
  SquiggleUnderline, Icons, Input, Textarea, Label, FormField, PhotoFrame, Card (all implemented).
- Tier 2 `components/layout/`: Navbar, MobileMenu (client), Footer.
- Tier 2 `components/sections/`: Hero, MarqueeStrip, AnnouncementsGrid, FeaturedAnnouncement,
  FaqList, FaqAccordion, CtaBand, ValuesGrid, FoundersGrid, StepsGrid, KeyDatesCard, FormCard
  (client, shared by enquiry / tour / contact forms), EventsList, GalleryGrid, StaffGrid,
  DocumentList, ContactInfoGrid, ActivitiesGrid, FeaturesGrid, VacanciesList, PolicyGrid,
  PageHeader, FilterChips.
- Tier 3 `components/pages/`: 16 route compositions plus HomePage and NotFoundPage
  (`app/not-found.tsx`).
- `data/*.ts`: typed content, including `[PLACEHOLDER]` copy from the design.

## Implementation notes (verified against the design at 1440)

All 18 screens were measured in headless Chrome against the design board and every section's top
and height, `h1` rect, and component geometry matched. Choices worth knowing:

- **Layout targets**: the design board's `docH` values are fixed iframe heights, so verification
  compares each screen's `.w` section tops/heights and `h1` rects instead of document height.
- **Gallery grid**: the design's 4-column mixed-ratio grid overflows its columns in Chromium
  (a design bug); the implementation keeps a stable 4-column layout with the same ratios and
  20px gaps without replicating the overflow.
- **Form card**: `FormCard` renders label + input groups using `leading-[normal]` so the
  label (22px), 48px input and 16px gap reproduce the design's 92px field rhythm and 514px
  admissions card. Labels use `htmlFor`/`id` pairs; submit only routes to `/thank-you`.
- **PageHeader**: applies `max-w-copy-wide` to the description by default; passing a
  `descriptionClassName` containing any `max-w-*` token replaces it (News uses `max-w-none`).
- **FAQ**: `FaqAccordion` renders the open/closed marker as the text glyph `+` in a 36px circle
  (the design uses a glyph, not an SVG; `PlusIcon` is unused). Answer padding sits inside the
  paragraph (`pb-6`) while the design puts a margin on it — row heights are identical.
- **Events**: the date badge renders day and month directly in an 84×84 grid cell.
- **Footer**: links use 44px tap targets (design links are ~20px tall); row positions differ from
  the design only by that vertical padding.
- **Sticky footer**: `/thank-you` and 404 use `min-h-screen` flex layouts so the footer sits at
  the viewport bottom when content is short.
- **404**: renders its title as `h1` with `text-h2` styling (design uses `h2`); visual output is
  identical and the page keeps a single `h1`.
- **Home hero**: uses `public/westside-compound.jpeg` in the arch frame (the design shows a
  placeholder); the marquee sits outside the `.w` container as in the design.
- **Touch and a11y**: chips are real buttons/links with at least 44px targets, form controls are
  controlled inputs with no `required` attribute, and focus rings use the neon accent.

## Mobile and tablet decisions (per section type)

- **Global**: mobile-first. Base = 375px, `md:` = 768px, `lg:` = 1024px. Fluid type via `clamp()`
  from the table above. Section spacing 56 → 72 → 96px. Container padding 20 → 24px.
  `overflow-x: clip` on the page shell so rotated strips and doodles can never widen the page.
- **Navbar**: keeps the floating pill. Below `lg`: logo + compact "Book a tour" + 44px menu
  button. Menu opens an in-pill rounded white panel with navy-bordered pill links; closes on link
  click, Escape and outside pointerdown; focus moves into the panel, returns to the button on
  close, `aria-expanded` and `aria-controls` set. Full link row only from `lg` up.
- **Hero**: stacks text first, photo card second. Buttons become full-width stacked on mobile and
  wrap from `sm`/`md`. Avatar row wraps. Photo card capped at ~26rem and centred on mobile.
  Stickers scale to 90% and sit inside the card edges on mobile (no viewport overflow), moving to
  the design's protruding offsets at `md+`. Sun doodle shrinks to 48px on mobile.
- **Page headers**: single column; `h1` fluid; chips wrap. Split headers (About, Admissions) put
  text first, media/form second; align-items start on Admissions.
- **Marquee**: outer wrapper `overflow-hidden`; inner track duplicated and animated with
  `translateX(-50%)`; rotation kept but clipped. Animation disabled under
  `prefers-reduced-motion: reduce`.
- **Card grids**:
  - 4-column grids (steps, gallery, staff): steps → 2 on tablet → 1 on mobile; gallery and staff
    stay 2 columns on mobile.
  - 3-column grids (announcements, founders, values, events terms, activities, features,
    policies, contact info): desktop 3 → tablet 2 → mobile 1.
  - 2-column layouts (programmes, key dates, contact, tour, FAQ, news feature, admissions
    split): stay 2 on tablet where width allows, collapse to 1 on mobile (FAQ columns collapse
    with the shared top border).
- **Section headers**: flex row on desktop; stack on mobile with the action button below and
  full-width on mobile.
- **FAQ rows**: `<details>` with first item open; plus circle 36px; summary is a 44px+ touch
  target. On mobile the two columns become one continuous bordered list.
- **Lists (events, documents, vacancies)**: stack vertically on mobile — tile/tag, text, then
  action button full-width. Row radius and border stay; padding tightens slightly.
- **Forms (enquiry, tour, contact)**: single column, full-width inputs, min-height 48px, labels
  above, submit button full-width on mobile, auto width from `sm`. Controlled inputs, submit
  navigates to `/thank-you` (no network).
- **Gallery**: 2 columns on mobile, 2 on tablet, 4 on desktop; aspect ratios preserved.
- **Staff**: 2 columns on mobile, 2 on tablet, 4 on desktop; arch photos keep 4:5 ratio.
- **Footer**: single centred column on mobile; row with three groups from `md` up.
- **Decorative type**: "Thank you!" and "404" use `clamp()` and never overflow at 360px.
- **Touch and a11y**: minimum 44px targets for nav/menu/buttons/chips/FAQ summaries; visible
  focus rings; semantic landmarks; one `h1` per page; labelled inputs; meaningful alt text.
