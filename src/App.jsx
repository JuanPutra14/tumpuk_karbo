import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Product from "./sections/Product";
import Team from "./sections/Team";
import Organization from "./sections/Organization";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Product />
        <Team />
        <Organization />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
