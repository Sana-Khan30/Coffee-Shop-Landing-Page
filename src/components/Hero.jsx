import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import heroImg from "../assets/glass coffee.jpg";
import heroBackgroundImg from "../assets/menu.jpg";
import coffeeImg from "../assets/menu.jpg";
import machineImg from "../assets/menu.jpg";

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const heroRef = useRef(null);
  const textContainerRef = useRef(null);
  const headingSpansRef = useRef([]);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);

  const carouselImages = [heroBackgroundImg, coffeeImg, machineImg];

  useEffect(() => {
    if (!textContainerRef.current || !headingSpansRef.current || !paragraphRef.current || !buttonRef.current || !imageContainerRef.current || !imageRef.current) return;

    const tl = gsap.timeline();

    // Text container entrance
    tl.fromTo(textContainerRef.current, { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" });

    // Heading spans stagger
    tl.fromTo(headingSpansRef.current, { opacity: 0, y: 30 }, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.2, ease: "power2.out"
    }, "-=0.4");

    // Paragraph entrance
    tl.fromTo(paragraphRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.2");

    // Button entrance
    tl.fromTo(buttonRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, "-=0.2");

    // Image entrance
    tl.fromTo(imageContainerRef.current, { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }, "-=0.6");

    // Hover effects
    const buttonHover = gsap.to(buttonRef.current, {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(245, 158, 11, 0.4)",
      paused: true
    });
    buttonRef.current.addEventListener('mouseenter', () => buttonHover.play());
    buttonRef.current.addEventListener('mouseleave', () => buttonHover.reverse());

    const imageHover = gsap.to(imageRef.current, { scale: 1.05, rotation: 3, paused: true });
    imageRef.current.addEventListener('mouseenter', () => imageHover.play());
    imageRef.current.addEventListener('mouseleave', () => imageHover.reverse());

  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % carouselImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${carouselImages[currentImage]})` }}
    >
      <div className="absolute inset-0 bg-linear-to-b from-[#3E2723]/80 via-[#6D4C41]/60 to-[#D7A86E]/20"></div>
      <div className="relative z-10 grid md:grid-cols-2 items-center w-full max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div ref={textContainerRef} className="text-white">
          <h1 className="heading mb-6">
            <span
              ref={(el) => headingSpansRef.current[0] = el}
              className="block"
            >
              Premium Coffee
            </span>
            <span
              ref={(el) => headingSpansRef.current[1] = el}
              className="block"
            >
              Brewed to <span className="text-amber-300">Perfection</span>
            </span>
            <span
              ref={(el) => headingSpansRef.current[2] = el}
              className="block"
            >
              Every <span className="text-amber-300">Cup</span>
            </span>
          </h1>

          <p
            ref={paragraphRef}
            className="text mb-8 max-w-md text-lg text-gray-100"
          >
            Experience the finest coffee beans, expertly roasted and brewed for an unforgettable taste journey.
          </p>

          <button
            ref={buttonRef}
            className="btn border-amber-100 border-2 text-amber-800 text-amber-500 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all duration-100"
          >
            Order Now
          </button>
        </div>

        <div
          ref={imageContainerRef}
          className="flex justify-center md:margin-auto"
        >
          <img
            ref={imageRef}
            src={heroImg}
            alt="Coffee Cup"
            className="cups rounded-2xl shadow-2xl transition-transform duration-300 border-4 border-white/20"
          />
        </div>
      </div>
    </section>
  );
}
