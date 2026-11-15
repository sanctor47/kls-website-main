'use client'

import React, { useState } from 'react'
import { ScrollReveal } from '@/components/ScrollReveal'
import ArrowLink from '@/components/ArrowLink'
import { ChevronRight } from 'lucide-react'

interface NewsItem {
  id: string
  title: string
  description: string
  icon: React.ReactNode
}

const NewsAndEventsSection = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const newsItems: NewsItem[] = [
    {
      id: 'college-fair',
      title: 'KLS College Fair',
      description: 'Connecting students with universities and higher education institutions to explore academic opportunities and make informed decisions about their futures.',
      icon: '🎓'
    },
    {
      id: 'mun',
      title: 'KLS Model United Nations (MUN)',
      description: 'Encouraging research, critical thinking, public speaking, negotiation and engagement with global issues.',
      icon: '🌍'
    },
    {
      id: 'internships',
      title: 'High School Internships',
      description: 'Providing students with opportunities to explore professional interests and gain exposure to experiences beyond the classroom.',
      icon: '💼'
    },
    {
      id: 'talks',
      title: 'KLS Talks',
      description: 'Creating opportunities for conversations, knowledge-sharing and engagement with ideas and perspectives.',
      icon: '💬'
    },
    {
      id: 'achievements',
      title: 'Student Achievements',
      description: 'Celebrating the academic accomplishments, talents, initiatives and milestones of KLS students.',
      icon: '⭐'
    }
  ]

  return (
    <ScrollReveal style="rise">
      <section className="news-and-events-section" id="news-events">
        <div className="section-wrap news-and-events-inner">
          <div className="news-and-events-header">
            <div>
              <span className="eyebrow">14. LATEST NEWS & EVENTS</span>
              <h2>The KLS Community<br /><em>in Action.</em></h2>
            </div>
            <p>Discover the achievements, experiences and initiatives that bring our school community together.</p>
          </div>

          <div className="news-grid">
            {newsItems.map((item) => (
              <article
                key={item.id}
                className="news-card"
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                <div className="news-card-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button
                  className="news-card-link"
                  aria-label={`Learn more about ${item.title}`}
                >
                  <ChevronRight size={16} className="news-card-arrow" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          <div className="news-and-events-cta">
            <ArrowLink href="#news-events">Explore All News and Events</ArrowLink>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default NewsAndEventsSection