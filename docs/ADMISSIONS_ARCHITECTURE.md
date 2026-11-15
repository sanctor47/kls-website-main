# Admissions Page - Component Architecture

## Component Hierarchy

```
AdmissionsPage (app/admissions/page.tsx)
│
├── AdmissionsHero
│   └── Hero section with welcome message
│       └── CTAs: "Enquire Now" | "Explore Our Schools"
│
├── CampusSelection
│   └── Section title + intro
│   └── Campus Grid
│       ├── Campus Card 1 (Main Campus — Abees)
│       ├── Campus Card 2 (Sultan Hussein Campus)
│       ├── Campus Card 3 (King Mariout Campus)
│       └── Campus Card 4 (KLS International Campus)
│   └── CTA: "Discover Our Schools"
│
├── ApplicationProcess
│   └── Section title + intro
│   └── Steps Container
│       ├── Step Card 1 (Make an enquiry)
│       ├── Step Card 2 (Speak with admissions)
│       ├── Step Card 3 (Submit the application)
│       ├── Step Card 4 (Complete any required steps)
│       └── Step Card 5 (Receive next-step guidance)
│   └── Process note
│
├── AdmissionsEnquiryForm
│   └── Section title + intro
│   └── Form
│       ├── Parent/Guardian Name (Input)
│       ├── Email Address (Input)
│       ├── Telephone Number (Input)
│       ├── Student Date of Birth/Age (Input)
│       ├── Current Grade (Input)
│       ├── Intended Entry Grade (Input)
│       ├── Preferred Campus (Select)
│       ├── Preferred Curriculum (Input)
│       ├── Academic Year (Input)
│       ├── Questions/Comments (Textarea)
│       ├── Privacy Consent (Text)
│       └── Submit Button
│
├── FAQSection
│   └── Section title + intro
│   └── FAQ Accordion
│       ├── FAQ Item 1 (Campuses)
│       │   └── [Expandable Content]
│       ├── FAQ Item 2 (Curricula)
│       │   └── [Expandable Content]
│       ├── FAQ Item 3 (Right campus)
│       │   └── [Expandable Content]
│       ├── FAQ Item 4 (Documents)
│       │   └── [Expandable Content]
│       ├── FAQ Item 5 (Assessments)
│       │   └── [Expandable Content]
│       ├── FAQ Item 6 (Fees)
│       │   └── [Expandable Content]
│       └── FAQ Item 7 (Campus visit)
│           └── [Expandable Content]
│
└── AdmissionsTeam
    └── Section title + intro
    └── Image placeholder
    └── Description text
    └── CTAs: "Enquire Now" | "Contact Us"
    └── Footer (Dark navy background)
        ├── School name
        ├── Establishment year
        ├── Location
        └── Network info
```

## Data Flow

### Component Dependencies

```
AdmissionsPage
  │
  ├─ imports ─→ AdmissionsHero
  ├─ imports ─→ CampusSelection (uses: campuses array)
  ├─ imports ─→ ApplicationProcess (uses: steps array)
  ├─ imports ─→ AdmissionsEnquiryForm (uses: formData state)
  ├─ imports ─→ FAQSection (uses: faqs array, expandedFAQ state)
  └─ imports ─→ AdmissionsTeam

ScrollReveal (shared utility)
  ├─ Used in: AdmissionsHero
  ├─ Used in: CampusSelection
  ├─ Used in: ApplicationProcess
  ├─ Used in: AdmissionsEnquiryForm
  ├─ Used in: FAQSection
  └─ Used in: AdmissionsTeam

Lucide Icons
  ├─ ChevronDown (in FAQSection)
  └─ ArrowRight, ArrowUpRight (in AdmissionsHero)
```

## State Management

### AdmissionsEnquiryForm (Local State)
```
State: formData
├── parentName: string
├── email: string
├── phone: string
├── studentAge: string
├── currentGrade: string
├── intendedGrade: string
├── preferredCampus: string
├── preferredCurriculum: string
├── academicYear: string
└── comments: string

State: submitted
└── boolean (for showing success message)
```

### FAQSection (Local State)
```
State: expandedFAQ
└── string | null (ID of currently expanded FAQ)
```

### Other Components
- No local state (purely presentational)

## CSS Class Hierarchy

```
.admissions-page (main container)
│
├─ .admissions-hero
│   ├─ .eyebrow
│   ├─ .admissions-hero-image-placeholder
│   ├─ .admissions-hero-main
│   ├─ .admissions-cta-group
│   └─ [buttons with hover states]
│
├─ .campus-selection
│   ├─ .eyebrow
│   ├─ .campus-grid
│   │   └─ .campus-card (with hover effects)
│   └─ .campus-cta
│
├─ .application-process
│   ├─ .eyebrow
│   ├─ .steps-grid
│   │   └─ .step-card (with hover effects)
│   └─ [note text]
│
├─ .admissions-enquiry
│   ├─ .eyebrow
│   └─ form
│       ├─ .form-group (repeating for each field)
│       │   ├─ label
│       │   └─ input|select|textarea
│       └─ [buttons]
│
├─ .faq-section
│   ├─ .eyebrow
│   └─ .faq-grid
│       └─ .faq-item (with click handler)
│           ├─ button
│           │   ├─ h3
│           │   └─ svg (chevron)
│           └─ [expandable content]
│
└─ .admissions-team
    ├─ .eyebrow
    ├─ .admissions-team-image-placeholder
    ├─ [description text]
    ├─ .admissions-team-cta
    └─ .admissions-footer
```

## Event Handlers

### AdmissionsEnquiryForm
```
handleChange(e)
  └─ Updates formData state with input value
  └─ Triggered on: input/select/textarea change

handleSubmit(e)
  ├─ Prevents default form submission
  ├─ Logs formData to console
  ├─ Sets submitted = true (shows success message)
  ├─ After 3 seconds:
  │   ├─ Sets submitted = false
  │   └─ Resets formData to empty
  └─ Triggered on: form submit
```

### FAQSection
```
toggleFAQ(id)
  ├─ If expandedFAQ === id: sets to null (collapses)
  ├─ Else: sets expandedFAQ to id (expands)
  └─ Triggered on: FAQ button click
```

### Navigation
```
Link to #campuses
  └─ Scrolls to CampusSelection section

Link to #enquiry-form
  └─ Scrolls to AdmissionsEnquiryForm section

Link to mailto:admissions@kls-eg.com
  └─ Opens email client (configurable)

Link to tel:+20...
  └─ Opens phone dialer (configurable)
```

## Styling Architecture

### CSS Import Chain
```
globals.css
├─ @import 'tailwindcss'
├─ @import 'tw-animate-css'
├─ @import 'shadcn/tailwind.css'
└─ [Custom CSS for admissions]
    ├─ Admissions Hero styles
    ├─ Campus Selection styles
    ├─ Application Process styles
    ├─ Admissions Enquiry Form styles
    ├─ FAQ Section styles
    ├─ Admissions Team styles
    ├─ Eyebrow utility styles
    └─ Responsive media queries
```

### CSS Variables (from :root)
```
--kls-blue: #075e9e
--kls-red: #ed1017
--deep-navy: #142c40
--soft-grey: #f3f6f8
--ivory: #fbf9f4
--border: #e5e9ec
```

### Breakpoints
```
Desktop:      1024px and above
Tablet:       768px to 1023px
Mobile:       480px to 767px
Small Mobile: Below 480px
```

## Animation Layers

### 1. Scroll Reveal (Component Level)
```
Each major section wrapped in <ScrollReveal style="soft">
├─ Triggers on: Scroll into view (16% threshold)
├─ Duration: 0.72 seconds
├─ Easing: cubic-bezier(.22, 1, .36, 1)
└─ Effect: Fade + slide entrance
```

### 2. Hover Effects (Card/Button Level)
```
.campus-card:hover
├─ Lift effect: translateY(-4px)
├─ Shadow: 0 8px 24px rgba(20, 44, 64, .08)
├─ Duration: 0.25s
└─ Easing: cubic-bezier(.22, 1, .36, 1)

.step-card:hover
├─ Lift effect: translateY(-2px)
├─ Shadow: 0 8px 24px rgba(20, 44, 64, .08)
├─ Duration: 0.25s
└─ Easing: cubic-bezier(.22, 1, .36, 1)
```

### 3. Focus States (Form Level)
```
input:focus, select:focus, textarea:focus
├─ Border color: --kls-blue
├─ Box shadow: 0 0 0 3px rgba(7, 94, 158, 0.1)
├─ Duration: instant
└─ Transition: smooth
```

### 4. Transition Effects (FAQ Level)
```
.faq-item button svg
├─ Transform: rotate(0deg) → rotate(180deg)
├─ Duration: 0.25s
└─ Easing: cubic-bezier(.22, 1, .36, 1)
```

## Performance Optimization

### Rendering Strategy
```
AdmissionsPage
├─ 'use client' directive (client component)
│   └─ Enables interactivity
│
└─ Sub-components
    ├─ AdmissionsHero (client)
    ├─ CampusSelection (client)
    ├─ ApplicationProcess (client)
    ├─ AdmissionsEnquiryForm (client with state)
    ├─ FAQSection (client with state)
    └─ AdmissionsTeam (client)
```

### Asset Loading
```
Images: Placeholder approach (no external assets)
Icons: Lucide React (tree-shakeable)
Fonts: Google Fonts (pre-loaded in layout)
CSS: Single globals.css file
```

### Bundle Impact
```
Components: ~6KB minified
Styles: ~8KB minified (admissions-specific)
Total: ~14KB additional to base Next.js app
```

## Accessibility Architecture

### ARIA Labels
```
All interactive elements
├─ Proper semantic HTML
├─ Form labels with htmlFor
├─ Button labels descriptive
└─ Focus visible states
```

### Keyboard Navigation
```
Form inputs: Tab through all fields
FAQ items: Click or Enter to expand
Links: Standard keyboard access
Select dropdown: Arrow keys work
```

### Screen Reader Support
```
Structure: Semantic HTML (section, form, etc.)
Labels: All inputs have labels
Headings: Proper H1-H3 hierarchy
Images: Alt text on placeholders
```

## Testing Coverage

### Unit Tests (Recommended)
- Form validation logic
- FAQ toggle functionality
- Component rendering

### Integration Tests
- Form submission flow
- Navigation between sections
- Scroll reveal triggering

### E2E Tests
- Full page flow
- Mobile responsiveness
- Cross-browser compatibility

---

**Architecture Version**: 1.0
**Last Updated**: November 15, 2026
**Complexity**: Medium
**Maintainability**: High
