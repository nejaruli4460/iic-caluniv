import React from 'react'

function Hero() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center">

          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Innovation & Incubation Centre <br /> University of Calcutta
            </h1>

            <p className="text-lg text-blue-100 mb-8">
              Empowering innovation, entrepreneurship, and technology-driven startups.
            </p>

            <div className="flex gap-4">
              <a href="/main/register" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                Get Started
              </a>
              <a href="/main/about" className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition">
                Learn More
              </a>
            </div>
          </div>

          <div className="hidden md:block">
            <img src="/images/logo/iic-logo.png" alt="Hero" className="rounded-xl shadow-lg" />
          </div>

        </div>
      </section>
    </div>
  )
}

export default Hero
