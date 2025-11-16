import Blog from "./components/Blog";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Info from "./components/Info";
import Navbar from "./components/Navbar";
import Testimonials from "./components/Testimonials";
import Topic from "./components/Topic";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Topic />
      <Info />
      <Blog />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default App;
