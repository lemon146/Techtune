import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navLinks } from "../constants/index";

const Navbar = () => {
  const [mobileMenue, setMobileMenue] = useState(false);

  return (
    <div className="fixed inset-x-0 top-3  z-50">
      <div className="flex items-center justify-between max-w-7xl px-10 py-5 mx-10 backdrop-blur-xl z-50 bg-black/50 text-white ">
        <div className="logo">
          <a href="#">
            <h2 className="text-2xl font-bold">
              Tech<span className="text-red">Tune</span>
            </h2>
          </a>
        </div>

        <ul className="hidden md:flex gap-8 text-lg font-medium font-inter">
          {navLinks.map((item, index) => (
            <li key={index}>
              <a href={item.href} className="hover-red-light">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="md:hidden sm:flex flex-col justify-end">
          <button
            className="cursor-pointer z-50 relative transform transition-all duration-300 ease-out"
            onClick={() => setMobileMenue(!mobileMenue)}
          >
            {mobileMenue ? (
              <X className="text-red-light hover-red-light w-6 h-6" />
            ) : (
              <Menu className="text-red-light hover-red-light w-6 h-6" />
            )}
          </button>
        </div>
        <div
          className={`
              absolute right-0 mt-2 top-0 w-full h-100 bg-black rounded-lg shadow-lg overflow-hidden
              transform transition-all duration-300 ease-out
              backdrop-blur-sm
              ${mobileMenue ? "scale-100 opacity-100" : "scale-0 opacity-0"}
              origin-top-right
            `}
        >
          <ul className="flex flex-col gap-8 font-medium font-inter p-10 mt-14 text-white">
            {navLinks.map((item, index) => (
              <li key={index}>
                <a href={item.href} className="hover-red-light text-lg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
