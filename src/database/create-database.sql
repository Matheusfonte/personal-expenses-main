-- Cria o banco de dados se ele ainda nao existir.
CREATE DATABASE IF NOT EXISTS personal_expenses
  -- utf8mb4 permite armazenar textos com acentos e caracteres especiais.
  CHARACTER SET utf8mb4
  -- Collation define a comparacao/ordenacao dos textos no banco.
  COLLATE utf8mb4_unicode_ci;
