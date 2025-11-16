import line from "../assets/icons/line.png";
import { blogItems } from "../constants/index";

const Blog = () => {
  return (
    <section className="p-10  md:p-20 bg-red-light text-white">
      <div className=" ml-0 md:ml-30">
        <h2 className="text-heading mt-5 ">Latest Posts</h2>

        <img src={line} alt="line" className="w-[150px] bg-black-700 mb-7" />
      </div>
      <div className="flex flex-wrap gap-5 w-full justify-center items-center font-alegreya">
        {blogItems.map((item, index) => (
          <div key={index} className="rounded-2xl relative bg-white text-black">
            <img
              src={item.img}
              alt={item.img}
              className="rounded-2xl h-[159px] w-[314px]"
            />
            <p className="font-alegreya font-medium py-7  text-center">
              {item.label}
            </p>
            <button className="absolute top-3 right-3 rounded-2xl font-semibold text-sm bg-white py-2 px-4 hover-btn transition cursor-pointer">
              {item.text}
            </button>
          </div>
        ))}
      </div>
      <div className="w-full flex items-end justify-end">
        <button className="py-2 font-alegreya px-10 bg-white text-black rounded-2xl hover-btn mt-7 ">
          {" "}
          All Posts
        </button>
      </div>
    </section>
  );
};

export default Blog;
