const express = require('express')
const router = express.Router()
const service = require('../service/service')

router.post('/registro', async (req, res) => {
    try {
        const { login, senha } = req.body

        await service.cadastro(login, senha)

        res.json({ msg: "Desenvolvedor cadastrado com sucesso" })
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

router.post('/login', async (req, res) => {
    try {
        const { login, senha } = req.body

        await service.loginDev(login, senha)

        res.json({ msg: "Login OK" })
    } catch (err) {
        res.status(401).json({ error: err.message })
    }
})

module.exports = router