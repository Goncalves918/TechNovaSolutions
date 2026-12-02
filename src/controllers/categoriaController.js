// SERVICE: a logica de Categoria e o SQL que vai para o banco.
const { db } = require("../config/db");

async function listarCategorias() {
  const [linhas] = await db.query("SELECT * FROM categorias");
  return linhas;
}

async function buscarCategoriaPorId(id) {
  const [linhas] = await db.query("SELECT * FROM categorias WHERE id = ?", [id]);
  return linhas[0];
}

function validarCategoria(dados) {
  if (!dados || !dados.nome) return "O nome e obrigatorio";
  return null;
}

async function criarCategoria(dados) {
  const [resultado] = await db.query("INSERT INTO categorias (nome) VALUES (?)", [
    dados.nome,
  ]);
  return await buscarCategoriaPorId(resultado.insertId);
}

async function deletarCategoria(id) {
  const [resultado] = await db.query("DELETE FROM categorias WHERE id = ?", [id]);
  return resultado.affectedRows > 0;
}

module.exports = {
  validarCategoria,
  listarCategorias,
  buscarCategoriaPorId,
  criarCategoria,
  deletarCategoria,
};

const categoriaService = require("../services/categoriaService");

async function listar(req, res, next) {
  try {
    const categorias = await categoriaService.listarCategorias();
    res.status(200).json(categorias);
  } catch (err) {
    next(err);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const categoria = await categoriaService.buscarCategoriaPorId(req.params.id);
    if (!categoria) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(categoria);
  } catch (err) {
    next(err);
  }
}

async function criar(req, res, next) {
  try {
    const erroValidacao = categoriaService.validarCategoria(req.body);
    if (erroValidacao) {
      return res.status(400).json({ erro: erroValidacao });
    }
    const novaCategoria = await categoriaService.criarCategoria(req.body);
    res.status(201).json(novaCategoria);
  } catch (err) {
    next(err);
  }
}

async function deletar(req, res, next) {
  try {
    const apagou = await categoriaService.deletarCategoria(req.params.id);
    if (!apagou) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listar,
  buscarPorId,
  criar,
  deletar,
};

// ROTA: recebe a requisicao HTTP e chama o controller.
const express = require("express");
const categoriaController = require("../controllers/categoriaController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

router.get("/", categoriaController.listar);
router.get("/:id", validarId, categoriaController.buscarPorId);
router.post("/", categoriaController.criar);
router.delete("/:id", validarId, categoriaController.deletar);

module.exports = router;

const categoriaRoutes = require("./categoriaRoutes");

router.use("/categorias", categoriaRoutes);

const [linha] = await db.query(
  "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id"
);

const [linhas] = await db.query(
  "SELECT tarefas.*, categorias.nome AS categoria FROM tarefas LEFT JOIN categorias ON tarefas.categoria_id = categorias.id WHERE tarefas.id = ?",
  [id]
);

const [resultados] = await db.query(
  "INSERT INTO tarefas (titulo, prioridade, status, categoria_id) VALUES (?, ?, ?, ?)",
  [dados.titulo, dados.prioridade, dados.status, dados.categoria_id]
);

const [resultado] = await db.query(
  "UPDATE tarefas SET titulo = ?, prioridade = ?, status = ?, categoria_id = ? WHERE id = ?",
  [dados.titulo, dados.prioridade, dados.status, dados.categoria_id, id]
);

if (err.code === "ER_NO_REFERENCED_ROW_2") {
  res.status(400).json({ erro: "A categoria informada nao existe" });
  return;
}

if (err.code === "ER_ROW_IS_REFERENCED_2") {
  res.status(409).json({ erro: "A categoria tem tarefas e nao pode ser apagada" });
  return;
}

async function atualizarCategoria(id, dados) {
  const [resultado] = await db.query("UPDATE categorias SET nome = ? WHERE id = ?", [
    dados.nome,
    id,
  ]);
  if (resultado.affectedRows === 0) return null;
  return await buscarCategoriaPorId(id);
}

async function atualizar(req, res, next) {
  try {
    const erroValidacao = categoriaService.validarCategoria(req.body);
    if (erroValidacao) {
      return res.status(400).json({ erro: erroValidacao });
    }
    const categoriaAtualizada = await categoriaService.atualizarCategoria(
      req.params.id,
      req.body
    );
    if (!categoriaAtualizada) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(categoriaAtualizada);
  } catch (err) {
    next(err);
  }
}

router.put("/:id", validarId, categoriaController.atualizar);
router.patch("/:id", validarId, categoriaController.atualizar);

if (err.type === "entity.parse.failed") {
  res.status(400).json({ erro: "O JSON enviado esta mal escrito" });
  return;
}


