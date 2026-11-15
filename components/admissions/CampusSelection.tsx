import { ScrollReveal } from '@/components/ScrollReveal'
import { ArrowRight } from 'lucide-react'

interface Campus {
  id: string
  name: string
  description: string
}

const campuses: Campus[] = [
  {
    id: 'main-abees',
    name: 'Main Campus — Abees',
    description: 'National, American and IGCSE pathways.'
  },
  {
    id: 'sultan-hussein',
    name: 'Sultan Hussein Campus',
    description: 'Early-years entry stages: Pre-FS (British/IGCSE), Pre-School (National) and Pre-K (American).'
  },
  {
    id: 'king-mariout',
    name: 'King Mariout Campus',
    description: 'American and IGCSE pathways.'
  },
  {
    id: 'kls-international',
    name: 'KLS International Campus',
    description: 'IB Continuum and IGCSE pathways.'
  }
]

const CampusSelection = () => {
  return (
    <ScrollReveal style="soft">
      <section className="campus-selection py-16 lg:py-24 bg-white" id="campuses">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="mb-12">
            <span className="eyebrow text-kls-red text-sm font-semibold block mb-4">01 / ADMISSIONS PAGE</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-deep-navy mb-6">
              Find the right KLS campus
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl">
              Explore our four established campuses and their educational pathways.
            </p>
          </div>

          {/* Campus Cards */}
          <div className="campus-grid space-y-4 mb-8">
            {campuses.map((campus) => (
              <div 
                key={campus.id} 
                className="campus-card bg-gray-50 border-l-4 border-kls-red p-6 hover:bg-white hover:shadow-md transition"
              >
                <h3 className="text-xl font-bold text-deep-navy mb-3">
                  {campus.name}
                </h3>
                <p className="text-gray-700">
                  {campus.description}
                </p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="campus-cta bg-soft-grey p-6 rounded-lg">
            <a 
              href="#" 
              className="inline-flex items-center gap-2 font-semibold text-kls-red hover:text-kls-red/80 transition"
            >
              ■ Discover Our Schools
            </a>
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default CampusSelection
