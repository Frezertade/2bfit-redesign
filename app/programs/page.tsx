'use client'

import Link from 'next/link'
import { ArrowRight, Users, Target, Dumbbell, Sparkles, Phone, CheckCircle2 } from 'lucide-react'

const programs = [
  {
    id: 'thrive',
    title: 'Thrive: Training for Active Aging',
    subtitle: 'Supervised exercise program for older adults',
    description: 'This program provides you with an opportunity to workout with other like-minded people under the watchful eye of a personal trainer specializing in senior fitness. The small group environment allows you to interact and encourage each other while improving your strength and fitness.',
    benefits: [
      'Improve strength, stamina and vitality',
      'Safe and effective training tailored to your abilities',
      'Supportive group environment with like-minded individuals',
      'Expert guidance from a Functional Aging Specialist',
      'Motivation and encouragement to keep progressing',
    ],
    icon: Users,
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    id: 'posture',
    title: 'Perfecting Posture',
    subtitle: 'Stand Straighter, Look Thinner, Feel Better',
    description: 'Poor posture can wreak havoc on your body, from headaches to chronic neck issues and lower back pain. Misalignment causes movement compensations that lead to pain and injury. A combination of strengthening and stretching can help relieve pain and get you back in the game of life.',
    benefits: [
      'Relieve back and neck pain',
      'Reduce headaches caused by tension',
      'Improve spinal alignment',
      'Look taller and more confident',
      'Increase overall energy levels',
    ],
    icon: Target,
    color: 'purple',
    gradient: 'from-purple-500 to-purple-600',
  },
  {
    id: 'balance',
    title: 'Standing Strong',
    subtitle: 'Improve Balance & Reduce Fall Risk',
    description: 'Insufficient muscle strength contributes to falls and a lower quality of life. The ability to maintain balance requires numerous systems in the body to work together. A customized program targeting these systems can help prevent instability and reduce the incidence of falls.',
    benefits: [
      'Improve lower body strength',
      'Enhanced balance and stability',
      'Reduced risk of falls and injury',
      'Greater confidence in daily activities',
      'Maintain independence longer',
    ],
    icon: Dumbbell,
    color: 'green',
    gradient: 'from-green-500 to-green-600',
  },
  {
    id: 'booty',
    title: 'Build a Better Booty',
    subtitle: 'Firm, Lift, and Shape Your Backside',
    description: "Wouldn't you love to hit the beach with a boost of strong confidence? Sculpt your glutes from every angle with targeted training. With Build a Better Booty, you can finally achieve a rear view you'll be proud to show off.",
    benefits: [
      'Targeted glute training from every angle',
      'Improved hip strength and mobility',
      'Better posture and core stability',
      'Increased athletic performance',
      'Confidence in how you look and feel',
    ],
    icon: Sparkles,
    color: 'pink',
    gradient: 'from-pink-500 to-pink-600',
  },
]

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-600',
    button: 'bg-blue-600 hover:bg-blue-700',
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-600',
    button: 'bg-purple-600 hover:bg-purple-700',
  },
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-600',
    button: 'bg-green-600 hover:bg-green-700',
  },
  pink: {
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    text: 'text-pink-600',
    button: 'bg-pink-600 hover:bg-pink-700',
  },
}

export default function ProgramsPage() {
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
          <span className="text-red-400 font-semibold mb-4 block">TRAINING PROGRAMS</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Our Programs
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Regain your independence in 8 weeks or less with personalized training programs designed for your unique needs and goals.
          </p>

          <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
            <Phone className="text-red-400" size={20} />
            <span className="text-white">Free Consultation:</span>
            <a href="tel:717-361-2408" className="text-red-400 font-bold hover:text-red-300 transition-colors">
              (717) 361-2408
            </a>
          </div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {programs.map((program, index) => {
              const colors = colorClasses[program.color as keyof typeof colorClasses]
              const isReversed = index % 2 === 1

              return (
                <div
                  key={program.id}
                  id={program.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${isReversed ? 'lg:grid-flow-dense' : ''}`}
                >
                  {/* Content */}
                  <div className={isReversed ? 'lg:col-start-2' : ''}>
                    <div className={`inline-flex items-center gap-2 ${colors.bg} ${colors.text} rounded-full px-4 py-2 mb-4`}>
                      <program.icon size={18} />
                      <span className="font-medium text-sm">{program.subtitle}</span>
                    </div>

                    <h2 className="text-4xl font-display font-bold text-gray-900 mb-6">
                      {program.title}
                    </h2>

                    <p className="text-lg text-gray-600 leading-relaxed mb-8">
                      {program.description}
                    </p>

                    <div className="space-y-3 mb-8">
                      {program.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <CheckCircle2 className={`${colors.text} flex-shrink-0 mt-0.5`} size={20} />
                          <span className="text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <Link
                      href="/contact"
                      className={`inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white ${colors.button} rounded-full shadow-lg transform hover:scale-105 transition-all duration-300`}
                    >
                      Get Started
                      <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </div>

                  {/* Visual */}
                  <div className={isReversed ? 'lg:col-start-1' : ''}>
                    <div className={`aspect-square ${colors.bg} rounded-3xl border-2 ${colors.border} flex items-center justify-center relative overflow-hidden`}>
                      <div className="absolute inset-0 opacity-20">
                        <div className={`absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br ${program.gradient} rounded-full blur-2xl`}></div>
                        <div className={`absolute bottom-1/4 right-1/4 w-48 h-48 bg-gradient-to-br ${program.gradient} rounded-full blur-3xl`}></div>
                      </div>
                      <div className="relative text-center p-8">
                        <div className={`w-24 h-24 mx-auto mb-6 bg-gradient-to-br ${program.gradient} rounded-2xl flex items-center justify-center shadow-lg`}>
                          <program.icon size={48} className="text-white" />
                        </div>
                        <p className={`text-xl font-bold ${colors.text}`}>{program.title.split(':')[0]}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">Additional Services</h2>
            <p className="section-subheading">
              Beyond our core programs, we offer personalized solutions for your unique fitness journey.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'One-on-One Training',
                description: 'Personalized attention with workouts tailored specifically to your goals and limitations.',
              },
              {
                title: 'Small Group Training',
                description: 'Work out with friends or family in a supportive, motivating group environment.',
              },
              {
                title: 'Nutrition Coaching',
                description: 'Learn to make nutritional choices that support your healthy lifestyle and fitness goals.',
              },
              {
                title: 'Post-Rehab Training',
                description: 'Specialized training for those recovering from knee and hip replacements.',
              },
              {
                title: 'Flexibility & Mobility',
                description: 'Improve range of motion and reduce stiffness with targeted stretching programs.',
              },
              {
                title: 'Kitchen Rescue',
                description: 'Learn practical tips to make healthy eating easier and more enjoyable.',
              },
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Not Sure Which Program Is Right for You?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Schedule a free, no-obligation consultation and let's discuss your goals, concerns, and create a plan that works for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:717-361-2408" className="btn-secondary !bg-white !text-red-600 hover:!bg-gray-100">
              <Phone className="mr-2" size={20} />
              Call (717) 361-2408
            </a>
            <Link href="/contact" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!bg-white/10">
              Send a Message
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
