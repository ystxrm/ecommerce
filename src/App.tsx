import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/home/index";
import "./App.css";
import Footer from "./components/layout/footer";
import Categorias from "./pages/categories/index";
import Ofertas from "./pages/offers";



function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/categorias"   element={<Categorias />} />
        <Route path="/ofertas"    element={<Ofertas />} /> 
        {/* <Route path="/lancamentos"  element={<Lancamentos />} /> */}
        {/* <Route path="/sobre"        element={<Sobre />} /> */}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;