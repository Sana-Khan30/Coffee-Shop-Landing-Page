import { useState, useEffect, useRef } from "react";
import { FaBars, FaTimes, FaSearch } from "react-icons/fa";
import { gsap } from "gsap";
import logo from "../assets/coffeeIcon.png";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Features", id: "features" },
  { name: "Order", id: "order" },
  { name: "Contact", id: "contact" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const overlayRef = useRef(null);

  const handleNavClick = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  useEffect(() => {
    if (open) {
      gsap.set(overlayRef.current, { display: "block" });
      gsap.to(overlayRef.current, { opacity: 1, duration: 0.3 });

      gsap.fromTo(
        mobileMenuRef.current,
        { x: "100%" },
        { x: 0, duration: 0.5, ease: "power3.out" }
      );
    } else {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => gsap.set(overlayRef.current, { display: "none" }),
      });

      gsap.to(mobileMenuRef.current, {
        x: "100%",
        duration: 0.4,
        ease: "power3.in",
      });
    }
  }, [open]);

  return (
    <>
      <nav
        ref={navRef}
        className="sticky top-0 z-50 bg-[#3E2723]/95 backdrop-blur-md px-6 md:px-12 py-4 flex justify-between items-center border-b border-white/10"
      >
        {/* LOGO */}
        <div className="flex items-center gap-3 cursor-pointer">
          <img src={logo} className="w-10 h-10 rounded-full" />
          <span className="text-white font-semibold text-xl tracking-wide">
            Coffee
          </span>
        </div>

        {/* DESKTOP MENU */}
        <ul className="hidden md:flex gap-10 text-sm">
          {navItems.map((item) => (
            <li
              key={item.name}
              onClick={() => handleNavClick(item.id)}
              className="relative text-white/80 cursor-pointer transition-all duration-300 hover:text-amber-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-amber-400 after:transition-all hover:after:w-full"
            >
              {item.name}
            </li>
          ))}
        </ul>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <input
              className="bg-white/10 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="Search"
            />
            <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60" />
          </div>

          <button
            onClick={() => setOpen(true)}
            className="md:hidden text-white text-xl"
          >
            <FaBars />
          </button>
        </div>
      </nav>

      {/* OVERLAY */}
      <div
        ref={overlayRef}
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-black/60 z-40 hidden"
      />

      {/* MOBILE MENU */}
      <div
        ref={mobileMenuRef}
        className="fixed top-0 right-0 w-80 h-full bg-[#241a17] z-50 p-8"
        style={{ transform: "translateX(100%)" }}
      >
        <div className="flex justify-between items-center mb-12">
          <span className="text-xl text-white font-semibold">Menu</span>
          <button onClick={() => setOpen(false)} className="text-white text-xl">
            <FaTimes />
          </button>
        </div>

        <ul className="flex flex-col gap-8 text-lg">
          {navItems.map((item) => (
            <li
              key={item.name}
              onClick={() => handleNavClick(item.id)}
              className="text-white/80 hover:text-amber-300 transition-colors"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
