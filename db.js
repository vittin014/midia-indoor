const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../data/database.sqlite'));

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS noticias (
            id INTEGER PRIMARY KEY,
            titulo TEXT,
            conteudo TEXT,
            data TEXT
        )
    `);

    // Dados de exemplo
    db.run(`
        INSERT INTO noticias (titulo, conteudo, data)
        VALUES ('Novo console anunciado', 'A Sony anunciou o novo modelo do PlayStation...', '2025-09-30')
    `);
});

module.exports = db;
