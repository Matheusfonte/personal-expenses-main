const { User } = require('../models');
const { hashPassword, comparePassword, generateToken } = require('../utils/auth');

async function register(req, res, next) {
  try {
    const { nome, email, senha } = req.body;

    // Garante os dados minimos antes de consultar ou gravar no banco.
    if (!nome || !email || !senha) {
      return res.status(400).json({
        mensagem: 'Nome, email e senha sao obrigatorios',
      });
    }

    // Evita duplicidade de usuario pelo email.
    const usuarioExistente = await User.findOne({ where: { email } });
    if (usuarioExistente) {
      return res.status(400).json({
        mensagem: 'Email ja cadastrado',
      });
    }

    // A senha nunca e salva pura: fica armazenada apenas como hash.
    const senhaHash = await hashPassword(senha);
    const usuario = await User.create({
      nome,
      email,
      senha: senhaHash,
    });

    // Depois do cadastro, ja devolve um token para o usuario usar as rotas protegidas.
    const token = generateToken(usuario.id);

    res.status(201).json({
      mensagem: 'Usuario cadastrado com sucesso',
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, senha } = req.body;

    // Login exige email e senha para comparar com o usuario salvo.
    if (!email || !senha) {
      return res.status(400).json({
        mensagem: 'Email e senha sao obrigatorios',
      });
    }

    // A mensagem e igual para email inexistente ou senha errada por seguranca.
    const usuario = await User.findOne({ where: { email } });
    if (!usuario) {
      return res.status(401).json({
        mensagem: 'Email ou senha invalidos',
      });
    }

    // Compara a senha enviada com o hash salvo no banco.
    const senhaValida = await comparePassword(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({
        mensagem: 'Email ou senha invalidos',
      });
    }

    // Token leva o id do usuario; ele sera lido pelo middleware de autenticacao.
    const token = generateToken(usuario.id);

    res.json({
      mensagem: 'Login realizado com sucesso',
      usuario: {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email,
      },
      token,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
};
