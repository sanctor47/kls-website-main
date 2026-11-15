'use client'

import { CheckCircle2, BookOpen, Globe, Lightbulb, Users, Award, Brain, Target } from 'lucide-react'
import { ScrollReveal } from '@/components/ScrollReveal'

export default function IGCurriculumPage() {
  const skills = [
    'Critical thinking and informed conclusions',
    'Independent learning, time management and effective study habits',
    'Strong subject knowledge and its meaningful application',
    'Clear communication and collaboration',
    'Creative problem-solving when facing unfamiliar challenges'
  ]

  const examinationBoards = [
    {
      title: 'Cambridge International Education',
      icon: <Globe className="w-8 h-8" />,
      description: 'Provides a structured academic pathway that develops subject knowledge, analytical thinking and the ability to apply learning.'
    },
    {
      title: 'Pearson',
      icon: <Award className="w-8 h-8" />,
      description: 'Offers internationally recognised qualifications that support subject understanding, independent learning and preparation for further education.'
    },
    {
      title: 'Oxford International AQA Examinations',
      icon: <Brain className="w-8 h-8" />,
      description: 'Combines international academic perspectives with established assessment standards to support subject expertise and academic progression.'
    }
  ]

  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Academic Excellence',
      description: 'Rigorous, internationally recognised qualifications that develop strong subject foundations and analytical thinking.'
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: 'Independent Thinking',
      description: 'Encourages critical analysis, independent learning and student ownership of their academic journey.'
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: 'Global Opportunities',
      description: 'Opens doors to advanced qualifications and higher education pathways in Egypt and internationally.'
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: 'Balanced Curriculum',
      description: 'Diverse subject choices reflecting individual abilities, interests and future aspirations.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Effective Guidance',
      description: 'Tailored academic support and ongoing mentorship supporting student development and progress.'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'Character Development',
      description: 'Equal emphasis on personal development, values and positive contributions to the world.'
    }
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-blue-900 to-blue-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-4 text-sm font-semibold tracking-wide">KAUMEYA LANGUAGE SCHOOLS | EST. 1959</div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">The British System (IGCSE)</h1>
          <div className="w-20 h-1 bg-red-500 mb-8"></div>
          <p className="text-xl md:text-2xl text-blue-100 font-semibold mb-4">
            Academic Excellence. Independent Thinking. Global Opportunities.
          </p>
          <p className="text-lg text-blue-100 max-w-3xl">
            The IGCSE British System at Kaumeya Language Schools offers a rigorous, internationally oriented pathway that 
            develops academic excellence, independent thinking and a lifelong commitment to learning. Students pursue internationally 
            recognised qualifications through Cambridge International Education, Pearson and Oxford International AQA Examinations.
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
                  Building Academic Foundations
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  The IGCSE pathway combines strong academic foundations with essential skills for advanced study, university 
                  and a changing world. Students build knowledge across academic disciplines while developing their individual 
                  strengths and discovering their unique potential.
                </p>
                <p className="text-lg text-gray-700">
                  Subject choices provide opportunities to reflect students&apos; abilities, interests and future aspirations, helping 
                  them make informed decisions about further study and career pathways.
                </p>
              </div>
              <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <BookOpen className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">A Rigorous Pathway</h3>
                <p className="text-blue-100 text-lg">
                  Internationally recognised qualifications that develop subject knowledge, analytical thinking and the ability 
                  to apply learning in real-world contexts.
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
                At KLS, education develops more than subject knowledge. We encourage students to think independently, 
                approach challenges confidently and take responsibility for their learning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Academic Achievement</h3>
                <p className="text-gray-700">
                  We provide rigorous instruction and expert guidance to help students excel academically while developing 
                  deep subject understanding and the ability to apply knowledge meaningfully.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Character & Values</h3>
                <p className="text-gray-700">
                  Within a supportive environment, we place equal importance on character development and the ability to 
                  contribute positively to the world alongside academic achievement.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose IGCSE Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Why Choose the IGCSE Pathway?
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

      {/* Examination Boards Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Our International Examination Boards
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                We partner with leading international examination boards to deliver rigorous, internationally recognised qualifications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {examinationBoards.map((board, index) => (
                <div key={index} className="bg-white rounded-lg p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="text-red-600 mb-4">
                    {board.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{board.title}</h3>
                  <p className="text-gray-700">{board.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-8 rounded">
              <p className="text-gray-700">
                <strong>Personalised Pathways:</strong> The examination board and subject pathway available to each student 
                are guided by the academic options offered at KLS, ensuring personalised learning experiences.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Skills Development Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
                Learning Beyond Academic Achievement
              </h2>
              <p className="text-gray-600 mt-6 max-w-3xl">
                Alongside academic progress, students develop transferable skills that support them throughout education and beyond, 
                preparing them for advanced study and lifelong success.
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

      {/* Broad and Balanced Curriculum Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="right">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  A Broad and Balanced Curriculum
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                  The IGCSE pathway allows students to build knowledge across academic disciplines while developing their individual 
                  strengths. Subject choices provide opportunities to reflect students&apos; abilities, interests and future aspirations, 
                  helping them make informed decisions about further study.
                </p>
                <p className="text-lg text-gray-700 mb-6">
                  This flexible approach ensures that each student can pursue a personalised academic pathway that aligns with their 
                  goals and capabilities.
                </p>
              </div>
              <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-lg p-8 text-white h-full min-h-96 flex flex-col justify-center">
                <Target className="w-16 h-16 mb-6 opacity-80" />
                <h3 className="text-3xl font-bold mb-4">Personalised Learning</h3>
                <p className="text-red-100 text-lg">
                  Subject diversity and flexible pathways support students in discovering their strengths, exploring their 
                  interests and planning their future with confidence.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Academic Guidance and Higher Education Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
              Academic Guidance and Higher Education
            </h2>
            <p className="text-gray-600 mt-8 mb-12 max-w-3xl">
              Students receive teaching, academic guidance and ongoing support tailored to their development. They are 
              encouraged to strengthen their understanding, identify areas for improvement and take an active role in their learning.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg p-8 border-t-4 border-red-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Tailored Support</h3>
                <p className="text-gray-700">
                  Personalised academic guidance supporting each student&apos;s unique learning journey and development needs.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 border-t-4 border-red-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Preparation for Success</h3>
                <p className="text-gray-700">
                  Strong foundations and independent study skills essential for advanced-level qualifications and higher education.
                </p>
              </div>
              <div className="bg-white rounded-lg p-8 border-t-4 border-red-600 shadow-sm">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Pathways Forward</h3>
                <p className="text-gray-700">
                  Preparing students for university opportunities in Egypt and internationally, subject to admission requirements.
                </p>
              </div>
            </div>

            <div className="mt-8 bg-blue-50 border-l-4 border-blue-600 p-8 rounded">
              <p className="text-gray-700">
                <strong>University Ready:</strong> The IGCSE pathway builds the academic foundations and independent study skills 
                needed for advanced-level qualifications and higher education in Egypt and internationally.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal style="rise">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Opening Doors to the Future</h2>
              <p className="text-xl text-blue-100 mb-8">
                Our commitment extends beyond examination preparation. Through academic excellence, effective guidance and a 
                supportive learning environment, the KLS British System aims to develop knowledgeable, independent and adaptable 
                lifelong learners, ready to pursue their aspirations with confidence.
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