const Leitor = require('../models/Leitor')

const cadastrar = async (req, res) => {
    const valores = req.body
    console.log(valores)

    if( !valores.nome || !valores.email || !valores.telefone) {
        return res.status(400).json({message: 'Todos os campos são obrigatórios.'})
    }

    try{
        await Leitor.create(valores)
        res.status(201).json({message: 'Leitor cadastrado com sucesso.'})
    } catch (err) {
        console.error('Não foi possível cadastrar o leitor.', err)
        res.status(500).json({message: 'Não foi possível cadastrar o leitor.'})
    }
}

const listar = async ( req, res) => {
    try{
        const dados = await Leitor.findAll()
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível listar o leitor.', err)
        res.status(500).json({message: 'Não foi possível listar o leitor.'})
    }
}

const consultar = async (req, res) => {
    const id = req.params.id

    try{
        const dados = await Leitor.findByPk(id)
        if (!dados) {
            return res.status(404).json({message: 'Leitor não encontrado.'})
        }
        res.status(200).json(dados)
    } catch (err) {
        console.error('Não foi possível encontrar o leitor.')
        res.status(500).json({message: 'Não foi possível encontrar o leitor.'})
    }
}

const apagar = async (req, res) => {
    const id = req.params.id
    
    try{
        const dados = await Leitor.findByPk(id)
        if(!dados) {
            res.status(404).json({message: 'Leitor não encontrado no banco de dados.'})
        } else {
            await Leitor.destroy({where: {codLeitor: id}})
            res.status(200).json({message: 'Leitor excluído com sucesso.'})
        }
    } catch (err) {
        console.error('Não foi possível excluir o leitor', err)
        res.status(500).json({message: 'Não foi possível excluir o leitor.'})
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body

    try {
        let dados = await Usuario.findByPk(id)
        if (!dados) {
            res.status(404).json({message: 'Leitor não encontrado no banco de dados.'})
        } else {
            await Leitor.update(valores, { where: {codLeitor: id } } )
            dados = await Leitor.findByPk(id)
            res.status(200).json(dados)
        }
    } catch (err) {
        console.error('Não foi possível atualizar o leitor.', err)
        res.status(500).json({ message: 'Não foi possível atualiza o leitor.'})
    }
}

module.exports = { cadastrar, listar, consultar, apagar, atualizar }