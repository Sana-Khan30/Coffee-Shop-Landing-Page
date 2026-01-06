import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaStar } from "react-icons/fa";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Coffee Enthusiast",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "The best coffee I've ever tasted! The aroma alone is heavenly."
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Morning Ritual Lover",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Starting my day with their coffee has become my favorite ritual."
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    role: "Home Barista",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Their beans are roasted to perfection. Amazing flavor profiles."
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Business Traveler",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 4,
    review: "Consistent quality that keeps me energized during trips."
  },
  {
    id: 5,
    name: "Lisa Park",
    role: "Coffee Blogger",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "A true coffee lover’s paradise. Attention to detail is impressive."
  },
  {
    id: 6,
    name: "James Wilson",
    role: "Weekend Regular",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    review: "Perfect atmosphere for weekend relaxation. Love it!"
  }
];

export default function Testimonials() {
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 60 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
      }
    );

    cardsRef.current.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        }
      );

      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -10,
          boxShadow: "0 20px 40px rgba(251,191,36,0.25)",
          duration: 0.3,
        });
      });

      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          duration: 0.3,
        });
      });
    });
  }, []);

  return (
    <section className="relative py-28 px-6 md:px-12 bg-[#3E2723]">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-[#3E2723] via-[#6D4C41]/70 to-[#3E2723]"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Loved by <span className="text-amber-300">Coffee Lovers</span>
          </h2>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Real stories from people who made coffee a lifestyle.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              ref={(el) => (cardsRef.current[i] = el)}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl transition-all"
            >
              <div className="flex items-center mb-5">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-amber-300"
                />
                <div className="ml-4">
                  <h3 className="text-white font-semibold">{t.name}</h3>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>

              <div className="flex mb-4">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FaStar
                    key={idx}
                    className={`text-sm ${
                      idx < t.rating ? "text-amber-400" : "text-gray-600"
                    }`}
                  />
                ))}
              </div>

              <p className="text-gray-300 italic leading-relaxed">
                “{t.review}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
