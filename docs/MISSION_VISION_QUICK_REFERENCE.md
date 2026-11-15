# Mission and Vision Section - Quick Reference Guide

## Component Location
`components/LP/MissionAndVisionSection.tsx`

## CSS Styles Location
`app/globals.css` (Lines 1923-2010 for desktop, Lines 2335-2368 for responsive)

## Component Structure

```jsx
<ScrollReveal>
  <section id="mission-vision">
    <div class="section-wrap">
      <div class="mission-vision-header">
        <span class="eyebrow">OUR MISSION & VISION</span>
        <h2>Guiding Our Students Towards<br/><em>Excellence and Purpose.</em></h2>
      </div>
      
      <div class="mission-vision-grid">
        {/* Mission Card */}
        <article class="mission-vision-card" data-type="mission">
          <div class="mission-vision-icon">
            <Target icon />
          </div>
          <h3>Our Mission</h3>
          <p>Mission text...</p>
        </article>
        
        {/* Vision Card */}
        <article class="mission-vision-card" data-type="vision">
          <div class="mission-vision-icon">
            <Lightbulb icon />
          </div>
          <h3>Our Vision</h3>
          <p>Vision text...</p>
        </article>
      </div>
    </div>
  </section>
</ScrollReveal>
```

## CSS Classes Reference

### Container Classes
| Class | Purpose |
|-------|---------|
| `.mission-vision-section` | Main section wrapper |
| `.mission-vision-header` | Header area with title |
| `.mission-vision-grid` | Card grid container |

### Card Classes
| Class | Purpose |
|-------|---------|
| `.mission-vision-card` | Individual card styling |
| `.mission-vision-card:hover` | Card hover state |
| `.mission-vision-card[data-type="vision"]` | Vision-specific styling |
| `.mission-vision-icon` | Icon container |

## Color Scheme

### Mission Card
- **Icon Border:** Blue (`var(--kls-blue)` #075e9e)
- **Icon Background:** Light blue (#e8eff4)
- **Text Color:** Gray (#687986)
- **Card Background:** Ivory (#fbf9f4)

### Vision Card
- **Icon Border:** Red (`var(--accent)` #ed1017)
- **Icon Background:** Light red with opacity rgba(237, 16, 23, .08)
- **Text Color:** Gray (#687986)
- **Card Background:** Ivory (#fbf9f4)

## Typography

### Heading
- **Font:** Montserrat 600 (font-weight)
- **Size:** clamp(34px, 3.4vw, 48px) - responsive
- **Color:** Deep Navy (#142c40)
- **Letter Spacing:** -0.05em

### Eyebrow
- **Font:** DM Sans
- **Color:** Gray
- **Display:** Block with 8px margin-bottom

### Card Title (h3)
- **Font:** Montserrat 600
- **Size:** 20px (desktop), 18px (mobile)
- **Color:** Deep Navy (#142c40)
- **Margin Bottom:** 16px (desktop), 12px (mobile)

### Card Description (p)
- **Font:** DM Sans 400
- **Size:** 13px (desktop), 12px (mobile)
- **Line Height:** 1.9 (desktop), 1.8 (mobile)
- **Color:** Gray (#687986)

## Spacing & Layout

### Desktop (>760px)
- **Section Padding:** 96px top, 104px bottom
- **Header Margin Bottom:** 54px
- **Grid Columns:** 2 equal columns
- **Grid Gap:** 24px
- **Card Padding:** 40px horizontal, 36px vertical
- **Icon Size:** 52px × 52px
- **Icon Margin Bottom:** 24px

### Tablet/Mobile (≤760px)
- **Section Padding:** 68px top, 74px bottom
- **Header Display:** Block (no flex)
- **Grid Columns:** 1 column
- **Grid Gap:** 16px
- **Card Padding:** 28px horizontal, 24px vertical
- **Heading Size:** 36px

## Hover Effects

- **Transform:** translateY(-4px) - lifts card 4px upward
- **Border Color:** Changes to lighter blue (#a9c4d6)
- **Box Shadow:** 0 8px 24px rgba(20, 44, 64, .06)
- **Transition:** All effects use 0.25s ease timing

## Icons Used

- **Mission:** `Target` from lucide-react (size: 32px)
- **Vision:** `Lightbulb` from lucide-react (size: 32px)
- **Stroke Width:** 1.5

## Accessibility Features

✅ Semantic HTML (`<section>`, `<article>`)
✅ Proper heading hierarchy (h2, h3)
✅ Aria-hidden on decorative icons
✅ Color contrast compliant
✅ Clear, readable typography
✅ Focus-friendly interactive elements

## Animation

The entire section uses the `ScrollReveal` component with `style="rise"` for entrance animation.

## Responsive Breakpoints

- **Desktop:** > 760px
- **Tablet:** ≤ 760px
- **Mobile:** < 520px (additional adjustments available)

## Integration Points

1. **Imported in:** `app/page.tsx`
2. **Position in Page:** After Educational Philosophy section (#7)
3. **Animation:** Uses site-wide ScrollReveal pattern
4. **Styling:** Follows site CSS variable system

## Content Management

To update mission/vision text, edit the `missionVisionItems` array in the component:

```jsx
const missionVisionItems = [
  {
    id: 'mission',
    title: 'Our Mission',
    description: 'Update this text...',
    icon: Target,
    highlightColor: 'var(--kls-blue)'
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description: 'Update this text...',
    icon: Lightbulb,
    highlightColor: 'var(--accent)'
  }
]
```

---

*Last Updated: November 15, 2026*
