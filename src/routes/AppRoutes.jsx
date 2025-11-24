import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Ranking from "../pages/Ranking";
import Mapa from "../pages/Mapa";
import Noticias from "../pages/Noticias";
import Visitas from "../pages/Visitas";
import Perfil from "../pages/Perfil";
import Contact from "../pages/Contact";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/ranking" element={<Ranking />} />
      <Route path="/mapa" element={<Mapa />} />
      <Route path="/noticias" element={<Noticias />} />
      <Route path="/visitas" element={<Visitas />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/contato" element={<Contact />} />
    </Routes>
  );
}
