import { ArrowRight } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

const AdmissionsHero = () => {
  return (
    <ScrollReveal style="soft">
      <section className="admissions-hero py-12 lg:py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="admissions-hero-content">
            <span className="eyebrow text-kls-red text-sm font-semibold mb-4 block">KAUMEYA LANGUAGE SCHOOLS · EST. 1959</span>
            <h1 className="text-5xl lg:text-6xl font-bold text-deep-navy mb-12">
              Admissions
            </h1>
            
            <div className="admissions-hero-image-placeholder bg-ivory border border-gray-200 rounded-lg h-72 lg:h-96 mb-12 flex items-center justify-center">
              <p className="text-gray-500 text-center italic">HERO IMAGE PLACEHOLDER — welcoming KLS campus / parent and child</p>
            </div>

            <div className="admissions-hero-main">
              <span className="eyebrow text-kls-red text-sm font-semibold mb-4 block">YOUR CHILD'S NEXT CHAPTER STARTS HERE</span>
              <h2 className="text-4xl lg:text-5xl font-bold text-deep-navy mb-6">
                Find the right pathway for your child.
              </h2>
              
              <p className="text-lg text-gray-700 mb-8 max-w-2xl leading-relaxed">
                Choosing a school is an important decision. At Kaumeya Language Schools, we invite families to explore our campuses, understand the educational pathways available and connect with our admissions team for guidance on the next steps.
              </p>

              <div className="admissions-cta-group flex gap-4 flex-wrap bg-soft-grey p-6 rounded-lg">
                <a href="#enquiry-form" className="inline-flex items-center gap-2 font-semibold text-kls-red hover:text-kls-red/80 transition">
                  ■ Enquire Now
                </a>
                <a href="#campuses" className="inline-flex items-center gap-2 font-semibold text-kls-red hover:text-kls-red/80 transition">
                  ■ Explore Our Schools
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default AdmissionsHero
