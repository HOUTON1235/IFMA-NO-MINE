import React from 'react'
import { Link } from 'react-router-dom'
import './Sidebar.css'

export default function Sidebar({ isOpen=true }){
  return (
    <aside className={`sidebar ${isOpen? 'open':'closed'}`}>
      <div className="sidebar-top">
        <div className="logo">IFMA</div>
        <div className="title">IFMA Timon Virtual</div>
      </div>
      <nav className="sidebar-menu">
        <Link to="/" className="item">🏠 Início</Link>
        <Link to="/ranking" className="item">🏆 Ranking</Link>
        <Link to="/visitas" className="item">📅 Visitas</Link>
        <Link to="/noticias" className="item">📰 Notícias</Link>
        <Link to="/mapa" className="item">🗺️ Mapa</Link>
        <Link to="/perfil" className="item">👤 Perfil</Link>
        <Link to="/contato" className="sidebar-item">📞 Contato</Link>
      </nav>
      <div className="sidebar-footer">
        <small>v1.0 • IFMA</small>
      </div>
    </aside>
  )
}
