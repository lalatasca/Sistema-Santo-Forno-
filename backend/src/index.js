import 'dotenv/config';
import express from 'express';
import prisma from './prisma.js';

const app = express();
const porta = process.env.PORT || 3000;

// Permite que o servidor entenda requisições com corpo em JSON
app.use(express.json());

// Rota simples para verificar se o servidor está no ar
app.get('/api/saude', (req, res) => {
  res.json({ status: 'ok' });
});

// Rota que busca os produtos ativos no banco, ordenados pelo nome
app.get('/api/produtos', async (req, res) => {
  try {
    const produtos = await prisma.produto.findMany({
      where: {
        ativo: true,
      },
      orderBy: {
        nome: 'asc',
      },
    });

    res.json(produtos);
  } catch (erro) {
    console.error('Erro ao buscar produtos:', erro);
    res.status(500).json({ erro: 'Não foi possível carregar os produtos.' });
  }
});

// ⬇️ NOVO BLOCO ADICIONADO: Rota para cadastrar um produto novo
app.post('/api/produtos', async (req, res) => {
  const { nome, categoria, preco } = req.body;
  const precoNumero = Number(preco);

  // Regra 1: nome não pode estar vazio
  if (!nome || !nome.trim()) {
    return res.status(400).json({ erro: 'O nome do produto é obrigatório.' });
  }

  // Regra 2: categoria não pode estar vazia
  if (!categoria || !categoria.trim()) {
    return res.status(400).json({ erro: 'A categoria do produto é obrigatória.' });
  }

  // Regra 3: preço precisa ser um número maior que zero
  if (Number.isNaN(precoNumero) || precoNumero <= 0) {
    return res.status(400).json({ erro: 'O preço deve ser um número maior que zero.' });
  }

  try {
    const novoProduto = await prisma.produto.create({
      data: {
        nome: nome.trim(),
        categoria: categoria.trim(),
        preco: precoNumero,
      },
    });

    res.status(201).json(novoProduto);
  } catch (erro) {
    console.error('Erro ao cadastrar produto:', erro);
    res.status(500).json({ erro: 'Não foi possível cadastrar o produto.' });
  }
});

// Inicia o servidor na porta configurada
app.listen(porta, () => {
  console.log(`Servidor da Santo Forno rodando em http://localhost:${porta}`);
});