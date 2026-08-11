import React from 'react';
import { useApp } from '../context/AppContext';
import { HeartHandshake, Phone, AlertTriangle, ShieldCheck, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  const { navigateTo } = useApp();

  const handleSpecialtyClick = (specialty) => {
    navigateTo('search', { specialty });
  };

  return (
    <footer style={styles.footer}>
      {/* Aviso de Segurança / Crise */}
      <div style={styles.emergencyBanner}>
        <div className="container flex-center" style={{ gap: '12px', flexWrap: 'wrap', textAlign: 'center' }}>
          <AlertTriangle size={20} color="var(--accent-gold)" />
          <span style={styles.emergencyText}>
            <strong>Atenção:</strong> Se você ou alguém que você conhece está passando por uma crise de saúde mental ou cogitando suicídio, ligue imediatamente para o <strong>CVV (Centro de Valorização da Vida) no número 188</strong> (ligação gratuita, 24 horas) ou procure o pronto-socorro mais próximo.
          </span>
        </div>
      </div>

      <div className="container" style={{ padding: '3rem 1.5rem 1.5rem 1.5rem' }}>
        <div style={styles.footerGrid}>
          {/* Coluna 1: Logo e Descrição */}
          <div style={styles.footerCol}>
            <div className="flex" style={{ marginBottom: '1rem', cursor: 'pointer' }} onClick={() => navigateTo('home')}>
              <div style={styles.logoIcon}>
                <HeartHandshake size={20} color="white" />
              </div>
              <span style={styles.logoText}>Nicare <span style={{ color: 'var(--primary)' }}>Saúde</span></span>
            </div>
            <p style={styles.desc}>
              Conectando você ao acolhimento e desenvolvimento de forma segura, humana e simplificada. Terapia online e presencial para o seu bem-estar diário.
            </p>
          </div>

          {/* Coluna 2: Demandas Mais Procuradas */}
          <div style={styles.footerCol}>
            <h4 style={styles.colTitle}>Principais Demandas</h4>
            <ul style={styles.linkList}>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleSpecialtyClick('Ansiedade'); }} style={styles.colLink}>Ansiedade</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleSpecialtyClick('Depressão'); }} style={styles.colLink}>Depressão</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleSpecialtyClick('Relacionamentos'); }} style={styles.colLink}>Relacionamentos</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleSpecialtyClick('TDAH'); }} style={styles.colLink}>TDAH</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleSpecialtyClick('LGBTQIA+'); }} style={styles.colLink}>LGBTQIA+</a></li>
            </ul>
          </div>

          {/* Coluna 3: Links Úteis */}
          <div style={styles.footerCol}>
            <h4 style={styles.colTitle}>Navegação</h4>
            <ul style={styles.linkList}>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('home'); }} style={styles.colLink}>Como funciona</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('search'); }} style={styles.colLink}>Buscar Psicólogo</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('blog'); }} style={styles.colLink}>Nosso Blog</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('faq'); }} style={styles.colLink}>FAQ / Ajuda</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); navigateTo('terms'); }} style={styles.colLink}>Termos & Privacidade</a></li>
            </ul>
          </div>

          {/* Coluna 4: Contato & Registro */}
          <div style={styles.footerCol}>
            <h4 style={styles.colTitle}>Fale Conosco</h4>
            <ul style={styles.linkList}>
              <li style={styles.contactItem}><Mail size={16} /> suporte@nicare.com.br</li>
              <li style={styles.contactItem}><Phone size={16} /> (11) 99999-8888</li>
              <li style={styles.contactItem}><MapPin size={16} /> São Paulo - SP, Brasil</li>
              <li style={{ marginTop: '0.8rem', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--neutral-muted)' }}>
                <ShieldCheck size={14} color="var(--secondary)" /> Plataforma regulamentada pelo CFP
              </li>
            </ul>
          </div>
        </div>

        <div style={styles.bottomBar}>
          <span>© {new Date().getFullYear()} Nicare Saúde. Todos os direitos reservados.</span>
          <span style={{ fontSize: '0.75rem', marginTop: '0.5rem', display: 'block', opacity: 0.7 }}>
            A Nicare Saúde é um meio de conexão independente. O atendimento é de inteira responsabilidade profissional do psicólogo prestador do serviço, registrado no CFP.
          </span>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: 'var(--neutral-white)',
    borderTop: '1px solid var(--neutral-light)',
    marginTop: 'auto',
  },
  emergencyBanner: {
    backgroundColor: 'var(--neutral-dark)',
    color: 'var(--neutral-white)',
    padding: '0.75rem 1rem',
    fontSize: '0.85rem',
    lineHeight: '1.4',
  },
  emergencyText: {
    maxWidth: '900px',
  },
  footerGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2.5rem',
    borderBottom: '1px solid var(--neutral-light)',
    paddingBottom: '2.5rem',
  },
  footerCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  logoIcon: {
    backgroundColor: 'var(--primary)',
    padding: '6px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: '1.2rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
    marginLeft: '8px',
  },
  desc: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.5',
    marginTop: '0.5rem',
  },
  colTitle: {
    fontSize: '1rem',
    fontWeight: 700,
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
    color: 'var(--neutral-dark)',
  },
  linkList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.6rem',
  },
  colLink: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    transition: 'color var(--transition-fast)',
  },
  contactItem: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  bottomBar: {
    paddingTop: '1.5rem',
    textAlign: 'center',
    fontSize: '0.85rem',
    color: 'var(--neutral-muted)',
  },
};
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    footer a:hover { color: var(--primary) !important; }
  `;
  document.head.appendChild(styleEl);
}
