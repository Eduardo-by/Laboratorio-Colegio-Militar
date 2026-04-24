const db = require('./database');

console.log("Iniciando migração do banco...");

db.serialize(() => {
    // 1. Criar tabela categorias
    db.run(`
        CREATE TABLE IF NOT EXISTS categorias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL
        )
    `, (err) => {
        if(err) console.error("Erro criando categorias:", err);
        else console.log("Tabela categorias checada/criada com sucesso.");
    });

    // 2. Adicionar categoria_id na tabela especimes.
    // O SQLite não dá suporte total a "IF NOT EXISTS" para columns num ALTER TABLE nativo,
    // então a gente ignora erro de duplicidade graciosamente.
    db.run(`ALTER TABLE especimes ADD COLUMN categoria_id INTEGER`, (err) => {
        if (err && err.message.includes("duplicate column name")) {
            console.log("A coluna categoria_id já existe. Ignorando...");
        } else if (err) {
            console.error("Erro ao alterar tabela especimes:", err);
        } else {
            console.log("Coluna categoria_id adicionada com sucesso.");
        }
    });

    // 3. Inserir algumas categorias padrão utilitárias
    db.get(`SELECT count(*) as count FROM categorias`, (err, row) => {
        if (row && row.count === 0) {
            db.run(`INSERT INTO categorias (nome) VALUES ('Animalia'), ('Plantae'), ('Fungi'), ('Mineral')`, (err) => {
                if(!err) console.log("Categorias base inseridas.");
                db.close();
            });
        } else {
            console.log("Categorias já populadas.");
            db.close();
        }
    });
});
