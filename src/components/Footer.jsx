import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Facebook, Instagram, Twitter } from "lucide-react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const logoRef = useRef(null);
  const socialsRef = useRef([]);
  const linksRef = useRef([]);
  const contactRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation
      gsap.from(logoRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: logoRef.current,
          start: "top 90%",
          toggleActions: "play reverse play reverse",
        },
      });

      // Social icons staggered
      socialsRef.current.forEach((el, i) => {
        gsap.from(el, {
          y: 30,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            toggleActions: "play reverse play reverse",
          },
        });
      });

      // Quick Links staggered
      linksRef.current.forEach((el, i) => {
        gsap.from(el, {
          x: 50,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            toggleActions: "play reverse play reverse",
          },
        });
      });

      // Contact info staggered from bottom
      contactRef.current.forEach((el, i) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            toggleActions: "play reverse play reverse",
          },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="p-10 md:p-20 bg-black font-alegreya text-white">
      <div className="grid gap-10 sm:gap-14 md:grid-cols-3 w-full">
        {/* Logo + Socials */}
        <div className="list flex flex-col items-center md:items-start text-center md:text-left">
          <a href="#" ref={logoRef}>
            <h2 className="text-2xl font-bold mb-4">
              Tech<span className="text-red-light">Tune</span>
            </h2>
          </a>

          <ul className="flex gap-5 items-center justify-center md:justify-start">
            {[Facebook, Instagram, Twitter].map((Icon, i) => (
              <li
                key={i}
                ref={(el) => (socialsRef.current[i] = el)}
                className="text-white hover:text-red-light transition"
              >
                <a href="#">
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div className="list flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <h2 className="text-xl md:text-2xl font-bold text-red-light">
            Quick Links
          </h2>
          {["Blog", "Privacy Policy"].map((link, i) => (
            <a
              key={i}
              href="#"
              ref={(el) => (linksRef.current[i] = el)}
              className="hover-red-light"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Contact */}
        <div className="list flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <h2 className="text-xl md:text-2xl font-bold text-red-light">
            Contact Us
          </h2>
          {["contact@gmail.com", "+1999999999999"].map((item, i) => (
            <p key={i} ref={(el) => (contactRef.current[i] = el)}>
              {item}
            </p>
          ))}
        </div>
      </div>

      <p className="sm:text-center mt-3 md:text-start text-sm">
        This website is designed by GTCoding Ⓒ 2022
      </p>
    </section>
  );
};

export default Footer;
