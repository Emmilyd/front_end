const inputUpload = document.getElementById('meu-upload')
var urlImagem = ""
var nome = ""

inputUpload.addEventListerner('change', function(event) {
    const arquivo = event.target.files[0]

    if (arquivo) {
        urlImagem = arquivo.name
    } else {
        console.log("Nenhum arquivo selecionado!");
    }
})

const nome = document.getElementById("nome")
const button = document.getElementById("btn")

button.addEventListener("click", () => {
    nome = nome.value
    criarUsuario()
})

async function criarUsuario() {
    const novousuario = { "nome": nome, "url": urlImagem }

    const resposta = await fetch('https://localhost:3333/alunos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoUsuario)
    });

    const resultado = await resposta.json();
    console.log('Criado com sucesso', resultado);
    
}