import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"
import "../styles/EspecimesPage.css"

function EspecimesPage() {
  const [especimes, setEspecimes] = useState([])

  useEffect(() => {
    carregar()
  }, [])

  async function carregar() {
    try {
      const res = await api.get("/especimes")
      setEspecimes(res.data)
    } catch (err) {
      console.error("Erro ao carregar", err)
    }
  }

  async function handleExcluir(id) {
    if (window.confirm("Deseja realmente excluir este espécime?")) {
      try {
        await api.delete(`/especimes/${id}`)
        carregar()
      } catch (err) {
        console.error("Erro ao excluir", err)
        alert("Erro ao excluir")
      }
    }
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">Galeria de Espécimes</h1>
        <p className="subtitle">Explore a coleção catalogada no sistema</p>
      </header>

      {especimes.length === 0 ? (
        <p>Nenhum espécime cadastrado ainda.</p>
      ) : (
        <div className="especimes-grid">
          {especimes.map((e) => (
            <div key={e.id} className="especime-card glass-panel">
              {e.imagem ? (
                <img
                  src={`http://localhost:3001/uploads/${e.imagem}`}
                  alt={e.nome_comum}
                  className="especime-image"
                />
              ) : (
                <div className="especime-image" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span>Sem Imagem</span>
                </div>
              )}

              <div className="especime-content">
                <h3 className="especime-title">{e.genero} {e.especie}</h3>
                <h4 className="especime-subtitle" style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
                  {e.nome_comum || "Não informado"}
                  {e.categoria_nome && (
                    <span style={{background: 'rgba(74, 222, 128, 0.2)', color: 'var(--primary-color)', padding: '0.1rem 0.5rem', borderRadius: '4px', fontSize: '0.7em', border: '1px solid var(--primary-color)'}}>
                      {e.categoria_nome}
                    </span>
                  )}
                </h4>

                <div className="especime-details">
                  <p>Registro: <span>{e.numero_registro || "N/A"}</span></p>
                  <p>Localidade: <span>{e.localidade || "N/A"}</span></p>
                  <p>Coletor: <span>{e.coletor || "N/A"}</span></p>
                </div>

                <div className="card-actions">
                  <Link to={`/animal/${e.id}`}>
                    <button>Detalhes</button>
                  </Link>
                  <button className="danger btn-delete" onClick={() => handleExcluir(e.id)}>
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default EspecimesPage