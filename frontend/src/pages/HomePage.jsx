import { Link } from "react-router-dom"
import { useEffect, useState } from "react"
import api from "../services/api"
import "../styles/HomePage.css"

function HomePage() {
  const [total, setTotal] = useState(0)

  useEffect(() => {
    async function carregarEstatisticas() {
      try {
        const res = await api.get("/especimes")
        setTotal(res.data.length || 0)
      } catch (err) {
        console.error("Erro ao carregar estatísticas", err)
      }
    }
    carregarEstatisticas()
  }, [])

  return (
    <div className="home-container">
      <header className="page-header">
        <h1 className="page-title">Bem-vindo à Galeria</h1>
        <p className="subtitle">Visão geral do acervo biológico do Laboratório Militar</p>
      </header>

      <section className="home-stats">
        <div className="stat-card glass-panel">
          <div className="stat-icon">🧬</div>
          <div className="stat-info">
            <h3>{total}</h3>
            <p>Espécimes Registrados</p>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon">🔬</div>
          <div className="stat-info">
            <h3>3</h3>
            <p>Categorias Principais</p>
          </div>
        </div>
        <div className="stat-card glass-panel">
          <div className="stat-icon">🌿</div>
          <div className="stat-info">
            <h3>Ativo</h3>
            <p>Status do Banco</p>
          </div>
        </div>
      </section>

      <section className="home-actions">
        <div className="action-card glass-panel">
          <h3>Explorar Galeria</h3>
          <p>Visualize todos os espécimes catalogados em detalhes, incluindo taxonomia e imagens.</p>
          <Link to="/especimes">
            <button>Abrir Galeria</button>
          </Link>
        </div>

        <div className="action-card glass-panel">
          <h3>Novo Registro</h3>
          <p>Adicione rapidamente um novo espécime capturado ou recebido no laboratório.</p>
          <Link to="/cadastro">
            <button>Adicionar Espécime</button>
          </Link>
        </div>

        <div className="action-card glass-panel">
          <h3>Consulta Rápida</h3>
          <p>Pesquise um espécime específico por nome científico ou comum em nossa base.</p>
          <Link to="/busca">
            <button>Pesquisar Acervo</button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage