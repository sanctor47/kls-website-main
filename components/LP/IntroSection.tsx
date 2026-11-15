import { ScrollReveal } from '@/components/ScrollReveal'
import { ShieldCheck, GraduationCap, Sparkles } from 'lucide-react'
import ArrowLink from '@/components/ArrowLink'

const IntroSection = () => {

    return (
        <ScrollReveal style="rise">
            <section className="intro section-wrap" id="about">
                <div className="intro-kicker">
                    <span className="eyebrow">MORE THAN A SCHOOL</span>
                    <span className="small-index">01 / OUR STORY</span>
                </div>
                <div className="intro-content">
                    <h2>A legacy that moves<br />education <em>forward.</em></h2>
                    <div className="intro-text">
                        <p>Since 1959, Kaumeya Language Schools has brought generations of students, educators and families together around one belief: every child deserves the chance to discover what they can become.</p><p>Across four established campuses, we pair a rich educational heritage with a forward-looking outlook—nurturing confident, responsible people ready to make their mark on an evolving world.</p>
                        <ArrowLink href="#schools">
                            Discover our story
                        </ArrowLink>
                    </div>
                </div>
                <div className="intro-values">
                    <div>
                        <ShieldCheck size={19} />
                        <span>Safe, supportive environments</span>
                    </div>
                    <div>
                        <GraduationCap size={20} />
                        <span>Learning for life</span>
                    </div>
                    <div>
                        <Sparkles size={18} />
                        <span>A future-ready perspective</span>
                    </div>
                </div>
            </section>
        </ScrollReveal>
    )
}

export default IntroSection