const db = require('../db')

const createUser = (login, senha) => {
    return new Promise((resolve, reject) => {
        const sql = "INSERT INTO desenvolvedor (login, senha) VALUES (?, ?)"
        db.query(sql, [login, senha], (err, result) => {
            if (err) return reject(err)
            resolve(result)
        })
    })
}

const findByLogin = (login) => {
    return new Promise((resolve, reject) => {
        const sql = "SELECT * FROM desenvolvedor WHERE login = ?"
        db.query(sql, [login], (err, result) => {
            if (err) return reject(err)
            resolve(result[0])
        })
    })
}

module.exports = { createUser, findByLogin }