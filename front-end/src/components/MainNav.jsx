"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { LogIn } from "lucide-react";
import { useLoader } from "./context/loader-context";
import { usePathname } from "next/navigation";

export default function MainNav() {
  const { setLoading } = useLoader();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [councilOpen, setCouncilOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [innovationOpen, setInnovationOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef(null);
  const mobilePanelRef = useRef(null);

  const isActive = (href) => pathname === href;

  const closeAll = () => {
    setOpen(false);
    setCouncilOpen(false);
    setEventsOpen(false);
    setInnovationOpen(false);
  };

  /* Scroll effect */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close outside */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!navRef.current) return;

      // Ignore clicks inside the navbar or the mobile sidebar.
      if (navRef.current.contains(e.target)) return;
      if (mobilePanelRef.current && mobilePanelRef.current.contains(e.target)) return;

      closeAll();
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavClick = (href) => {
    if (href !== pathname) setLoading(true);
    closeAll();
  };

  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
      {/* NAVBAR */}
      <nav
        ref={navRef}
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-md shadow-md h-14"
            : "bg-white h-16 shadow-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-full">

          {/* LOGO */}
          <div className="flex items-center gap-2">
            <Image src="/images/logo/iic-logo.png" width={40} height={40} alt="logo" />
            <Image src="/images/logo/University_of_Calcutta_logo.svg" width={40} height={40} alt="logo" />
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-6 font-medium">

            {[
              { name: "Home", href: "/" },
              { name: "About Us", href: "/main/about" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`relative group ${
                  isActive(item.href)
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700"
                }`}
              >
                {item.name}
                <span className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ${
                  isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}

            {/* DROPDOWNS */}
            <Dropdown title="Council" open={councilOpen} setOpen={setCouncilOpen}>
              <Item href="/main/council/iic-structure" label="IIC Structure" />
              <Item href="/main/council/student-coordinators" label="Student Coordinators" />
            </Dropdown>

            <Dropdown title="Events" open={eventsOpen} setOpen={setEventsOpen}>
              <Item href="/main/events/upcoming" label="Upcoming Events" />
              <Item href="/main/events/past" label="Past Events" />
            </Dropdown>

            {/* MEGA MENU */}
            <div className="relative">
              <button onClick={() => setInnovationOpen(!innovationOpen)} className="hover:text-blue-600">
                Innovation ▾
              </button>

              {innovationOpen && (
                <div className="absolute top-10 left-0 bg-white shadow-xl rounded-xl p-6 w-[420px] grid grid-cols-2 gap-6 border">
                  <div>
                    <h3 className="text-blue-600 font-semibold mb-2">Startups</h3>
                    <Item href="/main/innovation/startups" label="Explore Startups" />
                  </div>
                  <div>
                    <h3 className="text-blue-600 font-semibold mb-2">Industry</h3>
                    <Item href="/main/innovation/industry" label="Partnerships" />
                  </div>
                </div>
              )}
            </div>

            {[
              { name: "Collaborations", href: "/main/collaborations" },
              { name: "Innovation Conclave", href: "/main/innovation-conclave" },
              { name: "Announcements", href: "/main/announcement" },
              { name: "Gallery", href: "/main/gallery" },
              { name: "Contact", href: "/main/contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className={`relative group ${
                  isActive(item.href)
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700"
                }`}
              >
                {item.name}
                <span className={`absolute left-0 -bottom-1 h-[2px] bg-blue-600 transition-all duration-300 ${
                  isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            ))}
          </div>

          {/* LOGIN */}
          <div className="hidden md:block">
            <Link
              href="/auth/login"
              onClick={() => handleNavClick("/auth/login")}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:scale-105 transition"
            >
              Login <LogIn size={18} />
            </Link>
          </div>

          {/* HAMBURGER */}
          <button onClick={() => setOpen(!open)} className="md:hidden flex flex-col gap-1">
            <span className={`h-[3px] w-6 bg-black transition ${open ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`h-[3px] w-6 bg-black transition ${open ? "opacity-0" : ""}`} />
            <span className={`h-[3px] w-6 bg-black transition ${open ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </nav>

      {/* BACKDROP */}
{open && (
  <div
    className="fixed inset-0 bg-black/40 z-40"
    onClick={closeAll}
  />
)}

{/* MOBILE SIDEBAR */}
<div
  ref={mobilePanelRef}
  onClick={(e) => e.stopPropagation()}
  className={`fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl 
  transform transition-transform duration-300 flex flex-col
  ${open ? "translate-x-0" : "translate-x-full"}`}
>
  {/* HEADER */}
  <div className="flex items-center justify-between px-5 py-4 border-b">
    <div className="flex items-center gap-2">
      <Image src="/images/logo/iic-logo.png" width={32} height={32} alt="logo" />
      <span className="font-semibold text-blue-700">IIC CU</span>
    </div>
    <button onClick={closeAll} className="text-xl font-bold">✕</button>
  </div>

  {/* MENU */}
  <div className="flex-1 overflow-y-auto p-2 space-y-1">

    {/* SIMPLE LINKS */}
    {[
      { name: "Home", href: "/" },
      { name: "About Us", href: "/main/about" },
    ].map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => handleNavClick(item.href)}
        className={`block px-4 py-3 rounded-lg transition
        ${
          isActive(item.href)
            ? "bg-blue-50 text-blue-600 font-medium"
            : "hover:bg-gray-100"
        }`}
      >
        {item.name}
      </Link>
    ))}

    {/* COUNCIL */}
    <div>
      <button
        onClick={() => setCouncilOpen(!councilOpen)}
        className="w-full flex justify-between px-4 py-3 font-medium"
      >
        Council <span>{councilOpen ? "▲" : "▼"}</span>
      </button>

      {councilOpen && (
        <div className="pl-4 space-y-1">
          <Link href="/main/council/iic-structure" onClick={() => handleNavClick("/main/council/iic-structure")} className="block py-2 hover:text-blue-600">IIC Structure</Link>
          <Link href="/main/council/student-coordinators" onClick={() => handleNavClick("/main/council/student-coordinators")} className="block py-2 hover:text-blue-600">Student Coordinators</Link>
        </div>
      )}
    </div>

    {/* EVENTS */}
    <div>
      <button
        onClick={() => setEventsOpen(!eventsOpen)}
        className="w-full flex justify-between px-4 py-3 font-medium"
      >
        Events <span>{eventsOpen ? "▲" : "▼"}</span>
      </button>

      {eventsOpen && (
        <div className="pl-4 space-y-1">
          <Link href="/main/events/upcoming" onClick={() => handleNavClick("/main/events/upcoming")} className="block py-2 hover:text-blue-600">Upcoming</Link>
          <Link href="/main/events/past" onClick={() => handleNavClick("/main/events/past")} className="block py-2 hover:text-blue-600">Past</Link>
        </div>
      )}
    </div>

    {/* INNOVATION */}
    <div>
      <button
        onClick={() => setInnovationOpen(!innovationOpen)}
        className="w-full flex justify-between px-4 py-3 font-medium"
      >
        Innovation <span>{innovationOpen ? "▲" : "▼"}</span>
      </button>

      {innovationOpen && (
        <div className="pl-4 space-y-1">
          <Link href="/main/innovation/startups" onClick={() => handleNavClick("/main/innovation/startups")} className="block py-2 hover:text-blue-600">Startups</Link>
          <Link href="/main/innovation/industry" onClick={() => handleNavClick("/main/innovation/industry")} className="block py-2 hover:text-blue-600">Industry</Link>
        </div>
      )}
    </div>

    {/* OTHER LINKS */}
    {[
      { name: "Collaborations", href: "/main/collaborations" },
      { name: "Innovation Conclave", href: "/main/innovation-conclave" },
      { name: "Announcements", href: "/main/announcement" },
      { name: "Gallery", href: "/main/gallery" },
      { name: "Contact", href: "/main/contact" },
    ].map((item) => (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => handleNavClick(item.href)}
        className={`block px-4 py-3 rounded-lg transition
        ${
          isActive(item.href)
            ? "bg-blue-50 text-blue-600 font-medium"
            : "hover:bg-gray-100"
        }`}
      >
        {item.name}
      </Link>
    ))}
  </div>

  {/* LOGIN */}
  <div className="p-4 border-t">
    <Link
      href="/auth/login"
      onClick={() => handleNavClick("/auth/login")}
      className="block text-center bg-blue-600 text-white py-3 rounded-lg"
    >
      Login
    </Link>
  </div>
</div>
    </>
  );
}

/* REUSABLE COMPONENTS */

const Item = ({ href, label }) => (
  <Link href={href} className="block py-1 hover:text-blue-600">
    {label}
  </Link>
);

const Dropdown = ({ title, open, setOpen, children }) => (
  <div className="relative">
    <button onClick={() => setOpen(!open)}>{title} ▾</button>
    {open && (
      <div className="absolute top-10 left-0 bg-white shadow-xl rounded-xl p-3 border w-56">
        {children}
      </div>
    )}
  </div>
);

const MobileLink = ({ href, label }) => {
  return (
    <Link href={href} className="block px-4 py-3 rounded hover:bg-gray-100">
      {label}
    </Link>
  );
};

const MobileDropdown = ({ title, open, setOpen, children }) => (
  <div>
    <button onClick={() => setOpen(!open)} className="w-full flex justify-between px-4 py-3">
      {title} <span>{open ? "▲" : "▼"}</span>
    </button>
    {open && <div className="pl-6">{children}</div>}
  </div>
);
