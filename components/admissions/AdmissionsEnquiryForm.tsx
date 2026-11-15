'use client'

import { useState } from 'react'
import { ScrollReveal } from '@/components/ScrollReveal'
import { Check, AlertCircle, Loader } from 'lucide-react'

const AdmissionsEnquiryForm = () => {
  const [formData, setFormData] = useState({
    parentName: '',
    email: '',
    phone: '',
    studentAge: '',
    currentGrade: '',
    intendedGrade: '',
    preferredCampus: '',
    preferredCurriculum: '',
    academicYear: '',
    comments: ''
  })

  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitError, setSubmitError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Reset previous messages
    setSubmitMessage('')
    setSubmitError('')
    setSubmitStatus('loading')

    try {
      // Send data to API endpoint
      const response = await fetch('/api/admissions/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        // Handle error response
        setSubmitStatus('error')
        setSubmitError(data.error || 'Failed to submit enquiry. Please try again.')
        console.error('Submission error:', data)
        return
      }

      // Success!
      setSubmitStatus('success')
      setSubmitMessage(data.message || 'Your enquiry has been submitted successfully!')
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          parentName: '',
          email: '',
          phone: '',
          studentAge: '',
          currentGrade: '',
          intendedGrade: '',
          preferredCampus: '',
          preferredCurriculum: '',
          academicYear: '',
          comments: ''
        })
        setSubmitStatus('idle')
        setSubmitMessage('')
      }, 3000)

      // Log success
      console.log('✅ Submission successful:', data.data)
    } catch (error) {
      // Handle network error
      setSubmitStatus('error')
      const errorMessage = error instanceof Error ? error.message : 'Network error. Please try again.'
      setSubmitError(errorMessage)
      console.error('Submission error:', error)
    }
  }

  return (
    <ScrollReveal style="soft">
      <section className="admissions-enquiry py-16 lg:py-24 bg-white" id="enquiry-form">
        <div className="container mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className="mb-12">
            <span className="eyebrow text-kls-red text-sm font-semibold block mb-4">03 / ADMISSIONS PAGE</span>
            <h2 className="text-4xl lg:text-5xl font-bold text-deep-navy mb-6">
              Admissions enquiry
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl">
              Share a few details so the right campus team can assist you.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-2xl">
            <div className="space-y-6">
              {/* Parent / Guardian Name */}
              <div className="form-group">
                <label htmlFor="parentName" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Parent / Guardian Name
                </label>
                <input
                  type="text"
                  id="parentName"
                  name="parentName"
                  value={formData.parentName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                  required
                />
              </div>

              {/* Email Address */}
              <div className="form-group">
                <label htmlFor="email" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                  required
                />
              </div>

              {/* Telephone Number */}
              <div className="form-group">
                <label htmlFor="phone" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Telephone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                  required
                />
              </div>

              {/* Student Date of Birth / Age */}
              <div className="form-group">
                <label htmlFor="studentAge" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Student Date of Birth / Age
                </label>
                <input
                  type="text"
                  id="studentAge"
                  name="studentAge"
                  value={formData.studentAge}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                  placeholder="DD/MM/YYYY or age"
                  required
                />
              </div>

              {/* Current Grade */}
              <div className="form-group">
                <label htmlFor="currentGrade" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Current Grade
                </label>
                <input
                  type="text"
                  id="currentGrade"
                  name="currentGrade"
                  value={formData.currentGrade}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                />
              </div>

              {/* Intended Entry Grade */}
              <div className="form-group">
                <label htmlFor="intendedGrade" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Intended Entry Grade
                </label>
                <input
                  type="text"
                  id="intendedGrade"
                  name="intendedGrade"
                  value={formData.intendedGrade}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                />
              </div>

              {/* Preferred Campus */}
              <div className="form-group">
                <label htmlFor="preferredCampus" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Preferred Campus
                </label>
                <select
                  id="preferredCampus"
                  name="preferredCampus"
                  value={formData.preferredCampus}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                >
                  <option value="">Select a campus</option>
                  <option value="main-abees">Main Campus — Abees</option>
                  <option value="sultan-hussein">Sultan Hussein Campus</option>
                  <option value="king-mariout">King Mariout Campus</option>
                  <option value="kls-international">KLS International Campus</option>
                </select>
              </div>

              {/* Preferred Curriculum */}
              <div className="form-group">
                <label htmlFor="preferredCurriculum" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Preferred Curriculum
                </label>
                <input
                  type="text"
                  id="preferredCurriculum"
                  name="preferredCurriculum"
                  value={formData.preferredCurriculum}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                  placeholder="e.g., National, American, IGCSE, IB"
                />
              </div>

              {/* Academic Year */}
              <div className="form-group">
                <label htmlFor="academicYear" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Academic Year
                </label>
                <input
                  type="text"
                  id="academicYear"
                  name="academicYear"
                  value={formData.academicYear}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue"
                  placeholder="e.g., 2024-2025"
                />
              </div>

              {/* Questions / Comments */}
              <div className="form-group">
                <label htmlFor="comments" className="block text-sm font-semibold text-deep-navy mb-2 bg-gray-50 p-3">
                  Questions / Comments
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  value={formData.comments}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded focus:outline-none focus:border-kls-blue resize-none"
                />
              </div>

              {/* Privacy Notice */}
              <div className="form-group text-sm text-gray-600">
                <p>
                  By submitting this form, you agree to our privacy policy and consent to be contacted by Kaumeya Language Schools.
                </p>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="form-group bg-green-50 border border-green-200 rounded-lg p-4 flex gap-3">
                  <Check className="text-green-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-green-800">Success!</p>
                    <p className="text-green-700 text-sm">{submitMessage}</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="form-group bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                  <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
                  <div>
                    <p className="font-semibold text-red-800">Error</p>
                    <p className="text-red-700 text-sm">{submitError}</p>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="form-group">
                <button
                  type="submit"
                  disabled={submitStatus === 'loading'}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-white text-lg transition flex items-center justify-center gap-2 ${
                    submitStatus === 'loading'
                      ? 'bg-gray-400 cursor-not-allowed'
                      : submitStatus === 'success'
                      ? 'bg-green-600 hover:bg-green-700'
                      : submitStatus === 'error'
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-kls-red hover:bg-red-600 active:scale-95'
                  }`}
                >
                  {submitStatus === 'loading' ? (
                    <>
                      <Loader size={20} className="animate-spin" />
                      Submitting...
                    </>
                  ) : submitStatus === 'success' ? (
                    <>
                      <Check size={20} />
                      Thank you! Submitted successfully
                    </>
                  ) : submitStatus === 'error' ? (
                    <>
                      <AlertCircle size={20} />
                      Try again
                    </>
                  ) : (
                    <>
                      Submit Enquiry
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </ScrollReveal>
  )
}

export default AdmissionsEnquiryForm
