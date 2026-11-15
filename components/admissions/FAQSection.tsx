'use client'

import { useState } from 'react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { ChevronDown } from 'lucide-react'

interface FAQ {
  id: string
  question: string
  answer: string
}

const faqs: FAQ[] = [
  {
    id: 'campuses',
    question: 'Which campuses can I choose from?',
    answer: 'KLS has four established campuses: Main Campus Abees, Sultan Hussein Campus, King Mariout Campus and KLS International Campus.'
  },
  {
    id: 'curricula',
    question: 'Which curricula are available?',
    answer: 'Main Campus Abees offers National, American and IGCSE. Sultan Hussein offers Pre-School (National), Pre-K (American) and Pre-FS (IGCSE). King Mariout offers American and IGCSE. KLS International offers the IB Continuum and IGCSE.'
  },
  {
    id: 'right-campus',
    question: 'How do I know which campus is right for my child?',
    answer: 'Submit an enquiry with your child\'s age or current grade, preferred curriculum and intended academic year. The relevant admissions team can advise on available options.'
  },
  {
    id: 'documents',
    question: 'What documents do I need?',
    answer: 'Required documents should be confirmed with admissions for the selected campus and entry level.'
  },
  {
    id: 'assessments',
    question: 'Are assessments or interviews required?',
    answer: 'Contact the relevant admissions team to confirm current requirements for your child\'s intended entry level.'
  },
  {
    id: 'fees',
    question: 'How can I ask about fees?',
    answer: 'Contact admissions for the current fee schedule and any applicable additional charges for the relevant campus and grade.'
  },
  {
    id: 'campus-visit',
    question: 'Can I arrange a campus visit?',
    answer: 'Campus visit availability and booking arrangements should be confirmed with the relevant campus team.'
  }
]

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id)
  }

  return (
    <ScrollReveal style="soft">
      <section className="faq-section py-16 lg:py-24 bg-soft-grey">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="mb-12">
            <span className="eyebrow text-kls-red text-sm font-semibold block mb-4">04 / ADMISSIONS PAGE</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-deep-navy mb-6">
              Frequently asked questions
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl">
              Answers to common questions from families considering KLS.
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="faq-grid space-y-4">
            {faqs.map((faq) => (
              <div 
                key={faq.id} 
                className="faq-item bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition"
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left p-6 flex items-start justify-between gap-4 border-l-4 border-kls-red hover:bg-gray-50 transition"
                >
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-deep-navy">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown 
                    size={24} 
                    className={`flex-shrink-0 text-kls-red transition-transform ${
                      expandedFAQ === faq.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expandedFAQ === faq.id && (
                  <div className="px-6 pb-6 text-gray-700 border-t border-gray-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default FAQSection
