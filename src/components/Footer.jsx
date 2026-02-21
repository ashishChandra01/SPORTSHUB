import React, { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaRegCopyright,
} from "react-icons/fa";
import { SiLinkedin } from "react-icons/si";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      console.log("Subscribed:", email);
      setEmail("");
      alert("Thank you for subscribing!");
    }
  };

  const sportsCategories = [
    "Cricket",
    "Football",
    "Basketball",
    "Badminton",
    "Table Tennis",
    "Hockey",
    "Volleyball",
    "Baseball",
    "Boxing",
    "Swimming",
  ];

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ];

  const supportLinks = [
    { label: "Help Center", href: "/help" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
  ];

  const contactInfo = [
    {
      icon: <FaPhoneAlt />,
      text: "+91-9852-380-932",
      href: "tel:+919852380932",
    },
    {
      icon: <FaEnvelope />,
      text: "Sinhasportshub@gmail.com",
      href: "mailto:Sinhasportshub@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      text: "Darbhanga, Bihar, India",
      href: "https://maps.google.com",
    },
  ];

  const socialMedia = [
    { icon: <FaFacebookF />, href: "#", bg: "bg-[#1877F2]" },
    { icon: <FaTwitter />, href: "#", bg: "bg-[#1DA1F2]" },
    { icon: <FaYoutube />, href: "#", bg: "bg-[#FF0000]" },
    { icon: <SiLinkedin />, href: "#", bg: "bg-[#0077B5]" },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white">
      {/* TOP CATEGORIES */}
      <div className="bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5">
          {/* Mobile: Horizontal scroll */}
          <div className="flex gap-3 overflow-x-auto scrollbar-hide justify-start sm:justify-center">
            {sportsCategories.map((sport, index) => (
              <a
                key={index}
                href={`/category/${sport.toLowerCase()}`}
                className="whitespace-nowrap text-sm font-semibold px-4 py-2 rounded-full bg-white/10 border border-white/20 hover:bg-violet-600 hover:-translate-y-[2px] hover:shadow-lg hover:shadow-violet-500/20 transition"
              >
                {sport}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* BRAND */}
          <div>
            <div className="flex items-baseline gap-1 text-3xl font-extrabold">
              <span className="text-violet-500 drop-shadow-sm">SPORTS</span>
              <span className="text-gray-300 font-bold">HUB</span>
            </div>

            <p className="mt-4 text-sm text-gray-300 leading-relaxed max-w-sm">
              Your trusted partner in sports excellence. We provide premium
              quality sports equipment and gear for athletes of all levels
              across India.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialMedia.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label="Follow us"
                  className={`${social.bg} w-10 h-10 rounded-full flex items-center justify-center text-white hover:scale-110 hover:-translate-y-[2px] transition shadow-md`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white font-bold text-lg tracking-wide uppercase relative pb-2">
              Quick Links
              <span className="absolute left-0 bottom-0 w-12 h-[3px] bg-white rounded-full"></span>
            </h3>

            <div className="mt-5 space-y-3">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center gap-2 text-sm text-white/90 hover:text-violet-400 transition"
                >
                  <FaArrowRight className="text-xs text-white/80" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="text-white font-bold text-lg tracking-wide uppercase relative pb-2">
              Support
              <span className="absolute left-0 bottom-0 w-12 h-[3px] bg-white rounded-full"></span>
            </h3>

            <div className="mt-5 space-y-3">
              {supportLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center gap-2 text-sm text-white/90 hover:text-violet-400 transition"
                >
                  <FaArrowRight className="text-xs text-white/80" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 className="text-white font-bold text-lg tracking-wide uppercase relative pb-2">
              Contact Info
              <span className="absolute left-0 bottom-0 w-12 h-[3px] bg-white rounded-full"></span>
            </h3>

            <div className="mt-5 space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-start gap-3 text-sm text-white/90 hover:text-violet-400 transition"
                >
                  <span className="text-violet-500 text-lg mt-[2px]">
                    {info.icon}
                  </span>
                  <span className="leading-snug">{info.text}</span>
                </a>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+919852380932"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-sm bg-gradient-to-r from-violet-600 to-purple-700 hover:opacity-95 transition shadow-md"
              >
                <FaPhoneAlt />
                Call
              </a>

              <a
                href="https://wa.me/919852380932"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold text-sm bg-gradient-to-r from-green-500 to-emerald-600 hover:opacity-95 transition shadow-md"
              >
                <FaWhatsapp />
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* NEWSLETTER (Optional) */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 md:p-8">
          <div className="text-center">
            <h3 className="text-xl font-extrabold text-white">
              Subscribe to our Newsletter
            </h3>
            <p className="mt-2 text-sm text-gray-300">
              Get exclusive offers, updates, and latest sports deals.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-xl px-4 py-3 bg-white/10 border border-violet-500/30 text-white placeholder:text-gray-400 outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition"
                required
              />

              <button
                type="submit"
                className="rounded-xl px-6 py-3 font-bold bg-gradient-to-r from-violet-600 to-purple-700 hover:opacity-95 transition shadow-md"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-black/40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-gray-300">
            <FaRegCopyright className="text-xs" />
            <span>2026 SPORTS HUB. All Rights Reserved.</span>
          </div>

          <div className="mt-2 text-sm text-gray-400">
            Design & Developed by{" "}
            <a
              href="https://infoera.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-400 font-semibold hover:underline"
            >
              Info Era Software Services Pvt. Ltd.
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
