import { ScrollReveal } from '@/components/ScrollReveal'
import { Clock3, Building2, Route, Heart, Network, Lightbulb } from "lucide-react"

const reasons = [
    { title: 'A Legacy Since 1959', detail: 'More than six decades of educational heritage, shaped by generations of learners, educators and families.', icon: Clock3 },
    { title: 'Four Established Campuses', detail: 'A connected educational community with distinct campus experiences and academic offerings.', icon: Building2 },
    { title: 'Four Educational Pathways', detail: 'National, American, British IGCSE and International Baccalaureate pathways across the relevant campuses.', icon: Route },
    { title: 'A Commitment to Character', detail: 'An educational mission that values responsibility, motivation, character-building and the development of productive members of society.', icon: Heart },
    { title: 'Part of the Edge Education Network', detail: 'Connected to a wider educational network while maintaining KLS’s own institutional identity and heritage.', icon: Network },
    { title: 'Learning for Life', detail: 'A commitment to developing the knowledge, skills and confidence that enable students to pursue their potential and continue learning throughout their lives.', icon: Lightbulb },
]

const WhySection = () => {
    return (
        <ScrollReveal style="rise">
            <section className="why-kls section-wrap" id="why-kls">
                <div className="why-kls-heading">
                    <div><span className="eyebrow">WHY KLS?</span><h2>A heritage built on education.<br /><em>A future driven by possibility.</em></h2></div>
                    <p>More than a school: a community and a commitment to every learner’s potential.</p>
                </div>
                <div className="reasons-grid">
                    {reasons.map(({ title, detail, icon: Icon }, index) => (
                        <article className="reason-card" key={title}>
                            <div className="reason-card-top"><span className="reason-number">0{index + 1}</span><Icon size={21} strokeWidth={1.7} aria-hidden="true" /></div>
                            <h3>{title}</h3>
                            <p>{detail}</p>
                        </article>
                    ))}
                </div>
            </section>
        </ScrollReveal>
    )
}

export default WhySection