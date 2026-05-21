import React, { useState } from 'react';
import './App.css';

// ============================================================================
// DADOS EXPANDIDOS (MOCK)
// ============================================================================
const JOGOS_INICIAIS = [
  { 
    id: 1, 
    titulo: "Cyberpunk 2077", 
    categoria: "RPG", 
    preco: "R$ 199,90", 
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400",
    criador: "Sistema",
    reviews: [
      { id: 1, autor: "Gabriel_99", texto: "O jogo melhorou muito depois dos patches! Recomendo." },
      { id: 2, autor: "UserLinux", texto: "Roda liso no Proton. Sensacional." }
    ]
  },
  { 
    id: 2, 
    titulo: "Elden Ring", 
    categoria: "Souls-like", 
    preco: "R$ 249,00", 
    img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=400",
    criador: "Sistema",
    reviews: [{ id: 1, autor: "Arthur_M", texto: "Uma obra-prima absoluta. Difícil pra caramba." }]
  },
  { 
    id: 3, 
    titulo: "Counter-Strike 2", 
    categoria: "FPS", 
    preco: "Gratuito", 
    img: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=400",
    criador: "Sistema",
    reviews: [{ id: 1, autor: "FalleN_Fan", texto: "O tático mais absurdo que existe. Excelente atualização visual." }]
  },
  { 
    id: 4, 
    titulo: "The Witcher 3: Wild Hunt", 
    categoria: "RPG", 
    preco: "R$ 129,99", 
    img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=400",
    criador: "Sistema",
    reviews: [{ id: 1, autor: "Geralt_BR", texto: "Melhor história de RPG da década. Trilha sonora impecável." }]
  },
  { 
    id: 5, 
    titulo: "Hollow Knight", 
    categoria: "Metroidvania", 
    preco: "R$ 27,99", 
    img: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400",
    criador: "Sistema",
    reviews: [{ id: 1, autor: "BugHunter", texto: "Arte linda, jogabilidade precisa e trilha sonora maravilhosa." }]
  },
  { 
    id: 6, 
    titulo: "Age of Empires IV", 
    categoria: "Estratégia", 
    preco: "R$ 119,00", 
    img: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400",
    criador: "Sistema",
    reviews: []
  },
];

const CATEGORIAS = ["Todos", "RPG", "Souls-like", "FPS", "Metroidvania", "Estratégia", "Terror / Ação", "Corrida / Simulador"];

// ============================================================================
// COMPONENTES DE AUTENTICAÇÃO
// ============================================================================
function Header({ usuarioLogado, matriculaLogada, aoSair }) {
  return (
    <header className="vapor-header">
      <div className="logo-container">
        <div className="logo-icone">V</div>
        <span className="logo-texto">VAPOR</span>
      </div>
      {usuarioLogado && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{ textAlign: 'right', fontSize: '13px' }}>
            <div style={{ color: 'white', fontWeight: 'bold' }}>{usuarioLogado}</div>
            <div style={{ color: '#567086', fontSize: '11px' }}>Matrícula: {matriculaLogada}</div>
          </div>
          <button onClick={aoSair} style={{ backgroundColor: 'transparent', border: '1px solid #c7d5e0', color: '#c7d5e0', padding: '4px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}>Sair</button>
        </div>
      )}
    </header>
  );
}

function TelaLogin({ aoSucesso, aoAlternar }) {
  const [email, setEmail] = useState('');
  const [matricula, setMatricula] = useState('');
  return (
    <div className="card-cadastro">
      <h2>INICIAR SESSÃO</h2>
      <p className="subtitulo">Insira os dados da sua conta Vapor.</p>
      <form onSubmit={(e) => { e.preventDefault(); aoSucesso(email, matricula || "202600123"); }}>
        <label className="label-input">E-mail</label>
        <input type="email" required className="input-steam" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        <label className="label-input">Matrícula</label>
        <input type="text" required className="input-steam" placeholder="Ex: 20261109" value={matricula} onChange={e => setMatricula(e.target.value)} />
        <label className="label-input">Senha</label>
        <input type="password" required className="input-steam" placeholder="••••••••" />
        <button type="submit" className="btn-principal" style={{ marginTop: '10px' }}>Entrar</button>
      </form>
      <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', borderTop: '1px solid rgba(42, 71, 94, 0.3)', paddingTop: '15px' }}>
        <button onClick={aoAlternar} style={{ background: 'none', border: 'none', color: 'white', textDecoration: 'underline', cursor: 'pointer' }}>Criar conta</button>
      </div>
    </div>
  );
}

function TelaCadastro({ aoSucesso, aoAlternar }) {
  const [email, setEmail] = useState('');
  const [matricula, setMatricula] = useState('');
  return (
    <div className="card-cadastro">
      <h2>CRIAR CONTA</h2>
      <p className="subtitulo">Monte sua biblioteca de jogos de forma gratuita.</p>
      <form onSubmit={(e) => { e.preventDefault(); aoSucesso(email, matricula || "202600999"); }}>
        <label className="label-input">E-mail</label>
        <input type="email" required className="input-steam" placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        <label className="label-input">Matrícula</label>
        <input type="text" required className="input-steam" placeholder="Ex: 20261109" value={matricula} onChange={e => setMatricula(e.target.value)} />
        <label className="label-input">Senha</label>
        <input type="password" required className="input-steam" placeholder="••••••••" />
        <button type="submit" className="btn-principal">Continuar</button>
      </form>
      <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px', borderTop: '1px solid rgba(42, 71, 94, 0.3)', paddingTop: '15px' }}>
        <button onClick={aoAlternar} style={{ background: 'none', border: 'none', color: 'white', textDecoration: 'underline', cursor: 'pointer' }}>Iniciar sessão</button>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENTE: TELA PRINCIPAL
// ============================================================================
function TelaGaleria({ jogos, usuarioLogado, aoAdicionarJogo, aoDeletarJogo, aoEditarJogo, aoAdicionarReview, aoDeletarReview, aoEditarReview }) {
  const [busca, setBusca] = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const [abaInterna, setAbaInterna] = useState('loja');
  const [jogoSelecionado, setJogoSelecionado] = useState(null);
  const [novaReview, setNovaReview] = useState('');

  // Estados para Edição de Jogo
  const [idJogoEditando, setIdJogoEditando] = useState(null);
  const [tituloEditando, setTituloEditando] = useState('');
  const [precoEditando, setPrecoEditando] = useState('');

  // Estados para Edição de Review
  const [idReviewEditando, setIdReviewEditando] = useState(null);
  const [textoReviewEditando, setTextoReviewEditando] = useState('');

  // Estados do formulário de novo jogo
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaCategoria, setNovaCategoria] = useState('RPG');
  const [novoPreco, setNovoPreco] = useState('');
  const [novaImg, setNovaImg] = useState('');

  const jogosFiltrados = jogos.filter(jogo => {
    const correspondeBusca = jogo.titulo.toLowerCase().includes(busca.toLowerCase()) || jogo.categoria.toLowerCase().includes(busca.toLowerCase());
    const correspondeCategoria = categoriaAtiva === 'Todos' || jogo.categoria === categoriaAtiva;
    return correspondeBusca && correspondeCategoria;
  });

  const meusJogos = jogos.filter(jogo => jogo.criador === usuarioLogado);

  const submeterJogo = (e) => {
    e.preventDefault();
    aoAdicionarJogo({
      id: Date.now(),
      titulo: novoTitulo,
      categoria: novaCategoria,
      preco: novoPreco || "Gratuito",
      img: novaImg || "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400",
      criador: usuarioLogado,
      reviews: []
    });
    setNovoTitulo(''); setNovoPreco(''); setNovaImg('');
    setAbaInterna('biblioteca');
  };

  const iniciarEdicaoJogo = (jogo) => {
    setIdJogoEditando(jogo.id);
    setTituloEditando(jogo.titulo);
    setPrecoEditando(jogo.preco);
  };

  const salvarEdicaoJogo = (id) => {
    aoEditarJogo(id, tituloEditando, precoEditando);
    setIdJogoEditando(null);
  };

  const submeterReview = (e) => {
    e.preventDefault();
    if (!novaReview.trim()) return;
    const reviewCriada = { id: Date.now(), autor: usuarioLogado, texto: novaReview };
    aoAdicionarReview(jogoSelecionado.id, reviewCriada);
    setJogoSelecionado(prev => ({ ...prev, reviews: [...prev.reviews, reviewCriada] }));
    setNovaReview('');
  };

  const iniciarEdicaoReview = (review) => {
    setIdReviewEditando(review.id);
    setTextoReviewEditando(review.texto);
  };

  const salvarEdicaoReview = (reviewId) => {
    aoEditarReview(jogoSelecionado.id, reviewId, textoReviewEditando);
    setJogoSelecionado(prev => ({
      ...prev,
      reviews: prev.reviews.map(r => r.id === reviewId ? { ...r, texto: textoReviewEditando } : r)
    }));
    setIdReviewEditando(null);
  };

  const apagarReview = (reviewId) => {
    aoDeletarReview(jogoSelecionado.id, reviewId);
    setJogoSelecionado(prev => ({
      ...prev,
      reviews: prev.reviews.filter(r => r.id !== reviewId)
    }));
  };

  // Sincroniza o modal aberto se o jogo global sofrer modificações pelas funções do pai
  const jogoAtualExibido = jogoSelecionado ? jogos.find(j => j.id === jogoSelecionado.id) : null;

  return (
    <div className="container-galeria" style={{ display: 'flex', gap: '30px', alignItems: 'flex-start' }}>
      
      <aside style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0 }}>
        <div style={{ backgroundColor: '#16202d', borderRadius: '4px', padding: '10px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <button onClick={() => { setAbaInterna('loja'); setJogoSelecionado(null); }} style={{ background: abaInterna === 'loja' ? '#1a7bcb' : 'none', color: 'white', border: 'none', padding: '10px', borderRadius: '2px', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}>🛒 Loja de Jogos</button>
          <button onClick={() => { setAbaInterna('postar'); setJogoSelecionado(null); }} style={{ background: abaInterna === 'postar' ? '#1a7bcb' : 'none', color: 'white', border: 'none', padding: '10px', borderRadius: '2px', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}>➕ Publicar Jogo</button>
          <button onClick={() => { setAbaInterna('biblioteca'); setJogoSelecionado(null); }} style={{ background: abaInterna === 'biblioteca' ? '#1a7bcb' : 'none', color: 'white', border: 'none', padding: '10px', borderRadius: '2px', textAlign: 'left', cursor: 'pointer', fontWeight: 'bold' }}>📚 Meus Jogos ({meusJogos.length})</button>
        </div>

        {abaInterna === 'loja' && !jogoAtualExibido && (
          <div style={{ backgroundColor: '#16202d', borderRadius: '4px', padding: '15px' }}>
            <h4 style={{ color: '#66c0f4', margin: '0 0 10px 0', fontSize: '12px', textTransform: 'uppercase' }}>Categorias</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {CATEGORIAS.map(cat => (
                <button key={cat} onClick={() => setCategoriaAtiva(cat)} style={{ background: 'none', border: 'none', color: categoriaAtiva === cat ? '#66c0f4' : '#8f98a0', textAlign: 'left', cursor: 'pointer', fontSize: '14px', fontWeight: categoriaAtiva === cat ? 'bold' : 'normal' }}>
                  {cat} {categoriaAtiva === cat && '•'}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      <section style={{ flexGrow: 1 }}>
        
        {/* ABA 1: LOJA */}
        {abaInterna === 'loja' && !jogoAtualExibido && (
          <>
            <div style={{ marginBottom: '25px' }}><input type="text" className="input-steam" style={{ margin: 0, maxWidth: '500px' }} placeholder="Pesquise por nome ou categoria..." value={busca} onChange={e => setBusca(e.target.value)} /></div>
            <h2 style={{ color: 'white', fontWeight: '300', fontSize: '22px', margin: '0 0 20px 0' }}>DESTAQUES DA VITRINE</h2>
            <div className="grid-jogos">
              {jogosFiltrados.map(jogo => (
                <div key={jogo.id} className="card-jogo" onClick={() => setJogoSelecionado(jogo)}>
                  <img src={jogo.img} alt={jogo.titulo} className="jogo-img" />
                  <div className="jogo-detalhes">
                    <h3 className="jogo-titulo">{jogo.titulo}</h3>
                    <span className="jogo-categoria">{jogo.categoria} <span style={{color:'#3a5267'}}>• Por: {jogo.criador}</span></span>
                    <div className="vapor-compra" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="jogo-preco">{jogo.preco}</span>
                      <button className="btn-jogo">Análises ({jogo.reviews.length})</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* DETALHE DO JOGO / REVIEWS (CRUD DE REVIEWS) */}
        {abaInterna === 'loja' && jogoAtualExibido && (
          <div style={{ backgroundColor: '#16202d', padding: '25px', borderRadius: '4px', border: '1px solid #2a475e' }}>
            <button onClick={() => setJogoSelecionado(null)} style={{ background: 'none', border: 'none', color: '#66c0f4', cursor: 'pointer', marginBottom: '15px' }}>← Voltar para a Loja</button>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
              <img src={jogoAtualExibido.img} alt={jogoAtualExibido.titulo} style={{ width: '280px', height: '160px', objectFit: 'cover' }} />
              <div>
                <h2 style={{ color: 'white', margin: '0 0 10px 0' }}>{jogoAtualExibido.titulo}</h2>
                <p style={{ margin: '0 0 5px 0', color: '#8f98a0' }}>Gênero: <strong style={{ color: '#66c0f4' }}>{jogoAtualExibido.categoria}</strong></p>
                <p style={{ margin: '0 0 5px 0', color: '#8f98a0' }}>Por: <strong>{jogoAtualExibido.criador}</strong></p>
                <p style={{ color: 'white', fontSize: '20px', fontWeight: 'bold', marginTop: '15px' }}>{jogoAtualExibido.preco}</p>
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(42, 71, 94, 0.4)', paddingTop: '20px' }}>
              <h3 style={{ color: 'white', fontWeight: 'normal', fontSize: '18px', marginBottom: '15px' }}>Análises ({jogoAtualExibido.reviews.length})</h3>
              
              <form onSubmit={submeterReview} style={{ marginBottom: '25px', backgroundColor: '#10141d', padding: '15px', borderRadius: '4px' }}>
                <textarea className="input-steam" rows="2" style={{ resize: 'none' }} placeholder="Escreva uma análise..." value={novaReview} onChange={e => setNovaReview(e.target.value)} required />
                <button type="submit" className="btn-jogo">Publicar Análise</button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {jogoAtualExibido.reviews.map(rev => (
                  <div key={rev.id} style={{ backgroundColor: 'rgba(42, 71, 94, 0.2)', padding: '12px', borderRadius: '4px', borderLeft: '3px solid #66c0f4' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                      <span style={{ color: 'white', fontSize: '12px', fontWeight: 'bold' }}>👤 {rev.autor} {rev.autor === usuarioLogado && '(Você)'}</span>
                      
                      {/* CRUD DE REVIEWS: Opções visíveis apenas se a review for sua */}
                      {rev.autor === usuarioLogado && idReviewEditando !== rev.id && (
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button onClick={() => iniciarEdicaoReview(rev)} style={{ background: 'none', border: 'none', color: '#66c0f4', cursor: 'pointer', fontSize: '11px' }}>Editar</button>
                          <button onClick={() => apagarReview(rev.id)} style={{ background: 'none', border: 'none', color: '#e05a5a', cursor: 'pointer', fontSize: '11px' }}>Deletar</button>
                        </div>
                      )}
                    </div>

                    {idReviewEditando === rev.id ? (
                      <div>
                        <input type="text" className="input-steam" value={textoReviewEditando} onChange={e => setTextoReviewEditando(e.target.value)} style={{ padding: '6px', fontSize: '13px', marginBottom: '6px' }} />
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => salvarEdicaoReview(rev.id)} style={{ backgroundColor: '#4c6b22', color: 'white', border: 'none', padding: '3px 8px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px' }}>Salvar</button>
                          <button onClick={() => setIdReviewEditando(null)} style={{ backgroundColor: '#4f5d6c', color: 'white', border: 'none', padding: '3px 8px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px' }}>Cancelar</button>
                        </div>
                      </div>
                    ) : (
                      <p style={{ margin: 0, fontSize: '14px', color: '#acb2b8' }}>{rev.texto}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ABA 2: POSTAR NOVO JOGO */}
        {abaInterna === 'postar' && (
          <div style={{ maxWidth: '500px', backgroundColor: '#16202d', padding: '25px', borderRadius: '4px' }}>
            <h2>DISTRIBUIR NOVO JOGO</h2>
            <form onSubmit={submeterJogo}>
              <label className="label-input">Título do Game</label>
              <input type="text" required className="input-steam" value={novoTitulo} onChange={e => setNovoTitulo(e.target.value)} />
              <label className="label-input">Categoria</label>
              <select className="input-steam" value={novaCategoria} onChange={e => setNovaCategoria(e.target.value)}>
                {CATEGORIAS.filter(c => c !== "Todos").map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
              <label className="label-input">Preço</label>
              <input type="text" className="input-steam" placeholder="R$ 149,90 ou Gratuito" value={novoPreco} onChange={e => setNovoPreco(e.target.value)} />
              <label className="label-input">URL da Imagem</label>
              <input type="url" className="input-steam" value={novaImg} onChange={e => setNovaImg(e.target.value)} />
              <button type="submit" className="btn-principal">Colocar na Vitrine</button>
            </form>
          </div>
        )}

        {/* ABA 3: MEUS JOGOS (CRUD DE JOGOS DO USUÁRIO) */}
        {abaInterna === 'biblioteca' && (
          <>
            <h2 style={{ color: 'white', fontWeight: '300', fontSize: '22px', margin: '0 0 20px 0' }}>SUA BIBLIOTECA DE CRIAÇÕES</h2>
            <div className="grid-jogos">
              {meusJogos.length === 0 ? (
                <div style={{ gridColumn: '1/-1', padding: '40px', backgroundColor: '#16202d', color: '#8f98a0', textCenter: 'center', borderRadius: '4px' }}>Você ainda não publicou nenhum game.</div>
              ) : (
                meusJogos.map(jogo => (
                  <div key={jogo.id} className="card-jogo" style={{ cursor: 'default' }}>
                    <img src={jogo.img} alt={jogo.titulo} className="jogo-img" />
                    <div className="jogo-detalhes">
                      
                      {idJogoEditando === jogo.id ? (
                        /* Modo Formulário de Edição do Jogo */
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <input type="text" className="input-steam" value={tituloEditando} onChange={e => setTituloEditando(e.target.value)} style={{ padding: '6px', fontSize: '13px', marginBottom: 0 }} />
                          <input type="text" className="input-steam" value={precoEditando} onChange={e => setPrecoEditando(e.target.value)} style={{ padding: '6px', fontSize: '13px', marginBottom: 0 }} />
                          <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                            <button onClick={() => salvarEdicaoJogo(jogo.id)} style={{ backgroundColor: '#4c6b22', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px' }}>Salvar</button>
                            <button onClick={() => setIdJogoEditando(null)} style={{ backgroundColor: '#4f5d6c', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px' }}>Cancelar</button>
                          </div>
                        </div>
                      ) : (
                        /* Modo de Exibição Normal com Controles do CRUD */
                        <>
                          <h3 className="jogo-titulo">{jogo.titulo}</h3>
                          <span className="jogo-categoria">{jogo.categoria}</span>
                          <div className="vapor-compra" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                            <span className="jogo-preco">{jogo.preco}</span>
                            <div style={{ display: 'flex', gap: '8px' }}>
                              <button onClick={() => iniciarEdicaoJogo(jogo)} style={{ backgroundColor: '#2a475e', color: '#66c0f4', border: 'none', padding: '4px 10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px' }}>Editar</button>
                              <button onClick={() => aoDeletarJogo(jogo.id)} style={{ backgroundColor: '#a63a3a', color: 'white', border: 'none', padding: '4px 10px', borderRadius: '2px', cursor: 'pointer', fontSize: '11px' }}>Deletar</button>
                            </div>
                          </div>
                        </>
                      )}

                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

      </section>
    </div>
  );
}

// ============================================================================
// COMPONENTE CONTAINER PRINCIPAL (ESTADOS E HANDLERS GLOBAIS)
// ============================================================================
export default function App() {
  const [telaAtual, setTelaAtual] = useState('cadastro');
  const [usuario, setUsuario] = useState({ nome: '', matricula: '' });
  const [jogos, setJogos] = useState(JOGOS_INICIAIS);

  const lidarAutenticacao = (emailDigitado, matriculaDigitada) => {
    setUsuario({ nome: emailDigitado.split('@')[0], matricula: matriculaDigitada });
    setTelaAtual('galeria');
  };

  // CRUD OPERATORS - JOGOS
  const handleAdicionarJogo = (nJogo) => setJogos(prev => [nJogo, ...prev]);
  const handleDeletarJogo = (id) => setJogos(prev => prev.filter(j => j.id !== id));
  const handleEditarJogo = (id, novoTitulo, novoPreco) => {
    setJogos(prev => prev.map(j => j.id === id ? { ...j, titulo: novoTitulo, preco: novoPreco } : j));
  };

  // CRUD OPERATORS - REVIEWS
  const handleAdicionarReview = (jId, nReview) => {
    setJogos(prev => prev.map(j => j.id === jId ? { ...j, reviews: [...j.reviews, nReview] } : j));
  };
  const handleDeletarReview = (jId, rId) => {
    setJogos(prev => prev.map(j => j.id === jId ? { ...j, reviews: j.reviews.filter(r => r.id !== rId) } : j));
  };
  const handleEditarReview = (jId, rId, nTexto) => {
    setJogos(prev => prev.map(j => j.id === jId ? { ...j, reviews: j.reviews.map(r => r.id === rId ? { ...r, texto: nTexto } : r) } : j));
  };

  return (
    <div className="vapor-layout">
      <Header usuarioLogado={telaAtual === 'galeria' ? usuario.nome : null} matriculaLogada={usuario.matricula} aoSair={() => setTelaAtual('login')} />
      <main className="vapor-main">
        {telaAtual === 'cadastro' && <TelaCadastro aoSucesso={lidarAutenticacao} aoAlternar={() => setTelaAtual('login')} />}
        {telaAtual === 'login' && <TelaLogin aoSucesso={lidarAutenticacao} aoAlternar={() => setTelaAtual('cadastro')} />}
        {telaAtual === 'galeria' && (
          <TelaGaleria 
            jogos={jogos} usuarioLogado={usuario.nome}
            aoAdicionarJogo={handleAdicionarJogo} aoDeletarJogo={handleDeletarJogo} aoEditarJogo={handleEditarJogo}
            aoAdicionarReview={handleAdicionarReview} aoDeletarReview={handleDeletarReview} aoEditarReview={handleEditarReview}
          />
        )}
      </main>
      <footer className="vapor-footer">© 2026 Vapor Corporation. Protótipo com Operações Completas de CRUD no Front-End.</footer>
    </div>
  );
}