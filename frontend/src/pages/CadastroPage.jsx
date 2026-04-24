import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"
import "../styles/CadastroPage.css"

function CadastroPage() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    categoria_id: "", numero_registro: "", data_entrada: "", nome_comum: "", quantidade: "",
    reino: "", filo: "", classe: "", ordem: "", familia: "", genero: "", especie: "",
    localidade: "", coletor: "", data_coleta: "",
    tipo_preparacao: "", estado_conservacao: "", localizacao_fisica: "", uso_didatico: "", tipo_material: ""
  })

  const [categorias, setCategorias] = useState([])
  const [imagem, setImagem] = useState(null)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    async function fetchCategorias() {
      try {
        const res = await api.get("/categorias")
        setCategorias(res.data)
      } catch(err) {
        console.error("Erro ao carregar categorias", err)
      }
    }
    fetchCategorias()
  }, [])

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleImage(e) {
    const file = e.target.files[0]
    setImagem(file)
    if (file) {
      setPreview(URL.createObjectURL(file))
    } else {
      setPreview(null)
    }
  }

  async function criarCategoria() {
    const nomeCateg = window.prompt("Digite o nome da nova categoria:")
    if (!nomeCateg || !nomeCateg.trim()) return

    try {
      const res = await api.post("/categorias", { nome: nomeCateg })
      setCategorias([...categorias, res.data])
      setForm({ ...form, categoria_id: res.data.id })
    } catch (err) {
      console.error("Erro ao criar categoria", err)
      alert("Falha ao criar categoria. Verifique o servidor.")
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const formData = new FormData()

    Object.keys(form).forEach(key => formData.append(key, form[key] || ""))
    if (imagem) formData.append("imagem", imagem)

    try {
      await api.post("/especimes", formData, { headers: { "Content-Type": "multipart/form-data" } })
      alert("Cadastrado com sucesso!")
      navigate("/especimes")
    } catch (error) {
      console.error("Erro ao cadastrar:", error)
      alert("Erro ao cadastrar. Tente novamente.")
    }
  }

  return (
    <div className="page-container">
      <header className="page-header">
        <h1 className="page-title">Cadastrar Novo Item</h1>
        <p className="subtitle">Preencha os dados de classificação e de coleta para registro.</p>
      </header>

      <div className="glass-panel">
        <form onSubmit={handleSubmit}>
          
          <div className="form-section">
            <h2>Categoria e Identificação</h2>
            <div className="form-grid">
              
              <div className="form-group" style={{gridColumn: "1 / -1", display: 'flex', flexDirection: 'row', gap: '1rem', alignItems: 'flex-end'}}>
                <div style={{flex: 1}}>
                  <label>Categoria (O que é isto?)</label>
                  <select name="categoria_id" value={form.categoria_id} onChange={handleChange} required style={{width: '100%', padding: '0.8rem'}}>
                    <option value="">-- Selecione uma Categoria --</option>
                    {categorias.map(c => (
                      <option key={c.id} value={c.id}>{c.nome}</option>
                    ))}
                  </select>
                </div>
                <button type="button" onClick={criarCategoria} style={{whiteSpace: 'nowrap'}}>
                  + Nova 
                </button>
              </div>

              <div className="form-group">
                <label>Nº de Registro</label>
                <input name="numero_registro" placeholder="Ex: BIO-1024" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Data de Entrada</label>
                <input type="date" name="data_entrada" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Nome Comum</label>
                <input name="nome_comum" placeholder="Ex: Sapo-cururu" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Quantidade</label>
                <input type="number" name="quantidade" placeholder="Ex: 1" onChange={handleChange} min="1" />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Taxonomia (Opcional se não for biológico)</h2>
            <div className="form-grid">
              <div className="form-group"><label>Reino</label><input name="reino" placeholder="Ex: Animalia" onChange={handleChange} /></div>
              <div className="form-group"><label>Filo</label><input name="filo" placeholder="Ex: Chordata" onChange={handleChange} /></div>
              <div className="form-group"><label>Classe</label><input name="classe" placeholder="Ex: Amphibia" onChange={handleChange} /></div>
              <div className="form-group"><label>Ordem</label><input name="ordem" placeholder="Ex: Anura" onChange={handleChange} /></div>
              <div className="form-group"><label>Família</label><input name="familia" placeholder="Ex: Bufonidae" onChange={handleChange} /></div>
              <div className="form-group"><label>Gênero</label><input name="genero" placeholder="Ex: Rhinella" onChange={handleChange} /></div>
              <div className="form-group"><label>Espécie</label><input name="especie" placeholder="Ex: marina" onChange={handleChange} /></div>
            </div>
          </div>

          <div className="form-section">
            <h2>Dados de Coleta</h2>
            <div className="form-grid">
              <div className="form-group"><label>Localidade</label><input name="localidade" placeholder="Onde foi encontrado" onChange={handleChange} /></div>
              <div className="form-group"><label>Coletor / Responsável</label><input name="coletor" placeholder="Nome" onChange={handleChange} /></div>
              <div className="form-group"><label>Data da Coleta/Recebimento</label><input type="date" name="data_coleta" onChange={handleChange} /></div>
            </div>
          </div>

          <div className="form-section">
            <h2>Dados Físicos e Conservação</h2>
            <div className="form-grid">
              <div className="form-group"><label>Tipo de Preparação/Material</label><input name="tipo_preparacao" placeholder="Ex: Via Úmida" onChange={handleChange} /></div>
              <div className="form-group"><label>Estado Geral de Conservação</label><input name="estado_conservacao" placeholder="Ex: Bom" onChange={handleChange} /></div>
              <div className="form-group"><label>Localização no Laboratório</label><input name="localizacao_fisica" placeholder="Ex: Armário A, Prateleira 2" onChange={handleChange} /></div>
            </div>
          </div>

          <div className="form-section">
            <h2>Mídia (Imagem)</h2>
            <div className="image-preview-container">
              {preview ? (
                <img src={preview} alt="Preview" className="image-preview" />
              ) : (
                <div className="image-preview">
                  <span>Sem Foto</span>
                </div>
              )}
              <div className="file-input-wrapper">
                <input type="file" accept="image/*" onChange={handleImage} />
                <p style={{marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9em'}}>Formatos suportados: JPG, PNG.</p>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit">Salvar Registro</button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default CadastroPage