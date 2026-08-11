import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, ShieldCheck, Key, FileText, Upload } from 'lucide-react';

export default function Register() {
  const { registerPatient, registerPsychologist, navigateTo, triggerError } = useApp();
  const [role, setRole] = useState('patient'); // patient | psychologist
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [crp, setCrp] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !password || (role === 'patient' && !whatsapp) || (role === 'psychologist' && !crp)) {
      triggerError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }
    if (!acceptTerms) {
      triggerError('Você deve aceitar os Termos de Uso e a Política de Privacidade para prosseguir.');
      return;
    }

    if (role === 'patient') {
      registerPatient(name, email, password, whatsapp);
    } else {
      registerPsychologist(name, email, password, crp);
    }
  };

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
    }
  };

  return (
    <div style={styles.container} className="animate-fade">
      <div style={styles.formCard} className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={styles.title}>Crie sua conta</h2>
          <p style={styles.subtitle}>Escolha como deseja fazer parte da Nicare Saúde</p>
        </div>

        {/* Seleção de Perfil */}
        <div style={styles.tabs}>
          <button 
            style={{ 
              ...styles.tabBtn, 
              color: role === 'patient' ? 'var(--primary)' : 'var(--neutral-muted)',
              borderBottomColor: role === 'patient' ? 'var(--primary)' : 'transparent'
            }}
            onClick={() => setRole('patient')}
          >
            Quero Terapia (Paciente)
          </button>
          <button 
            style={{ 
              ...styles.tabBtn, 
              color: role === 'psychologist' ? 'var(--primary)' : 'var(--neutral-muted)',
              borderBottomColor: role === 'psychologist' ? 'var(--primary)' : 'transparent'
            }}
            onClick={() => setRole('psychologist')}
          >
            Sou Psicólogo(a)
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reg-name">Nome Completo</label>
            <div style={styles.inputWrapper}>
              <User size={18} style={styles.inputIcon} />
              <input 
                id="reg-name"
                type="text" 
                className="form-control" 
                placeholder="Ex: Maria de Souza"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="reg-email">E-mail</label>
            <div style={styles.inputWrapper}>
              <Mail size={18} style={styles.inputIcon} />
              <input 
                id="reg-email"
                type="email" 
                className="form-control" 
                placeholder="nome@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                required
              />
            </div>
          </div>

          {role === 'patient' ? (
            <div className="form-group">
              <label htmlFor="reg-whatsapp">WhatsApp (Telefone)</label>
              <div style={styles.inputWrapper}>
                <Phone size={18} style={styles.inputIcon} />
                <input 
                  id="reg-whatsapp"
                  type="tel" 
                  className="form-control" 
                  placeholder="Ex: (11) 98765-4321"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  style={{ paddingLeft: '2.5rem', width: '100%' }}
                  required
                />
              </div>
            </div>
          ) : (
            <>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="reg-crp">Número do CRP</label>
                  <div style={styles.inputWrapper}>
                    <FileText size={18} style={styles.inputIcon} />
                    <input 
                      id="reg-crp"
                      type="text" 
                      className="form-control" 
                      placeholder="Ex: 06/12345"
                      value={crp}
                      onChange={(e) => setCrp(e.target.value)}
                      style={{ paddingLeft: '2.5rem', width: '100%' }}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Upload de Documentos para Validação */}
              <div className="form-group">
                <label>Comprovante de CRP / Diploma (Opcional)</label>
                <div style={styles.uploadArea}>
                  <Upload size={24} color="var(--neutral-muted)" />
                  <span style={styles.uploadText}>
                    {uploadedFile ? `Selecionado: ${uploadedFile}` : 'Arraste ou clique para enviar foto da carteira do CRP'}
                  </span>
                  <input 
                    type="file" 
                    onChange={handleFileUpload} 
                    style={styles.fileInput} 
                    accept="image/*,.pdf"
                  />
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="reg-password">Crie sua senha</label>
            <div style={styles.inputWrapper}>
              <Key size={18} style={styles.inputIcon} />
              <input 
                id="reg-password"
                type="password" 
                className="form-control" 
                placeholder="No mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
                required
              />
            </div>
          </div>

          <label className="checkbox-group" style={{ marginTop: '1rem' }}>
            <input 
              type="checkbox" 
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
            />
            <span style={styles.checkboxLabel}>
              Declaro que li e concordo com os{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('terms'); }} style={styles.legalLink}>
                Termos de Uso e Política de Privacidade
              </a>{' '}
              da Nicare Saúde.
            </span>
          </label>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            <ShieldCheck size={18} /> Concluir Cadastro
          </button>
        </form>

        <div style={styles.footerText}>
          Já possui conta?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('login'); }} style={styles.registerLink}>
            Fazer Login
          </a>
        </div>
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
    padding: '2rem 1.5rem',
  },
  formCard: {
    maxWidth: '500px',
    width: '100%',
    padding: '2.5rem 2rem',
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    marginTop: '4px',
  },
  tabs: {
    display: 'flex',
    borderBottom: '1px solid var(--neutral-light)',
    marginBottom: '1.5rem',
  },
  tabBtn: {
    flex: 1,
    padding: '0.75rem 0',
    border: 'none',
    background: 'none',
    fontWeight: 600,
    fontSize: '0.9rem',
    cursor: 'pointer',
    borderBottom: '3px solid transparent',
    transition: 'all var(--transition-fast)',
    fontFamily: 'var(--font-title)',
  },
  inputWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '0.75rem',
    color: 'var(--neutral-muted)',
  },
  checkboxLabel: {
    fontSize: '0.85rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.4',
  },
  legalLink: {
    color: 'var(--primary)',
    fontWeight: 600,
    textDecoration: 'underline',
  },
  registerLink: {
    color: 'var(--primary)',
    fontWeight: 600,
  },
  footerText: {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
  },
  uploadArea: {
    border: '2px dashed var(--neutral-light)',
    borderRadius: 'var(--border-radius-sm)',
    padding: '1.25rem',
    textAlign: 'center',
    backgroundColor: 'var(--neutral-bg)',
    cursor: 'pointer',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '6px',
    transition: 'border-color var(--transition-fast)',
  },
  uploadText: {
    fontSize: '0.85rem',
    color: 'var(--neutral-muted)',
  },
  fileInput: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    opacity: 0,
    cursor: 'pointer',
  }
};
