import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function FeatureCard({ icon, title }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    // Hover effect for the card
    if (cardRef.current) {
      gsap.set(cardRef.current, { y: 0, scale: 1 });
      cardRef.current.addEventListener('mouseenter', () => {
        gsap.to(cardRef.current, { y: -15, scale: 1.05, duration: 0.3, ease: "power2.out" });
      });
      cardRef.current.addEventListener('mouseleave', () => {
        gsap.to(cardRef.current, { y: 0, scale: 1, duration: 0.3, ease: "power2.out" });
      });

      // Tap effect for the card
      cardRef.current.addEventListener('mousedown', () => {
        gsap.to(cardRef.current, { scale: 0.95, duration: 0.1 });
      });
      cardRef.current.addEventListener('mouseup', () => {
        gsap.to(cardRef.current, { scale: 1.05, duration: 0.3, ease: "power2.out" });
      });
    }

    // Hover effect for the image
    if (imgRef.current) {
      gsap.set(imgRef.current, { rotation: 0 });
      imgRef.current.addEventListener('mouseenter', () => {
        gsap.to(imgRef.current, { rotation: 10, duration: 0.3, ease: "power2.out" });
      });
      imgRef.current.addEventListener('mouseleave', () => {
        gsap.to(imgRef.current, { rotation: 0, duration: 0.3, ease: "power2.out" });
      });
    }
  }, []);

  return (
    <div
      ref={cardRef}
      className="bg-[#F5F5DC] dark:bg-[#2c201c] rounded-xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <img
        ref={imgRef}
        src={icon}
        alt={title}
        className="w-16 h-16 mx-auto mb-6"
      />
      <h3 className="font-semibold text-xl mb-3 text-brown-800">{title}</h3>
      <p className="text-brown-700 dark:text-amber-200 leading-relaxed">
        Crafted with care for coffee lovers everywhere.
      </p>
    </div>
  );
}
