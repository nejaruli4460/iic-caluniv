export default function Page() {
  const announcements = [
    {
      title: "Innovators Connect – Tandem 2025",
      date: "10 June 2025",
      description:
        "Two-week immersion programme for young researchers and early-stage startup founders from India and Germany. Workshops, mentoring sessions, and networking with industry leaders.",
    },
    {
      title: "Workshop on Innovation & Entrepreneurship",
      date: "5 July 2025",
      description:
        "An intensive workshop focused on entrepreneurial mindset, startup ecosystem and transforming ideas into business ventures.",
    },
    {
      title: "Startup Pitch Competition 2025",
      date: "15 August 2025",
      description:
        "Showcase your innovative startup ideas to investors and industry experts. Winners receive seed funding and incubation support.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Announcements
        </h1>
        <p className="text-blue-100 mt-2">
          Latest updates from IIC, University of Calcutta
        </p>
      </div>

      {/* Announcements List */}
      <div className="max-w-6xl mx-auto px-6 py-20">

        <div className="grid gap-10">
          {announcements.map((item, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl shadow-md p-8 hover:shadow-xl transition"
            >
              <h2 className="text-2xl font-semibold text-blue-900 mb-3">
                {item.title}
              </h2>

              <span className="inline-block mb-4 px-4 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                {item.date}
              </span>

              <p className="text-slate-600 leading-relaxed">
                {item.description}
              </p>

              <div className="mt-4">
                <a
                  href="#"
                  className="text-blue-700 font-medium hover:underline"
                >
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* CTA */}
      <div className="bg-blue-900 py-20 text-center">
        <h2 className="text-white text-3xl font-semibold mb-4">
          Stay Updated with IIC
        </h2>
        <p className="text-blue-100 mb-8">
          Follow our announcements to never miss an opportunity.
        </p>
        <a
          href="/contact"
          className="inline-block bg-white text-blue-900 px-10 py-3 rounded-md font-semibold hover:bg-slate-100 transition"
        >
          Contact IIC
        </a>
      </div>

    </div>
  );
}
