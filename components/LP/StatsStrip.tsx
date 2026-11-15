import { ScrollReveal } from '@/components/ScrollReveal'
import Image from 'next/image'

const StatsStrip = () => {
    return (
        <ScrollReveal style="soft">
            <section className="stats-strip" aria-label="KLS at a glance">
                <div className="stats-intro">
                    <span className="eyebrow">KLS AT A GLANCE</span>
                    <p>A proud history.<br />A shared ambition.</p>
                </div>
                <div className="stat">
                    <strong>1959</strong>
                    <span>Established in Alexandria</span>
                </div>
                <div className="stat">
                    <strong>04</strong>
                    <span>Established campuses</span>
                </div>
                <div className="stat">
                    <strong>4,000<span>+</span></strong>
                    <span>Students in our community</span>
                </div>
                <div className="stat stat-network">
                    <span className="network-mark">
                        <Image src="/Edge_Logo_Transparent.png" alt="Edge Education Network" width={128} height={128} />
                    </span>
                    <span>Part of the<br /><strong>Edge Education Network</strong></span>
                </div>
            </section>
        </ScrollReveal>
    
    )
}

export default StatsStrip