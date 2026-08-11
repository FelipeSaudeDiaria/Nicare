import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import SimpleChart from '../components/SimpleChart';
import { 
  User, 
  DollarSign, 
  Settings, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Activity,
  FileText, 
  Check, 
  Plus, 
  Trash, 
  PlusCircle, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export default function PsychologistDashboard() {
  const { currentUser, userProfile, syncState, showSuccess, triggerError, navigateTo } = useApp();
  const [activeTab, setActiveTab] = useState('reports'); // reports | profile | plantao | patients | finance | plan

  // Estados de Edição do Perfil
  const [name, setName] = useState(currentUser?.name || '');
  const [biography, setBiography] = useState('');
  const [price, setPrice] = useState(100);
  const [region, setRegion] = useState('');
  const [availability, setAvailability] = useState('');
  const [specialties, setSpecialties] = useState([]);
  const [modalities, setModalities] = useState([]);
  const [photoUrl, setPhotoUrl] = useState('');
  const [portfolioInput, setPortfolioInput] = useState('');
  const [portfolioImages, setPortfolioImages] = useState([]);

  // Estados do Plantão
  const [plantaoOnline, setPlantaoOnline] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Estados do Financeiro
  const [finances, setFinances] = useState([]);
  const [finType, setFinType] = useState('income');
  const [finAmount, setFinAmount] = useState('');
  const [finCategory, setFinCategory] = useState('Consultas');
  const [finDate, setFinDate] = useState(new Date().toISOString().split('T')[0]);
  const [finDesc, setFinDesc] = useState('');

  // Estados da Ficha do Paciente (Contatos)
  const [contacts, setContacts] = useState([]);
  const [selectedContact, setSelectedContact] = useState(null);
  const [outcome, setOutcome] = useState('success');
  const [notes, setNotes] = useState('');

  const psyId = currentUser?.id;

  // Carrega os dados específicos do psicólogo
  useEffect(() => {
    if (psyId && currentUser.role === 'psychologist') {
      const data = dbAPI.getPsychologistById(psyId);
      if (data) {
        setBiography(data.biography || '');
        setPrice(data.price || 100);
        setRegion(data.region || 'São Paulo - SP');
        setAvailability(data.availability || 'Segunda a Sexta');
        setSpecialties(data.specialties || []);
        setModalities(data.modalities || ['online']);
        setPhotoUrl(data.photoUrl || '');
        setPlantaoOnline(data.plantaoOnline || false);
        setAcceptTerms(data.plantaoTermsAccepted || false);
        setPortfolioImages(data.portfolioImages || []);
        
        // Carrega finanças e contatos
        setFinances(dbAPI.getFinancialsForPsychologist(psyId));
        setContacts(dbAPI.getContactsForPsychologist(psyId));
      }
    }
  }, [psyId, currentUser, activeTab]);

  if (!currentUser || currentUser.role !== 'psychologist') {
    return (
      <div className="container text-center" style={{ padding: '4rem 1.5rem' }}>
        <AlertCircle size={48} color="var(--error-color)" />
        <h2>Acesso Negado</h2>
        <p>Apenas psicólogos cadastrados podem acessar este painel.</p>
        <button className="btn btn-primary" onClick={() => navigateTo('login')} style={{ marginTop: '1rem' }}>Fazer Login</button>
      </div>
    );
  }

  // Prepara dados de gráficos (Relatórios)
  const reportData = [
    { name: 'Visitas Perfil', value: userProfile?.visitsCount || 0 },
    { name: 'Cliques WhatsApp', value: userProfile?.whatsappClicksCount || 0 },
    { name: 'Cliques Agenda', value: userProfile?.agendaClicksCount || 0 }
  ];

  // Métricas do Financeiro
  const totalIncome = finances.filter(f => f.type === 'income').reduce((acc, curr) => acc + curr.amount, 0);
  const totalExpense = finances.filter(f => f.type === 'expense').reduce((acc, curr) => acc + curr.amount, 0);
  const netIncome = totalIncome - totalExpense;

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    dbAPI.updatePsychologistProfile(psyId, {
      name,
      biography,
      price: parseFloat(price),
      region,
      availability,
      specialties,
      modalities,
      photoUrl,
      portfolioImages
    });
    showSuccess('Perfil atualizado com sucesso na plataforma!');
    syncState();
  };

  const handleToggleSpecialty = (spec) => {
    if (specialties.includes(spec)) {
      setSpecialties(specialties.filter(s => s !== spec));
    } else {
      setSpecialties([...specialties, spec]);
    }
  };

  const handleToggleModality = (mod) => {
    if (modalities.includes(mod)) {
      if (modalities.length > 1) {
        setModalities(modalities.filter(m => m !== mod));
      } else {
        triggerError('Você precisa selecionar ao menos uma modalidade de atendimento.');
      }
    } else {
      setModalities([...modalities, mod]);
    }
  };

  // Lógica do Plantão Online
  const handlePlantaoToggle = (e) => {
    const checked = e.target.checked;
    
    // Se estiver tentando ativar e não aceitou os termos ainda
    if (checked && !acceptTerms) {
      setShowTermsModal(true);
    } else {
      setPlantaoOnline(checked);
      dbAPI.updatePsychologistProfile(psyId, { plantaoOnline: checked });
      showSuccess(checked ? 'Você entrou em plantão de atendimento imediato!' : 'Você saiu de plantão.');
      syncState();
    }
  };

  const handleAcceptTerms = () => {
    setAcceptTerms(true);
    setPlantaoOnline(true);
    dbAPI.updatePsychologistProfile(psyId, { 
      plantaoOnline: true, 
      plantaoTermsAccepted: true 
    });
    setShowTermsModal(false);
    showSuccess('Termos aceitos. Você está ativo no plantão!');
    syncState();
  };

  // Lógica Financeira
  const handleAddFinance = (e) => {
    e.preventDefault();
    if (!finAmount || !finDesc) {
      triggerError('Preencha os dados de valor e descrição.');
      return;
    }
    dbAPI.addFinancialRecord(psyId, finType, finAmount, finCategory, finDate, finDesc);
    setFinAmount('');
    setFinDesc('');
    setFinances(dbAPI.getFinancialsForPsychologist(psyId));
    showSuccess('Lançamento financeiro registrado com sucesso!');
  };

  const handleDeleteFinance = (id) => {
    dbAPI.deleteFinancialRecord(id);
    setFinances(dbAPI.getFinancialsForPsychologist(psyId));
    showSuccess('Lançamento excluído.');
  };

  // Lógica de Ficha do Paciente
  const handleSaveOutcome = (e) => {
    e.preventDefault();
    dbAPI.updateContactOutcome(selectedContact.id, outcome, notes);
    setContacts(dbAPI.getContactsForPsychologist(psyId));
    setSelectedContact(null);
    setNotes('');
    showSuccess('Desfecho de atendimento atualizado!');
  };

  const addPortfolioImage = () => {
    if (portfolioInput) {
      setPortfolioImages([...portfolioImages, portfolioInput]);
      setPortfolioInput('');
      showSuccess('Imagem adicionada à galeria!');
    }
  };

  const removePortfolioImage = (index) => {
    setPortfolioImages(portfolioImages.filter((_, idx) => idx !== index));
    showSuccess('Imagem removida.');
  };

  const specialtiesOptions = ['Ansiedade', 'Depressão', 'Relacionamentos', 'TDAH', 'LGBTQIA+', 'Carreira', 'Autoestima', 'Luto', 'Fobias'];

  return (
    <div className="container dashboard-layout animate-fade">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ textAlign: 'center', padding: '1rem 0', borderBottom: '1px solid var(--neutral-light)', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Meu Painel</h4>
          <span style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)' }}>CRP {userProfile?.crp}</span>
          <div style={{ marginTop: '6px' }}>
            <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>Plano {userProfile?.planName}</span>
          </div>
        </div>

        <button className={`sidebar-link tab-btn ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => setActiveTab('reports')} style={styles.sidebarBtn}><TrendingUp size={18} /> Relatórios & Cliques</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')} style={styles.sidebarBtn}><User size={18} /> Meu Perfil Público</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'plantao' ? 'active' : ''}`} onClick={() => setActiveTab('plantao')} style={styles.sidebarBtn}><Activity size={18} /> Plantão de Atendimento</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'patients' ? 'active' : ''}`} onClick={() => setActiveTab('patients')} style={styles.sidebarBtn}><Users size={18} /> Ficha de Pacientes</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'finance' ? 'active' : ''}`} onClick={() => setActiveTab('finance')} style={styles.sidebarBtn}><DollarSign size={18} /> Controle Financeiro</button>
        <button className={`sidebar-link tab-btn ${activeTab === 'plan' ? 'active' : ''}`} onClick={() => setActiveTab('plan')} style={styles.sidebarBtn}><Settings size={18} /> Meu Plano Nicare</button>
      </aside>

      {/* Conteúdo Central */}
      <main className="dashboard-content">

        {/* ABA 1: Relatórios e Métricas */}
        {activeTab === 'reports' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Relatórios de Desempenho</h3>
            <p style={styles.tabSubtitle}>Acompanhe o interesse e engajamento dos pacientes com o seu perfil profissional.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div className="card text-center">
                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', fontWeight: 600 }}>VISITAS AO PERFIL</span>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--primary)', margin: '4px 0' }}>{userProfile?.visitsCount || 0}</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--neutral-muted)' }}>Visualizações totais</span>
              </div>
              <div className="card text-center">
                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', fontWeight: 600 }}>CLIQUES NO WHATSAPP</span>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--secondary)', margin: '4px 0' }}>{userProfile?.whatsappClicksCount || 0}</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--neutral-muted)' }}>Tentativas de contato</span>
              </div>
              <div className="card text-center">
                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', fontWeight: 600 }}>ACESSO À AGENDA</span>
                <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-gold)', margin: '4px 0' }}>{userProfile?.agendaClicksCount || 0}</h2>
                <span style={{ fontSize: '0.75rem', color: 'var(--neutral-muted)' }}>Cliques em horários</span>
              </div>
            </div>

            <div style={{ marginTop: '2.5rem' }}>
              <SimpleChart type="bar" data={reportData} title="Resumo das Ações no Perfil" />
            </div>
          </div>
        )}

        {/* ABA 2: Meu Perfil Público */}
        {activeTab === 'profile' && (
          <form onSubmit={handleUpdateProfile} className="card animate-fade" style={{ padding: '2rem' }}>
            <h3 style={styles.tabTitle}>Configurações de Perfil Público</h3>
            <p style={styles.tabSubtitle}>Estes dados serão expostos publicamente na listagem geral para captação de pacientes.</p>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label htmlFor="psy-name">Nome Profissional</label>
              <input id="psy-name" type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="psy-photo">URL da Foto de Perfil</label>
                <input id="psy-photo" type="url" className="form-control" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} placeholder="https://..." />
              </div>
              <div className="form-group">
                <label htmlFor="psy-price">Preço da Consulta (R$)</label>
                <input id="psy-price" type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="psy-region">Cidade / Região</label>
                <input id="psy-region" type="text" className="form-control" value={region} onChange={(e) => setRegion(e.target.value)} required />
              </div>
              <div className="form-group">
                <label htmlFor="psy-avail">Grade de Disponibilidade</label>
                <input id="psy-avail" type="text" className="form-control" value={availability} onChange={(e) => setAvailability(e.target.value)} placeholder="Segunda a Quinta, das 10h às 17h" />
              </div>
            </div>

            <div className="form-group">
              <label>Modalidades Atendidas</label>
              <div className="flex" style={{ gap: '15px', marginTop: '4px' }}>
                <label className="checkbox-group" style={{ marginBottom: 0 }}>
                  <input type="checkbox" checked={modalities.includes('online')} onChange={() => handleToggleModality('online')} />
                  <span>Online (Videochamada)</span>
                </label>
                <label className="checkbox-group" style={{ marginBottom: 0 }}>
                  <input type="checkbox" checked={modalities.includes('presencial')} onChange={() => handleToggleModality('presencial')} />
                  <span>Presencial</span>
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Especialidades / Demandas Clínicas (Abordagens)</label>
              <p style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)', marginBottom: '8px' }}>Selecione as áreas que você atende ativamente.</p>
              <div className="flex" style={{ gap: '8px', flexWrap: 'wrap' }}>
                {specialtiesOptions.map((spec, i) => {
                  const isActive = specialties.includes(spec);
                  return (
                    <button 
                      key={i} 
                      type="button" 
                      className={`tag-interactive ${isActive ? 'active' : ''}`}
                      onClick={() => handleToggleSpecialty(spec)}
                    >
                      {spec}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="psy-bio">Biografia de Apresentação</label>
              <textarea id="psy-bio" className="form-control" rows="6" value={biography} onChange={(e) => setBiography(e.target.value)} placeholder="Apresente sua abordagem de atendimento aos pacientes..."></textarea>
            </div>

            {/* Folder / Portfolio Imagens */}
            <div className="form-group" style={{ borderTop: '1px solid var(--neutral-light)', paddingTop: '1.5rem' }}>
              <label>Galeria de Apresentação do Consultório (Imagens)</label>
              <p style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)', marginBottom: '8px' }}>Adicione links de fotos do seu consultório físico ou certificações profissionais.</p>
              
              <div className="flex" style={{ marginBottom: '1rem' }}>
                <input 
                  type="url" 
                  className="form-control" 
                  style={{ flexGrow: 1 }} 
                  placeholder="https://images.unsplash.com/..." 
                  value={portfolioInput}
                  onChange={(e) => setPortfolioInput(e.target.value)}
                />
                <button type="button" className="btn btn-secondary" onClick={addPortfolioImage}>Adicionar Foto</button>
              </div>

              {portfolioImages.length > 0 && (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '10px' }}>
                  {portfolioImages.map((img, idx) => (
                    <div key={idx} style={{ position: 'relative' }}>
                      <img src={img} alt="Consultorio" style={{ width: '100px', height: '70px', objectFit: 'cover', borderRadius: '4px' }} />
                      <button 
                        type="button" 
                        onClick={() => removePortfolioImage(idx)}
                        style={styles.deletePhotoBtn}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
              Salvar Dados e Atualizar Perfil
            </button>
          </form>
        )}

        {/* ABA 3: Plantão de Atendimento */}
        {activeTab === 'plantao' && (
          <div className="card animate-fade" style={{ padding: '2rem' }}>
            <h3 style={styles.tabTitle}>Plantão de Atendimento Imediato</h3>
            <p style={styles.tabSubtitle}>Ative o plantão para aparecer no topo da busca como disponível para sessões agora.</p>

            <div style={styles.plantaoBox}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <strong>Status do Plantão</strong>
                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)' }}>
                  {plantaoOnline ? 'Você está visível no plantão imediato.' : 'Seu plantão está inativo.'}
                </span>
              </div>

              {/* Botão de Toggle Switch */}
              <label style={styles.switchWrapper}>
                <input 
                  type="checkbox" 
                  checked={plantaoOnline} 
                  onChange={handleToggleTermsFirst ? handlePlantaoToggle : handlePlantaoToggle} 
                  style={{ display: 'none' }}
                />
                <div style={{
                  ...styles.switchBg,
                  backgroundColor: plantaoOnline ? 'var(--success-color)' : 'var(--neutral-light)'
                }}>
                  <div style={{
                    ...styles.switchHandle,
                    transform: plantaoOnline ? 'translateX(24px)' : 'translateX(0px)'
                  }}></div>
                </div>
              </label>
            </div>

            {/* Aviso de Faltas no Plantão */}
            <div style={styles.plantaoAlertBox}>
              <AlertCircle size={20} color="var(--primary)" />
              <div style={{ fontSize: '0.85rem' }}>
                <strong>Regra Importante:</strong> Se você habilitar o plantão, deve comparecer aos contatos. 
                Se for registrado que você ativou o plantão mas não respondeu (2ª ocorrência), a plataforma bloqueará automaticamente sua funcionalidade de plantão por 7 dias. 
                <br />
                <em>Você possui atualmente: <strong>{userProfile?.plantaoFaltas || 0} falta(s)</strong> registradas.</em>
              </div>
            </div>
          </div>
        )}

        {/* ABA 4: Ficha do Paciente (Resultados de Leads) */}
        {activeTab === 'patients' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Contatos e Ficha de Pacientes</h3>
            <p style={styles.tabSubtitle}>Gerencie os desfechos dos contatos que você recebeu via plataforma.</p>

            {contacts.length > 0 ? (
              <div className="table-responsive" style={{ marginTop: '1.5rem' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Nome do Paciente</th>
                      <th>WhatsApp</th>
                      <th>Data Contato</th>
                      <th>Desfecho Comercial</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {contacts.map((contact) => (
                      <tr key={contact.id}>
                        <td><strong>{contact.patientName}</strong></td>
                        <td>{contact.patientWhatsapp}</td>
                        <td>{new Date(contact.date).toLocaleDateString('pt-BR')}</td>
                        <td>
                          {contact.outcome === 'success' && <span className="badge badge-success">Virou Consulta</span>}
                          {contact.outcome === 'undecided' && <span className="badge badge-warning">Em Negociação</span>}
                          {contact.outcome === 'too_expensive' && <span className="badge badge-secondary">Achou Caro</span>}
                          {contact.outcome === 'no_response' && <span className="badge badge-secondary">Não Interagiu</span>}
                          {contact.outcome === 'wrong_specialty' && <span className="badge badge-secondary">Outra Especialidade</span>}
                        </td>
                        <td>
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => {
                              setSelectedContact(contact);
                              setOutcome(contact.outcome);
                              setNotes(contact.notes || '');
                            }}
                          >
                            Registrar Ficha
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="card text-center" style={{ padding: '3rem', marginTop: '1.5rem' }}>
                <Users size={32} color="var(--neutral-light)" style={{ margin: '0 auto 1rem auto' }} />
                <h5>Nenhum contato recebido ainda</h5>
                <p style={{ color: 'var(--neutral-muted)', fontSize: '0.85rem' }}>Assim que um paciente clicar no seu botão de contato, a ficha dele aparecerá aqui.</p>
              </div>
            )}
          </div>
        )}

        {/* ABA 5: Controle Financeiro Simplificado */}
        {activeTab === 'finance' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Gestão Financeira do Consultório</h3>
            <p style={styles.tabSubtitle}>Controle seus lançamentos de receitas e despesas relacionados ao atendimento.</p>

            <div style={styles.financeSummary}>
              <div className="card" style={{ flex: 1, backgroundColor: 'var(--success-light)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--success-color)', fontWeight: 600 }}>RECEITAS MENSAL</span>
                <h3 style={{ color: 'var(--success-color)' }}>R$ {totalIncome.toFixed(2)}</h3>
              </div>
              <div className="card" style={{ flex: 1, backgroundColor: 'var(--error-light)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--error-color)', fontWeight: 600 }}>DESPESAS MENSAL</span>
                <h3 style={{ color: 'var(--error-color)' }}>R$ {totalExpense.toFixed(2)}</h3>
              </div>
              <div className="card" style={{ flex: 1, backgroundColor: 'var(--primary-light)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>SALDO LÍQUIDO</span>
                <h3 style={{ color: 'var(--primary)' }}>R$ {netIncome.toFixed(2)}</h3>
              </div>
            </div>

            {/* Form de Lançamento */}
            <form onSubmit={handleAddFinance} className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
              <h5 style={{ marginBottom: '1rem' }} className="flex"><PlusCircle size={16} /> Novo Lançamento</h5>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fin-type">Tipo</label>
                  <select id="fin-type" className="form-control" value={finType} onChange={(e) => setFinType(e.target.value)}>
                    <option value="income">Receita (Entrada)</option>
                    <option value="expense">Despesa (Saída)</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="fin-amt">Valor (R$)</label>
                  <input id="fin-amt" type="number" step="0.01" className="form-control" value={finAmount} onChange={(e) => setFinAmount(e.target.value)} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="fin-cat">Categoria</label>
                  <input id="fin-cat" type="text" className="form-control" value={finCategory} onChange={(e) => setFinCategory(e.target.value)} placeholder="Ex: Consultas, Internet, Aluguel" />
                </div>
                
                <div className="form-group">
                  <label htmlFor="fin-date">Data</label>
                  <input id="fin-date" type="date" className="form-control" value={finDate} onChange={(e) => setFinDate(e.target.value)} required />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="fin-desc">Descrição</label>
                <input id="fin-desc" type="text" className="form-control" value={finDesc} onChange={(e) => setFinDesc(e.target.value)} placeholder="Ex: Sessão Paciente Ana Paula" required />
              </div>

              <button type="submit" className="btn btn-primary btn-sm">Lançar Registro</button>
            </form>

            {/* Listagem dos Lançamentos */}
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Data</th>
                    <th>Descrição</th>
                    <th>Categoria</th>
                    <th>Tipo</th>
                    <th>Valor</th>
                    <th>Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {finances.map((item) => (
                    <tr key={item.id}>
                      <td>{new Date(item.date).toLocaleDateString('pt-BR')}</td>
                      <td>{item.description}</td>
                      <td><span className="badge badge-secondary">{item.category}</span></td>
                      <td>
                        {item.type === 'income' ? (
                          <span className="badge badge-success">Receita</span>
                        ) : (
                          <span className="badge badge-warning" style={{ backgroundColor: 'var(--error-light)', color: 'var(--error-color)' }}>Despesa</span>
                        )}
                      </td>
                      <td style={{ fontWeight: 600, color: item.type === 'income' ? 'var(--success-color)' : 'var(--error-color)' }}>
                        {item.type === 'income' ? '+' : '-'} R$ {item.amount.toFixed(2)}
                      </td>
                      <td>
                        <button className="btn btn-text btn-sm" onClick={() => handleDeleteFinance(item.id)} style={{ color: 'var(--error-color)' }}>
                          <Trash size={14} /> Excluir
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ABA 6: Gestão de Planos */}
        {activeTab === 'plan' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Meu Plano de Parceria</h3>
            <p style={styles.tabSubtitle}>Seu plano atual regula seus limites e exposição na plataforma.</p>

            <div className="card" style={{ padding: '2rem', marginTop: '1.5rem', backgroundColor: 'var(--primary-light)', border: '1px solid var(--primary)' }}>
              <h5>Plano Ativo: <strong>Nicare {userProfile?.planName}</strong></h5>
              <p style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', marginTop: '4px' }}>
                Sua conta está validada e você está aparecendo nos resultados de pesquisa de pacientes.
              </p>
              <button 
                className="btn btn-primary btn-sm" 
                style={{ marginTop: '1rem' }}
                onClick={() => {
                  // Simula upgrade
                  dbAPI.updatePsychologistProfile(psyId, { planName: 'Ouro' });
                  showSuccess('Upgrade simulado para o plano Ouro!');
                  syncState();
                }}
              >
                Fazer Upgrade para Plano Ouro (R$ 99,90)
              </button>
            </div>
          </div>
        )}

      </main>

      {/* 4. Modal de Aceite do Plantão */}
      {showTermsModal && (
        <div className="modal-overlay" onClick={() => setShowTermsModal(false)}>
          <div className="modal-content animate-scale" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '460px' }}>
            <div className="modal-header">
              <h3 style={{ color: 'var(--primary)', fontFamily: 'var(--font-title)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Activity size={24} /> Termos do Plantão Clínico
              </h3>
            </div>
            
            <div style={styles.termsBody}>
              <p>Ao ativar o <strong>Plantão Online Imediato</strong>, você assume os seguintes compromissos com a Nicare Saúde:</p>
              <ul style={styles.termsList}>
                <li>Você deve estar ativamente disponível em frente ao seu computador ou celular para acolher chamadas.</li>
                <li>Qualquer contato recebido no WhatsApp deve ser respondido em um prazo máximo de 10 minutos.</li>
                <li>Caso não possa atender, você deve desativar o botão do plantão imediatamente para evitar retrabalho de pacientes.</li>
                <li>Faltas seguidas a contatos resultarão no bloqueio automático da função de plantão por 7 dias.</li>
              </ul>
            </div>

            <div className="modal-footer">
              <button className="btn btn-text" onClick={() => setShowTermsModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAcceptTerms}>Aceitar e Ativar</button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Modal de Ficha de Paciente (Desfecho) */}
      {selectedContact && (
        <div className="modal-overlay" onClick={() => setSelectedContact(null)}>
          <div className="modal-content animate-scale" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '440px' }}>
            <div className="modal-header">
              <h4>Ficha do Paciente: {selectedContact.patientName}</h4>
              <span style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)' }}>WhatsApp: {selectedContact.patientWhatsapp}</span>
            </div>

            <form onSubmit={handleSaveOutcome}>
              <div className="form-group" style={{ marginTop: '1rem' }}>
                <label htmlFor="outcome-select">O contato resultou em consulta agendada?</label>
                <select 
                  id="outcome-select"
                  className="form-control" 
                  value={outcome}
                  onChange={(e) => setOutcome(e.target.value)}
                >
                  <option value="success">Sim, virou consulta ativa</option>
                  <option value="undecided">Ainda em negociação</option>
                  <option value="no_response">Não, parou de interagir</option>
                  <option value="too_expensive">Não, achou o preço caro</option>
                  <option value="wrong_specialty">Não, demanda foge da minha especialidade</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="outcome-notes">Observações Clínicas / Internas</label>
                <textarea 
                  id="outcome-notes"
                  className="form-control" 
                  rows="3" 
                  value={notes} 
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Escreva aqui anotações sobre o contato ou negociação..."
                ></textarea>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-text" onClick={() => setSelectedContact(null)}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Salvar Ficha</button>
              </div>
            </form>
          </div>
        </div>
      )}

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
  deletePhotoBtn: {
    position: 'absolute',
    top: '-6px',
    right: '-6px',
    background: 'var(--error-color)',
    color: 'white',
    border: 'none',
    borderRadius: '50%',
    width: '18px',
    height: '18px',
    fontSize: '10px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  plantaoBox: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'var(--neutral-bg)',
    padding: '1.5rem',
    borderRadius: 'var(--border-radius-sm)',
    marginTop: '1.5rem',
    border: '1px solid var(--neutral-light)',
  },
  switchWrapper: {
    cursor: 'pointer',
  },
  switchBg: {
    width: '52px',
    height: '28px',
    borderRadius: '14px',
    padding: '2px',
    transition: 'background-color 0.2s',
  },
  switchHandle: {
    width: '24px',
    height: '24px',
    backgroundColor: 'white',
    borderRadius: '50%',
    boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
    transition: 'transform 0.2s',
  },
  plantaoAlertBox: {
    backgroundColor: 'var(--primary-light)',
    borderLeft: '4px solid var(--primary)',
    color: 'var(--neutral-dark)',
    padding: '1rem',
    borderRadius: '0 var(--border-radius-sm) var(--border-radius-sm) 0',
    marginTop: '1.5rem',
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    lineHeight: '1.5',
  },
  termsBody: {
    margin: '1rem 0',
    fontSize: '0.9rem',
    color: 'var(--neutral-dark)',
  },
  termsList: {
    paddingLeft: '1.25rem',
    marginTop: '8px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  financeSummary: {
    display: 'flex',
    gap: '1.5rem',
    marginTop: '1.5rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  }
};
