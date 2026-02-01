export default function Page() {
  const events = [
    {
      title: "Innovators Connect – Tandem 2025",
      date: "June 10, 2025",
      description:
        "Innovators Connect – Tandem is a two-week immersion programme for young researchers and early-stage startup founders from India and Germany. The program focuses on innovation, collaboration, mentoring, and entrepreneurial growth.",
    },
    {
      title: "Workshop on Innovation & Entrepreneurship",
      date: "July 5, 2025",
      description:
        "An intensive workshop focusing on developing entrepreneurial mindset and innovative thinking. Learn from successful entrepreneurs and understand the startup ecosystem.",
    },
    {
      title: "Startup Pitch Competition 2025",
      date: "August 15, 2025",
      description:
        "Showcase your startup ideas to a panel of investors and industry experts. Winners receive seed funding, mentorship, and incubation support.",
    },
    {
      title: "Tech Talk Series: AI in Business",
      date: "September 20, 2025",
      description:
        "Industry leaders discuss how Artificial Intelligence is transforming modern business practices and startup ecosystems.",
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">

      {/* Banner */}
      <div className="bg-blue-900 py-20 text-center">
        <h1 className="text-white text-4xl md:text-5xl font-bold">
          Upcoming Events
        </h1>
        <p className="text-blue-100 mt-2">
          Stay updated with our latest innovation and entrepreneurship activities
        </p>
      </div>

      {/* Events Section */}
      <div className="max-w-6xl mx-auto px-6 py-20 space-y-10">

        {events.map((event, index) => (
          <div
            key={index}
            className="bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-xl transition p-10"
          >
            <h2 className="text-2xl font-semibold text-blue-900 mb-4">
              {event.title}
            </h2>

            <span className="inline-block bg-blue-50 text-blue-800 font-medium px-4 py-2 rounded-md mb-5">
              {event.date}
            </span>

            <p className="text-slate-600 leading-relaxed mb-6">
              {event.description}
            </p>

            <button className="text-blue-700 font-semibold hover:underline">
              Read More →
            </button>
          </div>
        ))}
      </div>

      {/* Call To Action */}
      <div className="bg-white border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-20 text-center">

          <h2 className="text-3xl font-semibold text-blue-900 mb-4">
            Want to Participate in Our Events?
          </h2>

          <p className="text-slate-600 mb-8">
            Register now to stay updated with our latest innovation and entrepreneurship activities.
          </p>

          <a
            href="/contact"
            className="inline-block bg-blue-800 hover:bg-blue-900 text-white px-10 py-3 rounded-md font-medium transition"
          >
            Contact Us
          </a>
        </div>
      </div>

    </div>
  );
}
