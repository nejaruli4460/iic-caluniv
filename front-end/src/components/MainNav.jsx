"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Grip, LogIn } from "lucide-react";
import { useLoader } from "./context/loader-context";
import { usePathname } from "next/navigation";
export default function MainNav() {
  const { setLoading } = useLoader()
   const pathname = usePathname()
  const [open, setOpen] = useState(false);
  const [councilOpen, setCouncilOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [innovationOpen, setInnovationOpen] = useState(false);

  const navRef = useRef(null);

  const closeAll = () => {
    setOpen(false);
    setCouncilOpen(false);
    setEventsOpen(false);
    setInnovationOpen(false);
  };

  /* Close on click outside */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        closeAll();
      }
    };

    const handleEscape = (e) => {
      if (e.key === "Escape") closeAll();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);
  const handleNavClick = (href) => {
    if (href !== pathname) {
      setLoading(true)
    }
    closeAll()
  }
  useEffect(() => {
    setLoading(false)
  }, [pathname, setLoading])

  /* Lock body scroll when mobile menu open */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  return (
    <>
    <nav ref={navRef} className="shadow-lg sticky top-0 z-50 bg-white w-full">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Image src="/images/logo/iic-logo.png" width={44} height={44} alt="IIC Logo" />
            <Image src="/images/logo/University_of_Calcutta_logo.svg" width={44} height={44} alt="CU Logo" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 font-medium">

            <Link href="/" className="hover:text-blue-600" onClick={() => handleNavClick("/")}>Home</Link>
            <Link href="/main/about" className="hover:text-blue-600" onClick={() => handleNavClick("/main/about")}>About Us</Link>

            {/* Council */}
            <div className="relative">
              <button
                onClick={() => setCouncilOpen(!councilOpen)}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Council
                <span className={`transition-transform ${councilOpen ? "rotate-180" : ""}`}>▾</span>
              </button>

              {councilOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-lg rounded-lg w-56 py-2 border">
                  <Link href="/main/council/iic-structure" className="block px-4 py-2 hover:bg-gray-100" onClick={() => handleNavClick("/main/council/iic-structure")}>
                    IIC Structure
                  </Link>
                  <Link href="/main/council/student-coordinators" className="block px-4 py-2 hover:bg-gray-100" onClick={() => handleNavClick("/main/council/student-coordinators")} >
                    Student Coordinators
                  </Link>
                </div>
              )}
            </div>

            {/* Events */}
            <div className="relative">
              <button
                onClick={() => setEventsOpen(!eventsOpen)}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Events
                <span className={`transition-transform ${eventsOpen ? "rotate-180" : ""}`}>▾</span>
              </button>

              {eventsOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-lg rounded-lg w-56 py-2 border">
                  <Link href="/main/events/upcoming" className="block px-4 py-2 hover:bg-gray-100" onClick={() => handleNavClick("/main/events/upcoming")}>
                    Upcoming Events
                  </Link>
                  <Link href="/main/events/past" className="block px-4 py-2 hover:bg-gray-100" onClick={() => handleNavClick("/main/events/past")}>
                    Past Events
                  </Link>
                </div>
              )}
            </div>

            {/* Innovation */}
            <div className="relative">
              <button
                onClick={() => setInnovationOpen(!innovationOpen)}
                className="flex items-center gap-1 hover:text-blue-600"
              >
                Innovation
                <span className={`transition-transform ${innovationOpen ? "rotate-180" : ""}`}>▾</span>
              </button>

              {innovationOpen && (
                <div className="absolute top-8 left-0 bg-white shadow-lg rounded-lg w-56 py-2 border">
                  <Link href="/main/innovation/startups" className="block px-4 py-2 hover:bg-gray-100" onClick={() => handleNavClick("/main/innovation/startups")}>
                    Startups
                  </Link>
                  <Link href="/main/innovation/industry" className="block px-4 py-2 hover:bg-gray-100" onClick={() => handleNavClick("/main/innovation/industry")}>
                    Industry
                  </Link>
                </div>
              )}
            </div>

            <Link href="/main/collaborations" className="hover:text-blue-600" onClick={() => handleNavClick("/main/collaborations")}>Collaborations</Link>
            <Link href="/main/innovation-conclave" className="hover:text-blue-600" onClick={() => handleNavClick("/main/innovation-conclave")}>Innovation Conclave</Link>
            <Link href="/main/announcement" className="hover:text-blue-600" onClick={() => handleNavClick("/main/announcement")}>Announcements</Link>
            <Link href="/main/gallery" className="hover:text-blue-600" onClick={() => handleNavClick("/main/gallery")}>Gallery</Link>
            <Link href="/main/contact" className="hover:text-blue-600" onClick={() => handleNavClick("/main/contact")}>Contact</Link>
          </div>

          {/* Desktop Login */}
          <div className="hidden md:block">
            <Link
              href="/auth/login"
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            onClick={() => handleNavClick("/auth/login")}>
              Login <LogIn />
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            <Grip />
          </button>
        </div>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-40 md:hidden"
          onClick={closeAll}
        />
      )}

      {/* Mobile Menu */}
      {/* Backdrop */}
{open && (
  <div
    className="fixed inset-0 bg-black/40 z-40 md:hidden"
    onClick={closeAll}
  />
)}

{/* Mobile Sidebar */}
{open && (
  <div className="fixed top-0 right-0 h-full w-72 bg-white shadow-xl z-50 md:hidden flex flex-col">

    {/* Header */}
    <div className="flex items-center justify-between px-4 py-4 border-b">
      <div className="flex items-center gap-2">
        <Image src="/images/logo/iic-logo.png" width={36} height={36} alt="IIC" />
        <span className="font-semibold text-blue-900">IIC CU</span>
      </div>

      <button onClick={closeAll} className="text-2xl font-bold text-slate-700">
        ×
      </button>
    </div>

    {/* Menu */}
    <div className="flex-1 overflow-y-auto divide-y">

      <Link className="block px-5 py-4 font-medium hover:bg-slate-100" href="/" onClick={() => handleNavClick("/")}>Home</Link>
     
      <Link className="block px-5 py-4 font-medium hover:bg-slate-100" href="/main/about" onClick={() => handleNavClick("/main/about")}>About Us</Link>

      {/* Council */}
      <div>
        <button
          onClick={() => setCouncilOpen(!councilOpen)}
          className="w-full flex justify-between items-center px-5 py-4 font-medium hover:bg-slate-100"
        >
          Council
          <span>{councilOpen ? "▲" : "▼"}</span>
        </button>

        {councilOpen && (
          <div className="bg-slate-50">
            <Link onClick={() => handleNavClick("/main/council/iic-structure")} href="/main/council/iic-structure" className="block px-10 py-3 text-sm hover:bg-slate-200">
              IIC Structure
            </Link>
            <Link onClick={() => handleNavClick("/main/council/student-coordinators")} href="/main/council/student-coordinators" className="block px-10 py-3 text-sm hover:bg-slate-200">
              Student Coordinators
            </Link>
          </div>
        )}
      </div>

      {/* Events */}
      <div>
        <button
          onClick={() => setEventsOpen(!eventsOpen)}
          className="w-full flex justify-between items-center px-5 py-4 font-medium hover:bg-slate-100"
        >
          Events
          <span>{eventsOpen ? "▲" : "▼"}</span>
        </button>

        {eventsOpen && (
          <div className="bg-slate-50">
            <Link onClick={() => handleNavClick("/main/events/upcoming")} href="/main/events/upcoming" className="block px-10 py-3 text-sm hover:bg-slate-200">
              Upcoming Events
            </Link>
            <Link onClick={() => handleNavClick("/main/events/past")} href="/main/events/past" className="block px-10 py-3 text-sm hover:bg-slate-200">
              Past Events
            </Link>
          </div>
        )}
      </div>

      {/* Innovation */}
      <div>
        <button
          onClick={() => setInnovationOpen(!innovationOpen)}
          className="w-full flex justify-between items-center px-5 py-4 font-medium hover:bg-slate-100"
        >
          Innovation
          <span>{innovationOpen ? "▲" : "▼"}</span>
        </button>

        {innovationOpen && (
          <div className="bg-slate-50">
            <Link onClick={() => handleNavClick("/main/innovation/startups")} href="/main/innovation/startups" className="block px-10 py-3 text-sm hover:bg-slate-200">
              Startups
            </Link>
            <Link onClick={() => handleNavClick("/main/innovation/industry")} href="/main/innovation/industry" className="block px-10 py-3 text-sm hover:bg-slate-200">
              Industry
            </Link>
          </div>
        )}
      </div>

      <Link onClick={() => handleNavClick("/main/collaborations")} className="block px-5 py-4 font-medium hover:bg-slate-100" href="/main/collaborations">Collaborations</Link>
      <Link onClick={() => handleNavClick("/main/innovation-conclave")} className="block px-5 py-4 font-medium hover:bg-slate-100" href="/main/innovation-conclave">Innovation Conclave</Link>
      <Link onClick={() => handleNavClick("/main/announcement")} className="block px-5 py-4 font-medium hover:bg-slate-100" href="/main/announcement">Announcements</Link>
      <Link onClick={() => handleNavClick("/main/gallery")} className="block px-5 py-4 font-medium hover:bg-slate-100" href="/main/gallery">Gallery</Link>
      <Link onClick={() => handleNavClick("/main/contact")} className="block px-5 py-4 font-medium hover:bg-slate-100" href="/main/contact">Contact</Link>
    </div>

    {/* Login */}
    <div className="p-4 border-t">
      <Link
        onClick={() => handleNavClick("/auth/login")}
        href="/auth/login"
        className="flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg"
      >
        <LogIn size={18} /> Login
      </Link>
    </div>

  </div>
)}
    </nav>
    </>
  );
}
