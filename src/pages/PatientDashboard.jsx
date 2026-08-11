import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { User, Bell, History, FileText, Send, ShieldAlert } from 'lucide-react';

export default function PatientDashboard() {
  const { currentUser, userProfile, navigateTo, showSuccess, syncState, triggerError } = useApp();
  const [activeTab, setActiveTab] = useState('history'); // history | reminders | support | account

  // Estados dos formulários
  const [name, setName] = useState(currentUser?.name || '');
  const [whatsapp, setWhatsapp] = useState(userProfile?.whatsapp || '');
  
  const [reminders, setReminders] = useState(userProfile?.reminderSettings || {
    email24h: true,
    whatsapp24h: true,
    email2h: true,
    whatsapp2h: true
  });

  const [supportType, setSupportType] = useState('suggestion'); // suggestion | complaint | praise
  const [supportMessage, setSupportMessage] = useState('');

  if (!currentUser) {
    return (
      <div className="container text-center" style={{ padding: '4rem 1.5rem' }}>
        <ShieldAlert size={48} color="var(--error-color)" />
        <h2>Acesso não autorizado</h2>
        <p style={{ color: 'var(--neutral-muted)' }}>Faça login como paciente para acessar sua área restrita.</p>
        <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={() => navigateTo('login')}>
          Fazer Login
        </button>
      </div>
    );
  }

  // Lista de contatos efetuados por este paciente
  const db = dbAPI.getFAQs(); // apenas para esquentar, usaremos getDB abaixo
  const allContacts = dbAPI.getContactsForPsychologist(''); // pega todos de forma fictícia se dermos override, ou filtramos manualmente do banco
  const myContacts = dbAPI.getAdminPsychologistsList(); // pegamos psychologists cadastrados e filtramos os contatos reais
  
  // Vamos resgatar os contatos do paciente filtrando do estado global
  const contactsList = dbAPI.getBlogPosts(); // apenas puxando
  const dbData = dbAPI.getAdminPsychologistsList(); 
  
  // Vamos ler os contatos corretos do local storage filtrando pelo patientId do usuário logado
  const stateDb = localStorage.getItem('nicare_db') ? JSON.parse(localStorage.getItem('nicare_db')) : {};
  const patientContacts = (stateDb.contacts || []).filter(c => c.patientId === currentUser.id);

  const handleUpdateAccount = (e) => {
    e.preventDefault();
    if (!name || !whatsapp) {
      triggerError('Campos obrigatórios vazios.');
      return;
    }
    
    const db = JSON.parse(localStorage.getItem('nicare_db'));
    const uIdx = db.users.findIndex(u => u.id === currentUser.id);
    if (uIdx !== -1) db.users[uIdx].name = name;
    
    const pIdx = db.patients.findIndex(p => p.userId === currentUser.id);
    if (pIdx !== -1) db.patients[pIdx].whatsapp = whatsapp;

    localStorage.setItem('nicare_db', JSON.stringify(db));
    showSuccess('Perfil atualizado com sucesso!');
    syncState();
  };

  const handleSaveReminders = () => {
    const db = JSON.parse(localStorage.getItem('nicare_db'));
    const pIdx = db.patients.findIndex(p => p.userId === currentUser.id);
    if (pIdx !== -1) {
      db.patients[pIdx].reminderSettings = reminders;
    }
    localStorage.setItem('nicare_db', JSON.stringify(db));
    showSuccess('Preferências de lembretes salvas com sucesso!');
    syncState();
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportMessage) {
      triggerError('Digite sua mensagem antes de enviar.');
      return;
    }
    dbAPI.addSupportMessage(currentUser.id, 'patient', supportType, supportMessage);
    setSupportMessage('');
    showSuccess('Mensagem enviada com sucesso! Nossa equipe entrará em contato via WhatsApp caso necessário.');
  };

  const toggleReminder = (field) => {
    setReminders(prev => ({ ...prev, [field]: !prev[field] }));
  };

  return (
    <div className="container dashboard-layout animate-fade">
      
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ textAlign: 'center', padding: '1rem 0', borderBottom: '1px solid var(--neutral-light)', marginBottom: '1rem' }}>
          <h4 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Área do Paciente</h4>
          <span style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)' }}>{currentUser.name}</span>
        </div>

        <button 
          className={`sidebar-link tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
          style={styles.sidebarBtn}
        >
          <History size={18} /> Histórico de Contatos
        </button>

        <button 
          className={`sidebar-link tab-btn ${activeTab === 'reminders' ? 'active' : ''}`}
          onClick={() => setActiveTab('reminders')}
          style={styles.sidebarBtn}
        >
          <Bell size={18} /> Lembretes de Sessão
        </button>

        <button 
          className={`sidebar-link tab-btn ${activeTab === 'support' ? 'active' : ''}`}
          onClick={() => setActiveTab('support')}
          style={styles.sidebarBtn}
        >
          <FileText size={18} /> Suporte / Ouvidoria
        </button>

        <button 
          className={`sidebar-link tab-btn ${activeTab === 'account' ? 'active' : ''}`}
          onClick={() => setActiveTab('account')}
          style={styles.sidebarBtn}
        >
          <User size={18} /> Minha Conta
        </button>
      </aside>

      {/* Conteúdo Central */}
      <main className="dashboard-content">
        
        {/* ABA: Histórico de Contatos */}
        {activeTab === 'history' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Seus Contatos Iniciados</h3>
            <p style={styles.tabSubtitle}>Abaixo estão listados os profissionais com quem você iniciou conversas pela plataforma.</p>

            {patientContacts.length > 0 ? (
              <div className="table-responsive" style={{ marginTop: '1.5rem' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Psicólogo</th>
                      <th>Data do Contato</th>
                      <th>Situação do Agendamento</th>
                      <th>Ações</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patientContacts.map((contact) => (
                      <tr key={contact.id}>
                        <td>
                          <strong>{contact.psychologistName}</strong>
                        </td>
                        <td>{new Date(contact.date).toLocaleDateString('pt-BR')}</td>
                        <td>
                          {contact.outcome === 'success' && <span className="badge badge-success">Sessão Agendada</span>}
                          {contact.outcome === 'undecided' && <span className="badge badge-warning">Em Negociação</span>}
                          {contact.outcome === 'too_expensive' && <span className="badge badge-secondary">Preço Incompatível</span>}
                          {contact.outcome === 'no_response' && <span className="badge badge-secondary">Sem Resposta</span>}
                          {contact.outcome === 'wrong_specialty' && <span className="badge badge-secondary">Outra Demanda</span>}
                        </td>
                        <td>
                          <button 
                            className="btn btn-secondary btn-sm"
                            onClick={() => navigateTo('psychologist', { id: contact.psychologistId })}
                          >
                            Ver Perfil
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="card text-center" style={{ padding: '3rem 1.5rem', marginTop: '1.5rem' }}>
                <History size={32} color="var(--neutral-muted)" style={{ margin: '0 auto 1rem auto' }} />
                <h5>Nenhum contato iniciado ainda</h5>
                <p style={{ color: 'var(--neutral-muted)', fontSize: '0.85rem' }}>Navegue por nossa busca para encontrar um terapeuta e iniciar a conversa.</p>
                <button className="btn btn-primary btn-sm" style={{ marginTop: '1.25rem' }} onClick={() => navigateTo('search')}>
                  Buscar Psicólogo agora
                </button>
              </div>
            )}
          </div>
        )}

        {/* ABA: Lembretes */}
        {activeTab === 'reminders' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Lembretes de Sessão</h3>
            <p style={styles.tabSubtitle}>Configure como você deseja ser notificado sobre suas próximas sessões de terapia.</p>

            <div className="card" style={{ marginTop: '1.5rem', padding: '2rem' }}>
              <h5 style={{ marginBottom: '1.5rem' }}>Lembrete de Antecedência (24 Horas)</h5>
              
              <label className="checkbox-group">
                <input 
                  type="checkbox" 
                  checked={reminders.email24h} 
                  onChange={() => toggleReminder('email24h')}
                />
                <span>Enviar notificação por <strong>E-mail</strong> 24h antes da sessão</span>
              </label>

              <label className="checkbox-group">
                <input 
                  type="checkbox" 
                  checked={reminders.whatsapp24h} 
                  onChange={() => toggleReminder('whatsapp24h')}
                />
                <span>Enviar lembrete por <strong>WhatsApp</strong> 24h antes da sessão</span>
              </label>

              <hr style={{ margin: '1.5rem 0', borderColor: 'var(--neutral-light)', borderStyle: 'solid' }} />

              <h5 style={{ marginBottom: '1.5rem' }}>Lembrete Imediato (2 Horas)</h5>

              <label className="checkbox-group">
                <input 
                  type="checkbox" 
                  checked={reminders.email2h} 
                  onChange={() => toggleReminder('email2h')}
                />
                <span>Enviar notificação por <strong>E-mail</strong> 2h antes da sessão</span>
              </label>

              <label className="checkbox-group">
                <input 
                  type="checkbox" 
                  checked={reminders.whatsapp2h} 
                  onChange={() => toggleReminder('whatsapp2h')}
                />
                <span>Enviar lembrete por <strong>WhatsApp</strong> 2h antes da sessão</span>
              </label>

              <button className="btn btn-primary" onClick={handleSaveReminders} style={{ marginTop: '1.5rem' }}>
                Salvar Configurações de Lembrete
              </button>
            </div>
          </div>
        )}

        {/* ABA: Suporte */}
        {activeTab === 'support' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Formulário de Ouvidoria / Atendimento</h3>
            <p style={styles.tabSubtitle}>Tem alguma dúvida, elogio ou reclamação sobre o site ou profissionais? Envie para nós.</p>

            <form onSubmit={handleSupportSubmit} className="card" style={{ marginTop: '1.5rem', padding: '2rem' }}>
              <div className="form-group">
                <label htmlFor="support-type">Tipo de Mensagem</label>
                <select 
                  id="support-type"
                  className="form-control" 
                  value={supportType} 
                  onChange={(e) => setSupportType(e.target.value)}
                >
                  <option value="suggestion">Sugestão</option>
                  <option value="complaint">Reclamação / Ouvidoria</option>
                  <option value="praise">Elogio</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="support-message">Mensagem Detalhada</label>
                <textarea 
                  id="support-message"
                  className="form-control" 
                  rows="5" 
                  placeholder="Escreva aqui sua mensagem para nossa equipe de moderação..."
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  style={{ resize: 'vertical' }}
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={16} /> Enviar Mensagem
              </button>
            </form>
          </div>
        )}

        {/* ABA: Conta */}
        {activeTab === 'account' && (
          <div className="animate-fade">
            <h3 style={styles.tabTitle}>Dados Cadastrais</h3>
            <p style={styles.tabSubtitle}>Mantenha suas informações básicas de cadastro sempre atualizadas.</p>

            <form onSubmit={handleUpdateAccount} className="card" style={{ marginTop: '1.5rem', padding: '2rem' }}>
              <div className="form-group">
                <label htmlFor="acc-name">Nome Completo</label>
                <input 
                  id="acc-name"
                  type="text" 
                  className="form-control" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="acc-email">E-mail Cadastrado (Não alterável)</label>
                <input 
                  id="acc-email"
                  type="email" 
                  className="form-control" 
                  value={currentUser.email} 
                  disabled 
                  style={{ backgroundColor: 'var(--neutral-bg)', color: 'var(--neutral-muted)' }}
                />
              </div>

              <div className="form-group">
                <label htmlFor="acc-whatsapp">WhatsApp</label>
                <input 
                  id="acc-whatsapp"
                  type="text" 
                  className="form-control" 
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary">
                Atualizar Conta
              </button>
            </form>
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
  }
};
