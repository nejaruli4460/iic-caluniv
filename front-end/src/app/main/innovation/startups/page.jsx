"use client";

const startups = [
  {
    year: "2018",
    category: "Technology",
    name: "Superwave Technologies",
    founders: "KPJ Reddy, Meera Aswathanarayana",
    description:
      "Developing ultrasonic and electromagnetic wave-based industrial solutions including fracking tools for oil & gas wells.",
  },
  {
    year: "2017",
    category: "Healthcare",
    name: "Mynvax",
    founders: "Raghavan Varadarajan, Anil Gudibande",
    description:
      "A clinical-stage vaccine biotechnology company developing recombinant thermostable vaccines for respiratory infections.",
  },
  {
    year: "2017",
    category: "Electronics",
    name: "Simyog",
    founders:
      "Naganand Doraswamy, Dipanjan Gope, Radhakrishna Shenoy, Parthasarathy Srinivasan, Girish Vinayak",
    description:
      "Virtual EMI/EMC laboratory enabling agile hardware design and early compliance testing.",
  },
  {
    year: "2019",
    category: "AI & Analytics",
    name: "DataMind Solutions",
    founders: "Amit Kumar, Priya Sharma, Rajesh Verma",
    description:
      "AI & ML based predictive analytics, NLP and computer vision solutions for businesses.",
  },
  {
    year: "2020",
    category: "Education",
    name: "EduTech Innovations",
    founders: "Sneha Chatterjee, Vikram Malhotra",
    description:
      "AR/VR powered interactive learning platforms with adaptive learning algorithms.",
  },
  {
    year: "2021",
    category: "FinTech",
    name: "PaySecure Systems",
    founders: "Arjun Mehta, Kavita Desai",
    description:
      "Blockchain-based secure payment infrastructure and fraud prevention systems.",
  },
  {
    year: "2022",
    category: "AgriTech",
    name: "GreenHarvest Technologies",
    founders: "Suresh Patel, Anita Singh",
    description:
      "IoT-based precision agriculture solutions for sustainable farming.",
  },
  {
    year: "2023",
    category: "Clean Energy",
    name: "SolarWave Energy",
    founders: "Deepak Rao, Meera Krishnan",
    description:
      "Affordable solar panel and energy storage solutions for urban and rural India.",
  },
];

export default function Page() {
  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Header */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Startup Journey
        </h1>
        <p className="text-blue-100 mt-3 max-w-2xl mx-auto">
          Our journey of fostering innovation and entrepreneurship at IIC, University of Calcutta
        </p>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {[
          { label: "Startups Incubated", value: "50+" },
          { label: "Funding Raised", value: "₹20Cr+" },
          { label: "Jobs Created", value: "200+" },
          { label: "Patents Filed", value: "15+" },
        ].map((stat, i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-xl shadow-md p-8 text-center"
          >
            <h2 className="text-4xl font-bold text-blue-900 mb-2">
              {stat.value}
            </h2>
            <p className="text-slate-600 uppercase text-sm tracking-wide">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Timeline */}
      <div className="max-w-6xl mx-auto px-6 pb-24 space-y-16">

        <h2 className="text-3xl font-semibold text-blue-900 text-center mb-10">
          Startup Success Stories
        </h2>

        {startups.map((startup, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row ${
              index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } items-center gap-10`}
          >
            {/* Year */}
            <div className="w-28 h-28 flex items-center justify-center rounded-full bg-blue-800 text-white text-3xl font-bold shadow-lg">
              {startup.year}
            </div>

            {/* Card */}
            <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-8 w-full relative">

              <span className="absolute top-4 right-4 bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-xs font-semibold">
                {startup.category}
              </span>

              <h3 className="text-2xl font-semibold text-blue-900 mb-2">
                {startup.name}
              </h3>

              <p className="text-sm font-medium text-slate-500 mb-4">
                Founders: {startup.founders}
              </p>

              <p className="text-slate-600 leading-relaxed">
                {startup.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-blue-900 py-20 text-center">
        <h2 className="text-white text-3xl font-semibold mb-4">
          Want to Be Part of Our Success Story?
        </h2>
        <p className="text-blue-100 mb-8">
          Join our innovation ecosystem and transform your ideas into successful startups
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-900 px-10 py-3 rounded-md font-semibold hover:bg-slate-100 transition"
        >
          Apply for Incubation
        </a>
      </div>

    </div>
  );
}
