import line from "../assets/icons/line.png";
import { TestimonialsItems } from "../constants/index";

const Testimonials = () => {
  return (
    <section className="p-10 lg:p-20 font-inter bg-dark text-white">
      <h2 className="text-heading">What Our students say?</h2>
      <img src={line} alt="line" className="w-[150px]" />
      <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 items-center w-full mt-10">
        {TestimonialsItems.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center sm:items-center md:items-start"
          >
            <img src={item.img} alt={item.img} className="mb-4" />
            <h2 className="font-bold">{item.name}</h2>
            <p className="font-thin mt-1">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
