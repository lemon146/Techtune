import banner from "../assets/banner.png";
import line from "../assets/icons/line.png";
const Hero = () => {
  return (
    <section className="hero h-screen w-full relative overflow-hidden bg-contain bg-no-repeat bg-center">
      <img src={banner} alt="banner" className="w-full h-screen" />
      <div
        className="w-full max-w-[330px] 
  h-[326px] 
  border-4 border-amber-50 
  rounded-xl
  rounded-b-none 
  absolute 
  backdrop-blur-xl 
  text-white 
  p-6 
  border-b-0
  right-4 
  

  
  bottom-0
  md:right-20
  lg:max-w-[400px]"
      >
        <p className="font-inter font-bold text-[16px]">
          Sound Design Masterclass
        </p>
        <img src={line} alt="line" />
        <p className="mt-4 font-alegreya font-semibold text-5xl">
          Learn the Art of Sound Design
        </p>
        <button className="py-2 mt-5 px-8 bg-red rounded-2xl hover-btn hover:text-black">
          Demo Lesson
        </button>
      </div>
    </section>
  );
};

export default Hero;
