import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Linkedin,
  Twitter
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 pt-12">
      <div className="max-w-7xl mx-auto px-6 grid gap-10 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-3">IIC CU</h3>
          <p className="leading-relaxed">
            Innovation & Incubation Centre,<br />
            University of Calcutta
          </p>

          {/* Social */}
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-white transition"><Facebook /></a>
            <a href="#" className="hover:text-white transition"><Linkedin /></a>
            <a href="#" className="hover:text-white transition"><Twitter /></a>
          </div>
        </div>

        {/* Quick Links (Synced with Navbar) */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/main/about" className="hover:text-white transition">About Us</a></li>
            <li><a href="/main/council/executive" className="hover:text-white transition">Council</a></li>
            <li><a href="/main/events/upcoming" className="hover:text-white transition">Events</a></li>
            <li><a href="/main/collaborations" className="hover:text-white transition">Collaborations</a></li>
            <li><a href="/main/innovation/startups" className="hover:text-white transition">Innovation</a></li>
            <li><a href="/main/announcement" className="hover:text-white transition">Announcements</a></li>
            <li><a href="/main/gallery" className="hover:text-white transition">Gallery</a></li>
            <li><a href="/main/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>

          <div className="space-y-3">
            <p className="flex items-center gap-2">
              <Mail size={18} /> iic@caluniv.ac.in
            </p>
            <p className="flex items-center gap-2">
              <Phone size={18} /> +91 98765 43210
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={18} /> University of Calcutta, Kolkata
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-800 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} IIC CU. All rights reserved.
      </div>
    </footer>
  );
}
