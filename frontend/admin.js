const API = "http://localhost:3000";

async function loginAdmin() {

    const senha =
        document.getElementById("senhaAdmin").value;

    try {

        const resposta = await fetch(
            `${API}/api/admin/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ senha })
            }
        );

        const dados = await resposta.json();

        if (!resposta.ok) {

            document.getElementById("mensagem")
                .innerText = dados.erro;

            return;
        }

        localStorage.setItem("admin", "true");

        document.getElementById("login")
            .style.display = "none";

        document.getElementById("painel")
            .style.display = "block";

        carregarUsuarios();

    } catch (erro) {

        document.getElementById("mensagem")
            .innerText =
            "Erro ao conectar ao servidor";
    }
}

async function carregarUsuarios() {

    try {

        const resposta =
            await fetch(`${API}/api/usuarios`);

        const usuarios =
            await resposta.json();

        const lista =
            document.getElementById("listaUsuarios");

        lista.innerHTML = "";

        usuarios.forEach(usuario => {

            lista.innerHTML += `
                <li>
                    <strong>${usuario.nome}</strong>
                    <br>
                    ${usuario.email}
                    <br><br>

                    <button onclick="removerUsuario(${usuario.id})">
                        Remover
                    </button>

                    <hr>
                </li>
            `;
        });

    } catch (erro) {

        console.log(erro);
    }
}

async function removerUsuario(id) {

    if (!confirm("Remover usuário?")) {
        return;
    }

    try {

        const resposta =
            await fetch(
                `${API}/api/usuarios/${id}`,
                {
                    method: "DELETE"
                }
            );

        const dados =
            await resposta.json();

        alert(dados.mensagem);

        carregarUsuarios();

    } catch (erro) {

        console.log(erro);
    }
}

function logout() {

    localStorage.removeItem("admin");

    location.reload();
}

window.onload = () => {

    if (
        localStorage.getItem("admin") === "true"
    ) {

        document.getElementById("login")
            .style.display = "none";

        document.getElementById("painel")
            .style.display = "block";

        carregarUsuarios();
    }
};