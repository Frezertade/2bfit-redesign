'use client'

import Link from 'next/link'
import { CheckCircle2, Award, Heart, Users, Target, ArrowRight, Quote } from 'lucide-react'

const certifications = [
  'Certified Personal Trainer (NETA) - Since 2006',
  'Professional Fitness and Nutrition Program Diploma (2001)',
  'Precision Nutrition Certified (PN1)',
  'Pilates Mat Certification',
  'American Fitness Professionals & Associates (AFPA)',
  'Certified Functional Aging Specialist (FAI)',
  'Post-Rehab Specialist for Knee & Hip Replacements',
]

const values = [
  {
    icon: Heart,
    title: 'Compassionate Approach',
    description: 'I meet clients where they are physically, working within their limitations to build a foundation of ability.',
  },
  {
    icon: Users,
    title: 'Personalized Training',
    description: 'No cookie-cutter programs here. Every workout is tailored to your specific needs, goals, and physical condition.',
  },
  {
    icon: Target,
    title: 'Results-Focused',
    description: 'My goal is to help you become as strong, healthy, and active as possible for as long as possible.',
  },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-red-900">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <span className="text-red-400 font-semibold mb-4 block">YOUR TRAINER</span>
            <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
              Meet Stacia
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transforming lives through personalized fitness and nutrition since 2006
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Image/Visual */}
            <div className="relative">
              <div className="sticky top-32">
                <div className="aspect-[4/5] bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden mb-8">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                        <span className="text-5xl font-display font-bold text-white">S</span>
                      </div>
                      <p className="text-2xl font-display font-bold text-gray-800">Stacia Irwin</p>
                      <p className="text-gray-500">Certified Personal Trainer</p>
                    </div>
                  </div>
                </div>

                {/* Quote Card */}
                <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
                  <Quote className="text-red-300 mb-4" size={40} />
                  <p className="text-xl text-gray-800 italic leading-relaxed">
                    "If you want a coach to guide and support you through your fitness journey with the tools to help you realize a better quality of life for the rest of your life, I'm the fitness professional you want and need."
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div>
              <div className="prose prose-lg max-w-none">
                <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">My Journey</h2>

                <p className="text-gray-600 leading-relaxed mb-6">
                  Having gone from a "chunky" adolescent to an overweight adult, I understand the challenges associated with being out of shape. Getting winded climbing stairs, having difficulty getting up and down, and various aches and pains leaves you with limited energy for life in general.
                </p>

                <p className="text-gray-600 leading-relaxed mb-6">
                  A desire to feel better about my reflection in the mirror led to my ensuing commitment to do something about it. When a friend introduced me to resistance training, I learned that a well-designed exercise program along with supportive nutrition could net big changes in my body and my self-image.
                </p>

                <p className="text-gray-600 leading-relaxed mb-6">
                  Over time, I didn't just look better—I actually felt better. For the first time in my life, I finally understood that fitness is a lifestyle based on good habits, not an occasional endeavor full of starts and stops. This realization evolved into a full-blown passion for fitness.
                </p>

                <div className="bg-gray-50 rounded-2xl p-8 my-12">
                  <h3 className="text-2xl font-display font-bold text-gray-900 mb-6">My Mission</h3>
                  <p className="text-gray-700 mb-6">
                    To inspire each person to actively pursue optimal health for a better quality of life through:
                  </p>
                  <ul className="space-y-3">
                    {[
                      'Increased physical activity',
                      'Nutritional choices that support a healthy lifestyle',
                      'A commitment to health and wellness as a priority',
                      'An emphasis on making fitness fun'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <h2 className="text-3xl font-display font-bold text-gray-900 mb-6 mt-12">My Qualifications</h2>

                <p className="text-gray-600 leading-relaxed mb-6">
                  In May 2001, I began my journey toward becoming a fitness trainer with a diploma in The Professional Fitness and Nutrition Program. I became a Certified Personal Trainer in June 2006 through the National Exercise Trainers Association (NETA).
                </p>

                <p className="text-gray-600 leading-relaxed mb-6">
                  To better serve the unique needs of my older clients, I've completed advanced training and become the <strong>only Certified Functional Aging Specialist in the Lancaster, Harrisburg, York, and Hershey area</strong>.
                </p>

                <div className="space-y-3 mb-12">
                  {certifications.map((cert, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <Award className="text-red-500 flex-shrink-0" size={20} />
                      <span className="text-gray-700">{cert}</span>
                    </div>
                  ))}
                </div>

                <h2 className="text-3xl font-display font-bold text-gray-900 mb-6">Why Work With Me?</h2>

                <p className="text-gray-600 leading-relaxed mb-6">
                  Many clients have the misconception that they need to be in shape before starting a fitness program, but this is not true. I enjoy meeting clients where they are physically and working within their limitations to build a base of ability.
                </p>

                <p className="text-gray-600 leading-relaxed mb-8">
                  The privacy that my personal training studio offers allows someone to work at their own pace with me right beside them. You don't have to figure it out on your own—you have support and instruction needed to make actual progress.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-heading">What Sets Me Apart</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="text-red-600" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            If you're looking for a coach to guide and support you, not a drill sergeant,
            let's talk about how I can help you achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn-secondary !bg-white !text-red-600 hover:!bg-gray-100">
              Schedule Free Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <a href="tel:717-361-2408" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!bg-white/10">
              Call (717) 361-2408
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
