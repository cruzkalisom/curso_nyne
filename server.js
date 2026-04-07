const express = require('express')
const http = require('http')

const app = express()

const server = http.createServer(app)

const port = 50553

app.get('/adm', (req, res) => {
    res.send('Olá Mundo!')
})

server.listen(port, () => {
    console.log(`Servidor rodando na porta ` + port)
})