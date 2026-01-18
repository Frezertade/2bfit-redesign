'use client'

import Link from 'next/link'
import { Star, Quote, ArrowRight, Phone } from 'lucide-react'

const testimonials = [
  {
    quote: "Stacia Irwin has been my personal trainer for about one year. I believe that she is head and shoulders above other personal trainers. She began my training with an in-depth questionnaire focusing on my medical history, physical condition and fitness goals. A personalized approach was important for me because I have had major back surgery. Stacia was very creative and knowledgeable in putting together an exercise program that did not stress my back and helped improve my balance.",
    author: "Walt H.",
    location: "Philadelphia",
    highlight: "Head and shoulders above other trainers",
  },
  {
    quote: "I am 90 years young. My biggest struggle was my balance. I used a walker to get around because my legs were weak and I was very unsteady on my feet. Since beginning my training with Stacia, I first graduated from the walker to using a cane. Now I am able to walk on my own without the use of any device. I am able to shop at the mall and travel with my family!",
    author: "Rose F.",
    location: "Elizabethtown",
    age: "90 years young",
    highlight: "From walker to walking independently",
  },
  {
    quote: "In 72 days, my A1C dropped significantly and my cholesterol levels normalized. No diabetes meds for me! Stacia chose her slogan 'Look Good, Feel Good, Live Better' for a reason. I'm doing it... you can too!",
    author: "C. Dale",
    location: "Mount Joy",
    highlight: "No diabetes medication needed",
  },
  {
    quote: "I began my training with Stacia about 2½ years ago. With weight bearing exercise I have reversed my osteoporosis. My last bone density report showed my bones to be stronger and healthier. I also see a big difference in my body as a whole—my body is more firm and my balance has improved.",
    author: "B.S.",
    location: "Elizabethtown",
    highlight: "Reversed osteoporosis",
  },
  {
    quote: "Frankly, I thought I was too old for exercise. I was so stiff and hurt all the time. I was having trouble sleeping. But I couldn't believe how good I started to feel in just a few weeks. In one month I started to walk the stairs where I live—no more elevators for me. I learned it's never too late to start to beat old age. Thanks for helping me turn back the clock.",
    author: "E.F.",
    location: "Elizabethtown",
    highlight: "Never too late to start",
  },
  {
    quote: "Meeting Stacia changed my life. Her thoughtful approach to exercise enhanced not only the idea of exercising, but other aspects of my life. I encourage anyone who feels apprehensive at the prospect of working out to contact Stacia immediately and get started today on a new life.",
    author: "Rebecca B.",
    location: "Harrisburg",
    highlight: "Changed my life",
  },
  {
    quote: "I started with Stacia because my doctor told me I was starting with osteoporosis. I also was not feeling positive about myself—feeling weighed down, foggy, no energy. After 1 month all the exercises didn't seem hard anymore and I no longer felt weighed down. Stacia's enthusiasm rubbed off on me and it's like I woke up, I felt energized and more alive.",
    author: "Diane L.",
    location: "Mount Joy",
    highlight: "Felt energized and more alive",
  },
  {
    quote: "I had a hip fracture, scoliosis, and Parkinson's. Despite the Parkinson's, I had remained active but was very bent forward. After working with Stacia, I am much more erect, more flexible, can stand longer without bending and without pain, and am now able to walk 5 blocks instead of just 1.",
    author: "B.T.",
    location: "Elizabethtown",
    age: "78 years young",
    highlight: "From 1 block to 5 blocks",
  },
  {
    quote: "2bfit Personal Training with Stacia is THE place to be. The trainer, the classes, the facility are all AMAZING! Stacia will give you the best workout in PA, hands down! From the private facility to the one-on-one sessions, everything is top notch. I wish I could go there every day.",
    author: "Peter J.",
    location: "Hershey, PA",
    highlight: "Best workout in PA",
  },
  {
    quote: "Before beginning with Stacia I was overweight and out of shape. I felt sluggish, tired most of the time and didn't have enough energy for daily activities. I was on medication for high blood pressure and Type II diabetes. Through her program, I was able to eliminate the medications for both. I lost over 40 lbs without dieting or feeling deprived. Best of all my IBS is no longer an issue.",
    author: "R.S.",
    location: "Elizabethtown",
    highlight: "Lost 40 lbs, off all medications",
  },
  {
    quote: "Physical activity has always been a part of my schedule, but as I grew older I felt I needed a program to improve my balance and strengthen my core muscles. 2BFit to the rescue! The routines are well planned and time is used efficiently. The workouts are rigorous, but fun. At 28 or 82, it is never too late to begin 2BFit.",
    author: "Margaret",
    location: "Mount Joy",
    age: "Age 81",
    highlight: "Rigorous but fun at any age",
  },
]

export default function TestimonialsPage() {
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
          <span className="text-red-400 font-semibold mb-4 block">TESTIMONIALS</span>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6">
            Real Stories, Real Results
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Hear from real clients who have transformed their lives through personalized training at 2BFit.
          </p>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-display font-bold text-red-600">500+</p>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div>
              <p className="text-4xl font-display font-bold text-red-600">20+</p>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-display font-bold text-red-600">4.9</p>
              <p className="text-gray-600">Average Rating</p>
            </div>
            <div>
              <p className="text-4xl font-display font-bold text-red-600">98%</p>
              <p className="text-gray-600">Would Recommend</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow flex flex-col"
              >
                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Highlight Badge */}
                <div className="inline-flex mb-4">
                  <span className="bg-red-100 text-red-700 text-sm font-medium px-3 py-1 rounded-full">
                    {testimonial.highlight}
                  </span>
                </div>

                {/* Quote */}
                <div className="flex-grow">
                  <Quote className="text-gray-200 mb-2" size={32} />
                  <p className="text-gray-700 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                </div>

                {/* Author */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="font-bold text-gray-900">{testimonial.author}</p>
                  <p className="text-gray-500 text-sm">
                    {testimonial.location}
                    {testimonial.age && ` · ${testimonial.age}`}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonial Section (Placeholder) */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="section-heading">Hear Their Stories</h2>
          <p className="section-subheading mb-12">
            Watch our clients share their transformation journeys in their own words.
          </p>

          <div className="aspect-video bg-gray-100 rounded-2xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
                <div className="w-0 h-0 border-t-8 border-t-transparent border-l-12 border-l-red-600 border-b-8 border-b-transparent ml-1"></div>
              </div>
              <p className="text-gray-500">Video testimonials coming soon</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to Write Your Success Story?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Join hundreds of satisfied clients who have transformed their lives with 2BFit.
            Your journey starts with a free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:717-361-2408" className="btn-secondary !bg-white !text-red-600 hover:!bg-gray-100">
              <Phone className="mr-2" size={20} />
              Call (717) 361-2408
            </a>
            <Link href="/contact" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!bg-white/10">
              Schedule Consultation
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
