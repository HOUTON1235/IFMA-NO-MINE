import "./Contact.css";

export default function Contact() {
  return (
    <div className="contact-page">

      <h1 className="contact-title">📨 Contato</h1>

      <div className="contact-container">

        {/* Formulário */}
        <form className="contact-form">
          <label>Nome</label>
          <input type="text" placeholder="Seu nome" required />

          <label>Email</label>
          <input type="email" placeholder="Seu email" required />

          <label>Assunto</label>
          <input type="text" placeholder="Sobre o que deseja falar?" required />

          <label>Mensagem</label>
          <textarea placeholder="Digite sua mensagem..." rows="5" required />

          <button type="submit" className="mc-button">Enviar</button>
        </form>

        {/* Informações */}
        <div className="contact-info">
          <h2>💬 Suporte IFMA Timon Virtual</h2>
          <p>Entre em contato com nossa equipe para dúvidas, problemas ou sugestões.</p>

          <ul>
            <li>📧 Email: suporte@ifmatimon.edu.br</li>
            <li>💻 Github: @IFMA-Timon-Virtual</li>
            <li>🌍 Site: ifmatimon.edu.br</li>
          </ul>

          <div className="contact-box">
            <p>Respondemos dentro de <b>24 a 48 horas</b>.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
