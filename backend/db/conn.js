const { Sequelize } = require('sequelize')

const db = new Sequelize('db_biblioteca', 'root', 'luiza', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db