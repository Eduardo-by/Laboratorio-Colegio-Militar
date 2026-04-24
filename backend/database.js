const sqlite3 = require("sqlite3").verbose()

const db = new sqlite3.Database("./laboratorio.db")

db.run(`
CREATE TABLE IF NOT EXISTS categorias (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL
)
`)

db.run(`
CREATE TABLE IF NOT EXISTS especimes (
id INTEGER PRIMARY KEY AUTOINCREMENT,
categoria_id INTEGER,

numero_registro TEXT,
data_entrada TEXT,
nome_comum TEXT,
quantidade INTEGER,

reino TEXT,
filo TEXT,
classe TEXT,
ordem TEXT,
familia TEXT,
genero TEXT,
especie TEXT,

localidade TEXT,
coletor TEXT,
data_coleta TEXT,

tipo_preparacao TEXT,
estado_conservacao TEXT,
localizacao_fisica TEXT,
uso_didatico TEXT,
tipo_material TEXT,
imagem TEXT,

FOREIGN KEY(categoria_id) REFERENCES categorias(id)
)
`)

db.run(`
CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'admin'
)
`, (err) => {
    if (!err) {
        db.get("SELECT * FROM usuarios WHERE username = 'admin'", [], (err, row) => {
            if (!row) {
                db.run("INSERT INTO usuarios (username, password, role) VALUES ('admin', 'admin', 'admin')");
            }
        });
    }
})

module.exports = db