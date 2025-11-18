import React, {useState} from 'react'
import './VisitScheduler.css'
export default function VisitScheduler(){
  const [form, setForm] = useState({nome:'',email:'',data:'',horario:'',setor:'Informática'})
  function change(e){ setForm({...form,[e.target.name]:e.target.value}) }
  function send(e){ e.preventDefault(); alert('Visita agendada! (fake)') }
  return (
    <section className="box visit-s">
      <h3>Agendar Visita</h3>
      <form onSubmit={send} className="visit-form">
        <label>Nome<input name="nome" onChange={change} value={form.nome} required/></label>
        <label>Email<input name="email" onChange={change} value={form.email} required/></label>
        <label>Data<input type="date" name="data" onChange={change} value={form.data} required/></label>
        <label>Horário<select name="horario" onChange={change} value={form.horario}><option value="">Selecione</option><option>08:00</option><option>10:00</option></select></label>
        <label>Setor<select name="setor" onChange={change} value={form.setor}><option>Informática</option><option>Eletromecânica</option></select></label>
        <button className="mc-btn" type="submit">Agendar</button>
      </form>
    </section>
  )
}
