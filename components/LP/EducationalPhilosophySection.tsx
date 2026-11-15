'use client'

import { ScrollReveal } from '@/components/ScrollReveal'
import { Lightbulb, Users, Target } from 'lucide-react'

const EducationalPhilosophySection = () => {
    const philosophyPillars = [
        {
            id: 'knowledge',
            title: 'Knowledge & Academic Development',
            description: 'Equipping students with comprehensive academic knowledge and intellectual skills across diverse subjects and disciplines.',
            icon: Lightbulb
        },
        {
            id: 'character',
            title: 'Character & Responsibility',
            description: 'Building integrity, confidence and a sense of responsibility towards others and their communities.',
            icon: Users
        },
        {
            id: 'potential',
            title: 'Realizing Potential',
            description: 'Inspiring and motivating students to discover their capabilities and pursue their ambitions throughout their lives.',
            icon: Target
        }
    ]

    return (
        <ScrollReveal style="rise">
            <section className="educational-philosophy" id="educational-philosophy">
                <div className="section-wrap">
                    <div className="philosophy-header">
                        <div>
                            <span className="eyebrow">OUR EDUCATIONAL PHILOSOPHY</span>
                            <h2>Education That Shapes<br /><em>Knowledge, Character and Possibility.</em></h2>
                        </div>
                        <p>A safe and supportive environment where students are inspired to learn, motivated to excel and encouraged to realise their potential.</p>
                    </div>

                    <div className="philosophy-core">
                        <div className="philosophy-statement">
                            <p>At KLS, we believe education should equip students with more than academic knowledge. It should help them develop the character, confidence and practical skills to become responsible members of society and lifelong learners.</p>
                            <p>Our educational philosophy is rooted in providing a safe and supportive environment in which students are inspired to learn, motivated to excel and encouraged to realise their potential. We value academic development alongside character-building, independent thinking and a sense of responsibility towards others.</p>
                        </div>

                        <div className="philosophy-grid">
                            {philosophyPillars.map(({ id, title, description, icon: Icon }) => (
                                <article className="philosophy-card" key={id}>
                                    <div className="philosophy-card-icon">
                                        <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                                    </div>
                                    <h3>{title}</h3>
                                    <p>{description}</p>
                                </article>
                            ))}
                        </div>
                    </div>

                    <div className="philosophy-aspiration">
                        <p><strong>Through our diverse educational pathways and learning experiences, we aspire to prepare students to navigate an evolving world with confidence, contribute meaningfully to their local and global communities, and pursue their ambitions throughout their lives.</strong></p>
                    </div>
                </div>
            </section>
        </ScrollReveal>
    )
}

export default EducationalPhilosophySection