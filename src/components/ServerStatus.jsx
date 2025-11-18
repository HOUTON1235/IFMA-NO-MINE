import React from 'react'
import './ServerStatus.css'
export default function ServerStatus(){
  return (
    <section className="box server-status">
      <h3>Status do Servidor</h3>
      <p><span className="dot"></span> ONLINE</p>
      <p>IP: minecraft.ifmatimon.edu.br</p>
      <p>Jogadores: 12</p>
    </section>
  )
}
