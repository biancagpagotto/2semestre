const API_URL = "http://localhost:3000"

const btnCadastrar = document.getElementById("btnCadastrar")
const btnCncelar = document.getElementById("btnCancelar")
const modal = document.getElementById("modalCadastro")
const form = document.getElementById("formDisco")
const lista = document.getElementById("listarDiscos")
const mensagemVazia = document.getElementById("mensagemVazia")

let idEditando = null

btnCadastrar.addEventListener("click", () =>{
    modal.showModal()
})
btnCancelar.addEventListener("click", () =>{
    modal.close()
})

modal.addEventListener("close", ()=>{
    idEditando = null
    form.reset()
})

//Carregar os discos do BD (GET)
async function  carregarDiscos() {
    try{
        const resposta = await fetch(API_URL + '/listar')
        const discos = await resposta.json()

        lista.innerHTML=""

        if(discos.lenght == 0){
            mensagemVazia.hidden = false
            lista.appendChild(mensagemVazia)
            return
        }

        mensagemVazia.hidden = true
        //Renderize os discos encontrados
discos.forEach(discos =>{
            criarCard(discos.album, discos.artista, discos.genero, discos.imagem, discos.preco)
        })
    }catch (erro){
        console.error("Erro ao carregar disco: ", erro)
        alert("N]ão foi possivel conectar ao servidor")
    }

}
//Cadastrar novo Discos (POST)

form.addEventListener("submit",async (evento)=>{
    evento.preventDefault()

    const novoDisco = {
    album: document.getElementById("album").value.trim(),
    artista: document.getElementById("artista").value.trim(),
    genero: document.getElementById("genero").value.trim(),
    imagem: document.getElementById("imagem").value.trim(),
    preco: Number(document.getElementById("preco").value)
    }
    try{
        const resposta = await fetch(API_URL + '/cadastrar',{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoDiscos)

        })

        if(resposta.ok){
        form.reset()
            modal.close()
            carregarDiscos()
        }else{
            alert("Erro ao salvar discos. Verifique BD")
        }
    }catch{
        console.error("Erro na requisição:", erro)
        alert("Erro de conexão com o servidor")
    }

})

async function atualizarDisco(id) {
    const discoAtualizado = {
        album: document.getElementById("album").value.trim(),
        artista: document.getElementById("artista").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        imagem: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    }
    try{
        const resposta = await fetch(API_URL + '/atualizar/'+ id, {
            method: "PUT",
            headers:{
                "Content-type": "aaplication/json"
            },
            body: JSON.stringify(discoAtualizado)
        })
        if(resposta.ok){
            modal.close()
            carregarDiscos()
        }else{
            alert("Erro ao atualizar disco. Verificar BD")
        }
    }catch (erro){
        console.error("")
    }
}

function criarCard(album, artista, genero, imagem, preco){
    const card = document.createElement("article")
    card.classList.add("card-disco")

    const capa = document.createElement("div")
    capa.classList.add("capa")

    const imagemCapa = document.createElement("img")
    imagemCapa.src = imagem
    capa.appendChild(imagemCapa)

    const info = document.createElement("div")
    info.classList.add("info-disco")

    const titulo = document.createElement("h3")
    titulo.textContent = album

    const nomeArtista = "Artista: " + artista
    const nomeGenero = document.createElement("p")
    nomeGenero.textContent = "Gênero: " + genero

    const valor = document.createElement("strong")
    valor.classList.add("preco")
    valor.textContent = preco.toLocaleString("pt-BR",
    {style:"currency", currency:"BRL"})

    info.append(titulo,nomeArtista,nomeGenero,valor)
    card.append(capa,info)
    lista.appendChild(card)
}
carregarDiscos()