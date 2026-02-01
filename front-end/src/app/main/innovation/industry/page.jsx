import Image from "next/image";

export default function Page() {
  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Industry Partnerships
        </h1>
        <p className="text-blue-100 mt-2">
          Building Bridges Between Academia and Industry
        </p>
      </div>

      {/* Industry Connect Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Image */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
            <Image
              src="/images/about_02.jpg"
              width={600}
              height={400}
              className="w-full h-full object-cover"
              alt="Industry Partnership"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">
              Industry Connect Program
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              The IIC at University of Calcutta facilitates strategic partnerships
              between students, faculty, and industry leaders. Our Industry Connect
              Program bridges the gap between academic learning and real-world application.
            </p>

            <p className="text-slate-600 leading-relaxed">
              We collaborate with leading companies across IT, manufacturing,
              biotechnology, and other sectors to provide students with internships,
              mentorship, and collaborative research projects.
            </p>

            <p className="mt-4 font-medium text-slate-700">
              Contact us:{" "}
              <a
                href="mailto:iic@caluniv.ac.in"
                className="text-blue-700 hover:underline"
              >
                iic@caluniv.ac.in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Partnership Opportunities */}
      <div className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center mb-16">
            <h2 className="text-3xl font-semibold text-blue-900 mb-3">
              Partnership Opportunities
            </h2>
            <p className="text-slate-600">
              We offer various engagement models for industry partners
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "Internship Programs",
                desc: "Access to talented students for internships and campus recruitment.",
              },
              {
                title: "Research Collaboration",
                desc: "Joint research projects, IP co-development and lab access.",
              },
              {
                title: "Mentorship & Training",
                desc: "Guest lectures, workshops and skill development programs.",
              },
              {
                title: "Startup Support",
                desc: "Incubation, acceleration and investment opportunities.",
              },
              {
                title: "Innovation Challenges",
                desc: "Sponsor hackathons and innovation competitions.",
              },
              {
                title: "CSR Initiatives",
                desc: "Social impact through innovation and entrepreneurship.",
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

      {/* Impact Stats */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center">

        {[
          { label: "Industry Partners", value: "50+" },
          { label: "Student Beneficiaries", value: "2000+" },
          { label: "Industry Mentors", value: "150+" },
          { label: "Active Startups", value: "35" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-xl shadow-md p-8"
          >
            <h3 className="text-4xl font-bold text-blue-900 mb-2">
              {stat.value}
            </h3>
            <p className="text-slate-600 uppercase tracking-wide text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Partner Logos */}
      <div className="bg-white border-t border-slate-200 py-20">
        <div className="max-w-6xl mx-auto px-6">

          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-blue-900 mb-3">
              Our Industry Partners
            </h2>
            <p className="text-slate-600">
              Collaborating with leading organizations across sectors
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
      </div>

      {/* CTA */}
      <div className="bg-blue-900 py-20 text-center">
        <h2 className="text-white text-3xl font-semibold mb-4">
          Become an Industry Partner
        </h2>
        <p className="text-blue-100 mb-8">
          Join us in nurturing the next generation of innovators and entrepreneurs.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-900 px-10 py-3 rounded-md font-semibold hover:bg-slate-100 transition"
        >
          Partner With Us
        </a>
      </div>

    </div>
  );
}

