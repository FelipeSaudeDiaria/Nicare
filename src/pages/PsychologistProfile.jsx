import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { 
  MapPin, 
  MessageCircle, 
  ArrowLeft, 
  ShieldCheck, 
  Calendar, 
  Info, 
  Image as ImageIcon,
  UserCheck
} from 'lucide-react';

export default function PsychologistProfile() {
  const { routeParams, navigateTo, currentUser, triggerExternalIntegration, showSuccess } = useApp();
  const [psy, setPsy] = useState(null);
  
  // Modal de contato lead
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [patientName, setPatientName] = useState(currentUser?.name || '');
  const [patientWhatsapp, setPatientWhatsapp] = useState('');

  const psyId = routeParams.id;

  // Incrementa visualização do perfil e carrega dados
  useEffect(() => {
    if (psyId) {
      const profile = dbAPI.getPsychologistById(psyId);
      if (profile) {
        setPsy(profile);
        dbAPI.incrementMetric(psyId, 'visits');
        
        // Auto-contato se vier com parâmetro
        if (routeParams.autoContact) {
          setContactModalOpen(true);
        }
      }
    }
  }, [psyId, routeParams]);

  if (!psy) {
    return (
      <div className="container text-center" style={{ padding: '4rem 1.5rem' }}>
        <h3>Perfil não encontrado</h3>
        <p style={{ color: 'var(--neutral-muted)' }}>O profissional solicitado não existe ou está inativo.</p>
        <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={() => navigateTo('search')}>
          Voltar para busca
        </button>
      </div>
    );
  }

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!patientName || !patientWhatsapp) {
      return;
    }

    // Registra contato no localStorage
    dbAPI.addContact(
      currentUser?.id || 'guest-' + Date.now(),
      patientName,
      patientWhatsapp,
      psy.userId,
      psy.name
    );

    // Incrementa cliques de agenda e whatsapp
    dbAPI.incrementMetric(psy.userId, 'whatsapp');

    // Integração simulada com RD Station
    triggerExternalIntegration('novo_lead_whatsapp', {
      psychologistName: psy.name,
      patientName,
      patientWhatsapp
    });

    setContactModalOpen(false);
    showSuccess('Contato registrado! Redirecionando para o WhatsApp do psicólogo...');

    // Link do WhatsApp com mensagem personalizada do paciente
    const textMsg = encodeURIComponent(
      `Olá, Dra. ${psy.name}! Me chamo ${patientName} e encontrei seu perfil profissional na Nicare Saúde. Gostaria de entender sua disponibilidade para consultas.`
    );
    const whatsappNum = psy.crp.replace(/\D/g, '') === '0612345' ? '5511987654321' : '5511999998888';
    
    setTimeout(() => {
      window.open(`https://wa.me/${whatsappNum}?text=${textMsg}`, '_blank');
    }, 1200);
  };

  return (
    <div className="animate-fade" style={{ paddingBottom: '4rem' }}>
      
      {/* 1. Profile Hero Section */}
      <section style={styles.heroSection}>
        <div className="container">
          <button className="btn btn-text" onClick={() => navigateTo('search')} style={styles.backBtn}>
            <ArrowLeft size={16} /> Voltar para busca
          </button>

          <div style={styles.heroContainer}>
            <img src={psy.photoUrl} alt={psy.name} style={styles.photo} />
            
            <div style={styles.heroMain}>
              <div className="flex" style={{ gap: '10px', flexWrap: 'wrap' }}>
                <h2 style={styles.name}>{psy.name}</h2>
                {psy.plantaoOnline && (
                  <span className="plantao-live-badge">
                    <span className="plantao-live-dot"></span> Plantão Online
                  </span>
                )}
              </div>
              
              <div style={styles.subrow}>
                <span style={styles.crp}>CRP: {psy.crp}</span>
                <span className="badge badge-success" style={{ gap: '4px' }}>
                  <ShieldCheck size={12} /> CRP Ativo
                </span>
              </div>

              <div style={styles.metaRow}>
                <div style={styles.metaItem}>
                  <MapPin size={16} color="var(--neutral-muted)" />
                  <span>{psy.region}</span>
                </div>
                <div style={styles.metaItem}>
                  <Calendar size={16} color="var(--neutral-muted)" />
                  <span>{psy.availability}</span>
                </div>
              </div>

              <div style={styles.tagsContainer}>
                {psy.specialties.map((spec, i) => (
                  <span key={i} className="badge badge-primary" style={{ padding: '0.4rem 0.8rem' }}>{spec}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Conteúdo e Informações do Perfil */}
      <div className="container" style={styles.layoutBody}>
        
        {/* Coluna Esquerda: Detalhes, Consultório e Apresentação */}
        <main style={styles.mainCol}>
          <section className="card" style={{ padding: '2rem' }}>
            <h4 style={styles.sectionTitle}>Sobre o Profissional</h4>
            <p style={styles.biographyText}>{psy.biography || 'Biografia não cadastrada.'}</p>
          </section>

          {/* Folder / Apresentação Visual do Consultório */}
          <section className="card" style={{ padding: '2rem' }}>
            <h4 style={styles.sectionTitle}>Espaço de Atendimento / Consultório</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', marginBottom: '1.25rem' }}>
              Conheça o espaço físico ou a estrutura de atendimento deste terapeuta.
            </p>
            {psy.portfolioImages && psy.portfolioImages.length > 0 ? (
              <div style={styles.galleryGrid}>
                {psy.portfolioImages.map((img, idx) => (
                  <img key={idx} src={img} alt={`Espaço ${idx + 1}`} style={styles.galleryImg} />
                ))}
              </div>
            ) : (
              <div style={styles.emptyGallery}>
                <ImageIcon size={32} color="var(--neutral-light)" />
                <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)' }}>Galeria de consultório virtual habilitada</span>
              </div>
            )}
          </section>
        </main>

        {/* Coluna Direita: Box de Preço e Agendamento */}
        <aside style={styles.sidebarCol} className="card">
          <h4 style={styles.sidebarTitle}>Detalhes do Atendimento</h4>
          
          <div style={styles.priceBox}>
            <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', fontWeight: 600 }}>VALOR DA SESSÃO</span>
            <strong style={styles.priceBig}>R$ {psy.price.toFixed(2)}</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--neutral-muted)' }}>Duração média: 50 minutos</span>
          </div>

          <div style={styles.modalityList}>
            <div style={styles.modalityItem}>
              <strong>Modalidades atendidas:</strong>
              <div className="flex" style={{ gap: '6px', marginTop: '4px' }}>
                {psy.modalities.map((m, idx) => (
                  <span key={idx} className="badge badge-secondary" style={{ textTransform: 'capitalize' }}>{m}</span>
                ))}
              </div>
            </div>

            <div style={styles.modalityItem}>
              <strong>Forma de agendamento:</strong>
              <p style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', marginTop: '2px' }}>
                Clique no botão abaixo para ir direto ao WhatsApp do profissional e combinar dias e horários livres.
              </p>
            </div>
          </div>

          <button className="btn btn-whatsapp" onClick={() => setContactModalOpen(true)} style={{ width: '100%', marginTop: '1.5rem' }}>
            <MessageCircle size={18} /> Iniciar Contato via WhatsApp
          </button>
          
          <div style={styles.supportTip}>
            <Info size={14} /> Pagamento direto ao profissional.
          </div>
        </aside>
      </div>

      {/* 3. Modal de Captação de Contato (Lead Capture) */}
      {contactModalOpen && (
        <div className="modal-overlay" onClick={() => setContactModalOpen(false)}>
          <div className="modal-content animate-scale" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '420px' }}>
            <div className="modal-header">
              <h4 className="flex" style={{ gap: '8px' }}><UserCheck size={20} color="var(--primary)" /> Contatar Terapeuta</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', marginTop: '2px' }}>
                Insira seus dados para registrarmos o contato na plataforma e abrir o WhatsApp do profissional.
              </p>
            </div>

            <form onSubmit={handleContactSubmit}>
              <div className="form-group">
                <label htmlFor="lead-name">Seu Nome Completo</label>
                <input 
                  id="lead-name"
                  type="text" 
                  className="form-control" 
                  placeholder="Ex: João Silva"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lead-whatsapp">Seu Número de WhatsApp</label>
                <input 
                  id="lead-whatsapp"
                  type="tel" 
                  className="form-control" 
                  placeholder="Ex: (11) 98888-7777"
                  value={patientWhatsapp}
                  onChange={(e) => setPatientWhatsapp(e.target.value)}
                  required
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-text" onClick={() => setContactModalOpen(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Prosseguir para o WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  heroSection: {
    backgroundColor: 'var(--neutral-white)',
    borderBottom: '1px solid var(--neutral-light)',
    padding: '2rem 0 3rem 0',
  },
  backBtn: {
    paddingLeft: 0,
    marginBottom: '1.5rem',
  },
  heroContainer: {
    display: 'flex',
    gap: '2.5rem',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
  },
  photo: {
    width: '140px',
    height: '140px',
    borderRadius: '24px',
    objectFit: 'cover',
    boxShadow: 'var(--box-shadow-md)',
  },
  heroMain: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1,
  },
  name: {
    fontSize: '2rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
  },
  subrow: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flexWrap: 'wrap',
  },
  crp: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    fontWeight: 600,
  },
  metaRow: {
    display: 'flex',
    gap: '1.5rem',
    margin: '8px 0',
    flexWrap: 'wrap',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.9rem',
    color: 'var(--neutral-dark)',
  },
  tagsContainer: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
    marginTop: '6px',
  },
  layoutBody: {
    display: 'grid',
    gridTemplateColumns: '1fr 340px',
    gap: '2.5rem',
    marginTop: '2.5rem',
    alignItems: 'start',
  },
  mainCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
    marginBottom: '1rem',
    borderBottom: '2px solid var(--neutral-light)',
    paddingBottom: '0.5rem',
  },
  biographyText: {
    fontSize: '0.975rem',
    lineHeight: '1.6',
    color: 'var(--neutral-dark)',
    whiteSpace: 'pre-line',
  },
  galleryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
    gap: '12px',
  },
  galleryImg: {
    borderRadius: 'var(--border-radius-sm)',
    height: '120px',
    width: '100%',
    objectFit: 'cover',
  },
  emptyGallery: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '2rem',
    backgroundColor: 'var(--neutral-bg)',
    borderRadius: 'var(--border-radius-sm)',
    border: '2px dashed var(--neutral-light)',
    gap: '6px',
  },
  sidebarCol: {
    padding: '2rem 1.5rem',
    position: 'sticky',
    top: '100px',
  },
  sidebarTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    marginBottom: '1.25rem',
  },
  priceBox: {
    backgroundColor: 'var(--primary-light)',
    padding: '1.25rem',
    borderRadius: 'var(--border-radius-sm)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    marginBottom: '1.5rem',
  },
  priceBig: {
    fontSize: '2rem',
    color: 'var(--primary)',
    fontWeight: 800,
  },
  modalityList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  modalityItem: {
    fontSize: '0.9rem',
  },
  supportTip: {
    fontSize: '0.75rem',
    color: 'var(--neutral-muted)',
    textAlign: 'center',
    marginTop: '8px',
  }
};

// Responsividade Hack de Layout
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 768px) {
      div[class*="layoutBody"] {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
      }
      aside[class*="sidebarCol"] {
        position: static !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}
