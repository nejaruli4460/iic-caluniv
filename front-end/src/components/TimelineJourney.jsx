"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const timelineData = [
  {
    year: "1900–1947",
    title: "Colonial Era",
    description:
      "The University of Calcutta was founded in 1857. Dr. Fredrick John, the education secretary to the then British Government in India, first tendered a proposal to the British Government in London for the establishment of a university in Calcutta, along the lines of London University, but at that time the plan failed to obtain the necessary approval. However, a proposal to establish two universities, one in Calcutta and the other in Bombay was later accepted in 1854 and the necessary authority was given through Wood's despatch. The Calcutta University Act came into force on 24 January 1857 and a 41-member Senate was formed as the policy making body of the university. When the university was first established it had a catchment area covering the area from Lahore to Rangoon (now in Myanmar)—the largest of any Indian university.[1]",
    image: "/images/timeline/colonial.jpg",
  },
  {
    year: "1947–1999",
    title: "Post-Independence Growth",
    description:
      "In 1914, the University College of Science or Rajabazar Science College was established. A centralized Post-Graduate system of teaching and research was started in 1917. The Asutoish building was opened in 1926. The Asutosh Museum of Indian Art started in 1937.in 1937 when Dr. Syamaprasad Mookerjee was the Vice-Chancellor, he requested Rabindranath Tagore to compose a song to be adopted as the university song of the University of Calcutta. Tagore composed two songs instead of one. Later the second song, Subho Karmapathe Dharo Nirvayo Gaan was chosen to be the university song.The Institute of Nuclear Physics, the first of its kind in Asia, was founded under the leadership of Meghnad Saha in 1945",
    image: "/images/timeline/post-independence.png",
  },
  {
    year: "2000–2018",
    title: "Modernization Era",
    description:
      "The Modernization Era of the University of Calcutta, which began with its establishment in 1857 as the first full-fledged multidisciplinary, Western-style university in South Asia, marked a critical shift toward research-oriented, autonomous higher education. While initially functioning as an examining body similar to the University of London, the institution underwent significant transformations in the early 20th century to become a major center for advanced research and postgraduate stud",
    image: "/images/timeline/modernization.jpg",
  },
  {
    year: "2019–Present",
    title: "Innovation & Startup Era",
    description:
      "Institution’s Innovation Council and incubation ecosystem.",
    image: "/images/logo/iic-logo.png",
  },
];

export default function TimelineJourney() {
  const containerRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const items = gsap.utils.toArray(".timeline-item");

    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 80%",
          },
        }
      );
    });

    // Progress bar animation
    gsap.to(progressRef.current, {
      height: "100%",
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });

  }, []);

  return (
    <section className="relative py-24 bg-gray-50" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-3">Our Journey Through Time</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A legacy of excellence, innovation and leadership.
          </p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative flex">

          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gray-300 rounded-full">
            <div
              ref={progressRef}
              className="absolute top-0 left-0 w-full bg-blue-600 rounded-full"
              style={{ height: "0%" }}
            />
          </div>

          {/* Timeline Items */}
          <div className="w-full space-y-24">
            {timelineData.map((item, index) => (
              <div
                key={index}
                className={`timeline-item flex flex-col md:flex-row items-center gap-10 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
              >
                {/* Image */}
                <div className="relative w-full md:w-1/2 h-72 rounded-xl overflow-hidden shadow-xl group">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/30" />
                </div>

                {/* Content */}
                <div className="relative w-full md:w-1/2 bg-white p-8 rounded-xl shadow-lg">
                  <span className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-5 py-1 rounded-full text-sm shadow">
                    {item.year}
                  </span>

                  <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
