import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import banner from "../assets/banner.png";
import line from "../assets/icons/line.png";
gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const cardRef = useRef(null);
  const titleRef = useRef(null);
  const buttonRef = useRef(null);
  const title1 = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero image fade-in
      gsap.from(heroRef.current, {
        opacity: 0,
        scale: 1.1,
        duration: 1.6,
        ease: "power2.out",
      });

      // Card floating up
      gsap.from(cardRef.current, {
        y: 70,
        opacity: 0,
        duration: 1.4,
        delay: 0.3,
        ease: "power3.out",
      });

      // Title smooth reveal
      gsap.from(titleRef.current, {
        y: 30,
        opacity: 0,
        duration: 1.2,
        delay: 0.6,
        ease: "power3.out",
      });

      gsap.from(title1.current, {
        y: 30,
        opacity: 0,
        duration: 1.2,
        delay: 0.7,
      });

      // Button pop animation
      gsap.from(buttonRef.current, {
        scale: 0.6,
        opacity: 0,
        duration: 0.8,
        delay: 1.1,
        ease: "back.out(1.7)",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero relative w-full h-screen overflow-hidden">
      {/* HERO IMAGE */}
      <img
        ref={heroRef}
        src={banner}
        alt="banner"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* GLASS CARD */}
      <div
        ref={cardRef}
        className="
      absolute 
      bottom-0 
      right-3 
      md:right-10 
      lg:right-20
      w-[90%] 
      max-w-[330px]
      md:max-w-[360px]
      lg:max-w-[400px]
      backdrop-blur-xl
      border-4 border-amber-50 border-b-0
      rounded-xl rounded-b-none
      text-white 
      p-5
      mb-4
    "
      >
        <p ref={titleRef} className="font-inter font-bold text-sm">
          Sound Design Masterclass
        </p>

        <img src={line} alt="divider" />

        <p
          ref={title1}
          className="mt-4 font-alegreya font-semibold text-4xl md:text-5xl leading-tight"
        >
          Learn the Art of Sound Design
        </p>

        <button
          ref={buttonRef}
          className="py-2 mt-5 px-8 bg-red rounded-2xl hover-btn hover:text-black"
        >
          Demo Lesson
        </button>
      </div>
    </section>
  );
};

export default Hero;
