'use client'

import { ScrollReveal } from '@/components/ScrollReveal'
import { Target, Lightbulb } from 'lucide-react'

const MissionAndVisionSection = () => {
    const missionVisionItems = [
        {
            id: 'mission',
            title: 'Our Mission',
            description: 'Our mission is to provide our students with an excellent quality education in a safe and supportive environment that promotes character-building, inspiration and motivation to excel. We strive towards assisting our students to develop the skills needed to become responsible and productive members of the local and global community.',
            icon: Target,
            highlightColor: 'var(--kls-blue)'
        },
        {
            id: 'vision',
            title: 'Our Vision',
            description: 'Our vision is to empower our students to learn valuable knowledge and skills that will guide them as lifelong learners and enable them to become confident leaders who aspire to achieve their full potential.',
            icon: Lightbulb,
            highlightColor: 'var(--accent)'
        }
    ]

    return (
        <ScrollReveal style="rise">
            <section className="mission-vision-section" id="mission-vision">
                <div className="section-wrap">
                    <div className="mission-vision-header">
                        <div>
                            <span className="eyebrow">OUR MISSION & VISION</span>
                            <h2>Guiding Our Students Towards<br /><em>Excellence and Purpose.</em></h2>
                        </div>
                    </div>

                    <div className="mission-vision-grid">
                        {missionVisionItems.map(({ id, title, description, icon: Icon, highlightColor }) => (
                            <article className="mission-vision-card" key={id} data-type={id}>
                                <div className="mission-vision-icon" style={{ borderColor: highlightColor }}>
                                    <Icon size={32} strokeWidth={1.5} aria-hidden="true" style={{ color: highlightColor }} />
                                </div>
                                <h3>{title}</h3>
                                <p>{description}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </ScrollReveal>
    )
}

export default MissionAndVisionSection