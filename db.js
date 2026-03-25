//importat o msqly2
const mysql = require('mysql2')
require('dotenv').config()

//criar a conexão
const conexao = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
})
//conect
conexao.connect((erro) => {
    if(erro){
        console.log("Erro: ", erro)
    }else{
        console.log("Conectado ao banco de dados")
    }
})
module.exports = conexao