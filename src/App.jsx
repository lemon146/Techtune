import Blog from "./components/Blog";
import Hero from "./components/Hero";
import Info from "./components/Info";
import Navbar from "./components/Navbar";
import Topic from "./components/Topic";

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Topic />
      <Info />
      <Blog />
    </div>
  );
};

export default App;
