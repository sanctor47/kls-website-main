import { ScrollReveal } from '@/components/ScrollReveal'
import { ArrowUpRight } from "lucide-react"
import ArrowLink from "@/components/ArrowLink"

const schools = [
    { number: '01', name: 'Main Campus — Abees', detail: 'National · American · IGCSE', note: 'A long-established home for learning, growth and possibility.', tone: 'blue' },
    { number: '02', name: 'Sultan Hussein Campus', detail: 'Early Years · Pre-FS to Pre-K', note: 'A warm and inspiring first step into the KLS community.', tone: 'sand' },
    { number: '03', name: 'King Mariout Campus', detail: 'American · IGCSE', note: 'A distinctive campus experience, grounded in the KLS tradition.', tone: 'red' },
    { number: '04', name: 'KLS International Campus', detail: 'IB Continuum · IGCSE', note: 'An international outlook for the next generation of thinkers.', tone: 'light' },
]


const SchoolsSection = () => {
    return (
        <ScrollReveal style="drift">
            <section className="schools-section" id="schools">
                <div className="section-wrap">
                    <div className="section-heading">
                        <div>
                            <span className="eyebrow">FOUR CAMPUSES · ONE COMMUNITY</span>
                            <h2>Find your place<br />in the <em>KLS story.</em></h2>
                        </div>
                        <div className="section-aside">
                            <p>Each campus brings its own character and educational pathways to a community shaped by a shared KLS heritage.</p>
                            <ArrowLink href="#admissions">Explore our campuses</ArrowLink>
                        </div>
                    </div>
                    <div className="school-grid">
                        {schools.map((school) => <a className={`school-card ${school.tone}`} href="#admissions" key={school.number}>
                            <span className="card-index">CAMPUS {school.number}</span>
                            <span className="card-mark" aria-hidden="true">K</span>
                            <div className="card-content">
                                <span className="card-detail">{school.detail}</span>
                                <h3>{school.name}</h3>
                                <p>{school.note}</p>
                                <span className="card-arrow"><ArrowUpRight size={19} /></span>
                            </div>
                        </a>
                        )}
                    </div>
                </div>
            </section>
        </ScrollReveal>
    )
}

export default SchoolsSection