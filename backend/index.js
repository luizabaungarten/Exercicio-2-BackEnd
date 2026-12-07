const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')
const leitorController = require('./controller/leitor.controller')
const livroController = require('./controller/livro.controller')

const PORT = 3000
const hostname = 'localhost'

// Middleware --------------------------------------------------------

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

// Rotas -------------------------------------------------------------

// Rotas do Leitor
app.post('/leitor', leitorController.cadastrar)
app.get('/leitores', leitorController.listar)
app.get('/leitor/:id', leitorController.consultar)
app.delete('/leitor/:id', leitorController.apagar)
app.put('/leitor/:id', leitorController.atualizar)

// Rotas do Livro
app.post('/livro', livroController.cadastrar)
app.get('/livros', livroController.listar)
app.get('/livro/:id', livroController.consultar)
app.delete('/livro/:id', livroController.apagar)
app.put('/livro/:id', livroController.atualizar)

app.get('/', (req, res) => {
    res.status(200).json({message: 'Aplicação rodando no banco de dados.'})
})

// Server ------------------------------------------------------------

conn.sync()
.then(() => {
    app.listen(PORT, hostname, () => {
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err) => {
    console.error('Erro de conexão com o banco de dados.', err)
})