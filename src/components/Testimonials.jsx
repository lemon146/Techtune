import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import line from "../assets/icons/line.png";
import { TestimonialsItems } from "../constants/index";

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const h2Ref = useRef(null);
  const itemsRef = useRef([]); // for each testimonial card
  const imgRefs = useRef([]); // for images
  const pRefs = useRef([]); // for paragraph text

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate section heading
      gsap.from(h2Ref.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: h2Ref.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
      });

      // Animate each testimonial card
      itemsRef.current.forEach((el, i) => {
        gsap.from(el, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play reverse play reverse",
          },
        });

        // Animate image inside the card
        if (imgRefs.current[i]) {
          gsap.from(imgRefs.current[i], {
            y: -20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: imgRefs.current[i],
              start: "top 80%",
              toggleActions: "play reverse play reverse",
            },
          });
        }

        // Animate paragraph text
        if (pRefs.current[i]) {
          gsap.from(pRefs.current[i], {
            y: 20,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pRefs.current[i],
              start: "top 80%",
              toggleActions: "play reverse play reverse",
            },
          });
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="p-10 lg:p-20 font-inter bg-dark text-white">
      <h2 ref={h2Ref} className="text-heading">
        What Our students say?
      </h2>
      <img src={line} alt="line" className="w-[150px]" />

      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 items-center w-full mt-10">
        {TestimonialsItems.map((item, index) => (
          <div
            key={index}
            ref={(el) => (itemsRef.current[index] = el)}
            className="flex flex-col items-center sm:items-center md:items-start"
          >
            <img
              ref={(el) => (imgRefs.current[index] = el)}
              src={item.img}
              alt={item.img}
              className="mb-4"
            />
            <h2 className="font-bold">{item.name}</h2>
            <p
              ref={(el) => (pRefs.current[index] = el)}
              className="font-thin mt-1"
            >
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
