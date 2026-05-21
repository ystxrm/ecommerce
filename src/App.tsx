import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/header";
import Home from "./pages/home/index";
import "./App.css";
import Footer from "./components/layout/footer";

// Páginas placeholder — substitua pelo conteúdo real de cada uma
const Categorias = () => <main style={{padding:"40px",textAlign:"center"}}><h1>Categorias</h1></main>;
const Promocoes  = () => <main style={{padding:"40px",textAlign:"center"}}><h1>Promoções</h1></main>;
const Lancamentos = () => <main style={{padding:"40px",textAlign:"center"}}><h1>Lançamentos</h1></main>;
const Sobre      = () => <main style={{padding:"40px",textAlign:"center"}}><h1>Sobre nós</h1></main>;

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/categorias"   element={<Categorias />} />
        <Route path="/promocoes"    element={<Promocoes />} />
        <Route path="/lancamentos"  element={<Lancamentos />} />
        <Route path="/sobre"        element={<Sobre />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;