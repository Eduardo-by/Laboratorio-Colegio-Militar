import { useEffect, useState } from "react"
import { useParams, Link, useNavigate } from "react-router-dom"
import api from "../services/api"
import "../styles/AnimalPage.css"

function AnimalPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [animal, setAnimal] = useState(null)
  
  useEffect(() => {
    async function carregar() {
      try {
        const res = await api.get("/especimes")
        const encontrado = res.data.find(a => a.id == id)
        setAnimal(encontrado)
      } catch(err) {
        console.error("Erro", err)
      }
    }
    carregar()
  }, [id])

  async function handleExcluir() {
    if (window.confirm("Deseja realmente excluir este espécime?")) {
      try {
        await api.delete(`/especimes/${id}`)
        navigate("/especimes")
      } catch (err) {
        console.error("Erro ao excluir", err)
        alert("Erro ao excluir")
      }
    }
  }

  if (!animal) return (
    <div className="page-container">
      <p>Carregando espécime...</p>
    </div>
  )

  return (
    <div className="page-container">
      <header className="page-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div>
          {animal.categoria_nome && (
            <span style={{background: 'var(--primary-color)', color: '#121513', padding: '0.2rem 0.8rem', borderRadius: '12px', fontSize: '0.85rem', fontWeight: 'bold', display: 'inline-block', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '1px'}}>
              {animal.categoria_nome}
            </span>
          )}
          <h1 className="page-title" style={{marginTop: 0}}>
            <span style={{fontStyle: 'italic'}}>{animal.genero} {animal.especie}</span>
          </h1>
          <p className="subtitle" style={{fontSize: '1.4rem'}}>{animal.nome_comum || "Nome comum não informado"}</p>
        </div>
        <div style={{display: 'flex', gap: '1rem'}}>
          <Link to="/especimes">
             <button className="btn-back" style={{borderColor:'var(--text-muted)', color:'var(--text-main)'}}>Voltar</button>
          </Link>
          <button className="danger" onClick={handleExcluir}>Excluir</button>
        </div>
      </header>

      <div className="animal-profile">
        {/* Left Side: Photo */}
        <div className="animal-photo-container">
          {animal.imagem ? (
             <img
               src={`http://localhost:3001/uploads/${animal.imagem}`}
               alt={animal.nome_comum}
               className="animal-photo"
             />
          ) : (
             <div className="animal-no-photo">FOTO NÃO DISPONÍVEL</div>
          )}
        </div>

        {/* Right Side: Details Blocks */}
        <div className="animal-details">
          
          <div className="detail-section glass-panel">
            <h3>Classificação Taxonômica</h3>
            <div className="detail-grid">
              <div className="detail-item"><strong>Reino</strong> <span>{animal.reino || "-"}</span></div>
              <div className="detail-item"><strong>Filo</strong> <span>{animal.filo || "-"}</span></div>
              <div className="detail-item"><strong>Classe</strong> <span>{animal.classe || "-"}</span></div>
              <div className="detail-item"><strong>Ordem</strong> <span>{animal.ordem || "-"}</span></div>
              <div className="detail-item"><strong>Família</strong> <span>{animal.familia || "-"}</span></div>
            </div>
          </div>

          <div className="detail-section glass-panel">
            <h3>Informações de Coleta</h3>
            <div className="detail-grid">
              <div className="detail-item"><strong>Nº de Registro</strong> <span>{animal.numero_registro || "-"}</span></div>
              <div className="detail-item"><strong>Data Entrada</strong> <span>{animal.data_entrada || "-"}</span></div>
              <div className="detail-item"><strong>Coletor</strong> <span>{animal.coletor || "-"}</span></div>
              <div className="detail-item"><strong>Data Coleta</strong> <span>{animal.data_coleta || "-"}</span></div>
              <div className="detail-item" style={{gridColumn: '1 / -1'}}><strong>Localidade</strong> <span>{animal.localidade || "-"}</span></div>
            </div>
          </div>

          <div className="detail-section glass-panel">
            <h3>Conservação e Localização</h3>
            <div className="detail-grid">
              <div className="detail-item"><strong>Estado</strong> <span>{animal.estado_conservacao || "-"}</span></div>
              <div className="detail-item"><strong>Preparo</strong> <span>{animal.tipo_preparacao || "-"}</span></div>
              <div className="detail-item" style={{gridColumn: '1 / -1'}}><strong>Localização (Armário/Estante)</strong> <span>{animal.localizacao_fisica || "-"}</span></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default AnimalPage