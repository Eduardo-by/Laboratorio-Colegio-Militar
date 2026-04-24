import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"
import "../styles/BuscaPage.css"
import "../styles/EspecimesPage.css" // Reaproveita a grid

function BuscaPage() {
  const [termo, setTermo] = useState("")
  const [todosEspecimes, setTodosEspecimes] = useState([])
  const [resultados, setResultados] = useState([])

  useEffect(() => {
    async function carregar() {
      try {
        const res = await api.get("/especimes")
        setTodosEspecimes(res.data)
      } catch (err) {
        console.error("Erro ao carregar dados", err)
      }
    }
    carregar()
  }, [])

  useEffect(() => {
    if (!termo.trim()) {
      setResultados([])
      return
    }

    const filtrado = todosEspecimes.filter(esp => {
      const nomeComum = (esp.nome_comum || "").toLowerCase()
      const nomeCientifico = (`${esp.genero} ${esp.especie}`).toLowerCase()
      const t = termo.toLowerCase()
      return nomeComum.includes(t) || nomeCientifico.includes(t)
    })
    
    setResultados(filtrado)
  }, [termo, todosEspecimes])

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">Buscar Espécime</h1>
        <p className="subtitle">Pesquise por nome científico ou comum</p>
      </header>

      <div className="search-box">
        <input 
          placeholder="Digite o nome do animal..." 
          value={termo}
          onChange={e => setTermo(e.target.value)}
          autoFocus
        />
      </div>

      <div className="search-results">
        {termo.length > 0 && resultados.length > 0 && (
          <>
            <h3 style={{marginBottom: '1rem', color: 'var(--primary-color)'}}>
              Resultados: {resultados.length} encontrado(s)
            </h3>
            <div className="especimes-grid">
              {resultados.map((e) => (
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
                    <h4 className="especime-subtitle">{e.nome_comum || "Não informado"}</h4>
                    <div className="card-actions">
                      <Link to={`/animal/${e.id}`} style={{width: '100%'}}>
                        <button style={{width: '100%'}}>Ver Detalhes</button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {termo.length > 0 && resultados.length === 0 && (
          <div className="glass-panel" style={{textAlign:'center', padding: '3rem'}}>
            <p style={{fontSize: '1.2rem', color: 'var(--text-muted)'}}>Nenhum espécime encontrado para "{termo}".</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default BuscaPage