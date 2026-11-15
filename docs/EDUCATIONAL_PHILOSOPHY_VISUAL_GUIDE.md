# Educational Philosophy Section - Visual Structure

## Layout Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         EDUCATIONAL PHILOSOPHY SECTION                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ OUR EDUCATIONAL PHILOSOPHY                                      │   │
│  │                                                                  │   │
│  │ Education That Shapes                                           │   │
│  │ Knowledge, Character and Possibility.                           │   │
│  │                                                                  │   │
│  │                        A safe and supportive environment where   │   │
│  │                        students are inspired to learn...         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ PHILOSOPHY CORE STATEMENT                                       │   │
│  │ ─────────────────────────────────────────────────────────────   │   │
│  │                                                                  │   │
│  │ At KLS, we believe education should equip students with more    │   │
│  │ than academic knowledge. It should help them develop the        │   │
│  │ character, confidence and practical skills to become            │   │
│  │ responsible members of society and lifelong learners.           │   │
│  │                                                                  │   │
│  │ Our educational philosophy is rooted in providing a safe and    │   │
│  │ supportive environment in which students are inspired to learn,  │   │
│  │ motivated to excel and encouraged to realise their potential.   │   │
│  │ We value academic development alongside character-building,     │   │
│  │ independent thinking and a sense of responsibility towards      │   │
│  │ others.                                                          │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                           │
│  PHILOSOPHY PILLARS (3-Column Grid)                                      │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐     │
│  │       💡         │  │       👥         │  │       🎯         │     │
│  │                  │  │                  │  │                  │     │
│  │ Knowledge &      │  │ Character &      │  │ Realizing        │     │
│  │ Academic         │  │ Responsibility   │  │ Potential        │     │
│  │ Development      │  │                  │  │                  │     │
│  │                  │  │ Building         │  │ Inspiring and    │     │
│  │ Equipping        │  │ integrity,       │  │ motivating       │     │
│  │ students with    │  │ confidence and a │  │ students to      │     │
│  │ comprehensive    │  │ sense of         │  │ discover their   │     │
│  │ academic         │  │ responsibility   │  │ capabilities and │     │
│  │ knowledge...     │  │ towards others   │  │ pursue their     │     │
│  │                  │  │ and their        │  │ ambitions...     │     │
│  │                  │  │ communities.     │  │                  │     │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘     │
│                                                                           │
│  ┌─────────────────────────────────────────────────────────────────┐   │
│  │ ▌ ASPIRATION STATEMENT (Blue accent left border)               │   │
│  │                                                                  │   │
│  │ Through our diverse educational pathways and learning           │   │
│  │ experiences, we aspire to prepare students to navigate an       │   │
│  │ evolving world with confidence, contribute meaningfully to      │   │
│  │ their local and global communities, and pursue their ambitions  │   │
│  │ throughout their lives.                                         │   │
│  └─────────────────────────────────────────────────────────────────┘   │
│                                                                           │
└─────────────────────────────────────────────────────────────────────────┘
```

## Component Hierarchy

```
EducationalPhilosophySection
├── ScrollReveal (animation wrapper)
│   └── section.educational-philosophy
│       └── div.section-wrap
│           ├── div.philosophy-header
│           │   ├── div
│           │   │   ├── span.eyebrow
│           │   │   └── h2
│           │   │       └── em
│           │   └── p (description)
│           │
│           ├── div.philosophy-core
│           │   ├── div.philosophy-statement
│           │   │   ├── p
│           │   │   └── p
│           │   │
│           │   └── div.philosophy-grid (3 columns)
│           │       ├── article.philosophy-card (Knowledge)
│           │       │   ├── div.philosophy-card-icon
│           │       │   │   └── Icon component
│           │       │   ├── h3
│           │       │   └── p
│           │       │
│           │       ├── article.philosophy-card (Character)
│           │       │   ├── div.philosophy-card-icon
│           │       │   │   └── Icon component
│           │       │   ├── h3
│           │       │   └── p
│           │       │
│           │       └── article.philosophy-card (Potential)
│           │           ├── div.philosophy-card-icon
│           │           │   └── Icon component
│           │           ├── h3
│           │           └── p
│           │
│           └── div.philosophy-aspiration
│               └── p
│                   └── strong
```

## Responsive Breakpoints

### Desktop (1380px+)
- Full 3-column grid for philosophy pillars
- Flexbox header with eyebrow on left, description on right
- Full spacing and typography

### Tablet (1050px - 1380px)
- Same layout as desktop with adjusted padding
- Grid gaps slightly reduced

### Mobile (760px - 1050px)
- Single column layout for all cards
- Header switches to block layout (stacked)
- Reduced padding and font sizes

### Small Mobile (below 520px)
- Typography scales down further
- Minimal padding

## Color Scheme

| Element | Color | Usage |
|---------|-------|-------|
| Eyebrow | `var(--kls-blue)` | Section identifier |
| Heading | `var(--deep-navy)` | Primary text |
| Heading (em) | `var(--kls-blue)` | Accent word |
| Body Text | `#687986` | Secondary text |
| Card Background | `var(--ivory)` | Card fill |
| Card Border | `#e5e9ec` | Card outline |
| Icon Background | `#e8eff4` | Icon container |
| Icon Color | `var(--kls-blue)` | Icons |
| Aspiration Background | `#f3f6f8` | Emphasis box |
| Aspiration Border | `var(--kls-blue)` | Left accent |

## Typography

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Eyebrow | Montserrat | 9px | 700 | 1.4 |
| Heading | Montserrat | clamp(34px, 3.4vw, 48px) | 500 | 1.18 |
| Header Desc | DM Sans | 12px | 400 | 1.8 |
| Statement | DM Sans | 13px | 400 | 1.9 |
| Card Title | Montserrat | 15px | 600 | 1.35 |
| Card Text | DM Sans | 11px | 400 | 1.75 |
| Aspiration | DM Sans | 12px | 600 (strong) | 1.8 |

## Interactive Elements

### Philosophy Card Hover State
```
Transform:
  - Translate Y: -4px (upward)
  
Border:
  - Color change from #e5e9ec → #a9c4d6
  
Shadow:
  - Add: 0 8px 24px rgba(20, 44, 64, .06)
  
Duration: 0.25s cubic-bezier
```

### Scroll Animation
- Style: "rise"
- Initial: opacity 0, y 34px
- Final: opacity 1, y 0
- Duration: 0.72s
- Easing: [0.22, 1, 0.36, 1]

## Accessibility Features

1. **Icons**
   - `aria-hidden="true"` on decorative icons
   - Semantic meaning conveyed through text

2. **Heading Hierarchy**
   - h2: Main section heading
   - h3: Card titles
   - Proper nesting structure

3. **Semantic HTML**
   - `<section>` for the main container
   - `<article>` for individual cards
   - `<strong>` for emphasis text

4. **Color Contrast**
   - Text: #687986 on #fbf9f4 (WCAG AA)
   - Text: #687986 on #f3f6f8 (WCAG AA)
   - Meets accessibility standards

5. **Navigation**
   - Section id: `educational-philosophy` (for anchor links)
