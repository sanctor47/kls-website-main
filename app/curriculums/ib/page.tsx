'use client'

import { CheckCircle2, BookOpen, Globe, Lightbulb, Users, Award, Zap, Heart } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

export default function IBCurriculumPage() {
  const learnerAttributes = [
    { name: 'Inquirers', description: 'Curious, independent researchers' },
    { name: 'Knowledgeable', description: 'Engaged with concepts and issues across disciplines' },
    { name: 'Thinkers', description: 'Critical and creative problem-solvers' },
    { name: 'Communicators', description: 'Confident, effective communicators' },
    { name: 'Principled', description: 'Honest, fair and responsible' },
    { name: 'Open-minded', description: 'Respectful of different perspectives and cultures' },
    { name: 'Caring', description: 'Empathetic and committed to making a difference' },
    { name: 'Risk-takers', description: 'Confident when approaching unfamiliar situations' },
    { name: 'Balanced', description: 'Attentive to intellectual, physical and emotional wellbeing' },
    { name: 'Reflective', description: 'Aware of strengths and areas for growth' }
  ]

  const programmes = [
    {
      title: 'Primary Years Programme (PYP)',
      ageRange: 'Ages 3–12',
      description: 'The PYP builds the foundations of lifelong learning through inquiry, exploration and play.',
      highlights: [
        'Transdisciplinary themes connect learning to real-world experiences',
        'Development of communication, research, thinking and collaboration skills',
        'Units of Inquiry and Service as Action initiatives',
        'PYP 4 Mini Exhibition and PYP 8 Exhibition'
      ]
    },
    {
      title: 'Middle Years Programme (MYP)',
      ageRange: 'Ages 11–16',
      description: 'The MYP connects academic learning with real-world situations and global issues.',
      highlights: [
        'Eight subject groups across language, sciences, mathematics and arts',
        'Research, communication, collaboration and problem-solving skills',
        'MYP 3 Community Project addressing real community needs',
        'MYP 5 Personal Project – independent exploration of personal interest'
      ]
    },
    {
      title: 'Diploma Programme (DP)',
      ageRange: 'Ages 16–19',
      description: 'The DP is an internationally recognised pre-university programme.',
      highlights: [
        'Six subject disciplines at Higher Level (HL) or Standard Level (SL)',
        'Theory of Knowledge (TOK) examining how knowledge is acquired',
        'Extended Essay (EE) – independent research project up to 4,000 words',
        'Creativity, Activity, Service (CAS) for holistic development'
      ]
    }
  ]

  const coreComponents = [
    {
      title: 'Theory of Knowledge (TOK)',
      icon: <Lightbulb className="w-8 h-8" />,
      description: 'Students examine how knowledge is acquired, interpreted and evaluated through discussion, reflection, the TOK Exhibition and Essay.'
    },
    {
      title: 'Extended Essay (EE)',
      icon: <BookOpen className="w-8 h-8" />,
      description: 'Students conduct independent research on a topic of academic interest and produce a paper of up to 4,000 words, developing research, critical-thinking and academic-writing skills.'
    },
    {
      title: 'Creativity, Activity, Service (CAS)',
      icon: <Heart className="w-8 h-8" />,
      description: 'Across 18 months, students engage in creative pursuits, physical activity and meaningful service, including a collaborative project lasting at least one month.'
    }
  ]

  const dpSubjects = {
    'Group 1: Language and Literature': ['English A: Language and Literature (SL/HL)'],
    'Group 2: Language Acquisition': ['Arabic B (SL/HL)', 'German B (SL)'],
    'Group 3: Individuals and Societies': ['Business Management (SL/HL)', 'Psychology (SL)'],
    'Group 4: Sciences': ['Biology (SL/HL)', 'Chemistry (SL/HL)', 'Physics (HL)'],
    'Group 5: Mathematics': ['Mathematics: Analysis and Approaches (HL)', 'Mathematics: Applications and Interpretation (SL)']
  }

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-4 text-sm font-semibold tracking-wide">KAUMEYA LANGUAGE SCHOOLS | EST. 1959</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">International Baccalaureate Department</h1>
          <div className="w-20 h-1 bg-red-500 mb-8"></div>
          <p className="text-xl md:text-2xl text-blue-100 font-semibold mb-4">
            One School. One Philosophy. A Journey of Lifelong Learning.
          </p>
          <p className="text-lg text-blue-100 max-w-3xl">
            At Kaumeya International School, we empower students to become curious thinkers, confident individuals and 
            responsible global citizens. As an authorised IB Continuum School, KLS offers all three International Baccalaureate 
            programmes through inquiry-based learning, academic rigour and international-mindedness.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  A Shared Educational Philosophy
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  The IB philosophy aligns with the KLS vision of developing lifelong learners and confident leaders. Both place 
                  students at the centre of education and value personal development, intercultural understanding and positive 
                  contributions to society.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  Our learning environment encourages students to become knowledgeable, compassionate and principled individuals 
                  who respect different perspectives and understand their responsibilities to local and global communities.
                </p>
                <p className="text-lg text-gray-700">
                  Students explore ideas, consider different perspectives and apply knowledge to real-world situations throughout 
                  their journey with us.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <Globe className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">International-Mindedness</h3>
                <p className="text-blue-100 text-lg">
                  The IB Continuum develops confident, curious and respectful individuals who are prepared to embrace challenges, 
                  become thoughtful leaders and contribute to a more connected world.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* IB Learner Profile Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                The IB Learner Profile
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                The ten IB Learner Profile attributes guide how students learn, work with others and contribute to their communities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {learnerAttributes.map((attr, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm border-t-4 border-red-600 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{attr.name}</h3>
                  <p className="text-sm text-gray-700">{attr.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Three Programmes Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Our Three IB Programmes
              </h2>
              <p className="text-gray-600 mt-6">
                A continuum of learning from early years through university preparation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {programmes.map((prog, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-8 shadow-sm border border-gray-200">
                  <div className="mb-4">
                    <p className="text-sm font-semibold text-red-600 uppercase tracking-wide">{prog.ageRange}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-2">{prog.title}</h3>
                  </div>
                  <p className="text-gray-700 mb-6 font-medium">{prog.description}</p>
                  <ul className="space-y-3">
                    {prog.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 text-sm">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* DP Core Components Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Diploma Programme Core Components
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                The three pillars of the IB Diploma Programme ensure holistic student development beyond traditional academics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {coreComponents.map((component, index) => (
                <div key={index} className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                  <div className="text-red-600 mb-4">
                    {component.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{component.title}</h3>
                  <p className="text-gray-700">{component.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-blue-50 border-l-4 border-blue-600 p-8 rounded">
              <p className="text-gray-700">
                <strong>Additional Experiences:</strong> Students also participate in the Collaborative Sciences Project and 
                TOK Exhibition, deepening their understanding of how knowledge informs action.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* DP Subject Offerings Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Diploma Programme Subject Offerings
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                Students study six subjects across academic disciplines, taking three or four at Higher Level (HL) and the 
                remainder at Standard Level (SL).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(dpSubjects).map(([group, subjects], index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-8 border-l-4 border-red-600">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{group}</h3>
                  <ul className="space-y-2">
                    {subjects.map((subject, idx) => (
                      <li key={idx} className="flex gap-3 items-start">
                        <Zap className="w-4 h-4 text-red-600 flex-shrink-0 mt-1" />
                        <span className="text-gray-700">{subject}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-8 rounded">
              <p className="text-gray-700">
                <strong>Group 6 Flexibility:</strong> In place of a Group 6 arts subject, students may choose an additional 
                subject from another group, subject to IB requirements and school availability.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Learning Beyond the Classroom Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
              Learning Beyond the Classroom
            </h2>
            <p className="text-gray-600 mt-8 mb-12 max-w-3xl">
              Across the three programmes, students take part in exhibitions, research, community initiatives and collaborative activities.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <Users className="w-8 h-8 text-red-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Community Engagement</h3>
                <p className="text-gray-700">
                  Model United Nations (MUN), Interact clubs, community service projects and student-led initiatives that 
                  make a real difference.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <Award className="w-8 h-8 text-red-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Academic Excellence</h3>
                <p className="text-gray-700">
                  Annual Science Fair, research projects, exhibitions and collaborative learning experiences that showcase 
                  student achievement.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="rise">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Preparing Students for the World Ahead</h2>
              <p className="text-xl text-blue-100 mb-8">
                The KLS IB journey develops more than academic achievement. It nurtures confident, curious and respectful 
                individuals who are prepared to embrace challenges, become thoughtful leaders and contribute to a more connected world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/admissions"
                  className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Learn About Admissions
                </a>
                <a
                  href="/contact"
                  className="inline-block bg-white hover:bg-gray-100 text-blue-900 font-semibold py-3 px-8 rounded-lg transition-colors"
                >
                  Get in Touch
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer Info */}
      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">KAUMEYA LANGUAGE SCHOOLS</h3>
          <p className="text-gray-700 mb-1">Established 1959 | Alexandria, Egypt</p>
          <p className="text-gray-700">A Member of the Edge Education Network</p>
        </div>
      </section>
    </main>
  )
}