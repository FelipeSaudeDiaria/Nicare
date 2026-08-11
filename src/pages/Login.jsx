import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LogIn, Key, Mail, ShieldAlert } from 'lucide-react';

export default function Login() {
  const { login, navigateTo, triggerError, showSuccess } = useApp();
  const [role, setRole] = useState('patient'); // patient | psychologist | admin
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      triggerError('Por favor, preencha todos os campos.');
      return;
    }
    login(email, password);
  };

  const handleForgotPassword = () => {
    if (!email) {
      triggerError('Por favor, digite seu e-mail no campo correspondente para podermos recuperar a senha.');
      return;
    }
    showSuccess(`Um link de recuperação de senha foi enviado para ${email}.`);
  };

  return (
    <div style={styles.container} className="animate-fade">
      <div style={styles.formCard} className="card">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={styles.title}>Bem-vindo ao Nicare</h2>
          <p style={styles.subtitle}>Escolha seu perfil para entrar na plataforma</p>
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
            Sou Paciente
          </button>
          <button 
            style={{ 
              ...styles.tabBtn, 
              color: role === 'psychologist' ? 'var(--primary)' : 'var(--neutral-muted)',
              borderBottomColor: role === 'psychologist' ? 'var(--primary)' : 'transparent'
            }}
            onClick={() => setRole('psychologist')}
          >
            Sou Psicólogo
          </button>
          <button 
            style={{ 
              ...styles.tabBtn, 
              color: role === 'admin' ? 'var(--primary)' : 'var(--neutral-muted)',
              borderBottomColor: role === 'admin' ? 'var(--primary)' : 'transparent'
            }}
            onClick={() => setRole('admin')}
          >
            Administrador
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Endereço de E-mail</label>
            <div style={styles.inputWrapper}>
              <Mail size={18} style={styles.inputIcon} />
              <input 
                id="email"
                type="email" 
                className="form-control" 
                placeholder="nome@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
              />
            </div>
          </div>

          <div className="form-group">
            <div className="flex-between">
              <label htmlFor="password">Sua Senha</label>
              <button 
                type="button" 
                style={styles.forgotBtn} 
                onClick={handleForgotPassword}
              >
                Esqueceu a senha?
              </button>
            </div>
            <div style={styles.inputWrapper}>
              <Key size={18} style={styles.inputIcon} />
              <input 
                id="password"
                type="password" 
                className="form-control" 
                placeholder="Digite sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '2.5rem', width: '100%' }}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
            <LogIn size={18} /> Entrar na Conta
          </button>
        </form>

        <div style={styles.footerText}>
          Não possui uma conta?{' '}
          <a href="#" onClick={(e) => { e.preventDefault(); navigateTo('register'); }} style={styles.registerLink}>
            Cadastre-se aqui
          </a>
        </div>

        {role === 'admin' && (
          <div style={styles.adminTip}>
            <ShieldAlert size={14} /> Dica de Teste: Entre com <strong>admin@nicare.com.br</strong> e senha <strong>admin123</strong>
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
    padding: '2rem 1.5rem',
  },
  formCard: {
    maxWidth: '450px',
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
  forgotBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontSize: '0.8rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  footerText: {
    textAlign: 'center',
    marginTop: '1.5rem',
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
  },
  registerLink: {
    color: 'var(--primary)',
    fontWeight: 600,
  },
  adminTip: {
    backgroundColor: 'var(--accent-gold-light)',
    border: '1px solid var(--accent-gold)',
    color: 'var(--neutral-dark)',
    fontSize: '0.75rem',
    padding: '8px 12px',
    borderRadius: 'var(--border-radius-sm)',
    marginTop: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  }
};
