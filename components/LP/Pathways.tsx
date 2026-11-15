import { ScrollReveal } from '@/components/ScrollReveal'
import { ArrowRight } from 'lucide-react'


const pathways = [
    {
        name: 'National',
        detail: 'A strong foundation shaped by Egypt’s national curriculum.',
        mark: '01',
        link: '/curriculums/national'
    },
    {
        name: 'American',
        detail: 'A flexible, well-rounded path with a global perspective.',
        mark: '02',
        link: '/curriculums/american'
    },
    {
        name: 'British IGCSE',
        detail: 'Focused subject learning and preparation for what comes next.',
        mark: '03',
        link: '/curriculums/ig'
    },
    {
        name: 'International Baccalaureate',
        detail: 'An inquiry-led continuum that connects learning to life.',
        mark: '04',
        link: '/curriculums/ib'
    },
]


const Pathways = () => {
    return (
        <ScrollReveal style="right">
            <section className="pathways section-wrap" id="pathways">
                <div className="pathways-top">
                    <div>
                        <span className="eyebrow">ROOM TO FIND YOUR WAY</span>
                        <h2>Different pathways.<br /><em>Shared ambitions.</em></h2>
                    </div>
                    <p>Every student’s journey is different. Our educational pathways help families find an approach that fits their child’s interests, needs and hopes for the future.</p>
                </div>
                <div className="pathway-list">
                    {pathways.map((path) =>
                        <a className="pathway-row" href={path.link} key={path.mark}>
                            <span className="pathway-number">{path.mark}</span>
                            <h3>{path.name}</h3>
                            <p>{path.detail}</p>
                            <span className="pathway-arrow">
                                <ArrowRight size={19} />
                            </span>
                        </a>
                    )}</div>
            </section>
        </ScrollReveal>
    )
}

export default Pathways