import React from 'react'
import Header from '../components/Header'
import './Home.css'
import ServerStatus from '../components/ServerStatus'
export default function Home(){
  return (
    <div className="page home-page">
      <Header />
      <ServerStatus />
      <section className="hero">
        <h2>Bem-vindo ao IFMA Timon Virtual</h2>
        <p>Explore nosso campus dentro do Minecraft.</p>
        <div className="hero-actions">
          <a className="mc-link" href="/server">Status do Servidor</a>
          <a className="mc-link" href="/visitas">Agendar Visita</a>
        </div>
      </section>
    </div>
  )
}
