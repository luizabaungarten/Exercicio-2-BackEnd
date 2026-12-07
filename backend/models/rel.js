const Leitor = require('./Leitor')
const Livro = require('./Livro')

Leitor.hasMany(Livro, {
    foreignKey: 'idLivro',
    as: leitorLivro,
    onDelete: 'CASCADE'
})

Livro.belongsTo(Leitor, {
    foreignKey: 'idLivro',
    as: 'livroLeitor',
})

module.exports = { Leitor, Livro}