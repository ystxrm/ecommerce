import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/home";
import Categorias from "./pages/categories";
import Ofertas from "./pages/offers";
import Lancamentos from "./pages/lancamentos";
import Footer from "./components/layout/footer";
import BestSellers from "./pages/bestSellers";
import Blog from "./pages/blog";
import AtendimentoPage from "./pages/support";




function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/categorias"   element={<Categorias />} />
        <Route path="/ofertas"    element={<Ofertas />} /> 
         <Route path="/lancamentos"  element={<Lancamentos />} /> 
         <Route path="/mais-vendidos"        element={<BestSellers />} />
         <Route path="/blog"        element={<Blog />} />
        <Route path="/atendimento"  element={<AtendimentoPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;