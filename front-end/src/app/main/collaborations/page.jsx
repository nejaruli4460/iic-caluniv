import Image from "next/image";

export default function Page() {
  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Collaborations
        </h1>
        <p className="text-blue-100 mt-2">
          Partnering for Innovation and Growth
        </p>
      </div>

      {/* Collaboration Intro */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/images/COLLABORATION 1.jpg"
              width={600}
              height={400}
              className="w-full h-full object-cover"
              alt="IIC Collaboration Event"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">
              Partner With Us
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              IIC University of Calcutta is keen to collaborate with relevant
              stakeholders in India as well as globally. If you are interested
              in partnering with us to advance Innovation & Entrepreneurship
              initiatives at University of Calcutta, please reach out at:
            </p>

            <p className="font-medium text-slate-700">
              <a
                href="mailto:iic@caluniv.ac.in"
                className="text-blue-700 hover:underline"
              >
                iic@caluniv.ac.in
              </a>
            </p>

            <p className="text-slate-600 leading-relaxed mt-4">
              Recently, IIC University of Calcutta in partnership with various
              institutions has established multiple collaborations to foster
              innovation and entrepreneurship.
            </p>
          </div>
        </div>
      </div>

      {/* Collaboration Types */}
      <div className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-blue-900 mb-3">
              Types of Collaborations
            </h2>
            <p className="text-slate-600">
              We engage in various forms of partnerships to strengthen the innovation ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Industry Partnerships",
                desc: "Collaborating with leading companies to provide real-world exposure, internships, and project opportunities.",
              },
              {
                title: "Academic Collaborations",
                desc: "Partnering with national and international universities and research institutions.",
              },
              {
                title: "Startup Ecosystem",
                desc: "Working with incubators, accelerators, and funding agencies to support startups.",
              },
              {
                title: "Government Initiatives",
                desc: "Aligning with Startup India, Atal Innovation Mission and state-level initiatives.",
              },
              {
                title: "Mentorship Networks",
                desc: "Connecting with experienced entrepreneurs and industry experts.",
              },
              {
                title: "Technology Partners",
                desc: "Engaging with technology providers for access to cutting-edge tools.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-50 border border-slate-200 rounded-xl shadow-md p-8 hover:shadow-xl transition"
              >
                <h3 className="text-xl font-semibold text-blue-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Partner Logos */}
      <div className="max-w-6xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-blue-900 mb-3">
            Our Partners
          </h2>
          <p className="text-slate-600">
            Proud to collaborate with leading organizations
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-10 items-center">
          {[1, 2, 3, 4, 5, 6].map((logo) => (
            <div key={logo} className="flex justify-center">
              <Image
                src={`/images/logo_0${logo}.png`}
                width={120}
                height={60}
                className="object-contain grayscale hover:grayscale-0 transition"
                alt={`Partner ${logo}`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-blue-900 py-20 text-center">
        <h2 className="text-white text-3xl font-semibold mb-4">
          Interested in Collaborating?
        </h2>
        <p className="text-blue-100 mb-8">
          Let's work together to build a stronger innovation and entrepreneurship ecosystem.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-900 px-10 py-3 rounded-md font-semibold hover:bg-slate-100 transition"
        >
          Contact Us
        </a>
      </div>

    </div>
  );
}
