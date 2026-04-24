const express = require("express")
const cors = require("cors")
const db = require("./database")
const multer = require("multer")
const path = require("path")
const jwt = require("jsonwebtoken")

const app = express()
const SECRET = "senhasecreta_labmilitar_123"

app.use(cors())
app.use(express.json())

function verificaToken(req, res, next) {
    const header = req.headers['authorization'];
    if (!header) return res.status(403).json({ error: "Token não fornecido" });
    const token = header.split(" ")[1];
    if (!token) return res.status(403).json({ error: "Formato de token inválido" });
    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ error: "Token inválido ou expirado" });
        req.userId = decoded.id;
        next();
    });
}

// LOGIN
app.post("/login", (req, res) => {
    const { username, password } = req.body;
    db.get("SELECT * FROM usuarios WHERE username = ? AND password = ?", [username, password], (err, user) => {
        if (err) return res.status(500).json(err);
        if (!user) return res.status(401).json({ error: "Usuário ou senha incorretos" });
        
        const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, SECRET, { expiresIn: 86400 });
        res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
    });
});


app.use(cors())
app.use(express.json())

// LISTAR CATEGORIAS
app.get("/categorias", (req, res) => {
    db.all("SELECT * FROM categorias ORDER BY nome ASC", [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

// CADASTRAR CATEGORIA
app.post("/categorias", verificaToken, (req, res) => {
    const { nome } = req.body;
    if (!nome) return res.status(400).json({ error: "Nome obrigatório" });
    
    db.run("INSERT INTO categorias (nome) VALUES (?)", [nome], function(err) {
        if (err) return res.status(500).json(err);
        res.json({ id: this.lastID, nome });
    });
});

// EDITAR CATEGORIA
app.put("/categorias/:id", verificaToken, (req, res) => {
    const { nome } = req.body;
    if (!nome) return res.status(400).json({ error: "Nome obrigatório" });
    
    db.run("UPDATE categorias SET nome = ? WHERE id = ?", [nome, req.params.id], function(err) {
        if (err) return res.status(500).json(err);
        res.json({ success: true, id: req.params.id, nome });
    });
});

// EXCLUIR CATEGORIA
app.delete("/categorias/:id", verificaToken, (req, res) => {
    // 1. Remove atrelamento nos espécimes
    db.run("UPDATE especimes SET categoria_id = NULL WHERE categoria_id = ?", [req.params.id], function(err) {
        if (err) return res.status(500).json(err);
        
        // 2. Apaga a categoria com segurança
        db.run("DELETE FROM categorias WHERE id = ?", [req.params.id], function(err2) {
            if (err2) return res.status(500).json(err2);
            res.json({ success: true });
        });
    });
});

// LISTAR ESPECIMES
app.get("/especimes", (req, res) => {
    const sql = `
        SELECT e.*, c.nome as categoria_nome 
        FROM especimes e 
        LEFT JOIN categorias c ON e.categoria_id = c.id
    `;
    db.all(sql, [], (err, rows) => {
        if (err) return res.status(500).json(err);
        res.json(rows);
    });
});

// UP DE IMAGEM
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => {
        const nome = Date.now() + path.extname(file.originalname);
        cb(null, nome);
    }
});
const upload = multer({ storage });
app.use("/uploads", express.static("uploads"));

// CADASTRAR ESPECIME
app.post("/especimes", verificaToken, upload.single("imagem"), (req, res) => {
    const d = req.body;
    const imagem = req.file ? req.file.filename : null;

    const sql = `
INSERT INTO especimes (
categoria_id, numero_registro, data_entrada, nome_comum, quantidade,
reino, filo, classe, ordem, familia, genero, especie,
localidade, coletor, data_coleta,
tipo_preparacao, estado_conservacao, localizacao_fisica, uso_didatico, tipo_material,
imagem
)
VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
`;

    db.run(sql, [
        d.categoria_id || null, d.numero_registro, d.data_entrada, d.nome_comum, d.quantidade,
        d.reino, d.filo, d.classe, d.ordem, d.familia, d.genero, d.especie,
        d.localidade, d.coletor, d.data_coleta,
        d.tipo_preparacao, d.estado_conservacao, d.localizacao_fisica, d.uso_didatico, d.tipo_material,
        imagem
    ], function (err) {
        if (err) return res.status(500).json(err);
        res.json({ id: this.lastID });
    });
});

// EXCLUIR ESPECIME
app.delete("/especimes/:id", verificaToken, (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM especimes WHERE id = ?", [id], function (err) {
        if (err) {
            console.error("Erro ao deletar:", err);
            res.status(500).json(err);
            return;
        }
        res.json({ success: true, deletedID: id });
    });
});

app.listen(3001, () => {
    console.log("Servidor rodando na porta 3001")
})