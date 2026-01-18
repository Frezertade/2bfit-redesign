'use client'

import Link from 'next/link'
import { ArrowRight, Users, Award, Heart, Clock, CheckCircle2, Star, ChevronRight, Dumbbell, Target, Sparkles } from 'lucide-react'

const programs = [
  {
    title: 'Thrive: Active Aging',
    description: 'Supervised exercise for older adults to improve strength, stamina, and vitality in a supportive group environment.',
    icon: Users,
    color: 'from-blue-500 to-blue-600',
  },
  {
    title: 'Perfecting Posture',
    description: 'Stand straighter, look thinner, and relieve back and neck pain through targeted strengthening and stretching.',
    icon: Target,
    color: 'from-purple-500 to-purple-600',
  },
  {
    title: 'Standing Strong',
    description: 'Improve lower body strength and balance to reduce the risk of falls and maintain independence.',
    icon: Dumbbell,
    color: 'from-green-500 to-green-600',
  },
  {
    title: 'Build a Better Booty',
    description: 'Sculpt and strengthen your glutes with targeted training to firm, lift, and shape your backside.',
    icon: Sparkles,
    color: 'from-pink-500 to-pink-600',
  },
]

const stats = [
  { number: '20+', label: 'Years Experience' },
  { number: '500+', label: 'Clients Transformed' },
  { number: '100%', label: 'Personalized Plans' },
  { number: '4.9', label: 'Star Rating' },
]

const testimonials = [
  {
    quote: "I thought I was too old for exercise. But I couldn't believe how good I started to feel in just a few weeks. Thanks for helping me turn back the clock!",
    author: "E.F.",
    location: "Elizabethtown",
  },
  {
    quote: "Since training with Stacia, I graduated from walker to cane to walking on my own. I am now able to shop at the mall and travel with my family!",
    author: "Rose F.",
    location: "Elizabethtown",
    age: "90 years young",
  },
  {
    quote: "In 72 days, my A1C dropped significantly. No diabetes meds for me! Stacia truly has changed my life.",
    author: "C.D.",
    location: "Mount Joy",
  },
]

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-gray-900 via-gray-800 to-red-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-red-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse-slow"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-white/80 text-sm">Accepting New Clients</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 leading-tight">
                Look Good.<br />
                Feel Good.<br />
                <span className="text-gradient bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">Live Better.</span>
              </h1>

              <p className="text-xl text-gray-300 mb-8 max-w-xl">
                Personalized fitness training for all ages and abilities. Regain your independence and transform your life with certified personal training.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/contact" className="btn-primary group">
                  Free Consultation
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </Link>
                <Link href="/programs" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!bg-white/10">
                  View Programs
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="mt-12 flex flex-wrap gap-6 justify-center lg:justify-start">
                <div className="flex items-center gap-2 text-white/70">
                  <Award size={20} className="text-yellow-400" />
                  <span className="text-sm">NETA Certified</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Award size={20} className="text-yellow-400" />
                  <span className="text-sm">Functional Aging Specialist</span>
                </div>
                <div className="flex items-center gap-2 text-white/70">
                  <Award size={20} className="text-yellow-400" />
                  <span className="text-sm">Precision Nutrition</span>
                </div>
              </div>
            </div>

            {/* Hero Image Area */}
            <div className="relative hidden lg:block">
              <div className="relative z-10">
                <div className="w-full h-[500px] bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-3xl backdrop-blur-sm border border-white/10 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                      <Dumbbell size={64} className="text-white" />
                    </div>
                    <p className="text-2xl font-display font-bold text-white mb-2">Stacia Irwin</p>
                    <p className="text-white/70">Certified Personal Trainer</p>
                    <p className="text-white/50 text-sm mt-2">Since 2006</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-red-500 rounded-2xl -z-10 animate-float"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-500/50 rounded-full -z-10 animate-float" style={{ animationDelay: '2s' }}></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-16 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl md:text-5xl font-display font-bold text-red-600">{stat.number}</p>
                <p className="text-gray-600 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-red-600 font-semibold mb-4 block">ABOUT YOUR TRAINER</span>
              <h2 className="section-heading">Meet Stacia</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Having transformed from a struggling adolescent to a passionate fitness professional, I understand firsthand the challenges of getting in shape. Since 2006, I've dedicated my career to helping others discover what their bodies are capable of.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                As the only Certified Functional Aging Specialist in the Lancaster, Harrisburg, York, and Hershey area, I specialize in helping older adults maintain an active, independent lifestyle.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  'Certified Personal Trainer (NETA) since 2006',
                  'Precision Nutrition Certified (PN1)',
                  'Pilates Mat Certification',
                  'Functional Aging Institute Specialist'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-green-500 flex-shrink-0" size={24} />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>

              <Link href="/about" className="inline-flex items-center text-red-600 font-semibold hover:text-red-700 group">
                Learn More About Stacia
                <ChevronRight className="ml-1 group-hover:translate-x-1 transition-transform" size={20} />
              </Link>
            </div>

            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <Heart size={100} className="mx-auto text-red-300 mb-4" />
                    <p className="text-gray-500 font-medium">Passionate About Your Health</p>
                  </div>
                </div>
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center">
                    <Clock className="text-red-600" size={28} />
                  </div>
                  <div>
                    <p className="font-bold text-2xl text-gray-900">8 Weeks</p>
                    <p className="text-gray-600">To Regain Independence</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-red-600 font-semibold mb-4 block">OUR PROGRAMS</span>
            <h2 className="section-heading">Tailored Training Programs</h2>
            <p className="section-subheading">
              Whether you're looking to improve balance, build strength, or transform your physique,
              we have a program designed just for you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {programs.map((program, index) => (
              <div key={index} className="card group cursor-pointer">
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <program.icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{program.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{program.description}</p>
                </div>
                <div className="px-8 pb-8">
                  <Link href="/programs" className="inline-flex items-center text-red-600 font-medium group-hover:text-red-700">
                    Learn More
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/programs" className="btn-primary">
              View All Programs
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-br from-red-600 to-red-700 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <span className="text-red-200 font-semibold mb-4 block">TESTIMONIALS</span>
            <h2 className="section-heading !text-white">Real Stories, Real Results</h2>
            <p className="section-subheading !text-red-100">
              Don't just take our word for it. Hear from our clients who have transformed their lives.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={20} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="border-t pt-4">
                  <p className="font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">
                    {testimonial.location}
                    {testimonial.age && ` · ${testimonial.age}`}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/testimonials" className="btn-secondary !bg-white !text-red-600 hover:!bg-gray-100">
              Read More Success Stories
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading">Ready to Transform Your Life?</h2>
          <p className="section-subheading mb-12">
            Take the first step towards a healthier, stronger you. Schedule your free,
            no-obligation consultation today and discover what personalized training can do for you.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:717-361-2408" className="btn-primary">
              Call (717) 361-2408
            </a>
            <Link href="/contact" className="btn-secondary">
              Send a Message
            </Link>
          </div>

          <p className="text-gray-500 mt-8">
            Located at 689 Cloverleaf Road, Elizabethtown, PA 17022
          </p>
        </div>
      </section>
    </div>
  )
}
