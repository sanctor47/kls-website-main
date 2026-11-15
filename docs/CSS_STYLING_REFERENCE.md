/* NEWS AND EVENTS SECTION - CSS STYLING REFERENCE */

/* 
This file documents the CSS classes added to app/globals.css
for the News and Events Section component.
*/

/* MAIN SECTION CONTAINER */
.news-and-events-section {
    padding: 96px 0 104px;
    background: #fff;
}

.news-and-events-inner {
    max-width: 100%;
}

/* HEADER STYLING */
.news-and-events-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 48px;
    margin-bottom: 54px;
}

.news-and-events-header>div {
    flex: 0 1 auto;
}

.news-and-events-header .eyebrow {
    display: block;
    margin-bottom: 8px;
}

.news-and-events-header h2 {
    margin: 0;
    font-size: clamp(34px, 3.4vw, 48px);
    line-height: 1.18;
    font-weight: 500;
    letter-spacing: -.05em;
    color: var(--deep-navy);
}

.news-and-events-header h2 em {
    font-style: italic;
    color: #687986;
}

.news-and-events-header>p {
    max-width: 340px;
    margin: 0 0 5px;
    color: #687986;
    font-size: 12px;
    line-height: 1.8;
    align-self: flex-end;
}

/* GRID LAYOUT */
.news-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
    margin-bottom: 48px;
}

/* CARD STYLING */
.news-card {
    min-height: 280px;
    padding: 24px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    background: var(--ivory);
    border: 1px solid #e5e9ec;
    transition: all .25s cubic-bezier(.22, 1, .36, 1);
    cursor: pointer;
    position: relative;
    overflow: hidden;
}

/* ANIMATED TOP ACCENT BAR */
.news-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--kls-blue), var(--kls-red));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform .25s cubic-bezier(.22, 1, .36, 1);
}

.news-card:hover {
    border-color: #b8cbd7;
    box-shadow: 0 8px 24px rgba(20, 44, 64, .08);
    transform: translateY(-4px);
    background: #fff;
}

.news-card:hover::before {
    transform: scaleX(1);
}

/* ICON STYLING */
.news-card-icon {
    font-size: 36px;
    line-height: 1;
    margin-bottom: 18px;
    transition: transform .25s cubic-bezier(.22, 1, .36, 1);
}

.news-card:hover .news-card-icon {
    transform: scale(1.1);
}

/* TITLE AND DESCRIPTION */
.news-card h3 {
    margin: 0 0 14px;
    color: var(--deep-navy);
    font-family: 'Montserrat', sans-serif;
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -.025em;
    line-height: 1.35;
}

.news-card p {
    margin: 0 0 20px;
    color: #687986;
    font-size: 11px;
    line-height: 1.75;
    flex-grow: 1;
}

/* ACTION BUTTON */
.news-card-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border: 1px solid #dce2e3;
    border-radius: 50%;
    background: transparent;
    color: var(--kls-blue);
    cursor: pointer;
    transition: all .25s cubic-bezier(.22, 1, .36, 1);
    margin-top: auto;
}

.news-card-link:hover {
    border-color: var(--kls-blue);
    background: var(--kls-blue);
    color: #fff;
}

.news-card-arrow {
    transition: transform .25s cubic-bezier(.22, 1, .36, 1);
}

.news-card-link:hover .news-card-arrow {
    transform: translateX(3px);
}

/* CALL-TO-ACTION CONTAINER */
.news-and-events-cta {
    display: flex;
    justify-content: center;
    padding-top: 24px;
    border-top: 1px solid #e5e9ec;
}

/* RESPONSIVE BREAKPOINTS */

/* Tablet: 3 columns */
@media (max-width: 1380px) {
    .news-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .news-card {
        min-height: 260px;
    }
}

/* Medium Tablet: 2 columns */
@media (max-width: 920px) {
    .news-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .news-card {
        min-height: 240px;
    }
}

/* Mobile: Horizontal layout */
@media (max-width: 760px) {
    .news-and-events-section {
        padding: 68px 0 74px;
    }

    .news-and-events-header {
        display: block;
        margin-bottom: 36px;
    }

    .news-and-events-header h2 {
        font-size: 36px;
        margin-top: 12px;
    }

    .news-and-events-header>p {
        max-width: 100%;
        margin-top: 16px;
    }

    .news-grid {
        grid-template-columns: 1fr;
        gap: 9px;
        margin-bottom: 32px;
    }

    .news-card {
        min-height: 0;
        padding: 20px;
        flex-direction: row;
        align-items: center;
    }

    .news-card-icon {
        font-size: 28px;
        margin-bottom: 0;
        margin-right: 16px;
        flex: 0 0 auto;
    }

    .news-card h3 {
        font-size: 14px;
        margin-bottom: 6px;
    }

    .news-card p {
        display: none;  /* Hide description on mobile */
    }

    .news-card-link {
        margin-top: 0;
        margin-left: auto;
        flex: 0 0 auto;
    }
}

/* Small Mobile: Vertical layout */
@media (max-width: 520px) {
    .news-grid {
        grid-template-columns: 1fr;
    }

    .news-card {
        flex-direction: column;
        align-items: flex-start;
    }

    .news-card-icon {
        margin-right: 0;
        margin-bottom: 12px;
    }

    .news-card h3 {
        font-size: 13px;
    }

    .news-card-link {
        margin-left: 0;
        margin-top: auto;
    }

    .news-and-events-header h2 {
        font-size: 28px;
    }
}

/* 
ANIMATION DETAILS:
- Scroll entrance: Uses ScrollReveal component with "rise" style
- Hidden state: opacity 0, translateY 34px
- Visible state: opacity 1, translateY 0
- Duration: 0.72 seconds with cubic-bezier(.22, 1, .36, 1) easing
- Triggered: On scroll visibility (16% threshold)

HOVER ANIMATIONS:
- Top bar: Scales horizontally (scaleX: 0 → 1)
- Icon: Scales up (scale: 1 → 1.1)
- Card lift: Translates up (translateY: 0 → -4px)
- Button fill: Background color transition
- Arrow: Translates right (translateX: 0 → 3px)

All transitions use: .25s cubic-bezier(.22, 1, .36, 1)
*/
