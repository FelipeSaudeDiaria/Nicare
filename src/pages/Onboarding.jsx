import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { 
  Sparkles, 
  Search, 
  HelpCircle, 
  MessageSquare, 
  CheckCircle, 
  CreditCard, 
  QrCode, 
  Copy, 
  TrendingUp, 
  AlertCircle 
} from 'lucide-react';

export default function Onboarding() {
  const { currentUser, navigateTo, showSuccess, syncState, triggerError } = useApp();
  const [selectedPlan, setSelectedPlan] = useState(null); // 'Bronze' | 'Prata' | 'Ouro'
  const [paymentMethod, setPaymentMethod] = useState('pix'); // pix | card
  
  // Dados de cartão de crédito simulado
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  if (!currentUser) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <AlertCircle size={48} color="var(--error-color)" />
        <h2>Acesso Negado</h2>
        <p>Você precisa estar logado para acessar esta página.</p>
        <button className="btn btn-primary" onClick={() => navigateTo('login')} style={{ marginTop: '1rem' }}>Fazer Login</button>
      </div>
    );
  }

  const handleSelectPlan = (planName) => {
    setSelectedPlan(planName);
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (paymentMethod === 'card' && (!cardNumber || !cardName || !cardCvv)) {
      triggerError('Por favor, preencha os dados do cartão de crédito fictício.');
      return;
    }
    
    // Atualiza status do plano do psicólogo no localStorage
    dbAPI.updatePsychologistStatusByAdmin(currentUser.id, 'active', 'approved');
    showSuccess(`Plano ${selectedPlan} assinado com sucesso! Seu perfil agora está Ativo.`);
    syncState();
    navigateTo('dashboard-psychologist');
  };

  // 1. FLUXO PACIENTE
  if (currentUser.role === 'patient') {
    return (
      <div className="container" style={styles.container} className="animate-fade">
        <div style={styles.cardWrapper} className="card">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={styles.sparkleIcon}>
              <Sparkles size={32} color="var(--primary)" />
            </div>
            <h2 style={styles.title}>Seja muito bem-vindo(a), {currentUser.name}!</h2>
            <p style={styles.subtitle}>Sua jornada de autocuidado e acolhimento começa agora.</p>
          </div>

          <div style={styles.onboardingTips}>
            <div style={styles.tipBox}>
              <CheckCircle size={20} color="var(--secondary)" />
              <div>
                <h5>Faça o Quiz de Recomendação</h5>
                <p>Responda 4 perguntas rápidas e encontre profissionais recomendados para o seu perfil e momento atual.</p>
              </div>
            </div>

            <div style={styles.tipBox}>
              <CheckCircle size={20} color="var(--secondary)" />
              <div>
                <h5>Contato simples por WhatsApp</h5>
                <p>Navegue pelos perfis e inicie um bate-papo direto no WhatsApp. Combine valores e horários sem taxas extras.</p>
              </div>
            </div>

            <div style={styles.tipBox}>
              <CheckCircle size={20} color="var(--secondary)" />
              <div>
                <h5>Segurança & Privacidade</h5>
                <p>Todos os profissionais da Nicare têm o registro no CRP ativamente verificado por nossa equipe de moderação.</p>
              </div>
            </div>
          </div>

          <div style={styles.actions}>
            <button className="btn btn-primary" onClick={() => navigateTo('home')} style={{ width: '100%' }}>
              Responder Quiz de Recomendação
            </button>
            <div style={styles.actionRow}>
              <button className="btn btn-secondary" onClick={() => navigateTo('search')} style={{ flex: 1 }}>
                <Search size={16} /> Buscar Psicólogo
              </button>
              <button 
                className="btn btn-text" 
                onClick={() => {
                  window.open('https://wa.me/5511999998888?text=Olá,%20sou%20paciente%20na%20Nicare%20e%20gostaria%20de%20ajuda.');
                }} 
                style={{ flex: 1 }}
              >
                <MessageSquare size={16} /> Falar com Suporte
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. FLUXO PSICÓLOGO
  // Se já tiver plano ativo, redireciona pro dashboard
  const isPsy = currentUser.role === 'psychologist';
  const psyProfile = isPsy ? dbAPI.getPsychologistById(currentUser.id) : null;
  
  if (isPsy && psyProfile && psyProfile.planStatus === 'active') {
    navigateTo('dashboard-psychologist');
    return null;
  }

  return (
    <div className="container" style={{ padding: '3rem 1.5rem' }} className="animate-fade">
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <h2 style={styles.title}>Boas-vindas, {currentUser.name}!</h2>
        <p style={styles.subtitle}>Falta muito pouco para você começar a captar pacientes na Nicare Saúde.</p>
      </div>

      {/* Barra de Progresso e Checklist */}
      <div style={styles.psyOnboardingGrid}>
        <div className="card" style={{ padding: '1.75rem' }}>
          <h4 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={20} color="var(--primary)" /> Seu Progresso de Cadastro
          </h4>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
            <div style={{ ...styles.progressBar, flexGrow: 1 }}>
              <div style={{ ...styles.progressFill, width: '45%' }}></div>
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--neutral-dark)' }}>45% Concluído</span>
          </div>

          <div style={styles.checklist}>
            <div style={styles.checkItem}>
              <CheckCircle size={18} color="var(--secondary)" />
              <span style={{ textDecoration: 'line-through', color: 'var(--neutral-muted)' }}>Criação da conta com e-mail</span>
            </div>
            <div style={styles.checkItem}>
              <CheckCircle size={18} color="var(--secondary)" />
              <span style={{ textDecoration: 'line-through', color: 'var(--neutral-muted)' }}>Envio de documentação do CRP</span>
            </div>
            <div style={styles.checkItem}>
              <div style={styles.checkDotActive}></div>
              <strong>Escolher e Assinar seu Plano (Abaixo)</strong>
            </div>
            <div style={styles.checkItem}>
              <div style={styles.checkDot}></div>
              <span>Completar dados de biografia, foto e especialidades</span>
            </div>
            <div style={styles.checkItem}>
              <div style={styles.checkDot}></div>
              <span>Definir preços e grade de horários</span>
            </div>
          </div>
        </div>

        {/* Escolha do Plano */}
        {!selectedPlan ? (
          <div>
            <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>Escolha o plano ideal para você</h3>
            <p style={{ textAlign: 'center', color: 'var(--neutral-muted)', marginBottom: '2rem' }}>
              Invista na sua carreira clínica com planos flexíveis que cabem no seu orçamento.
            </p>
            
            <div style={styles.plansGrid}>
              {/* Plano Bronze */}
              <div className="card" style={styles.planCard}>
                <span className="badge badge-secondary" style={{ alignSelf: 'flex-start' }}>Bronze</span>
                <h3 style={styles.planNameText}>R$ 49,90<span style={styles.perMonth}>/mês</span></h3>
                <p style={styles.planDesc}>Essencial para quem está começando na clínica digital.</p>
                <hr style={styles.divider} />
                <ul style={styles.planBenefits}>
                  <li>✓ 1 Especialidade cadastrada</li>
                  <li>✓ Cliques ilimitados no WhatsApp</li>
                  <li>✓ Ficha do paciente básica</li>
                  <li style={{ color: 'var(--neutral-muted)', textDecoration: 'line-through' }}>✗ Destaque nas buscas públicas</li>
                  <li style={{ color: 'var(--neutral-muted)', textDecoration: 'line-through' }}>✗ Ativação de Plantão de atendimento</li>
                </ul>
                <button className="btn btn-secondary" onClick={() => handleSelectPlan('Bronze')} style={{ marginTop: 'auto' }}>
                  Selecionar Bronze
                </button>
              </div>

              {/* Plano Prata */}
              <div className="card" style={{ ...styles.planCard, borderColor: 'var(--primary)', borderWidth: '2px' }}>
                <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>Prata (Recomendado)</span>
                <h3 style={styles.planNameText}>R$ 79,90<span style={styles.perMonth}>/mês</span></h3>
                <p style={styles.planDesc}>Ideal para aumentar sua captação de forma recorrente.</p>
                <hr style={styles.divider} />
                <ul style={styles.planBenefits}>
                  <li>✓ Até 3 Especialidades cadastradas</li>
                  <li>✓ Cliques ilimitados no WhatsApp</li>
                  <li>✓ Ficha do paciente completa</li>
                  <li>✓ Destaque médio nas buscas da plataforma</li>
                  <li style={{ color: 'var(--neutral-muted)', textDecoration: 'line-through' }}>✗ Ativação de Plantão de atendimento</li>
                </ul>
                <button className="btn btn-primary" onClick={() => handleSelectPlan('Prata')} style={{ marginTop: 'auto' }}>
                  Selecionar Prata
                </button>
              </div>

              {/* Plano Ouro */}
              <div className="card" style={styles.planCard}>
                <span className="badge badge-warning" style={{ alignSelf: 'flex-start' }}>Ouro</span>
                <h3 style={styles.planNameText}>R$ 99,90<span style={styles.perMonth}>/mês</span></h3>
                <p style={styles.planDesc}>Para profissionais que desejam faturamento máximo.</p>
                <hr style={styles.divider} />
                <ul style={styles.planBenefits}>
                  <li>✓ Especialidades e tags ilimitadas</li>
                  <li>✓ Destaque topo nos resultados</li>
                  <li>✓ <strong>Ativar Plantão Online Imediato</strong></li>
                  <li>✓ Controle de fluxo de caixa integrado</li>
                  <li>✓ Suporte VIP via WhatsApp</li>
                </ul>
                <button className="btn btn-secondary" onClick={() => handleSelectPlan('Ouro')} style={{ marginTop: 'auto' }}>
                  Selecionar Ouro
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Checkout Integrado Simulador */
          <div className="card" style={styles.checkoutCard}>
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
              <h4>Checkout de Assinatura</h4>
              <button className="btn btn-text btn-sm" onClick={() => setSelectedPlan(null)}>
                Alterar Plano ({selectedPlan})
              </button>
            </div>

            <div style={styles.checkoutSummary}>
              <span>Plano Nicare Saúde {selectedPlan}</span>
              <strong>
                R$ {selectedPlan === 'Bronze' ? '49,90' : selectedPlan === 'Prata' ? '79,90' : '99,90'} / mês
              </strong>
            </div>

            {/* Alternar Métodos de Pagamento */}
            <div style={styles.paymentSelector}>
              <button 
                type="button" 
                style={{
                  ...styles.payTab,
                  borderColor: paymentMethod === 'pix' ? 'var(--primary)' : 'var(--neutral-light)',
                  backgroundColor: paymentMethod === 'pix' ? 'var(--primary-light)' : 'var(--neutral-white)'
                }}
                onClick={() => setPaymentMethod('pix')}
              >
                <QrCode size={18} /> Pix
              </button>
              <button 
                type="button" 
                style={{
                  ...styles.payTab,
                  borderColor: paymentMethod === 'card' ? 'var(--primary)' : 'var(--neutral-light)',
                  backgroundColor: paymentMethod === 'card' ? 'var(--primary-light)' : 'var(--neutral-white)'
                }}
                onClick={() => setPaymentMethod('card')}
              >
                <CreditCard size={18} /> Cartão Fictício
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit}>
              {paymentMethod === 'pix' ? (
                <div style={styles.pixArea}>
                  <QrCode size={100} color="var(--neutral-dark)" />
                  <p style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', textAlign: 'center', margin: '10px 0' }}>
                    Escaneie o código acima no app do seu banco. O pagamento é processado e liberado instantaneamente.
                  </p>
                  <button 
                    type="button" 
                    className="btn btn-secondary btn-sm" 
                    style={{ gap: '6px' }}
                    onClick={() => showSuccess('Código copia e cola copiado!')}
                  >
                    <Copy size={14} /> Copiar Código Pix
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group">
                    <label htmlFor="card-number">Número do Cartão de Crédito</label>
                    <input 
                      id="card-number"
                      type="text" 
                      className="form-control" 
                      placeholder="0000 0000 0000 0000"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group" style={{ flex: 2 }}>
                      <label htmlFor="card-name">Nome Impresso no Cartão</label>
                      <input 
                        id="card-name"
                        type="text" 
                        className="form-control" 
                        placeholder="Ex: LUIZ F SOUZA"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                      />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label htmlFor="card-cvv">CVV</label>
                      <input 
                        id="card-cvv"
                        type="text" 
                        className="form-control" 
                        placeholder="123"
                        maxLength="3"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1.5rem' }}>
                Confirmar Pagamento Simulado e Ativar Conta
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 'calc(100vh - 180px)',
    padding: '3rem 1.5rem',
  },
  cardWrapper: {
    maxWidth: '520px',
    width: '100%',
    padding: '3rem 2rem',
  },
  sparkleIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.25rem auto',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
  },
  subtitle: {
    fontSize: '0.95rem',
    color: 'var(--neutral-muted)',
    marginTop: '4px',
  },
  onboardingTips: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    margin: '2rem 0',
  },
  tipBox: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    h5: {
      fontSize: '1rem',
      fontWeight: 700,
      marginBottom: '2px',
    },
    p: {
      fontSize: '0.85rem',
      color: 'var(--neutral-muted)',
      lineHeight: '1.4',
    }
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  actionRow: {
    display: 'flex',
    gap: '10px',
  },
  psyOnboardingGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 2fr',
    gap: '2.5rem',
    alignItems: 'start',
  },
  progressBar: {
    height: '8px',
    backgroundColor: 'var(--neutral-light)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'var(--primary)',
  },
  checklist: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.85rem',
  },
  checkItem: {
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    fontSize: '0.9rem',
  },
  checkDot: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: '2px solid var(--neutral-light)',
  },
  checkDotActive: {
    width: '16px',
    height: '16px',
    borderRadius: '50%',
    border: '2px solid var(--primary)',
    backgroundColor: 'var(--primary-light)',
  },
  plansGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
  },
  planCard: {
    display: 'flex',
    flexDirection: 'column',
    padding: '2rem 1.5rem',
    height: '100%',
  },
  planNameText: {
    fontSize: '2rem',
    fontWeight: 800,
    marginTop: '0.5rem',
  },
  perMonth: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    fontWeight: 500,
  },
  planDesc: {
    fontSize: '0.85rem',
    color: 'var(--neutral-muted)',
    margin: '4px 0 1rem 0',
  },
  divider: {
    border: 'none',
    borderBottom: '1px solid var(--neutral-light)',
    margin: '1rem 0',
  },
  planBenefits: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
    fontSize: '0.85rem',
    marginBottom: '2rem',
  },
  checkoutCard: {
    maxWidth: '480px',
    margin: '0 auto',
    padding: '2rem',
  },
  checkoutSummary: {
    backgroundColor: 'var(--neutral-bg)',
    padding: '1rem',
    borderRadius: 'var(--border-radius-sm)',
    display: 'flex',
    justifyContent: 'space-between',
    fontWeight: 600,
    marginBottom: '1.5rem',
  },
  paymentSelector: {
    display: 'flex',
    gap: '10px',
    marginBottom: '1.5rem',
  },
  payTab: {
    flex: 1,
    padding: '0.6rem 0',
    borderRadius: 'var(--border-radius-sm)',
    border: '1px solid',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    fontWeight: 600,
    fontSize: '0.85rem',
    transition: 'all var(--transition-fast)',
  },
  pixArea: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: 'var(--neutral-bg)',
    borderRadius: 'var(--border-radius-sm)',
  }
};

// Responsividade Hack de Layout
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 992px) {
      div[class*="psyOnboardingGrid"] {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}
