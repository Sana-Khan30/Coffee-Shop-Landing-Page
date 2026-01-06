import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Order from "./components/Order";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import './App.css';
export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="bg-[#F5F3F1] dark:bg-[#1C1C1C] text-[#2C2C2C] dark:text-[#F5E9E1] min-h-screen">
        <Navbar dark={dark} setDark={setDark} />
        <Hero />
        <About />
        <Features />
        <Order />
        <Footer />
      </div>
    </div>
  );
}
