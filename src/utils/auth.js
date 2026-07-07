const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Hash de senha com bcrypt
async function hashPassword(password) {
  // Salt deixa o hash mais seguro contra ataques de tabela pronta.
  const salt = await bcrypt.genSalt(10);
  // Retorna o hash que sera salvo no banco.
  return bcrypt.hash(password, salt);
}

// Comparar senha com hash
async function comparePassword(password, hash) {
  // bcrypt compara a senha digitada com o hash armazenado.
  return bcrypt.compare(password, hash);
}

// Gerar token JWT
function generateToken(userId) {
  // O token guarda apenas o id do usuario e expira conforme o .env.
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
}

// Verificar token JWT
function verifyToken(token) {
  try {
    // Se o token for valido, retorna o payload decodificado.
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    // Token invalido ou expirado retorna null para o middleware tratar.
    return null;
  }
}

module.exports = {
  hashPassword,
  comparePassword,
  generateToken,
  verifyToken,
};
