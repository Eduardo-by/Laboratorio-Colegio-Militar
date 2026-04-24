import { useState, useEffect } from "react"
import api from "../services/api"

function CategoriasPage() {
  const [categorias, setCategorias] = useState([])
  const [novaCategoria, setNovaCategoria] = useState("")

  useEffect(() => {
    carregarCategorias()
  }, [])

  async function carregarCategorias() {
    try {
      const res = await api.get("/categorias")
      setCategorias(res.data)
    } catch (err) {
      console.error("Erro ao carregar", err)
    }
  }

  async function handleCriar(e) {
    if (e) e.preventDefault()
    if (!novaCategoria.trim()) return

    try {
      await api.post("/categorias", { nome: novaCategoria })
      setNovaCategoria("")
      carregarCategorias()
    } catch (err) {
      console.error("Erro ao criar", err)
      alert("Falha ao salvar a categoria")
    }
  }

  async function handleExcluir(id) {
    if (window.confirm("Atenção: Ao excluir esta categoria, espécimes atrelados a ela podem perder a classificação. Deseja continuar?")) {
      try {
        await api.delete(`/categorias/${id}`)
        carregarCategorias()
      } catch (err) {
        console.error("Erro ao excluir", err)
        alert("Erro ao excluir. O banco pode estar bloqueando a ação.")
      }
    }
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">Gerenciar Categorias</h1>
        <p className="subtitle">Adicione ou remova categorias do seu banco de dados</p>
      </header>

      <div style={{display: 'flex', gap: '2rem', flexWrap: 'wrap'}}>
        
        {/* Formulário */}
        <div className="glass-panel" style={{flex: '1', minWidth: '300px', alignSelf: 'flex-start'}}>
          <h3 style={{marginBottom: '1.5rem', color: 'var(--primary-color)'}}>Criar Nova Subdivisão</h3>
          <form style={{display: 'flex', flexDirection: 'column', gap: '1rem'}} onSubmit={handleCriar}>
            <div>
              <label style={{display:'block', marginBottom: '0.4rem', color: 'var(--text-muted)'}}>Nome da Categoria</label>
              <input 
                value={novaCategoria} 
                onChange={(e) => setNovaCategoria(e.target.value)} 
                placeholder="Ex e.g.: Fungos, Armamento, Biológico..." 
                required 
              />
            </div>
            <button type="submit" style={{width: '100%'}}>Criar Registradora</button>
          </form>
        </div>

        {/* Lista */}
        <div className="glass-panel" style={{flex: '2', minWidth: '350px'}}>
          <h3 style={{marginBottom: '1.5rem', color: 'var(--primary-color)'}}>Categorias do Sistema</h3>
          
          {categorias.length === 0 ? (
            <p style={{color: 'var(--text-muted)'}}>Nenhuma categoria ativada.</p>
          ) : (
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {categorias.map(c => (
                <div key={c.id} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                  padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', borderLeft: '3px solid var(--primary-color)'
                }}>
                  <div style={{fontSize: '1.1rem', fontWeight: '500'}}>
                    {c.nome}
                    <span style={{color: 'var(--text-muted)', fontSize: '0.8rem', marginLeft: '1rem'}}>ID: #{c.id}</span>
                  </div>
                  <button className="danger" onClick={() => handleExcluir(c.id)} style={{padding: '0.4rem 0.8rem'}}>Deletar</button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default CategoriasPage
