const Livro = require('../models/Livro')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if (!valores.titulo || !valores.genero || !valores.preco || !valores.qtdeExemplares || !valores.dataAquisicao) {
        return res.status(400).json({message: 'Todos os campos são obrigatórios.'})
    }

    try {
        await Livro.create(valores)
        res.status(201).json({message: 'Livro cadastrado com sucesso.'})
    } catch (err) {
        console.error('Não foi possível cadastrar o livro.', err)
        res.status(500).json({message: 'Não foi possível cadastrar o livro.'})
    }
}

const listar = async (req, res) => {
    try {
        const dados = await Livro.findAll()

        if(!dados) {
            return res.status(404).json({ message: 'Livro não encontrado.'})
        }
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível listar o livro.', err)
        res.status(500).json({message: 'Não foi possível listar o livro.'})
    }
}

const consultar = async (req, res) => {
    const id = req.params.id

    try {
        const dados = await Livro.findByPk(id)
        if (!dados) {
            return res.status(404).json({message: 'Livro não encontrado.'})
        }
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possivel encontrar o livro.', err)
        res.status(500).json({message: 'Não foi possivel encontrar o livro.'})
    }
}

const apagar = async (req, res) => {
    const id = req.params.id
    try {
        const dados = await Livro.findByPk(id)
        if (!dados) {
            return res.status(404).json({message: 'Livro não encontrado no banco de dados.'})
        } else {
            await Livro.destroy({ where: { codLivro: id } } )
            res.status(200).json({message: 'Livro apagado com sucesso.'})
        }
    } catch (err) {
        console.error('Não foi possível apagar o livro', err)
        res.status(500).json({message: 'Não foi possível apagar o livro.'})
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body

    try {
        let dados = await Livro.findByPk(id)
        if (!dados) {
            return res.status(404).json({ message: 'Livro não encontrado no banco de dados.'})
        } else {
            await Livro.update(valores, {where: { codLivro: id } } )
            dados = await Livro.findByPk(id)
            res.status(200).json(dados)
        }
    } catch (err) {
        console.error('Não foi possível atualizar o livro.', err)
        res.status(500).json({message: 'Não foi possível atualizar o livro.'})
    }
}

module.exports = { cadastrar, listar, consultar, apagar, atualizar}