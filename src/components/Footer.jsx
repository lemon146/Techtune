import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <section className="p-10 md:p-20 bg-black font-alegreya text-white">
      <div className="grid gap-10 sm:gap-14 md:grid-cols-3 w-full">
        {/* Logo + Socials */}
        <div className="list flex flex-col items-center md:items-start text-center md:text-left">
          <a href="#">
            <h2 className="text-2xl font-bold mb-4">
              Tech<span className="text-red-light">Tune</span>
            </h2>
          </a>

          <ul className="flex gap-5 items-center justify-center md:justify-start">
            <li>
              <a href="#" className="text-blue-600">
                <Facebook />
              </a>
            </li>
            <li>
              <a href="#" className="text-pink-600">
                <Instagram />
              </a>
            </li>
            <li>
              <a href="#" className="text-sky-500">
                <Twitter />
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="list flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <h2 className="text-xl md:text-2xl  font-bold text-red-light ">
            Quick Links
          </h2>

          <a href="#" className="hover-red-light">
            Blog
          </a>
          <a href="#" className=" hover-red-light">
            Privacy Policy
          </a>
        </div>

        {/* Contact */}
        <div className="list flex flex-col items-center md:items-start text-center md:text-left gap-1">
          <h2 className="text-xl md:text-2xl font-bold text-red-light ">
            Contact Us
          </h2>
          <p>contact@gmail.com</p>
          <p>+1999999999999</p>
        </div>
      </div>
      <p className="sm:text-center mt-3 md:text-start text-sm">
        This website is designed by GTCoding Ⓒ 2022
      </p>
    </section>
  );
};

export default Footer;
