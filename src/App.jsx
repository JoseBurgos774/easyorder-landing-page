// src/App.jsx
import React from "react";
import Navbar from "../src/components/Navbar";
import QueSomos from "./components/SeccionHero";
import SeccionCaracteristicas from "./components/SeccionCaracteristicas";
import Footer from "./components/Footer";
import SeccionBeneficios from "./components/SeccionBeneficios";
import SeccionContacto from "./components/SeccionContacto";
import Funcionamiento from "./components/SeccionFuncionamiento";
import EasyOrderCarousel from "./components/SeccionSlogan";
import "./styles/scrollAnimations.css";
import SeccionPrecios from "./components/SeccionPrecios";
import SeccionPreguntasFrecuentes from "./components/FAQ";
import BlogSection from "./components/Blog";

function App() {
  return (
    <>
      <Navbar />
      {/* Sección "QueSomos" */}
      <div className="container-fluid p-0 m-0">
        <QueSomos />
      </div>
      <br />
      <br />
      <div className="container">
        <SeccionCaracteristicas />
      </div>
      <br />
      <br />
      <div className="container-fluid" style={{ backgroundColor: "#2B1E27" }}>
        <SeccionBeneficios />
      </div>
      <div
        className="container-fluid"
        style={{
          backgroundImage: "url('/fondo3.png')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Funcionamiento />
      </div>
      <div className="container-fluid" style={{ backgroundColor: "#2B1E27" }}>
        <EasyOrderCarousel />
      </div>
      <div className="container-fluid  p-0 m-0">
        <SeccionPrecios />
      </div>
      <div className="container-fluid  p-0 m-0">
        <SeccionPreguntasFrecuentes />
      </div>
      <br />
      <div className="container">
        <BlogSection />
      </div>
      <br />
      <div className="container-fluid p-0">
        <SeccionContacto />
      </div>
      <footer style={{ backgroundColor: "#f5f5f5" }}>
        <Footer />
      </footer>
    </>
  );
}

export default App;
