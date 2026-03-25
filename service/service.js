const bcrypt = require('bcryptjs')
const repo = require('../repository/repository')

const cadastro = async (login, senha) => {
    const senhaHash = await bcrypt.hash(senha, 10)
    return await repo.createUser(login, senhaHash)
}

const loginDev = async (login, senha) => {
    const user = await repo.findByLogin(login)

    if (!user) {
        throw new Error("Usuário não encontrado")
    }

    const senhaValida = await bcrypt.compare(senha, user.senha)

    if (!senhaValida) {
        throw new Error("Senha inválida")
    }

    return user
}

module.exports = { cadastro, loginDev }