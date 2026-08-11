import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI, getDB } from '../db/state';
import SimpleChart from '../components/SimpleChart';
import { 
  Users, 
  TrendingUp, 
  Settings, 
  AlertTriangle, 
  BookOpen, 
  HelpCircle, 
  Check, 
  X, 
  Plus, 
  Trash, 
  Edit,
  MailWarning,
  DollarSign
} from 'lucide-react';

export default function AdminDashboard() {
  const { navigateTo, currentUser, showSuccess, syncState, triggerError, dbState } = useApp();
  const [activeTab, setTab] = useState('associates'); // associates | metrics | marketing | alerts | blog | faq

  // Listagem de associados e métricas
  const [associates, setAssociates] = useState([]);
  
  // Estados para CRUD Blog
  const [blogList, setBlogList] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [postTitle, setPostTitle] = useState('');
  const [postSummary, setPostSummary] = useState('');
  const [postContent, setPostContent] = useState('');
  const [postCover, setPostCover] = useState('');
  const [isCreatingPost, setIsCreatingPost] = useState(false);

  // Estados para CRUD FAQ
  const [faqList, setFaqList] = useState([]);
  const [editingFaq, setEditingFaq] = useState(null);
  const [faqCategory, setFaqCategory] = useState('Geral');
  const [faqQuestion, setFaqQuestion] = useState('');
  const [faqAnswer, setFaqAnswer] = useState('');
  const [isCreatingFaq, setIsCreatingFaq] = useState(false);

  // Simulação de alertas
  const [simulationLogs, setSimulationLogs] = useState([]);

  useEffect(() => {
    if (currentUser && currentUser.role === 'admin') {
      setAssociates(dbAPI.getAdminPsychologistsList());
      setBlogList(dbAPI.getBlogPosts());
      setFaqList(dbAPI.getFAQs());
    }
  }, [currentUser, dbState, activeTab]);

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="container text-center" style={{ padding: '4rem 1.5rem' }}>
        <AlertTriangle size={48} color="var(--error-color)" />
        <h2>Acesso Administrativo Restrito</h2>
        <p>Faça login com a conta de administrador para prosseguir.</p>
        <button className="btn btn-primary" onClick={() => navigateTo('login')} style={{ marginTop: '1rem' }}>Ir para Login</button>
      </div>
    );
  }

  // Cálculos Financeiros
  const revenueData = associates.reduce((acc, curr) => {
    if (curr.planStatus === 'active') {
      const price = curr.planName === 'Bronze' ? 49.90 : curr.planName === 'Prata' ? 79.90 : 99.90;
      acc[curr.planName] = (acc[curr.planName] || 0) + price;
      acc.total += price;
    }
    return acc;
  }, { Bronze: 0, Prata: 0, Ouro: 0, total: 0 });

  const planRevenueReport = [
    { name: 'Bronze (R$ 49,90)', value: revenueData.Bronze },
    { name: 'Prata (R$ 79,90)', value: revenueData.Prata },
    { name: 'Ouro (R$ 99,90)', value: revenueData.Ouro }
  ];

  // Ranking de profissionais
  const rankingList = [...associates]
    .sort((a, b) => b.whatsappClicksCount - a.whatsappClicksCount)
    .slice(0, 5)
    .map(p => ({ name: p.name, value: p.whatsappClicksCount }));

  // Simulação de Faltas ao Plantão
  const runPlantaoMissSimulation = (occurrences) => {
    const db = getDB();
    const psy = db.psychologists.find(p => p.userId === 'psy-1'); // Testa com a Dra Paula
    if (!psy) return;

    if (occurrences === 1) {
      psy.plantaoFaltas = 1;
      const logMsg = `[Alerta Enviado] Dra. Paula R. Souza recebeu aviso de 1ª Falta no Plantão. Mensagem de alerta enviada para paula@nicare.com.br.`;
      setSimulationLogs(prev => [logMsg, ...prev]);
      showSuccess('Alerta de 1ª ocorrência simulado! E-mail enviado.');
    } else {
      psy.plantaoFaltas = 2;
      psy.plantaoOnline = false; // Desativa automático
      const logMsg = `[Bloqueio Executado] Dra. Paula R. Souza atingiu 2 Faltas. O plantão dela foi bloqueado automaticamente por 7 dias. Notificação enviada.`;
      setSimulationLogs(prev => [logMsg, ...prev]);
      showSuccess('Bloqueio automático de 2ª ocorrência simulado!');
    }
    localStorage.setItem('nicare_db', JSON.stringify(db));
    syncState();
  };

  // CRP Cassação ou Alerta
  const runCrpVerificationCheck = () => {
    const logMsg = `[Fila CRP] Verificando novos cadastros. Alerta: Dr. Roberto Santos está cadastrado com CRP '12/44556' pendente de moderação manual.`;
    setSimulationLogs(prev => [logMsg, ...prev]);
    showSuccess('Varredura de CRPs pendentes realizada.');
  };

  // CRUD BLOG SUBMIT
  const handleSavePost = (e) => {
    e.preventDefault();
    if (editingPost) {
      dbAPI.updateBlogPost(editingPost.id, postTitle, postSummary, postContent, postCover);
      showSuccess('Artigo atualizado!');
    } else {
      dbAPI.createBlogPost(postTitle, postSummary, postContent, postCover, 'Admin Nicare');
      showSuccess('Artigo publicado!');
    }
    setPostTitle('');
    setPostSummary('');
    setPostContent('');
    setPostCover('');
    setEditingPost(null);
    setIsCreatingPost(false);
    setBlogList(dbAPI.getBlogPosts());
    syncState();
  };

  // CRUD FAQ SUBMIT
  const handleSaveFaq = (e) => {
    e.preventDefault();
    if (editingFaq) {
      dbAPI.updateFAQ(editingFaq.id, faqCategory, faqQuestion, faqAnswer);
      showSuccess('FAQ atualizado!');
    } else {
      dbAPI.createFAQ(faqCategory, faqQuestion, faqAnswer);
      showSuccess('FAQ adicionado!');
    }
    setFaqCategory('Geral');
    setFaqQuestion('');
    setFaqAnswer('');
    setEditingFaq(null);
    setIsCreatingFaq(false);
    setFaqList(dbAPI.getFAQs());
    syncState();
  };

  return (
    <div className="container dashboard-layout animate-fade">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ textAlign: 'center', padding: '1rem 0', borderBottom: '1px solid var(--neutral-light)', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Central Admin</h4>
          <span style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)' }}>Controle Geral</span>
        </div>

        <button className={`sidebar-link tab-btn ${activeTab === 'associates' ? 'active' : ''}`} onClick={() => setTab('associates')} style={styles.sidebarBtn}><Users size={18} /> Associados</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'metrics' ? 'active' : ''}`} onClick={() => setTab('metrics')} style={styles.sidebarBtn}><TrendingUp size={18} /> Receita & Ranking</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'marketing' ? 'active' : ''}`} onClick={() => setTab('marketing')} style={styles.sidebarBtn}><DollarSign size={18} /> Métricas CAC/LTV</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'alerts' ? 'active' : ''}`} onClick={() => setTab('alerts')} style={styles.sidebarBtn}><AlertTriangle size={18} /> Simulador Alertas</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'blog' ? 'active' : ''}`} onClick={() => setTab('blog')} style={styles.sidebarBtn}><BookOpen size={18} /> Gestão do Blog</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'faq' ? 'active' : ''}`} onClick={() => setTab('faq')} style={styles.sidebarBtn}><HelpCircle size={18} /> Gestão do FAQ</button>
      </aside>

      {/* Conteúdo central */}
      <main className="dashboard-content">

        {/* ABA: Associados */}
        {activeTab === 'associates' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Associados Cadastrados</h3>
            <p style={styles.tabSubtitle}>Aprove CRPs e gerencie o status de assinatura de planos dos psicólogos.</p>

            <div className="table-responsive" style={{ marginTop: '1.5rem' }}>
              <table>
                <thead>
                  <tr>
                    <th>Psicólogo</th>
                    <th>E-mail</th>
                    <th>CRP</th>
                    <th>Validação CRP</th>
                    <th>Status Plano</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {associates.map((psy) => (
                    <tr key={psy.userId}>
                      <td><strong>{psy.name}</strong></td>
                      <td>{psy.email}</td>
                      <td>{psy.crp}</td>
                      <td>
                        {psy.crpStatus === 'approved' && <span className="badge badge-success">Aprovado</span>}
                        {psy.crpStatus === 'pending' && <span className="badge badge-warning">Aguardando</span>}
                        {psy.crpStatus === 'rejected' && <span className="badge badge-warning" style={{ backgroundColor: 'var(--error-light)', color: 'var(--error-color)' }}>Reprovado</span>}
                      </td>
                      <td>
                        <select 
                          value={psy.planStatus}
                          onChange={(e) => {
                            dbAPI.updatePsychologistStatusByAdmin(psy.userId, e.target.value, undefined);
                            showSuccess('Status do plano atualizado!');
                            syncState();
                          }}
                          style={styles.inlineSelect}
                        >
                          <option value="in_progress">Cadastro em andamento</option>
                          <option value="active">Ativo (Pago)</option>
                          <option value="inactive">Inativo (Não Pago)</option>
                          <option value="cancelled">Cancelado</option>
                        </select>
                      </td>
                      <td>
                        {psy.crpStatus === 'pending' && (
                          <div className="flex" style={{ gap: '4px' }}>
                            <button 
                              className="btn btn-primary btn-sm" 
                              style={{ padding: '0.2rem 0.5rem' }}
                              onClick={() => {
                                dbAPI.updatePsychologistStatusByAdmin(psy.userId, undefined, 'approved');
                                showSuccess('CRP Aprovado!');
                                syncState();
                              }}
                            >
                              Aprovar
                            </button>
                            <button 
                              className="btn btn-danger btn-sm"
                              style={{ padding: '0.2rem 0.5rem' }}
                              onClick={() => {
                                dbAPI.updatePsychologistStatusByAdmin(psy.userId, undefined, 'rejected');
                                showSuccess('CRP Reprovado');
                                syncState();
                              }}
                            >
                              Reprovar
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ABA: Receita e Ranking */}
        {activeTab === 'metrics' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Métricas da Plataforma</h3>
            <p style={styles.tabSubtitle}>Visão financeira de assinaturas e ranking de profissionais mais contatados pelos pacientes.</p>

            <div style={styles.metricsBox}>
              <div className="card text-center" style={{ flex: 1 }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', fontWeight: 600 }}>RECEITA ESTIME RECORRENTE</span>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', margin: '4px 0' }}>R$ {revenueData.total.toFixed(2)}</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--neutral-muted)' }}>Faturamento ativo mensal</span>
              </div>
            </div>

            <div style={styles.chartsGrid}>
              <SimpleChart type="bar" data={planRevenueReport} title="Receita por Tipo de Plano (R$)" prefix="R$ " />
              <SimpleChart type="list" data={rankingList} title="Ranking de Psicólogos (Cliques de WhatsApp)" suffix=" cliques" />
            </div>
          </div>
        )}

        {/* ABA: CAC e LTV */}
        {activeTab === 'marketing' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Métricas de Marketing (CAC e LTV)</h3>
            <p style={styles.tabSubtitle}>Acompanhe o custo de aquisição e a receita gerada ao longo do tempo por cliente.</p>

            <div style={styles.chartsGrid}>
              <SimpleChart 
                type="bar" 
                data={dbState.marketingMetrics.cac} 
                title="CAC Histórico (Custo de Aquisição)" 
                prefix="R$ "
              />
              <SimpleChart 
                type="bar" 
                data={dbState.marketingMetrics.ltv} 
                title="LTV Histórico (Valor no Ciclo de Vida)" 
                prefix="R$ "
              />
            </div>

            <div style={{ marginTop: '2rem' }}>
              <SimpleChart 
                type="list" 
                data={dbState.marketingMetrics.sources} 
                title="Canais de Origem dos Pacientes" 
                suffix=" cadastros"
              />
            </div>
          </div>
        )}

        {/* ABA: Simulador de Alertas */}
        {activeTab === 'alerts' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Simulador de Alertas de Negócio</h3>
            <p style={styles.tabSubtitle}>Acione rotinas de verificação e teste os disparos de avisos automáticos da plataforma.</p>

            <div className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div>
                <h5>Plantão Clínico e Faltas</h5>
                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', marginBottom: '8px' }}>
                  Simule as faltas de atendimento no plantão ativo da Dra Paula (psy-1).
                </p>
                <div className="flex" style={{ gap: '10px' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => runPlantaoMissSimulation(1)}>
                    Simular 1ª ocorrência (Aviso E-mail)
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => runPlantaoMissSimulation(2)}>
                    Simular 2ª ocorrência (Bloqueio Automático)
                  </button>
                </div>
              </div>

              <hr style={{ borderColor: 'var(--neutral-light)', borderStyle: 'solid' }} />

              <div>
                <h5>Verificação de CRP e Perfil Incompleto</h5>
                <p style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', marginBottom: '8px' }}>
                  Simule a rotina automática que varre a base de dados em busca de pendências de perfil ou CRPs vencidos/cassados.
                </p>
                <button className="btn btn-primary btn-sm" onClick={runCrpVerificationCheck}>
                  Executar Verificação Periódica de CRP
                </button>
              </div>
            </div>

            <div className="card" style={{ marginTop: '1.5rem', padding: '1.5rem' }}>
              <h5>Log de Eventos do Simulador</h5>
              <div style={styles.logBox}>
                {simulationLogs.length > 0 ? (
                  simulationLogs.map((log, idx) => <div key={idx} style={styles.logLine}>{log}</div>)
                ) : (
                  <span style={{ color: 'var(--neutral-muted)', fontSize: '0.85rem' }}>Sem eventos registrados nesta sessão.</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ABA: Blog CRUD */}
        {activeTab === 'blog' && (
          <div className="animate-fade">
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <div>
                <h3 style={styles.tabTitle}>Artigos do Blog</h3>
                <p style={styles.tabSubtitle}>Publique novidades e dicas de saúde mental para os pacientes.</p>
              </div>
              {!isCreatingPost && !editingPost && (
                <button className="btn btn-primary btn-sm" onClick={() => setIsCreatingPost(true)}>
                  <Plus size={16} /> Novo Artigo
                </button>
              )}
            </div>

            {/* Form de Criação/Edição */}
            {(isCreatingPost || editingPost) && (
              <form onSubmit={handleSavePost} className="card animate-fade" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h5>{editingPost ? 'Editar Artigo' : 'Criar Novo Artigo'}</h5>
                
                <div className="form-group" style={{ marginTop: '1rem' }}>
                  <label htmlFor="blog-t">Título do Artigo</label>
                  <input id="blog-t" type="text" className="form-control" value={postTitle} onChange={(e) => setPostTitle(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label htmlFor="blog-c">Capa do Post (URL)</label>
                  <input id="blog-c" type="url" className="form-control" value={postCover} onChange={(e) => setPostCover(e.target.value)} placeholder="https://..." />
                </div>

                <div className="form-group">
                  <label htmlFor="blog-s">Resumo da Chamada</label>
                  <input id="blog-s" type="text" className="form-control" value={postSummary} onChange={(e) => setPostSummary(e.target.value)} placeholder="Breve frase descritiva..." required />
                </div>

                <div className="form-group">
                  <label htmlFor="blog-body">Conteúdo Completo</label>
                  <textarea id="blog-body" className="form-control" rows="8" value={postContent} onChange={(e) => setPostContent(e.target.value)} required></textarea>
                </div>

                <div className="modal-footer" style={{ marginTop: '1rem' }}>
                  <button type="button" className="btn btn-text" onClick={() => { setIsCreatingPost(false); setEditingPost(null); }}>Cancelar</button>
                  <button type="submit" className="btn btn-primary">Publicar Artigo</button>
                </div>
              </form>
            )}

            {/* Listagem */}
            {!isCreatingPost && !editingPost && (
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Título</th>
                      <th>Resumo</th>
                      <th>Data</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blogList.map((post) => (
                      <tr key={post.id}>
                        <td><strong>{post.title}</strong></td>
                        <td>{post.summary}</td>
                        <td>{post.date}</td>
                        <td>
                          <div className="flex" style={{ gap: '4px' }}>
                            <button 
                              className="btn btn-text btn-sm" 
                              onClick={() => {
                                setEditingPost(post);
                                setPostTitle(post.title);
                                setPostSummary(post.summary);
                                setPostContent(post.content);
                                setPostCover(post.coverImage);
                              }}
                            >
                              <Edit size={14} /> Editar
                            </button>
                            <button 
                              className="btn btn-text btn-sm" 
                              onClick={() => {
                                dbAPI.deleteBlogPost(post.id);
                                setBlogList(dbAPI.getBlogPosts());
                                showSuccess('Artigo excluído.');
                              }}
                              style={{ color: 'var(--error-color)' }}
                            >
                              <Trash size={14} /> Excluir
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ABA: FAQ CRUD */}
        {activeTab === 'faq' && (
          <div className="animate-fade">
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <div>
                <h3 style={styles.tabTitle}>Central de Dúvidas (FAQ)</h3>
                <p style={styles.tabSubtitle}>Adicione ou edite accordions de auxílio rápido aos usuários.</p>
              </div>
              {!isCreatingFaq && !editingFaq && (
                <button className="btn btn-primary btn-sm" onClick={() => setIsCreatingFaq(true)}>
                  <Plus size={16} /> Novo FAQ
                </button>
              )}
            </div>

            {/* Form de Criação/Edição */}
            {(isCreatingFaq || editingFaq) && (
              <form onSubmit={handleSaveFaq} className="card animate-fade" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h5>{editingFaq ? 'Editar Pergunta' : 'Criar Novo FAQ'}</h5>
                
                <div className="form-group" style={{ marginTop: '1rem' }}>
                  <label htmlFor="faq-cat">Categoria</label>
                  <select id="faq-cat" className="form-control" value={faqCategory} onChange={(e) => setFaqCategory(e.target.value)}>
                    <option value="Geral">Geral</option>
                    <option value="Funcionamento">Funcionamento</option>
                    <option value="Urgências">Urgências</option>
                    <option value="Psicólogos">Psicólogos</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="faq-q">Pergunta</label>
                  <input id="faq-q" type="text" className="form-control" value={faqQuestion} onChange={(e) => setFaqQuestion(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label htmlFor="faq-a">Resposta</label>
                  <textarea id="faq-a" className="form-control" rows="4" value={faqAnswer} onChange={(e) => setFaqAnswer(e.target.value)} required></textarea>
                </div>

                <div className="modal-footer" style={{ marginTop: '1rem' }}>
                  <button type="button" className="btn btn-text" onClick={() => { setIsCreatingFaq(false); setEditingFaq(null); }}>Cancelar</button>
                  <button type="submit" className="btn btn-primary">Salvar FAQ</button>
                </div>
              </form>
            )}

            {/* Listagem */}
            {!isCreatingFaq && !editingFaq && (
              <div className="table-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Categoria</th>
                      <th>Pergunta</th>
                      <th>Resposta</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {faqList.map((item) => (
                      <tr key={item.id}>
                        <td><span className="badge badge-primary">{item.category}</span></td>
                        <td><strong>{item.question}</strong></td>
                        <td>{item.answer.slice(0, 80)}...</td>
                        <td>
                          <div className="flex" style={{ gap: '4px' }}>
                            <button 
                              className="btn btn-text btn-sm" 
                              onClick={() => {
                                setEditingFaq(item);
                                setFaqCategory(item.category);
                                setFaqQuestion(item.question);
                                setFaqAnswer(item.answer);
                              }}
                            >
                              <Edit size={14} /> Editar
                            </button>
                            <button 
                              className="btn btn-text btn-sm" 
                              onClick={() => {
                                dbAPI.deleteFAQ(item.id);
                                setFaqList(dbAPI.getFAQs());
                                showSuccess('FAQ excluído.');
                              }}
                              style={{ color: 'var(--error-color)' }}
                            >
                              <Trash size={14} /> Excluir
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

      </main>
    </div>
  );
}

const styles = {
  sidebarBtn: {
    border: 'none',
    width: '100%',
    textAlign: 'left',
    justifyContent: 'flex-start',
    fontFamily: 'var(--font-body)',
  },
  tabTitle: {
    fontSize: '1.5rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
  },
  tabSubtitle: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    marginTop: '2px',
  },
  inlineSelect: {
    padding: '0.35rem 0.75rem',
    borderRadius: '4px',
    border: '1px solid var(--neutral-light)',
    fontSize: '0.85rem',
    backgroundColor: 'white',
    outline: 'none',
  },
  metricsBox: {
    display: 'flex',
    gap: '1.5rem',
    marginTop: '1.5rem',
    marginBottom: '2rem',
  },
  chartsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
    marginTop: '1.5rem',
  },
  logBox: {
    backgroundColor: '#1e293b',
    color: '#38bdf8',
    fontFamily: 'monospace',
    padding: '1rem',
    borderRadius: '4px',
    maxHeight: '180px',
    overflowY: 'auto',
    fontSize: '0.8rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  logLine: {
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    paddingBottom: '2px',
  }
};
