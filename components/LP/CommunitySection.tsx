import Image from "next/image"
import { ScrollReveal } from '@/components/ScrollReveal'
import ArrowLink from "@/components/ArrowLink"

const CommunitySection = () => {
    return (
        <ScrollReveal style="left">
            <section className="community-section" id="community">
                <div className="community-image">
                    <Image
                        src="/kls-campus-life.png"
                        alt="Students sharing ideas and learning together"
                        fill
                        sizes="(max-width: 800px) 100vw, 50vw"
                        className="community-photo" />
                    <div className="community-image-note">A COMMUNITY THAT<br /><strong>GROWS TOGETHER</strong>
                    </div>
                </div>
                <div className="community-copy"><span className="eyebrow">LEARNING BEYOND THE CLASSROOM</span>
                    <h2>Space to explore.<br /><em>Confidence to grow.</em></h2>
                    <p>Student life is full of moments to try something new, find a passion and learn alongside others.
                        From creative pursuits to competitions and community experiences, growth happens in many ways.</p>
                    <div className="activity-tags">
                        <span>Sports & movement</span>
                        <span>Arts & creativity</span>
                        <span>Clubs & leadership</span>
                        <span>Community & ideas</span>
                    </div>
                    <ArrowLink href="#admissions">Discover student life</ArrowLink>
                </div>
            </section>
        </ScrollReveal>
    )
}

export default CommunitySection