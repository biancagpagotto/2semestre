const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "discoteca"
})

// Testar a conexão
db.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar:", erro)
    } else {
        console.log("Conectado ao BD")
    }
})

// Listar todos os discos
const mostrarDiscos = (req, res) => {
    const sql = "SELECT id, album, artista, genero, imagem_url AS imagem, preco FROM discos"
    db.query(sql, (erro, resultados) => {
        if (erro) {
            console.error("Erro na consulta SQL:", erro) // Adicionado para você ver o erro no terminal se falhar
            return res.status(500).json({ erro: "Erro ao consultar o BD" })
        }
        // Alterado de .send() para .json() para garantir que o frontend receba um JSON válido
        return res.status(200).json(resultados) 
    })
}

// Cadastrar Discos
const novoDisco = (req, res) => {
    const { album, artista, genero, imagem, preco } = req.body

    if (album && artista && genero && imagem && preco) {
        const sql = "INSERT INTO discos (album, artista, genero, imagem_url, preco) VALUES (?, ?, ?, ?, ?)"
        const valores = [album, artista, genero, imagem, preco]

        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                console.error("Erro no INSERT SQL:", erro) // Adicionado para depuração
                return res.status(500).json({ erro: "Erro ao inserir disco" })
            }
            return res.status(201).json({ mensagem: "Disco cadastrado com sucesso" })
        })
    } else {
        return res.status(400).json({ erro: "Preencha todos os campos" })
    }
}

const app = express()

// Middlewares
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const porta = 3000

// Rotas
app.get("/listar", mostrarDiscos)
app.post("/cadastrar", novoDisco)

app.listen(porta, () => {
    console.log(`Servidor rodando (alegria) porta ${porta}`)
})