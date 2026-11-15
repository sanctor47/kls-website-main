import { ScrollReveal } from '@/components/ScrollReveal'
import { ArrowRight, ArrowUpRight } from 'lucide-react'

const AdmissionsSection = () => {
  return (
    <ScrollReveal style="soft">
      <section className="admissions" id="admissions">
        <div className="admissions-inner">
          <span className="eyebrow">YOUR CHILD&apos;S NEXT CHAPTER</span>
          <h2>A legacy to build on.<br /><em>A future to look forward to.</em></h2>
          <p>
            Choosing a school is a meaningful decision. Come discover our campuses, explore the pathways and meet the people who will help your child thrive.</p>
          <div className="admissions-actions">
            <a className="button button-light" href="/contact">Talk to admissions <ArrowRight size={17} /></a>
            <a className="admissions-phone" href="/contact">Start a conversation <ArrowUpRight size={15} /></a>
          </div>
          <span className="admissions-seal">KLS <i>·</i> EST. 1959</span>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default AdmissionsSection