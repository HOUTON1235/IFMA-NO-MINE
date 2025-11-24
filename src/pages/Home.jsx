import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <h1 className="page-title">Bem-vindo ao IFMA Timon Virtual</h1>
      <p className="subtitle">Explore o campus, acompanhe seu progresso e fique por dentro das novidades.</p>

      <div className="home-grid">
        <div className="home-card">
          <h3>📊 Ranking</h3>
          <p>Acompanhe o desempenho dos alunos no servidor.</p>
        </div>

        <div className="home-card">
          <h3>📅 Visitas</h3>
          <p>Agende uma visita ao campus no Minecraft.</p>
        </div>

        <div className="home-card">
          <h3>📰 Notícias</h3>
          <p>Fique atualizado sobre eventos e avisos do campus.</p>
        </div>

        <div className="home-card">
          <h3>🗺️ Mapa Virtual</h3>
          <p>Navegue pelo IFMA recriado dentro do Minecraft.</p>
        </div>
      </div>
    </div>
  );
}
