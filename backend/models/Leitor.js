const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Leitor = db.define('leitor', {
    codLeitor: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    telefone: {
        type: DataTypes.STRING(14),
        allowNull: false
    }

},{

    timestamps: false,
    tableName: 'leitores'
})

module.exports = Leitor