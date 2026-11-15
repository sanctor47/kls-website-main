import Image from 'next/image'
import { ArrowDown, ArrowRight, BookOpen } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

const Hero = () => {
    return (
        <ScrollReveal style="left">
            <section className="hero" id="top">
                <div className="hero-copy">
                    <p className="eyebrow"><span className="eyebrow-line" /> ALEXANDRIA · EST. 1959</p>
                    <h1>A legacy of learning.<br /><em>A future of possibilities.</em></h1>
                    <p className="hero-description">
                        For generations, KLS has been part of Alexandria’s educational journey.
                        Today, four campuses and a world of pathways help every student find their own way forward.
                    </p>
                    <div className="hero-actions">
                        <a className="button button-primary" href="#admissions">
                            Explore admissions <ArrowRight size={17} /></a>
                        <a className="text-action" href="#schools">
                            Discover our schools <ArrowDown size={15} />
                        </a>
                    </div>
                    <div className="hero-footnote">
                        <span className="footnote-rule" />
                        Trusted by generations of Alexandria families
                    </div>
                </div>
                <div className="hero-visual">
                    <Image
                        src="/kls-campus-life.png"
                        alt="KLS students learning together in a bright classroom"
                        fill
                        priority
                        sizes="(max-width: 800px) 100vw, 56vw"
                        className="hero-image" />
                    <div className="image-shade" />
                    <div className="photo-label">
                        <span className="photo-label-icon">
                            <BookOpen size={17} />
                        </span>
                        <span>Curiosity today.<br /><strong>Possibility tomorrow.</strong></span>
                    </div>
                    <div className="hero-badge">
                        <span>65+</span>
                        <small>years of<br />possibility</small>
                    </div>
                    <span className="image-caption">LEARNING, TOGETHER — KLS</span>
                </div>
            </section>
        </ScrollReveal> 
    )
}

export default Hero