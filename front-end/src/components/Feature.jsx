import React from 'react'

export default function Feature() {
  return (
    <div>
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            Our Core Features
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">Startup Support</h3>
              <p className="text-gray-600">
                We provide mentorship, funding access and infrastructure for startups.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">Innovation Lab</h3>
              <p className="text-gray-600">
                A place for students to build real-world products and solutions.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-3">Industry Connect</h3>
              <p className="text-gray-600">
                Collaborate with top companies and entrepreneurs.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
