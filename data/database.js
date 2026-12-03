import * as SQLite from 'expo-sqlite';

const DB_NAME = 'musica.db';

export async function setupDatabase() {
    const db = await SQLite.openDatabaseAsync(DB_NAME);
    await db.execAsync(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            senha TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS albuns (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            ano INTEGER,
            genero TEXT,
            imagem TEXT,
            usuario_id INTEGER NOT NULL,
            FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
        );
    `);

    return db;
}

export const albumService = {
    // Para cadastrar álbuns
    async create(db, nome, ano, genero, imagem, usuarioId) {
        return db.runAsync(
            'INSERT INTO albuns (nome, ano, genero, imagem, usuario_id) VALUES (?, ?, ?, ?, ?)',
            [nome, ano, genero, imagem, usuarioId]
        );
    },

    // Para listar álbuns
    async getAll(db, usuarioId) {
        return db.getAllAsync(
            'SELECT * FROM albuns WHERE usuario_id = ? ORDER BY id DESC',
            [usuarioId]
        );
    },

    // Para editar álbum
    async update(db, id, nome, ano, genero, imagem, usuarioId) {
        return db.runAsync(
            'UPDATE albuns SET nome = ?, ano = ?, genero = ?, imagem = ? WHERE id = ? AND usuario_id = ?',
            [nome, ano, genero, imagem, id, usuarioId]
        );
    },

    // Para excluir álbum
    async delete(db, id, usuarioId) {
        return db.runAsync(
            'DELETE FROM albuns WHERE id = ? AND usuario_id = ?',
            [id, usuarioId]
        );
    }
};

export const usuarioService = {

    // Cadastrar usuário
    async create(db, nome, email, senha) {
        return db.runAsync(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senha]
        );
    },

    // Realizar login
    async login(db, email, senha) {
        return db.getFirstAsync(
            'SELECT * FROM usuarios WHERE email = ? AND senha = ?',
            [email, senha]
        );
    }

};
