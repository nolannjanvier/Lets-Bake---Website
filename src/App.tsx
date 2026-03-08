import "./index.css";
import Navbar from "./components/sections/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Menu from "./components/sections/Menu";
import Testimonials from "./components/sections/Testimonials";
import Gallery from "./components/sections/Gallery";
import Location from "./components/sections/Location";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-warmwhite antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
