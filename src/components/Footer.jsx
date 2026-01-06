import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      footerRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      }
    );
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative bg-[#1b120f] text-white pt-24 pb-10 px-6 md:px-12"
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        {/* BRAND */}
        <div className="space-y-4">
          <h3 className="text-2xl font-extrabold tracking-wide">
            Coffee<span className="text-amber-400">House</span>
          </h3>
          <p className="text-white/60 leading-relaxed">
            Brewing premium coffee experiences with passion, quality,
            and a love for every perfect cup.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-white/70">
            {["Home", "Menu", "About", "Contact"].map((link) => (
              <li
                key={link}
                className="hover:text-amber-400 transition cursor-pointer"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* HOURS */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Opening Hours</h4>
          <ul className="space-y-2 text-white/70">
            <li>Mon – Fri: 8am – 10pm</li>
            <li>Saturday: 9am – 11pm</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>
          <div className="flex gap-4">
            {[FaInstagram, FaFacebookF, FaTwitter].map((Icon, i) => (
              <div
                key={i}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-amber-400 hover:text-[#3E2723] transition cursor-pointer"
              >
                <Icon />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="mt-16 border-t border-white/10 pt-6 text-center text-white/50 text-sm">
        © {new Date().getFullYear()} CoffeeHouse. All rights reserved.
      </div>
    </footer>
  );
}
