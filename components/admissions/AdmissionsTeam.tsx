import { ScrollReveal } from '@/components/ScrollReveal'

const AdmissionsTeam = () => {
  return (
    <ScrollReveal style="soft">
      <section className="admissions-team py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="mb-12">
            <span className="eyebrow text-kls-red text-sm font-semibold block mb-4">05 / ADMISSIONS PAGE</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-deep-navy mb-6">
              Speak to our admissions team
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mb-12">
              We are here to help you explore the next step.
            </p>
          </div>

          {/* Image Placeholder */}
          <div className="admissions-team-image-placeholder bg-ivory border border-gray-200 rounded-lg h-72 lg:h-96 mb-12 flex items-center justify-center">
            <p className="text-gray-500 text-center italic">OPTIONAL IMAGE PLACEHOLDER — KLS campus reception or admissions team</p>
          </div>

          {/* Content and CTA */}
          <div className="mb-12">
            <p className="text-lg text-gray-700 mb-8 max-w-2xl leading-relaxed">
              Have a question about campuses, curricula or the application process? Contact the relevant admissions team and let us help you find the information you need.
            </p>

            <div className="admissions-team-cta bg-soft-grey p-6 rounded-lg flex gap-4 flex-wrap">
              <a 
                href="mailto:admissions@kls-eg.com" 
                className="inline-flex items-center gap-2 font-semibold text-kls-red hover:text-kls-red/80 transition"
              >
                ■ Enquire Now
              </a>
              <a 
                href="tel:+20123456789" 
                className="inline-flex items-center gap-2 font-semibold text-kls-red hover:text-kls-red/80 transition"
              >
                ■ Contact Us
              </a>
            </div>
          </div>

          {/* Footer Info */}
          <div className="admissions-footer bg-deep-navy text-white p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-3">KAUMEYA LANGUAGE SCHOOLS</h3>
            <p className="text-gray-200 mb-2">Established 1959 · Alexandria, Egypt</p>
            <p className="text-gray-200">A Member of the Edge Education Network</p>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default AdmissionsTeam
