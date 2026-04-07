const express = require('express')
const http = require('http')
const BodyParser = require('body-parser')

const app = express()

const login = require('./routes/login')

const server = http.createServer(app)

const port = 50555

app.set('view engine', 'ejs')
app.use(express.static(__dirname + '/public'))

app.use(BodyParser.urlencoded({extended: false}))
app.use(BodyParser.json())


app.use('/login', login)

server.listen(port, () => {
    console.log(`Servidor rodando na porta ` + port)
})