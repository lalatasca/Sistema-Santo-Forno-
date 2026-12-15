import { useEffect, useState } from 'react';

function App() {
  // Prateleira com os produtos vindos do banco
  const [produtos, setProdutos] = useState([]);

  // Campos do formulário de cadastro
  const [nome, setNome] = useState('');
  const [categoria, setCategoria] = useState('Pães Italianos');
  const [preco, setPreco] = useState('');

  // Mensagem de erro vinda do back-end
  const [erro, setErro] = useState('');

  // Busca os produtos no back-end
  function carregarProdutos() {
    fetch('/api/produtos')
      .then((resposta) => resposta.json())
      .then((dados) => setProdutos(dados))
      .catch(() => setErro('Não foi possível carregar os produtos.'));
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  // Envia o novo produto para o back-end ao clicar em "Cadastrar"
  async function handleCadastrar(event) {
    event.preventDefault();
    setErro('');

    const resposta = await fetch('/api/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, categoria, preco }),
    });

    const dados = await resposta.json();

    // Se o back-end recusou (status 400 ou 500), mostra a mensagem na tela
    if (!resposta.ok) {
      setErro(dados.erro || 'Erro ao cadastrar produto.');
      return;
    }

    // Limpa os campos e atualiza a lista na tela
    setNome('');
    setPreco('');
    carregarProdutos();
  }

  return (
    <main style={{ maxWidth: '600px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
      <h1>Produtos da Santo Forno</h1>

      <form onSubmit={handleCadastrar} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Nome do produto (ex: Torta de Frango com Catupiry)"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
          <option value="Pães Italianos">Pães Italianos</option>
          <option value="Especiais da Casa">Especiais da Casa</option>
          <option value="Massas Artesanais">Massas Artesanais</option>
          <option value="Tortas">Tortas</option>
          <option value="Santa Colmeia">Santa Colmeia</option>
          <option value="Alvorada da Serra">Alvorada da Serra</option>
          <option value="Belo Sapore">Belo Sapore</option>
        </select>

        <input
          type="number"
          step="0.01"
          placeholder="Preço (R$)"
          value={preco}
          onChange={(e) => setPreco(e.target.value)}
        />

        <button type="submit">Cadastrar</button>

        {erro && <p style={{ color: 'red', margin: 0 }}>{erro}</p>}
      </form>

      <ul>
        {produtos.map((produto) => (
          <li key={produto.id} style={{ marginBottom: '8px' }}>
            <strong>{produto.nome}</strong> | {produto.categoria} | R$ {Number(produto.preco).toFixed(2).replace('.', ',')}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;