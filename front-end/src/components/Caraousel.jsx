"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const slides = [
  {
    image: "/images/cu/cu-main-building.jpg",
    title: "University of Calcutta",
    description:
      "One of the oldest modern universities in Asia, shaping excellence in education, research, and innovation.",
    cta: "Explore University",
    link: "/main/about",
  },
  {
    image: "/images/cu/HOMEPAGE CU.jpg",
    title: "Center of Academic Excellence",
    description:
      "Offering world-class programs across science, arts, commerce, engineering and technology.",
    cta: "Our Programs",
    link: "/main/academics",
  },
  {
    image: "/images/cu/cu_inner_banner.jpg",
    title: "Research & Innovation",
    description:
      "Driving cutting-edge research, startups, and incubation through industry collaboration.",
    cta: "Innovation Cell",
    link: "/main/innovation",
  },
  {
    image: "/images/cu/cu-1.jpg",
    title: "Vibrant Campus Life",
    description:
      "A diverse student community with rich cultural, sports, and technical activities.",
    cta: "Campus Life",
    link: "/main/campus-life",
  },
  {
    image: "/images/cu/cu-tech-campus-gate.jpg",
    title: "Technology Campus",
    description:
      "Empowering future engineers and technologists through modern infrastructure.",
    cta: "Tech Campus",
    link: "/main/technology",
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const timeoutRef = useRef(null);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Auto slide
  useEffect(() => {
    if (!isPaused) {
      timeoutRef.current = setTimeout(() => {
        nextSlide();
      }, 5000);
    }
    return () => clearTimeout(timeoutRef.current);
  }, [current, isPaused]);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Mouse parallax
  const handleMouseMove = (e) => {
    const { innerWidth, innerHeight } = window;
    const x = (e.clientX / innerWidth - 0.5) * 20;
    const y = (e.clientY / innerHeight - 0.5) * 20;
    setMouse({ x, y });
  };

  // Touch swipe
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 80) nextSlide();
    if (distance < -80) prevSlide();
  };

  return (
    <div
      className="relative w-full h-[70vh] overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === current
              ? "opacity-100 scale-100 z-20"
              : "opacity-0 scale-105 z-10"
          }`}
        >
          {/* Parallax Image */}
          <div
            className="absolute inset-0 transition-transform duration-300 will-change-transform"
            style={{
              transform:
                index === current
                  ? `translate(${mouse.x}px, ${mouse.y}px) scale(1.08)`
                  : "scale(1.05)",
            }}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center px-8 md:px-20">
            <div className="max-w-2xl text-white space-y-6 animate-fadeIn">
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                {slide.title}
              </h1>
              <p className="text-base md:text-lg opacity-90">
                {slide.description}
              </p>
              <a
                href={slide.link}
                className="inline-block bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-lg font-medium"
              >
                {slide.cta}
              </a>
            </div>
          </div>
        </div>
      ))}

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/30">
        <div key={current} className="h-full bg-blue-600 animate-progress" />
      </div>

      {/* Controls */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full hidden md:block"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/60 text-white p-3 rounded-full hidden md:block"
      >
        ❯
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              index === current ? "bg-blue-600" : "bg-white/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
