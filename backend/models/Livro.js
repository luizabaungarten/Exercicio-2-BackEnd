const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Livro = db.define('livro', {
    codLivro: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    genero: {
        type: DataTypes.ENUM('FICCAO' , 'TECNICO'),
        allowNull: false
    },
    preco: {
        type: DataTypes.FLOAT(10,2),
        allowNull: false
    },
    qtdeExemplares: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    dataAquisicao: {
        type: DataTypes.DATE,
        allowNull: false
    }

},{

    timestamps: false,
    tableName: 'livros'
})

module.exports = Livro