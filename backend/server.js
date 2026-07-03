const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json({
    limit: "100mb"
}));

app.use(express.urlencoded({
    extended: true,
    limit: "100mb"
}));


const db = mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "portifolio",
    port: process.env.DB_PORT || 3306,
    ssl: process.env.DB_HOST ? { rejectUnauthorized: false} : null
});

db.on("error", (erro) => {
    console.error("MySQL connection error:", erro);
});

db.connect((erro) => {

    if (erro) {
        console.log(erro);
        return;
    }

    console.log("Banco conectado");

    const createAcervoTable = `
        CREATE TABLE IF NOT EXISTS acervo (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome VARCHAR(255) NOT NULL,
            imagem LONGTEXT NOT NULL,
            descricao TEXT NOT NULL,
            detalhes TEXT,
            preco VARCHAR(100),
            usuario_email VARCHAR(255),
            ativo TINYINT(1) DEFAULT 1,
            data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;

    db.query(createAcervoTable, (erro) => {
        if (erro) {
            console.log("Erro criando tabela acervo:", erro);
            return;
        }

        const alterAcervoTable = `
            ALTER TABLE acervo
                MODIFY COLUMN imagem LONGTEXT NOT NULL,
                MODIFY COLUMN descricao TEXT NOT NULL,
                MODIFY COLUMN detalhes TEXT NULL,
                MODIFY COLUMN preco VARCHAR(100) NULL,
                MODIFY COLUMN usuario_email VARCHAR(255) NULL
        `;

        db.query(alterAcervoTable, (erro) => {
            if (erro) {
                console.log("Erro ajustando esquema da tabela acervo:", erro);
                return;
            }

            console.log("Tabela acervo verificada/criada");
        });
    });
});

// LOGIN ADMIN
app.post("/api/admin/login", (req, res) => {

    const { senha } = req.body;

    if (senha === "admin123") {

        return res.json({
            mensagem: "Login realizado"
        });
    }

    res.status(401).json({
        erro: "Senha incorreta"
    });
});

// LISTAR USUÁRIOS
app.get("/api/usuarios", (req, res) => {

    db.query(
        "SELECT id, nome, email FROM usuarios",
        (erro, resultado) => {

            if (erro) {

                return res.status(500).json({
                    erro: "Erro ao buscar usuários"
                });
            }

            res.json(resultado);
        }
    );
});

// REMOVER USUÁRIO
app.delete("/api/usuarios/:id", (req, res) => {

    db.query(
        "DELETE FROM usuarios WHERE id = ?",
        [req.params.id],
        (erro) => {

            if (erro) {

                return res.status(500).json({
                    erro: "Erro ao remover usuário"
                });
            }

            res.json({
                mensagem: "Usuário removido com sucesso"
            });
        }
    );
});


app.get("/api/artes/:usuarioId", (req, res) => {

    const { usuarioId } = req.params;

    const sql = `
        SELECT *
        FROM artes
        WHERE usuario_id = ?
        ORDER BY id DESC
    `;

    db.query(sql, [usuarioId], (erro, resultado) => {

        if (erro) {
            return res.status(500).json({
                erro: "Erro ao buscar artes"
            });
        }

        res.json(resultado);
    });
});



// CADASTRO
app.post("/api/cadastro", (req, res) => {

    const { nome, email, senha } = req.body;

    db.query(
        "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
        [nome, email, senha],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: "Erro ao cadastrar usuário"
                });
            }

            res.json({
                mensagem: "Usuário cadastrado com sucesso"
            });
        }
    );
});

// LOGIN USUÁRIO
app.post("/api/login", (req, res) => {

    const { email, senha } = req.body;

    db.query(
        "SELECT * FROM usuarios WHERE email = ? AND senha = ?",
        [email, senha],
        (erro, resultado) => {

            if (erro) {
                return res.status(500).json({
                    erro: "Erro no servidor"
                });
            }

            if (resultado.length === 0) {
                return res.status(401).json({
                    erro: "Email ou senha incorretos"
                });
            }

            res.json({
                usuario: resultado[0]
            });
        }
    );
});

app.get("/", (req, res) => {
    res.send("Servidor funcionando!");
});

app.get("/teste", (req, res) => {
    res.send("Teste OK");
});




app.get("/acervo", (req, res) => {
    const { usuario_email } = req.query;
    let sql = "SELECT * FROM acervo";
    const params = [];

    if (usuario_email) {
        sql += " WHERE usuario_email = ?";
        params.push(usuario_email);
    }

    sql += " ORDER BY id DESC";

    db.query(sql, params, (erro, resultado) => {
        if (erro) {
            return res.status(500).json({
                erro: "Erro ao buscar artes"
            });
        }

        res.json(resultado);
    });
});




// CADASTRAR ARTE
app.post("/acervo", (req, res) => {

    const body = req.body || {};
    const {
        nome,
        imagem,
        descricao,
        detalhes,
        preco,
        usuario_email
    } = body;

    const nomeFinal = typeof nome === "string" ? nome.trim() : "";
    const descricaoFinal = typeof descricao === "string" ? descricao.trim() : "";
    const detalhesFinal = typeof detalhes === "string" ? detalhes.trim() : null;
    const precoFinal = typeof preco === "string" ? preco.trim() : null;
    const usuarioEmailFinal = typeof usuario_email === "string" ? usuario_email.trim() : null;
    const imagemFinal = typeof imagem === "string" ? imagem : "";

    if (!nomeFinal || !descricaoFinal || !imagemFinal) {
        return res.status(400).json({
            erro: "Preencha título, descrição e imagem para publicar"
        });
    }

    console.log("Recebendo arte:", { nomeFinal, descricaoFinal, precoFinal, usuarioEmailFinal, imagemLength: imagemFinal.length });

    db.query(
        `INSERT INTO acervo
        (nome, imagem, descricao, detalhes, preco, usuario_email, ativo)
        VALUES (?, ?, ?, ?, ?, ?, 1)`,
        [nomeFinal, imagemFinal, descricaoFinal, detalhesFinal, precoFinal, usuarioEmailFinal],
        (erro) => {

            if (erro) {
                console.error("Erro ao inserir arte:", erro);

                return res.status(500).json({
                    erro: "Erro ao salvar arte",
                    detalhe: erro.sqlMessage || erro.message
                });
            }

            res.json({
                mensagem: "Arte publicada com sucesso"
            });
        }
    );
});

// REMOVER ARTE
app.delete("/acervo/:id", (req, res) => {

    db.query(
        "DELETE FROM acervo WHERE id = ?",
        [req.params.id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: "Erro ao remover arte"
                });
            }

            res.json({
                mensagem: "Arte removida"
            });
        }
    );
});

// ALTERAR STATUS
app.put("/acervo/:id", (req, res) => {

    db.query(
        "UPDATE acervo SET ativo = NOT ativo WHERE id = ?",
        [req.params.id],
        (erro) => {

            if (erro) {
                return res.status(500).json({
                    erro: "Erro ao alterar status"
                });
            }

            res.json({
                mensagem: "Status alterado"
            });
        }
    );
});



    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log("Servidor rodando em: ")
        console.log(`porta ${PORT}`)
    })
