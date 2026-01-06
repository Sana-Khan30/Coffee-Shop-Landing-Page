import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 80 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      }
    );
  }, []);

  return (
    <section
      id="order"
      ref={sectionRef}
      className="relative py-28 px-6 md:px-12 bg-[#2a1b17]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3E2723]/70 via-[#2a1b17] to-black/90" />

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT INFO */}
        <div className="text-white space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold">
            Let’s Talk <span className="text-amber-300">Coffee</span>
          </h2>

          <p className="text-white/70 max-w-md text-lg">
            Have questions, feedback, or want to collaborate with us?
            We’d love to hear from you.
          </p>

          <div className="space-y-4 text-white/80">
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-amber-400 text-xl" />
              <span>hello@coffeeshop.com</span>
            </div>
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-amber-400 text-xl" />
              <span>+92 300 1234567</span>
            </div>
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-amber-400 text-xl" />
              <span>Lahore, Pakistan</span>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div
          ref={cardRef}
          className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-8 md:p-10 shadow-2xl"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Send us a message
          </h3>

          <form className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-4 rounded-xl bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-amber-400 transition"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-4 rounded-xl bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-amber-400 transition"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-4 rounded-xl bg-white/10 text-white placeholder-white/60 border border-white/20 focus:outline-none focus:border-amber-400 transition resize-none"
            />

            <button
              type="submit"
              className="w-full bg-amber-400 hover:bg-amber-500 text-[#3E2723] py-4 rounded-xl font-semibold shadow-xl transition hover:shadow-amber-400/40"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
