import { useEffect, useState } from "react";
import "./Perfil.css";

export default function Perfil() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        setLoading(true);

        // CERTO no Vite →
        const response = await fetch("/mock/usuario.json");
        const data = await response.json();

        setUser(data);
      } catch (error) {
        console.error("Erro ao carregar perfil:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  if (loading) return <p className="loading">Carregando perfil...</p>;
  if (!user) return <p className="error">Erro ao carregar perfil.</p>;

  const xpPercent = (user.xp / user.maxXp) * 100;

  return (
    <div className="perfil-container">

      <div className="perfil-card">

        {/* Avatar Minecraft */}
        <div className="avatar-area">
          <img
            src={`https://mc-heads.net/body/${user.nick}/300`}
            alt="Skin do usuário"
            className="avatar-mc"
          />
        </div>

        {/* Dados */}
        <div className="info-area">
          <h1 className="perfil-nick">{user.nick}</h1>

          <p><strong>Nível:</strong> {user.level}</p>
          <p><strong>Curso:</strong> {user.curso}</p>

          <div className="xp-bar">
            <div className="xp-fill" style={{ width: `${xpPercent}%` }} />
          </div>
          <p className="xp-label">{user.xp} / {user.maxXp} XP</p>

        </div>
      </div>
    </div>
  );
}
