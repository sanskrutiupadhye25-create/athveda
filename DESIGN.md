# AthVeda Design System

## Visual Direction
Inspiring, modern, tech-forward platform for rural sports talent discovery. Warm orange primary with supporting blue, green, and yellow accents. Infographic-style layout with visual richness balanced by clean, accessible typography and spacious composition.

## Tone & Purpose
Build confidence and aspirational energy. Visual storytelling through colorful pill-shaped feature cards, horizontal workflow diagrams, and dashboard analytics. Accessible, modern feel without overwhelm.

## Color Palette

| Token           | OKLCH Value      | Usage                                |
|-----------------|------------------|--------------------------------------|
| Primary (Orange)| 0.65 0.22 40     | CTAs, headers, primary actions       |
| Secondary (Blue)| 0.6 0.12 185     | Secondary actions, trust elements    |
| Accent (Green)  | 0.7 0.15 145     | Growth indicators, success states    |
| Accent (Yellow) | 0.75 0.18 85     | Highlights, energy, callouts         |
| Background      | 0.98 0.02 40     | Warm white base (peachy cream tone)  |
| Foreground      | 0.2 0.02 30      | Text, primary foreground             |
| Muted           | 0.92 0.01 35     | Disabled states, subtle backgrounds  |
| Card            | 0.99 0.01 35     | Surface elevation for content blocks |

## Typography
- **Display Font**: Fraunces (bold, distinctive, editorial confidence)
- **Body Font**: DM Sans (modern, accessible, clean)
- **Mono Font**: Geist Mono (tech-forward, code/data display)
- **Hierarchy**: Display at H1–H2 (32–48px bold), Body at 16–18px regular for copy

## Shape Language
- **Border Radius**: 12px default (0.75rem), 16px for pills and badges, 8px for buttons
- **Card Elevation**: Subtle 4–8px shadows with 6–8% opacity, no hard borders
- **Pill Badges**: Full rounded (border-radius: 999px) for horizontal feature cards

## Structural Zones

| Zone        | Background          | Treatment                                    |
|-------------|---------------------|----------------------------------------------|
| Header      | Primary (orange)    | Bold orange bar with white text, icon nav    |
| Hero        | Gradient warm       | 135deg peachy to cream gradient backdrop     |
| Content     | Background (cream)  | Clean white with subtle card elevations      |
| Sections    | Alternating muted   | Every other section uses muted/30 for rhythm |
| Dashboard   | Card (cream white)  | Elevated cards with chart colors (chart-1–5) |
| Footer      | Muted/40            | Subtle grey-toned footer with border-top     |

## Component Patterns
- **Feature Pills**: Full-rounded badges with chart colors (orange, blue, green, yellow). Icon + label + description. 12px padding, 4px shadow.
- **Workflow Steps**: Horizontal numbered sequence (01–07) with gradient coloring, connected by directional arrows. Icons above step labels.
- **Dashboard Cards**: Rounded 12px, soft elevation shadow, chart-colored header bars. Progress indicators in primary/secondary.
- **Buttons**: Rounded 8px, primary = orange bg/white text, secondary = muted bg/dark text. Smooth transitions on hover (+5% lightness).
- **Icons**: lucide-react. 20–24px for headers, 16px for inline, full-color matching palette.

## Spacing & Rhythm
- **Grid**: 4px base unit. Content padding: 2rem (sections), 1.5rem (cards), 1rem (internal).
- **Gaps**: 1rem between stacked sections, 0.75rem between feature cards, 1.5rem between workflow steps.
- **Vertical Rhythm**: 2–3 sections visible per scroll, alternating visual weight for engagement.

## Motion & Animation
- **Entrance**: Fade-in-up (300ms ease-out) for sections on scroll view.
- **Interactions**: Smooth 200ms transitions on button hover (bg/text/shadow changes).
- **Workflow**: Cards slide-in-right (500ms ease-out) in sequence.
- **Continuous**: Pulse-soft (2s infinite) on key CTAs to draw attention.

## Constraints & Anti-patterns
- ✓ Warm, saturated orange (never cool tones)
- ✓ Bold display typography for section headers
- ✓ Distinct chart colors for data visualization (no monochromatic charts)
- ✗ Do NOT use generic shadows (too dark/heavy); keep soft and subtle
- ✗ Do NOT mix serif + sans-serif in body copy
- ✗ Do NOT default to rounded-full for all buttons (reserve for badges/pills)
- ✗ Do NOT use hard borders on cards (rely on shadow elevation)

## Signature Detail
Gradient-colored horizontal pill-shaped feature cards paired with numerical badges (01–10) and icon callouts. This creates visual continuity with the workflow diagram and makes the platform feel modern, data-driven, and accessible.

## Accessibility
- WCAG AA+ contrast verified for all text on primary/secondary backgrounds
- Icons paired with descriptive labels, no icon-only interactions
- Smooth animations respect prefers-reduced-motion (optional)
- Responsive breakpoints: mobile-first (320px+), tablet (768px+), desktop (1200px+)
