# News and Events Section - Visual Component Structure

## Component Hierarchy

```
<section className="news-and-events-section">
  <div className="section-wrap news-and-events-inner">
    
    {/* HEADER */}
    <div className="news-and-events-header">
      <div>
        <span className="eyebrow">14. LATEST NEWS & EVENTS</span>
        <h2>The KLS Community<br/><em>in Action.</em></h2>
      </div>
      <p>Discover the achievements, experiences and initiatives that 
         bring our school community together.</p>
    </div>
    
    {/* CARDS GRID */}
    <div className="news-grid">
      
      {/* CARD 1 */}
      <article className="news-card">
        <div className="news-card-icon">🎓</div>
        <h3>KLS College Fair</h3>
        <p>Connecting students with universities and higher education 
           institutions to explore academic opportunities and make informed 
           decisions about their futures.</p>
        <button className="news-card-link">
          <ChevronRight className="news-card-arrow" />
        </button>
      </article>
      
      {/* CARD 2 */}
      <article className="news-card">
        <div className="news-card-icon">🌍</div>
        <h3>KLS Model United Nations (MUN)</h3>
        <p>Encouraging research, critical thinking, public speaking, 
           negotiation and engagement with global issues.</p>
        <button className="news-card-link">
          <ChevronRight className="news-card-arrow" />
        </button>
      </article>
      
      {/* CARD 3 */}
      <article className="news-card">
        <div className="news-card-icon">💼</div>
        <h3>High School Internships</h3>
        <p>Providing students with opportunities to explore professional 
           interests and gain exposure to experiences beyond the classroom.</p>
        <button className="news-card-link">
          <ChevronRight className="news-card-arrow" />
        </button>
      </article>
      
      {/* CARD 4 */}
      <article className="news-card">
        <div className="news-card-icon">💬</div>
        <h3>KLS Talks</h3>
        <p>Creating opportunities for conversations, knowledge-sharing and 
           engagement with ideas and perspectives.</p>
        <button className="news-card-link">
          <ChevronRight className="news-card-arrow" />
        </button>
      </article>
      
      {/* CARD 5 */}
      <article className="news-card">
        <div className="news-card-icon">⭐</div>
        <h3>Student Achievements</h3>
        <p>Celebrating the academic accomplishments, talents, initiatives 
           and milestones of KLS students.</p>
        <button className="news-card-link">
          <ChevronRight className="news-card-arrow" />
        </button>
      </article>
      
    </div>
    
    {/* CALL-TO-ACTION */}
    <div className="news-and-events-cta">
      <ArrowLink href="#news-events">
        Explore All News and Events
      </ArrowLink>
    </div>
    
  </div>
</section>
```

## Visual Layout

### Desktop (1380px+) - 5 Column Grid

```
┌─────────────────────────────────────────────────────────────────┐
│  14. LATEST NEWS & EVENTS                                       │
│  The KLS Community                         Discover the...      │
│  in Action.                                                     │
└─────────────────────────────────────────────────────────────────┘

┌──────────┬──────────┬──────────┬──────────┬──────────┐
│   🎓     │   🌍    │   💼    │   💬    │   ⭐    │
│          │         │        │        │       │
│ College  │   MUN   │ High   │  KLS   │Student│
│  Fair    │         │School  │ Talks  │Achieve│
│          │         │Internsh│        │ments  │
│ [Descr]  │ [Descr] │ [Descr]│[Descr] │[Desc] │
│          │         │        │        │       │
│    ◉     │    ◉    │   ◉    │   ◉    │   ◉   │
└──────────┴──────────┴──────────┴──────────┴──────────┘

        ━━━━━━━━━━━━━━━━━━━━━━━━━
      Explore All News and Events
        ━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Tablet (920px - 1380px) - 3 Column Grid

```
┌──────────┬──────────┬──────────┐
│   🎓     │   🌍    │   💼    │
│ College  │   MUN   │ High    │
│  Fair    │         │ School  │
│ [Descr]  │ [Descr] │ [Descr] │
│    ◉     │    ◉    │   ◉    │
├──────────┼──────────┼──────────┤
│   💬     │   ⭐    │         │
│  KLS     │Student  │         │
│  Talks   │Achieve  │         │
│ [Descr]  │[Descr]  │         │
│    ◉     │   ◉    │         │
└──────────┴──────────┴──────────┘
```

### Mobile (760px - 920px) - 2 Column Grid

```
┌──────────┬──────────┐
│   🎓     │   🌍    │
│ College  │   MUN   │
│  Fair    │    ◉    │
│ [Descr]  │        │
│    ◉     │        │
├──────────┼──────────┤
│   💼    │   💬    │
│ High    │  KLS    │
│ School  │  Talks  │
│[Descr]  │[Descr]  │
│   ◉     │   ◉    │
├──────────┼──────────┤
│   ⭐    │         │
│Student  │         │
│Achieve  │         │
│[Descr]  │         │
│   ◉     │         │
└──────────┴──────────┘
```

### Mobile (760px and below) - Horizontal Cards

```
┌─────────────────────────────┐
│  🎓  College Fair      ◉    │
├─────────────────────────────┤
│  🌍  KLS Model UN      ◉    │
├─────────────────────────────┤
│  💼  High School       ◉    │
│     Internships            │
├─────────────────────────────┤
│  💬  KLS Talks         ◉    │
├─────────────────────────────┤
│  ⭐  Student Achievements ◉ │
└─────────────────────────────┘
```

### Small Mobile (520px and below) - Vertical Cards

```
┌─────────────────────┐
│         🎓          │
│                     │
│   College Fair      │
│                     │
│          ◉          │
├─────────────────────┤
│         🌍          │
│                     │
│   KLS Model UN      │
│                     │
│          ◉          │
├─────────────────────┤
│  (continues...)     │
└─────────────────────┘
```

## Interactive States

### Card Hover State

```
Before Hover:
┌──────────┐
│    🎓    │  (Icon: normal)
│          │  
│ Title    │  (Border: #e5e9ec)
│          │  
│ [Descr]  │  (Background: ivory)
│          │  
│    ◉     │  (Button: outline only)
└──────────┘

After Hover:
┌──────────┐
│ ▂▂▂▂▂▂▂▂ │  ← Accent bar animates in
│    🎓    │  ↑ Icon scales to 1.1x
│          │  ↑ Card lifts up -4px
│ Title    │  
│          │  (Border: #b8cbd7)
│ [Descr]  │  (Background: #fff)
│          │  
│    ◉     │  (Button: filled blue)
└──────────┘  
```

### Button Hover State

```
Before Hover:
  ◉  ← Circle with border, blue icon

After Hover:
  ◉  ← Filled blue circle, white icon →
     (Icon arrow moves 3px right)
```

## Animation Sequence

### 1. Page Load - Scroll Entrance
```
Timeline: 0ms → 720ms

Frame 0 (0ms):
- Opacity: 0
- Position: translateY(34px) ← 34px below target

Frame 50% (360ms):
- Opacity: 0.5
- Position: translateY(17px) ← Halfway

Frame 100% (720ms):
- Opacity: 1
- Position: translateY(0) ← Final position
```

### 2. Card Hover - Top Accent Bar
```
Timeline: 0ms → 250ms

Frame 0 (0ms):
- Bar: scaleX(0) ← Hidden, no width

Frame 100% (250ms):
- Bar: scaleX(1) ← Full width
- Origin: left → animates left to right
```

### 3. Card Hover - Icon Scale
```
Timeline: 0ms → 250ms

Frame 0 (0ms):
- Icon: scale(1.0) ← Normal size

Frame 100% (250ms):
- Icon: scale(1.1) ← 10% larger
```

### 4. Button Hover - Arrow Animation
```
Timeline: 0ms → 250ms

Frame 0 (0ms):
- Arrow: translateX(0) ← Normal position

Frame 100% (250ms):
- Arrow: translateX(3px) ← Moves right 3px
```

## Color Scheme

| Element | Color | Hex Code |
|---------|-------|----------|
| Primary Background | KLS Blue | #075e9e |
| Secondary Color | KLS Red | #ed1017 |
| Card Background | Ivory | #fbf9f4 |
| Section Background | White | #fff |
| Text - Headings | Deep Navy | #142c40 |
| Text - Body | Slate Blue | #687986 |
| Border - Normal | Light Gray | #e5e9ec |
| Border - Hover | Soft Blue | #b8cbd7 |
| Top Accent | Gradient | Blue → Red |

## Spacing System

| Element | Desktop | Tablet | Mobile |
|---------|---------|--------|--------|
| Section Padding | 96px 0 104px | 68px 0 74px | 68px 0 74px |
| Header Gap | 48px | 36px | 0 |
| Grid Gap | 12px | 12px | 9px |
| Card Padding | 24px | 24px | 20px |
| Icon Margin Bottom | 18px | 18px | 12px (mobile) / 0 (horizontal) |
| CTA Top Padding | 24px | 24px | 24px |

## Typography

| Element | Font | Size | Weight | Spacing |
|---------|------|------|--------|---------|
| Eyebrow | DM Sans | 10px | 600 | 0.14em |
| Heading | Montserrat | clamp(34px, 3.4vw, 48px) | 500 | -0.05em |
| Card Title | Montserrat | 15px | 600 | -0.025em |
| Description | DM Sans | 11px | 400 | normal |
| Subtext | DM Sans | 12px | 400 | normal |

---

**This visual structure shows how the component renders across all device sizes and interactive states.**
