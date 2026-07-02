const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const path = require("path");

const app = express();

app.ue(cors());
app.use(express.json());

const db = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "portifolio"
});

db.connect((erro) => {
if (erro) {
console.log("Erro ao conectar");
console.log(erro);
return;
}


console.log("Conectado com sucesso!");

});

const bancoUsuarios = [];
let usuarioLogado = null;

app.use(express.static(__dirname));

app.get("/cadastro", (req, res) => {
res.sendFile(path.join(__dirname, "cadastro.html"));
});

app.get("/login", (req, res) => {
res.sendFile(path.join(__dirname, "login.html"));
});

app.get("/perfil", (req, res) => {
if (!usuarioLogado) {
return res.redirect("/login");
}


res.sendFile(path.join(__dirname, "perfil.html"));

});


app.post("/api/cadastro", (req, res) => {
const { nome, email, senha } = req.body;


const usuarioExiste = bancoUsuarios.find(
    (u) => u.email === email
);

if (usuarioExiste) {
    return res.send(
        "<h1>Erro: Este e-mail já está cadastrado!</h1><a href='/cadastro'>Voltar</a>"
    );
}

bancoUsuarios.push({
    nome,
    email,
    senha
});

console.log("Usuário cadastrado com sucesso!");
console.log(bancoUsuarios);

res.redirect("/login");


});


app.post("/api/login", (req, res) => {
const { email, senha } = req.body;


const usuario = bancoUsuarios.find(
    (u) => u.email === email
);

if (usuario && usuario.senha === senha) {
    usuarioLogado = usuario;
    return res.redirect("/perfil");
}

res.send(
    "<h1>E-mail ou senha incorretos!</h1><a href='/login'>Tentar novamente</a>"
);


});


app.get("/api/usuario-atual", (req, res) => {
if (!usuarioLogado) {
return res.status(401).json({
erro: "Não autorizado"
});
}


res.json({
    nome: usuarioLogado.nome,
    email: usuarioLogado.email
});


});

app.get("/api/sair", (req, res) => {
usuarioLogado = null;
res.redirect("/login");
});

app.listen(3000, () => {
console.log("Servidor rodando em:");
console.log("http://localhost:3000");
});
