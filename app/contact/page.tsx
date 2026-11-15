'use client'

import { useState } from 'react'

interface Campus {
  name: string
  address: string
  phone: string
  email: string
}

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  campus?: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    campus: 'general'
  })
  const [loading, setLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'success' | 'error' | null
    message: string
  }>({ type: null, message: '' })

  const campuses: Campus[] = [
    {
      name: 'Main Campus – Abees',
      address: '8 School District, Ring Road, Alexandria, Egypt.',
      phone: '+20 128 444 2140',
      email: 'info@kls-eg.com'
    },
    {
      name: 'Sultan Hussein Campus',
      address: '9 Greco Roman Street, Alexandria, Egypt.',
      phone: '+20 128 444 2140',
      email: 'info@kls-eg.com'
    },
    {
      name: 'King Mariout Campus',
      address: '22 KM, 11 King Mariout, opposite Hilton Hotel, lakeside, Alexandria, Egypt.',
      phone: '+20 128 444 2140',
      email: 'info@kls-eg.com'
    },
    {
      name: 'KLS International Campus',
      address: 'Address to be provided.',
      phone: '+20 128 444 2140',
      email: 'info@kls-eg.com'
    }
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Thank you for your enquiry! Our team will contact you soon.'
        })
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
          campus: 'general'
        })
      } else {
        setSubmitStatus({
          type: 'error',
          message: data.error || 'Failed to submit your enquiry. Please try again.'
        })
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'An error occurred. Please try again later.'
      })
      console.error('Form submission error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main>
      {/* Header Section */}
      <section className="bg-linear-to-b from-blue-900 to-blue-800 text-white py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mb-2 text-sm font-semibold tracking-wide">KAUMEYA LANGUAGE SCHOOLS | EST. 1959</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <div className="w-20 h-1 bg-red-500 mb-6"></div>
          <p className="text-lg text-blue-100 max-w-2xl">
            We&apos;re Here to Connect. Whether you are looking to reach our central administration, connect with one of 
            our campuses or learn more about the KLS community, we welcome your enquiries.
          </p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Left Column - Contact Information */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-red-500">
                  General Enquiries
                </h2>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Organization</h3>
                    <p className="text-gray-700">Kaumeya Language Schools</p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Telephone</h3>
                    <a href="tel:+201284442140" className="text-red-600 hover:text-red-700 font-medium">
                      +20 128 444 2140
                    </a>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                    <a href="mailto:info@kls-eg.com" className="text-red-600 hover:text-red-700 font-medium">
                      info@kls-eg.com
                    </a>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                    <p className="text-gray-700">
                      8 School District, Ring Road,<br />
                      Alexandria, Egypt.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Working Hours</h3>
                    <p className="text-gray-700">
                      Sunday – Thursday<br />
                      8:30 am – 2:30 pm
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2 border-red-500">
                  Send us a Message
                </h2>

                {submitStatus.type && (
                  <div className={`mb-6 p-4 rounded-lg ${
                    submitStatus.type === 'success'
                      ? 'bg-green-50 border-l-4 border-green-500 text-green-700'
                      : 'bg-red-50 border-l-4 border-red-500 text-red-700'
                  }`}>
                    {submitStatus.message}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                        placeholder="+20 128 444 2140"
                      />
                    </div>
                    <div>
                      <label htmlFor="campus" className="block text-sm font-semibold text-gray-900 mb-2">
                        Campus
                      </label>
                      <select
                        id="campus"
                        name="campus"
                        value={formData.campus}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      >
                        <option value="general">General Enquiry</option>
                        <option value="abees">Main Campus – Abees</option>
                        <option value="sultan">Sultan Hussein Campus</option>
                        <option value="mariout">King Mariout Campus</option>
                        <option value="international">KLS International Campus</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-gray-900 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      placeholder="How can we help?"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      placeholder="Please share your message..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campuses Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
            02. Our Campuses
          </h2>
          <p className="text-gray-700 mb-12 mt-4">
            Connect with any of our campuses using the shared KLS contact details below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campuses.map((campus, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 border-l-4 border-red-500">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{campus.name}</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-600">ADDRESS</p>
                    <p className="text-gray-800">{campus.address}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">TELEPHONE</p>
                    <a href={`tel:${campus.phone.replace(/\s/g, '')}`} className="text-red-600 hover:text-red-700 font-medium">
                      {campus.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-600">EMAIL</p>
                    <a href={`mailto:${campus.email}`} className="text-red-600 hover:text-red-700 font-medium">
                      {campus.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
            03. Find Us
          </h2>
          <p className="text-gray-700 mb-12 mt-4">
            Explore the locations of our campuses across Alexandria.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <a href="#" className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2">
                <span>🗺️</span> Main Campus – Abees – Google Maps
              </a>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <a href="#" className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2">
                <span>🗺️</span> Sultan Hussein Campus – Google Maps
              </a>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <a href="#" className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2">
                <span>🗺️</span> King Mariout Campus – Google Maps
              </a>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <a href="#" className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2">
                <span>🗺️</span> KLS International Campus – Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 pb-4 border-b-2 border-red-500 inline-block">
            04. Stay Connected
          </h2>
          <p className="text-gray-700 mt-4 mb-8">
            Follow Kaumeya Language Schools to discover our latest news, school activities, achievements and community updates.
          </p>
          <p className="text-gray-700 font-semibold">
            Connect with us through our official social media channels. 
            <span className="text-gray-500"> [Official social media links to be added]</span>
          </p>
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