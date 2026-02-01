"use client";

export default function Page() {
  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Page Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Contact Us
        </h1>
        <p className="text-blue-100 mt-2">
          Reach out to IIC, University of Calcutta
        </p>
      </div>

      {/* Contact Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold text-blue-900 mb-4">
            Need Help? We’re Here for You
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto">
            If you have any queries related to innovation, startups, events, or collaborations,
            please fill out the form below. Our team will get back to you shortly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Contact Form */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-10">

            <h3 className="text-2xl font-semibold text-blue-900 mb-8">
              Send Us a Message
            </h3>

            <form className="space-y-6">

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-800"
                />

                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-800"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-800"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  className="w-full border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-800"
                />
              </div>

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full border border-slate-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-800"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-900 text-white py-3 rounded-md font-semibold hover:bg-blue-800 transition"
              >
                Submit Enquiry
              </button>

            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-10">

            <h3 className="text-2xl font-semibold text-blue-900 mb-6">
              Contact Information
            </h3>

            <div className="space-y-5 text-slate-700">

              <p>
                <strong>Email:</strong> iic@caluniv.ac.in
              </p>

              <p>
                <strong>Website:</strong> www.caluniv.ac.in
              </p>

              <p>
                <strong>Address:</strong><br />
                Innovation & Incubation Centre (IIC)  
                University of Calcutta  
                Kolkata, West Bengal, India
              </p>

              <p>
                <strong>Office Hours:</strong><br />
                Monday – Friday (10:00 AM – 5:00 PM)
              </p>

            </div>

          </div>

        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 py-20 text-center">
        <h2 className="text-white text-3xl font-semibold mb-4">
          Partner With IIC, University of Calcutta
        </h2>
        <p className="text-blue-100 mb-8">
          Join our innovation ecosystem and grow with us.
        </p>
        <a
          href="/"
          className="inline-block bg-white text-blue-900 px-10 py-3 rounded-md font-semibold hover:bg-slate-100 transition"
        >
          Back to Home
        </a>
      </div>

    </div>
  );
}
