const userModel = require("../models/userModel")

function createUser(nome, emall, senha) {


    userModel.addUser(nome, emall, senha)
    return "Usúario criado com sucesso"
}

function listUsers () {

    return userModel.getUsers()

}

MediaSourceHandle.exports = {createUser, listUsers}

    
