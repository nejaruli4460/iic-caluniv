import Image from "next/image";

export default function About() {
  return (
    <div className="bg-slate-50 w-full">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          About IIC
        </h1>
        <p className="text-blue-100 mt-2">
          Information of About IIC, University of Calcutta
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">

        {/* Collaboration Section */}
        <section className="grid md:grid-cols-2 gap-14 items-center">

          <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
            <Image
              src="/images/about/about.jpg"
              width={600}
              height={400}
              className="w-full h-full object-cover"
              alt="IIC Collaboration"
            />
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">
              IIC Innovation Council
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              IIC Innovation Council (IIC) is established along the lines of Institution's Innovation Council,
              an initiative of Ministry of Education (MoE) in collaboration with AICTE for implementation of
              National Innovation & Startup Policy (NISP).
            </p>

            <p className="text-slate-600 leading-relaxed mb-4">
              The council fosters Innovation & Entrepreneurship (I&E) through leadership-driven policy,
              student engagement, and collaborative ecosystem development.
            </p>

            <p className="text-slate-700 font-medium">
              Contact:{" "}
              <a
                href="mailto:head.iic@caluniv.ac.in"
                className="text-blue-700 hover:underline"
              >
                head.iic@caluniv.ac.in
              </a>
            </p>
          </div>
        </section>

        {/* Vision Section */}
        <section className="bg-white rounded-xl shadow-lg border border-slate-200 p-12">

          <h2 className="text-3xl font-semibold text-blue-900 mb-6">
            IIC Vision
          </h2>

          <p className="text-slate-600 leading-relaxed mb-8">
            The IIC Innovation Council aims to build a strong culture of innovation and entrepreneurship
            by educating, mentoring, and empowering students and researchers to pursue impactful ventures.
          </p>

          <button className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-md font-medium transition">
            Learn More
          </button>
        </section>

        {/* Aim Section */}
        <section className="bg-white rounded-xl shadow-lg border border-slate-200 p-12">

          <h2 className="text-3xl font-semibold text-blue-900 mb-10 border-b pb-4">
            IIC Aims & Objectives
          </h2>

          <ul className="grid md:grid-cols-2 gap-6 text-slate-600">
            {[
              "Support deep-tech entrepreneurship",
              "Promote IP awareness and management",
              "Encourage research commercialization",
              "Collaborate with global organisations",
              "Improve campus innovation culture",
              "Build industry partnerships",
              "Provide startup mentorship",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-blue-700 font-bold">✔</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {/* Help Center */}
        <section className="grid md:grid-cols-2 gap-14 items-center bg-white rounded-xl shadow-lg border border-slate-200 p-12">

          <div>
            <h2 className="text-3xl font-semibold text-blue-900 mb-6">
              How We Help
            </h2>

            <p className="text-slate-600 leading-relaxed mb-4">
              We support innovators through mentorship, infrastructure, funding guidance,
              and industry collaborations to transform ideas into scalable ventures.
            </p>

            <p className="text-slate-600 leading-relaxed mb-8">
              Our mission is to create a sustainable startup ecosystem at the University of Calcutta.
            </p>

            <button className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-md font-medium transition">
              Get Started
            </button>
          </div>

          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-md">
            <Image
              src="/images/cu/rsc.jpg"
              width={600}
              height={400}
              className="w-full h-full object-cover"
              alt="Help Center"
            />
          </div>
        </section>

      </div>
    </div>
  );
}
