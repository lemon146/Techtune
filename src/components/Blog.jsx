import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import line from "../assets/icons/line.png";
import { blogItems } from "../constants/index";

gsap.registerPlugin(ScrollTrigger);

const Blog = () => {
  const blogitemRef = useRef([]);
  const h2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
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
      blogitemRef.current.forEach((el) => {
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
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="p-10 md:p-20 bg-red-light text-white">
      <div className="ml-0 md:ml-30">
        <h2 className="text-heading mt-5" ref={h2Ref}>
          Latest Posts
        </h2>
        <img src={line} alt="line" className="w-[150px] bg-black-700 mb-7" />
      </div>

      <div className="flex flex-wrap gap-5 w-full justify-center items-center font-alegreya">
        {blogItems.map((item, index) => (
          <div
            key={index}
            ref={(el) => (blogitemRef.current[index] = el)}
            className="rounded-2xl relative bg-white text-black"
          >
            <img
              src={item.img}
              alt={item.img}
              className="rounded-2xl h-[159px] w-[314px]"
            />
            <p className="font-alegreya font-medium py-7 text-center">
              {item.label}
            </p>
            <button className="absolute top-3 right-3 rounded-2xl font-semibold text-sm bg-white py-2 px-4 hover-btn transition cursor-pointer">
              {item.text}
            </button>
          </div>
        ))}
      </div>

      <div className="w-full flex items-end justify-end">
        <button className="py-2 font-alegreya px-10 bg-white text-black rounded-2xl hover-btn mt-7">
          All Posts
        </button>
      </div>
    </section>
  );
};

export default Blog;
