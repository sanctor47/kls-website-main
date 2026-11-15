import { ScrollReveal } from '@/components/ScrollReveal'

interface ApplicationStep {
  number: string
  title: string
  description: string
}

const steps: ApplicationStep[] = [
  {
    number: '01',
    title: 'Make an enquiry',
    description: 'Tell us about your child, preferred campus and the academic year you are considering.'
  },
  {
    number: '02',
    title: 'Speak with admissions',
    description: 'The relevant team can explain available year groups, curriculum options and next steps.'
  },
  {
    number: '03',
    title: 'Submit the application',
    description: 'Complete the application and provide the required documents, as advised by admissions.'
  },
  {
    number: '04',
    title: 'Complete any required steps',
    description: 'Where applicable, the team will explain any assessment, interview or school visit.'
  },
  {
    number: '05',
    title: 'Receive next-step guidance',
    description: 'The admissions team will communicate the outcome and explain registration and enrolment requirements, where applicable.'
  }
]

const ApplicationProcess = () => {
  return (
    <ScrollReveal style="soft">
      <section className="application-process py-16 lg:py-24 bg-soft-grey">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="mb-12">
            <span className="eyebrow text-kls-red text-sm font-semibold block mb-4">02 / ADMISSIONS PAGE</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-deep-navy mb-6">
              How to apply
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl">
              Our admissions team can guide families through the application journey.
            </p>
          </div>

          {/* Steps */}
          <div className="steps-grid space-y-4">
            {steps.map((step) => (
              <div 
                key={step.number} 
                className="step-card bg-white border-l-4 border-kls-red p-6 hover:shadow-md transition"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <span className="step-number text-2xl font-bold text-kls-red">
                      {step.number}
                    </span>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-deep-navy mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-700">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Note */}
          <p className="text-sm text-gray-600 mt-8 italic">
            The application sequence should be aligned with the current admissions procedure for each campus.
          </p>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default ApplicationProcess
