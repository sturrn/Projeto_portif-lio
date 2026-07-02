const API = window.location.hostname === "localhost" ||  window.location.hostname === "127.0.0.1"
? "http://localhost:3000"
: "https://projeto-portif-lio.onrender.com";

//funções integradas ao backend
async function publicarArte(event) {
    event.preventDefault();
    
    const nome = document.getElementById("nome").value;
    const imagemFile = document.getElementById("imagem").files[0]; //pra puxar a imagem
    const descricao = document.getElementById("descricao").value;
    const detalhes = document.getElementById("detalhes").value;
    const preco = document.getElementById("preco").value;

    // converter a imagem pra base64 pra funcionar
    let imagem = "";
    if (imagemFile) {
        imagem = await new Promise((resolve) => {
            const reader = new FileReader(); //cria um leitor de arquivos
            reader.onload = (e) => resolve(e.target.result); //quando o arquivo for lido resolve a promessa / e.target.result tem a string em base64 da imagem
            //promessa é responsável por esperar o resultado do leitor, e quando tiver o resultado, ele é passado pra função resolve, que é a função que vai retornar o resultado da promessa
            reader.readAsDataURL(imagemFile); //le o arquivo e converte pra base64 pra poder ser lido no backend
        });
    }

    // Pegar o email do usuário logado
    const usuarioEmail = localStorage.getItem("usuarioLogado");
    
    if (!usuarioEmail) {
        alert("Você precisa estar logado para publicar uma arte!");
        return;
    }

    const novaArte = {nome, imagem, descricao, detalhes, preco, usuario_email: usuarioEmail};

     try {
        const resposta = await fetch(`${API}/acervo`, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(novaArte)});

        const dados = await resposta.json();
        if (!resposta.ok) {
            alert(dados.erro);
            return;
        }
        alert("Arte publicada com sucesso!");
        // Limpar o formulário
        document.getElementById("nome").value = "";
        document.getElementById("imagem").value = "";
        document.getElementById("descricao").value = "";
        document.getElementById("detalhes").value = "";
        document.getElementById("preco").value = "";
        document.getElementById("preview").innerHTML = "";
    } catch (erro) {
        console.log(erro);
        alert("Erro ao publicar arte. Tente novamente!");
    }
};

async function carregarArtes() {
    const acervo = document.getElementById("acervo");

    if (!acervo) return;
    try {
        const resposta = await fetch(`${API}/acervo`);
        const artes = await resposta.json();
        acervo.innerHTML = ""

        for (let arte of artes) {
            acervo.innerHTML += `
            <div class="artes">
            <h2>${arte.nome}</h2>
            <img src="${arte.imagem}" alt="${arte.nome}" />
            <p>Descrição: ${arte.descricao}</p>
            <p>Informações adicionais: ${arte.detalhes}</p>
            <p>Preço: ${arte.preco}</p>
            <p>Status: ${arte.ativo ? "Ativo" : "Inativo"} </p>
            <br>
            <button onclick="removerArte('${arte.id}')">X</button>
           <button onclick="alterarStatus('${arte.id}')">Alterar Status </button>

            <br>
            </div>
            `
        }
    } catch (erro) {
        console.log(erro);
    }
};

async function removerArte(id) {
     await fetch(`${API}/acervo/${id}`, {
        method: "DELETE"
    })
    carregarArtes();
};

async function alterarStatus(id){
  await fetch(`${API}/acervo/${id}`,{
    method:"PUT"
  })
  carregarArtes();
}


const dropArea = document.getElementById("dropArea");
const input = document.getElementById("imagem");
const preview = document.getElementById("preview");

if (dropArea && input && preview) {
    // selecionar arquivo quando clicar
    dropArea.addEventListener("click", () => {
      input.click();
    });

    //mostrar imagem quando escolher arquivo pelo seletor
    input.addEventListener("change", (e) => {
      const file = e.target.files[0];
      showImage(file);
    });

    // permite o drop de arquivos
    dropArea.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropArea.classList.add("hover"); //mostrar quando pode soltar o arquivo
    });

    dropArea.addEventListener("dragleave", () => {
      dropArea.classList.remove("hover");
    }); //remover o efeito hover quando o arquivo sai da area

    dropArea.addEventListener("drop", (e) => {
      e.preventDefault();
      dropArea.classList.remove("hover"); //tira o efeito de hover

      const file = e.dataTransfer.files[0]; //pega o arquivo

      if (file && file.type.startsWith("image/")) {
        showImage(file);
      } else {
        alert("Envie apenas imagens.");
      } //verifica se é realmente uma imgamem
    });

    // mostrar preview dentro do html
    function showImage(file) {
      const reader = new FileReader();

      reader.onload = () => {
        preview.innerHTML = `
          <img src="${reader.result}" alt="Preview">
        `;
      };

      reader.readAsDataURL(file);
    }
}



carregarArtes();



//perfil
function mostrar(id) {
    const abas = document.querySelectorAll(".aba");

    abas.forEach(aba => {
        aba.classList.remove("ativa");
    });

    document.getElementById(id).classList.add("ativa");
}


//entrar
const API = "http://localhost:3000";

// LOGIN ADMIN
async function loginAdmin() {

    const senha = document.getElementById("senhaAdmin").value;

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
            document.getElementById("mensagem").innerText =
                dados.erro;
            return;
        }

        localStorage.setItem("admin", "true");

        document.getElementById("login").style.display = "none";
        document.getElementById("painel").style.display = "block";

        carregarUsuarios();

    } catch (erro) {

        console.error (erro);

        document.getElementById("mensagem").innerText =
            "Erro ao conectar com o servidor";
    }
}

// LISTAR USUÁRIOS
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

            const item =
                document.createElement("li");

            item.innerHTML = `
                <strong>${usuario.nome}</strong>
                <br>
                ${usuario.email}
                <br><br>

                <button
                    onclick="removerUsuario(${usuario.id})">
                    Remover Usuário
                </button>

                <hr>
            `;

            lista.appendChild(item);
        });

    } catch (erro) {

        console.error(
            "Erro ao carregar usuários:",
            erro
        );
    }
}

// REMOVER USUÁRIO
async function removerUsuario(id) {

    if (!confirm("Deseja remover este usuário?")) {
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

        console.error(
            "Erro ao remover usuário:",
            erro
        );
    }
}

// SAIR
function logout() {

    localStorage.removeItem("admin");

    location.reload();
}


async function carregarMinhasArtes() {

    const usuario =


    

        JSON.parse(localStorage.getItem("usuario"));

    if (!usuario) return;

    const resposta = await fetch(
        `http://localhost:3000/api/artes/${usuario.id}`
    );

    const artes = await resposta.json();

    const container =
        document.getElementById("minhasArtes");

    container.innerHTML = "";

    artes.forEach(arte => {

        container.innerHTML += `
            <div class="arte">

                <h3>${arte.nome}</h3>

                <img
                    src="${arte.imagem}"
                    width="250"
                >

                <p>${arte.descricao}</p>

                <p>R$ ${arte.preco}</p>

            </div>
        `;
    });
}

window.onload = () => {

    const admin =
        localStorage.getItem("admin");

    if (admin === "true") {

        document.getElementById("login").style.display =
            "none";

        document.getElementById("painel").style.display =
            "block";

        carregarUsuarios();
    }

    carregarMinhasArtes();
};