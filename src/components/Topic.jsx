import { Dot } from "lucide-react";
import { useState } from "react";
import Group from "../assets/icons/Group_2.svg";
import line from "../assets/icons/line.png";
import { topics, topicsImg } from "../constants/index";

const Topic = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section className="p-20 bg-black text-white relative">
      <h2 className="text-heading mt-5">What will you learn?</h2>

      <img src={line} alt="line" className="w-[150px]" />

      <div className="flex flex-col lg:flex-row items-start mt-10 w-full gap-10">
        <div className="flex flex-col justify-center items-start gap-4 w-full md:w-1/2">
          {topics.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              className="flex items-center gap-2 cursor-pointer group "
            >
              <Dot className="text-red size-13" />
              <p className="transition text-base md:text-2xl text-gray-300 hover:text-red-600 ">
                {item}
              </p>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE — IMAGES */}
        <div className="relative w-full  flex justify-center items-center p-5">
          <img
            src={topicsImg[activeIndex]}
            alt="active topic"
            className="
        hidden lg:block
        w-full max-w-full
        h-auto
        object-contain 
        transition-opacity duration-300
      "
          />

          <img
            src={Group}
            alt="group icon"
            className="
        w-20 md:w-28 lg:w-36 h-auto

        absolute
        bottom-4 right-4
        md:bottom-4 md:right-0
        lg:bottom-0 lg:right-0
      "
          />
        </div>
      </div>
    </section>
  );
};

export default Topic;
