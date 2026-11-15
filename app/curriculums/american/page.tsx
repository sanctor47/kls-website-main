'use client'

import { CheckCircle2, Globe, Users, BookOpen, Lightbulb, Award } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

export default function AmericanCurriculumPage() {
  const skills = [
    'Critical thinking and informed decision-making',
    'Strong academic foundations and subject knowledge',
    'Clear communication and collaboration',
    'Independence, responsibility and leadership',
    'Global awareness and respect for different perspectives',
    'Self-discipline and independent learning'
  ]

  const features = [
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Perspective',
      description: 'An internationally oriented pathway that prepares students for global opportunities and university success.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Student-Centred',
      description: 'Learning tailored to individual abilities, interests and aspirations through broad academic experiences.'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Flexible & Comprehensive',
      description: 'A well-rounded academic path that supports students in developing knowledge across disciplines.'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Critical Thinking',
      description: 'Emphasis on developing independent thinkers who approach challenges with confidence and creativity.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Cognia-Accredited',
      description: 'Part of the Cognia-accredited KLS system, committed to maintaining educational standards and excellence.'
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-4 text-sm font-semibold tracking-wide">KAUMEYA LANGUAGE SCHOOLS | EST. 1959</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">American Diploma Department</h1>
          <div className="w-20 h-1 bg-red-500 mb-8"></div>
          <p className="text-xl md:text-2xl text-blue-100 font-semibold mb-4">
            A Global Perspective. A Future Without Limits.
          </p>
          <p className="text-lg text-blue-100 max-w-3xl">
            Established in 1999, our American Diploma Department offers a dynamic, student-centred education that combines 
            internationally oriented learning with a supportive academic environment. As part of the Cognia-accredited KLS school system, 
            we are committed to educational quality, continuous improvement and academic excellence.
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
                  Building Strong Foundations
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  The American Diploma supports students&apos; individual abilities, interests and aspirations through a broad 
                  academic experience. Students develop knowledge across disciplines, strengthen effective learning habits 
                  and make informed decisions about their academic progression.
                </p>
                <p className="text-lg text-gray-700">
                  With a focus on developing independent thinkers, effective communicators and responsible individuals, our 
                  curriculum prepares students for higher education and lifelong success.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <div className="text-5xl font-bold mb-4 opacity-20">1999</div>
                <h3 className="text-3xl font-bold mb-4">Established Tradition</h3>
                <p className="text-blue-100 text-lg">
                  Since 1999, the American Diploma Department has worked to nurture generations of learners through academic 
                  excellence, individual development and a supportive environment.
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
                Education at KLS extends beyond academic knowledge to develop independent thinkers, effective communicators 
                and responsible individuals who take ownership of their learning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quality & Excellence</h3>
                <p className="text-gray-700">
                  As part of the Cognia-accredited KLS system, we maintain educational standards, strengthen teaching and 
                  learning, and support each student&apos;s development through continuous improvement.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Character & Values</h3>
                <p className="text-gray-700">
                  Our approach reflects the KLS mission to provide quality education in a safe, supportive environment that 
                  promotes character-building, inspiration and lifelong learning.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Why Choose the American Curriculum?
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

      {/* Skills Development Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Developing Skills for a Changing World
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                Our American curriculum equips students with essential skills needed for further education and an evolving 
                global landscape. Students develop the competencies that make them adaptable learners, ready to approach new 
                challenges with confidence.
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

      {/* Higher Education Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  Quality, Guidance and Higher Education
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  The American Diploma provides an internationally oriented pathway towards higher education. Students develop 
                  the subject knowledge, independence and learning skills needed to pursue university opportunities in Egypt 
                  and internationally.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  Our commitment to educational excellence, combined with dedicated guidance and support, ensures that students 
                  are prepared for academic success at leading institutions worldwide.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded">
                  <p className="text-gray-700">
                    <strong>Admission Requirement:</strong> Admission to higher education institutions remains subject to each 
                    institution&apos;s requirements and applicable regulations.
                  </p>
                </div>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <Award className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">Cognia-Accredited Excellence</h3>
                <p className="text-red-100 text-lg">
                  Our American Diploma Department maintains the highest standards of educational quality through continuous 
                  improvement, strong teaching practices and a commitment to student success.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Student-Centred Experience Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
              A Student-Centred Academic Experience
            </h2>
            <p className="text-gray-600 mt-8 mb-12 max-w-3xl">
              Every student is unique. Our American curriculum recognizes this by providing personalized pathways that support 
              individual learning needs and aspirations.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 border-t-4 border-red-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Broad Academic Foundation</h3>
                <p className="text-gray-700">
                  Students develop knowledge across disciplines, building well-rounded academic skills and understanding.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 border-t-4 border-red-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Individual Support</h3>
                <p className="text-gray-700">
                  Personalized guidance helps each student explore strengths, identify interests and plan their academic journey.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 border-t-4 border-red-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Effective Learning Habits</h3>
                <p className="text-gray-700">
                  We foster independence and self-discipline, enabling students to become lifelong learners and independent thinkers.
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
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Building Tomorrow&apos;s Leaders</h2>
              <p className="text-xl text-blue-100 mb-8">
                The American Diploma Department is dedicated to developing independent thinkers, responsible individuals and 
                lifelong learners prepared to shape their futures. Through academic excellence, individual development and a 
                supportive environment, we nurture the next generation of leaders.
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