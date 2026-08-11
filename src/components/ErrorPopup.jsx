import React from 'react';
import { useApp } from '../context/AppContext';
import { AlertCircle, X, MessageCircle } from 'lucide-react';

export default function ErrorPopup() {
  const { globalError, setGlobalError } = useApp();

  if (!globalError) return null;

  const handleClose = () => {
    setGlobalError(null);
  };

  const supportNumber = '5511999998888';
  const errorMessage = encodeURIComponent(`Olá! Tive um problema na plataforma Nicare Saúde. Detalhes do erro: "${globalError}"`);
  const whatsappUrl = `https://wa.me/${supportNumber}?text=${errorMessage}`;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div 
        className="modal-content animate-scale" 
        onClick={(e) => e.stopPropagation()} 
        style={styles.content}
      >
        <button style={styles.closeBtn} onClick={handleClose}>
          <X size={20} />
        </button>

        <div style={styles.header}>
          <AlertCircle size={48} color="var(--error-color)" />
          <h3 style={styles.title}>Oops! Algo deu errado</h3>
        </div>

        <div style={styles.body}>
          <p style={styles.text}>
            Não se preocupe, estamos aqui para te ajudar. Ocorreu o seguinte erro:
          </p>
          <div style={styles.errorBox}>
            {globalError}
          </div>
          <p style={styles.instruction}>
            Clique no botão abaixo para falar com nosso suporte técnico agora mesmo pelo WhatsApp e resolveremos para você!
          </p>
        </div>

        <div style={styles.actions}>
          <a 
            href={whatsappUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn btn-whatsapp" 
            style={{ width: '100%', textDecoration: 'none' }}
            onClick={handleClose}
          >
            <MessageCircle size={18} /> Chamar no WhatsApp de Suporte
          </a>
          <button 
            className="btn btn-text btn-sm" 
            style={{ marginTop: '10px', width: '100%', color: 'var(--neutral-muted)' }}
            onClick={handleClose}
          >
            Voltar para a plataforma
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  content: {
    maxWidth: '420px',
    textAlign: 'center',
    padding: '2.5rem 1.75rem 2rem 1.75rem',
  },
  closeBtn: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--neutral-muted)',
    transition: 'color var(--transition-fast)',
  },
  header: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '1rem',
  },
  title: {
    fontSize: '1.4rem',
    fontWeight: 700,
    fontFamily: 'var(--font-title)',
  },
  body: {
    marginBottom: '1.5rem',
  },
  text: {
    fontSize: '0.95rem',
    color: 'var(--neutral-dark)',
    marginBottom: '0.75rem',
  },
  errorBox: {
    backgroundColor: 'var(--error-light)',
    border: '1px solid rgba(229, 62, 62, 0.2)',
    color: 'var(--error-color)',
    padding: '0.75rem',
    borderRadius: 'var(--border-radius-sm)',
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    wordBreak: 'break-word',
    marginBottom: '1rem',
    textAlign: 'left',
  },
  instruction: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.4',
  },
  actions: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
};
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .modal-overlay button:hover { color: var(--neutral-dark) !important; }
  `;
  document.head.appendChild(styleEl);
}
