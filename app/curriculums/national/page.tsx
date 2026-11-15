'use client'

import { CheckCircle2, BookOpen, Globe, Heart, Lightbulb, Users, Award, Compass } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

export default function NationalCurriculumPage() {
  const coreValues = [
    { name: 'Compassion', description: 'Empathy and kindness towards others' },
    { name: 'Diversity', description: 'Appreciation of different perspectives and backgrounds' },
    { name: 'Respect', description: 'Honour for individuals and community' },
    { name: 'Wisdom', description: 'Sound judgment and critical thinking' },
    { name: 'Honour', description: 'Integrity and responsibility in all actions' }
  ]

  const features = [
    {
      icon: <Compass className="w-8 h-8" />,
      title: 'National Identity',
      description: 'Strengthens students\' connection to their language, culture and national identity through quality education.'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Structured Curriculum',
      description: 'Follows the Egyptian National Curriculum aligned with Ministry of Education requirements and standards.'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Independent Thinking',
      description: 'Develops critical thinking skills, curiosity and responsibility alongside academic achievement.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Language Excellence',
      description: 'English taught at Advanced level, alongside French, supporting multilingual proficiency.'
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Values-Led Learning',
      description: 'Guided by five core values: compassion, diversity, respect, wisdom and honour.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Whole Student Development',
      description: 'Balances academic excellence with character development and life skills.'
    }
  ]

  const skills = [
    'Communication and collaboration skills',
    'Creative expression and problem-solving',
    'Leadership and responsibility',
    'Confidence and self-awareness',
    'Application of learning in real-world contexts'
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-4 text-sm font-semibold tracking-wide">KAUMEYA LANGUAGE SCHOOLS | EST. 1959</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">National Department</h1>
          <div className="w-20 h-1 bg-red-500 mb-8"></div>
          <p className="text-xl md:text-2xl text-blue-100 font-semibold mb-4">
            Rooted in National Values. Driven by Academic Excellence.
          </p>
          <p className="text-lg text-blue-100 max-w-3xl">
            The National Department at Kaumeya Language Schools follows the Egyptian National Curriculum, aligned with the 
            educational framework and requirements of the Egyptian Ministry of Education and Technical Education. It combines 
            academic development with the knowledge, values and skills students need to progress confidently through each stage 
            of education.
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
                  Developing the Whole Student
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  Our approach supports academic achievement while nurturing curiosity, responsibility, independent thinking 
                  and respect for others. Within a safe and supportive environment, students are encouraged to recognise their 
                  strengths and work towards their full potential.
                </p>
                <p className="text-lg text-gray-700">
                  By combining the Egyptian National Curriculum with a supportive, values-led environment, KLS helps students 
                  develop the academic foundations, personal discipline and life skills needed for the next stage of education.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <Compass className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">National Pride & Excellence</h3>
                <p className="text-blue-100 text-lg">
                  Rooted in Egyptian values and identity while maintaining international academic standards and preparing 
                  students for success.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Educational Philosophy Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Our Educational Philosophy
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                At KLS, we aim to develop the whole student through academic excellence and character development.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Academic Achievement</h3>
                <p className="text-gray-700">
                  Structured instruction aligned with Ministry standards supports students&apos; academic progress at each 
                  educational stage, building knowledge progressively throughout their education.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Character Development</h3>
                <p className="text-gray-700">
                  We place equal importance on nurturing curiosity, responsibility, independent thinking and respect for 
                  others, supporting students&apos; personal growth alongside academics.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose National Department Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Why Choose the National Pathway?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-8 hover:shadow-lg transition-shadow">
                  <div className="text-red-600 mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Egyptian National Curriculum Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Learning Through the Egyptian National Curriculum
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                Teaching and learning follow the curriculum framework, educational requirements and grade-level expectations 
                established by the Egyptian Ministry of Education and Technical Education.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border-l-4 border-red-600">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Structured Learning</h3>
                <p className="text-gray-700 mb-4">
                  Students study the subjects prescribed for their respective stages, building knowledge progressively 
                  throughout their education.
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-2 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Ministry-aligned curriculum</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Grade-level expectations met</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Progressive knowledge building</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border-l-4 border-red-600">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Language Excellence</h3>
                <p className="text-gray-700 mb-4">
                  English is taught at Advanced level, alongside French, as part of the department&apos;s comprehensive language offering.
                </p>
                <ul className="space-y-2">
                  <li className="flex gap-2 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Advanced English instruction</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">French language support</span>
                  </li>
                  <li className="flex gap-2 items-start">
                    <CheckCircle2 className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">Multilingual proficiency</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-8 rounded">
              <p className="text-gray-700">
                <strong>Cultural Connection:</strong> The programme strengthens students&apos; connection to their language, culture 
                and national identity while providing strong foundations for continued learning at advanced levels.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Our Five Core Values
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                The KLS learning experience is guided by five core values that encourage integrity, appreciation of different 
                perspectives and positive contributions to the community.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {coreValues.map((value, index) => (
                <div key={index} className="bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-6 shadow-sm border border-red-200 hover:shadow-md transition-shadow text-center">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{value.name}</h3>
                  <p className="text-sm text-gray-700">{value.description}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Academic Development and Assessment Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
              Academic Development and Assessment
            </h2>
            <p className="text-gray-600 mt-8 mb-12 max-w-3xl">
              Structured classroom instruction, regular follow-up and assessment support students&apos; progress in line with the 
              requirements of each educational stage.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <Award className="w-8 h-8 text-red-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Progress Monitoring</h3>
                <p className="text-gray-700">
                  Regular assessment and follow-up ensure students develop according to Ministry framework and their individual 
                  learning needs.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <Lightbulb className="w-8 h-8 text-red-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Guided Growth</h3>
                <p className="text-gray-700">
                  Teachers identify areas for development and guide learners in strengthening their understanding and building 
                  confidence.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <BookOpen className="w-8 h-8 text-red-600 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">Ministry-Aligned Exams</h3>
                <p className="text-gray-700">
                  Assessment and examinations follow the applicable Ministry framework and regulations, ensuring consistency and 
                  fairness.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Learning Beyond Academic Achievement Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Learning Beyond Academic Achievement
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                Activities and wider learning experiences encourage communication, collaboration, creativity, leadership and 
                responsibility, helping students build confidence and apply their learning in different contexts.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {skills.map((skill, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <CheckCircle2 className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 font-medium">{skill}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Preparing for Next Stage Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Preparing for the Next Stage
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  By combining the Egyptian National Curriculum with a supportive, values-led environment, KLS helps students 
                  develop the academic foundations, personal discipline and life skills needed for the next stage of education.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  Our National Department equips students not just with subject knowledge, but with the confidence, resilience 
                  and values needed to succeed in their future endeavours.
                </p>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <Users className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">Building Future Leaders</h3>
                <p className="text-red-100 text-lg">
                  Through academic excellence, character development and strong values, we nurture students ready to contribute 
                  meaningfully to Egyptian society and the wider world.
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Excellence Rooted in National Values</h2>
              <p className="text-xl text-blue-100 mb-8">
                The National Department at KLS combines rigorous academic standards with deep respect for Egyptian values and 
                identity. We&apos;re committed to developing knowledgeable, principled and responsible citizens prepared for success 
                at the next stage of their educational journey.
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