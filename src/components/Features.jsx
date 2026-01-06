import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Popular coffee data
const coffees = [
  {
    name: "Espresso",
    description: "A strong, rich shot of pure coffee flavor.",
    image: "https://plus.unsplash.com/premium_photo-1663013409007-c3d30371d269?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGVzcHJlc3NvfGVufDB8fDB8fHww",
    link: "https://www.thespruceeats.com/espresso-recipe-765304"
  },
  {
    name: "Latte",
    description: "Smooth espresso with steamed milk and foam.",
    image: "https://images.unsplash.com/photo-1593443320739-77f74939d0da?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGF0dGV8ZW58MHx8MHx8fDA%3D",
    link: "https://www.thespruceeats.com/latte-recipe-765305"
  },
  {
    name: "Cappuccino",
    description: "Espresso with equal parts steamed milk and foam.",
    image: "https://plus.unsplash.com/premium_photo-1675676357543-dd2845de6947?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGNhcHB1Y2Npbm98ZW58MHx8MHx8fDA%3D",
    link: "https://www.thespruceeats.com/cappuccino-recipe-765306"
  },
  {
    name: "Americano",
    description: "Espresso diluted with hot water for a lighter taste.",
    image: "https://images.unsplash.com/photo-1593231269103-6667d6905882?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGFtZXJpY2Fub3xlbnwwfHwwfHx8MA%3D%3D",
    link: "https://www.thespruceeats.com/americano-recipe-765307"
  },
  {
    name: "Flat White",
    description: "Smooth espresso with velvety microfoam milk.",
    image: "https://images.unsplash.com/photo-1606168347355-65624f8342e8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZsYXQlMjB3aGl0ZXxlbnwwfHwwfHx8MA%3D%3D",
    link: "https://www.thespruceeats.com/flat-white-recipe-765308"
  },
  {
    name: "Mocha",
    description: "Chocolate-infused espresso with steamed milk.",
    image: "https://images.unsplash.com/photo-1619286310410-a95de97b0aec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vY2hhfGVufDB8fDB8fHww"
  }
];

export default function PopularCoffee() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    // Animate section title
    gsap.fromTo(titleRef.current, { opacity: 0, y: 50 }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse"
      }
    });

    // Animate cards staggered + hover scale
    cardsRef.current.forEach((card, i) => {
      if (!card) return;

      gsap.fromTo(card, { opacity: 0, y: 50 }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: i * 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      });

      // Hover effect with GSAP
      const hoverAnim = gsap.to(card, { scale: 1.05, boxShadow: "0 15px 35px rgba(0,0,0,0.25)", paused: true });
      card.addEventListener('mouseenter', () => hoverAnim.play());
      card.addEventListener('mouseleave', () => hoverAnim.reverse());
    });
  }, []);

  return (
    <section id="features" ref={sectionRef} className="bg-[#3E2723] py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-300 mb-4">
            Popular Coffees
          </h2>
          <p className="text-gray-200 max-w-2xl mx-auto">
            Discover the coffees people love the most. Click on any card to see recipes or inspirations.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {coffees.map((coffee, i) => (
            <a
              key={coffee.name}
              href={coffee.link}
              target="_blank"
              rel="noopener noreferrer"
              ref={(el) => cardsRef.current[i] = el}
              className="block bg-[#2A1B17] rounded-2xl overflow-hidden shadow-lg border border-amber-400/20 transition-transform duration-300"
            >
              <img
                src={coffee.image}
                alt={coffee.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-amber-300 mb-2">
                  {coffee.name}
                </h3>
                <p className="text-gray-200">{coffee.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
