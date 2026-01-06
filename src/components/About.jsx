import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import cup from "../assets/cup.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      leftRef.current,
      { opacity: 0, x: -60 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: leftRef.current,
          start: "top 80%",
        },
      }
    );

    gsap.fromTo(
      rightRef.current,
      { opacity: 0, x: 60 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: rightRef.current,
          start: "top 80%",
        },
      }
    );

    // Button hover glow (same energy as Hero)
    const btn = gsap.to(buttonRef.current, {
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(245, 158, 11, 0.45)",
      paused: true,
    });

    buttonRef.current.addEventListener("mouseenter", () => btn.play());
    buttonRef.current.addEventListener("mouseleave", () => btn.reverse());
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 px-6 md:px-12 bg-[#3E2723] overflow-hidden"
    >
      {/* Gradient overlay (matches Hero) */}
      <div className="absolute inset-0 bg-linear-to-b from-[#3E2723] via-[#6D4C41]/80 to-[#3E2723]"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT IMAGE CARD */}
        <div ref={leftRef} className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img
              src={cup}
              alt="About Coffee"
              className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Floating accent */}
          <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-amber-400/20 rounded-full blur-xl"></div>
        </div>

        {/* RIGHT CONTENT */}
        <div ref={rightRef} className="text-white space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Crafted With <span className="text-amber-300">Passion</span>
            <br /> Served With <span className="text-amber-300">Love</span>
          </h2>

          <p className="text-lg text-gray-200 leading-relaxed max-w-xl">
            We believe coffee is an experience, not just a drink. Every bean is
            carefully sourced, roasted with precision, and brewed to awaken
            your senses.
          </p>

          <p className="text-lg text-gray-300 leading-relaxed max-w-xl">
            From bold espressos to smooth blends, our mission is to deliver
            unforgettable flavor in every cup.
          </p>

          <button
            ref={buttonRef}
            className="inline-block bg-green-500 hover:bg-green-600 text-white px-10 py-4 rounded-full font-semibold shadow-xl transition-all duration-300"
          >
            Discover Our Story
          </button>
        </div>
      </div>
    </section>
  );
}
