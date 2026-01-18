'use client'

import { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    newsletter: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real implementation, this would send to a backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-red-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <span className="text-red-400 font-semibold mb-4 block">GET IN TOUCH</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to start your fitness journey? Have questions? We'd love to hear from you.
            Schedule your free, no-obligation consultation today!
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">
                How Can I Help You?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Contact me with questions, comments, or to get a complimentary consultation
                to discuss which services are right for you.
              </p>

              {/* Contact Cards */}
              <div className="space-y-6">
                <a
                  href="tel:717-361-2408"
                  className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-red-50 transition-colors group"
                >
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <Phone className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Phone</p>
                    <p className="text-red-600 font-semibold">(717) 361-2408</p>
                  </div>
                </a>

                <a
                  href="mailto:2bfit.etown@gmail.com"
                  className="flex items-center gap-4 p-6 bg-gray-50 rounded-2xl hover:bg-red-50 transition-colors group"
                >
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
                    <Mail className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Email</p>
                    <p className="text-red-600 font-semibold">2bfit.etown@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl">
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Location</p>
                    <p className="text-gray-600">
                      689 Cloverleaf Road<br />
                      Elizabethtown, PA 17022
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl">
                  <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="text-red-600" size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">Training Hours</p>
                    <p className="text-gray-600">By Appointment Only</p>
                    <p className="text-gray-500 text-sm mt-1">
                      Flexible scheduling to fit your needs
                    </p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 aspect-video bg-gray-100 rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3046.123456789!2d-76.5!3d40.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDA5JzAwLjAiTiA3NsKwMzAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                ></iframe>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-gray-50 rounded-3xl p-8 lg:p-12">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="text-green-600" size={40} />
                    </div>
                    <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">
                      Message Sent!
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Thank you for reaching out! I'll get back to you as soon as possible,
                      usually within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({
                          firstName: '',
                          lastName: '',
                          email: '',
                          phone: '',
                          message: '',
                          newsletter: false,
                        })
                      }}
                      className="text-red-600 font-semibold hover:text-red-700"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                      Send a Message
                    </h3>
                    <p className="text-gray-600 mb-8">
                      Fill out the form below and I'll get back to you shortly.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            required
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                            placeholder="John"
                          />
                        </div>
                        <div>
                          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            required
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                            placeholder="Doe"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
                          placeholder="(717) 555-1234"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          rows={5}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors resize-none"
                          placeholder="Tell me about your fitness goals and how I can help..."
                        ></textarea>
                      </div>

                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          id="newsletter"
                          name="newsletter"
                          checked={formData.newsletter}
                          onChange={handleChange}
                          className="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500"
                        />
                        <label htmlFor="newsletter" className="text-sm text-gray-600">
                          Yes, I would like to receive future newsletter updates
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="w-full btn-primary"
                      >
                        Send Message
                        <Send className="ml-2" size={20} />
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "Do I need to be in shape before starting?",
                answer: "Absolutely not! Many clients have the misconception that they need to be in shape before they start a fitness program, but this is not true. I enjoy meeting clients where they are physically and working within their limitations to build a foundation of ability."
              },
              {
                question: "What should I expect in a consultation?",
                answer: "During your free consultation, we'll discuss your fitness goals, medical history, and any concerns you may have. I'll explain how my programs work and help determine which approach would be the best fit for your needs."
              },
              {
                question: "Do you offer group training?",
                answer: "Yes! In addition to one-on-one training, I offer small group training sessions like the Thrive program. This allows you to work out with like-minded individuals while still receiving personalized attention."
              },
              {
                question: "What ages do you work with?",
                answer: "I work with adults of all ages, with a specialty in working with older adults. As the only Certified Functional Aging Specialist in the area, I have advanced training in addressing the unique needs of seniors."
              },
              {
                question: "Where is your studio located?",
                answer: "My private training studio is located at 689 Cloverleaf Road in Elizabethtown, PA 17022. The private setting allows clients to work at their own pace without feeling self-conscious."
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
