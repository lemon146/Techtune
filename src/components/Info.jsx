import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import group from "../assets/icons/Group 7.svg";
import student from "../assets/icons/Students.svg";
import video from "../assets/icons/videos.svg";

gsap.registerPlugin(ScrollTrigger);

const Info = () => {
  const img1Ref = useRef(null);
  const img2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(img1Ref.current, {
        x: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: img1Ref.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
      });

      gsap.from(img2Ref.current, {
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: img2Ref.current,
          start: "top 80%",
          toggleActions: "play reverse play reverse",
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="p-20 bg-dark flex items-center justify-center">
      <div className="flex flex-wrap gap-10 justify-between items-center relative p-5 w-5/6">
        <img src={group} alt="" className="absolute top-0 left-0 " />
        <div className="list">
          <img src={student} alt="student.svg" ref={img1Ref} />
        </div>
        <div className="list">
          <img src={video} alt="video.svg" ref={img2Ref} />
        </div>
      </div>
    </section>
  );
};

export default Info;
