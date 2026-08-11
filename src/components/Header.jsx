import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Menu, X, HeartHandshake, LogOut, User, LayoutDashboard } from 'lucide-react';

export default function Header() {
  const { currentRoute, currentUser, navigateTo, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route) => {
    navigateTo(route);
    setMobileMenuOpen(false);
  };

  const getDashboardRoute = () => {
    if (!currentUser) return 'login';
    if (currentUser.role === 'admin') return 'admin';
    if (currentUser.role === 'patient') return 'dashboard-patient';
    if (currentUser.role === 'psychologist') return 'dashboard-psychologist';
    return 'login';
  };

  return (
    <header style={styles.header}>
      <div className="container flex-between" style={styles.container}>
        <div className="flex" style={{ cursor: 'pointer', gap: '8px' }} onClick={() => handleNav('home')}>
          <div style={styles.logoIcon}>
            <HeartHandshake size={24} color="white" />
          </div>
          <span style={styles.logoText}>Nicare <span style={{ color: 'var(--primary)' }}>Saúde</span></span>
        </div>

        {/* Desktop Nav */}
        <nav className="flex" style={styles.desktopNav}>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('home'); }} style={currentRoute === 'home' ? styles.activeLink : styles.link}>Como funciona</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('search'); }} style={currentRoute === 'search' ? styles.activeLink : styles.link}>Encontrar psicólogo</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('blog'); }} style={currentRoute === 'blog' ? styles.activeLink : styles.link}>Blog</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('faq'); }} style={currentRoute === 'faq' ? styles.activeLink : styles.link}>FAQ</a>
          
          {currentUser ? (
            <div className="flex" style={{ gap: '10px' }}>
              <button 
                className="btn btn-secondary btn-sm" 
                onClick={() => handleNav(getDashboardRoute())}
                style={{ borderRadius: 'var(--border-radius-sm)' }}
              >
                <LayoutDashboard size={16} /> Painel
              </button>
              <button className="btn btn-text btn-sm" onClick={logout}>
                <LogOut size={16} /> Sair
              </button>
            </div>
          ) : (
            <div className="flex" style={{ gap: '10px' }}>
              <button className="btn btn-text" onClick={() => handleNav('login')}>Entrar</button>
              <button className="btn btn-primary" onClick={() => handleNav('register')}>Criar conta</button>
            </div>
          )}
        </nav>

        {/* Mobile Toggle */}
        <button style={styles.mobileToggle} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={styles.mobileNav} className="animate-fade">
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('home'); }} style={currentRoute === 'home' ? styles.activeMobileLink : styles.mobileLink}>Como funciona</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('search'); }} style={currentRoute === 'search' ? styles.activeMobileLink : styles.mobileLink}>Encontrar psicólogo</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('blog'); }} style={currentRoute === 'blog' ? styles.activeMobileLink : styles.mobileLink}>Blog</a>
          <a href="#" onClick={(e) => { e.preventDefault(); handleNav('faq'); }} style={currentRoute === 'faq' ? styles.activeMobileLink : styles.mobileLink}>FAQ</a>
          
          {currentUser ? (
            <div style={styles.mobileActionGroup}>
              <button className="btn btn-primary" onClick={() => handleNav(getDashboardRoute())} style={{ width: '100%' }}>
                <LayoutDashboard size={18} /> Meu Painel
              </button>
              <button className="btn btn-secondary" onClick={logout} style={{ width: '100%', marginTop: '10px' }}>
                <LogOut size={18} /> Sair da Conta
              </button>
            </div>
          ) : (
            <div style={styles.mobileActionGroup}>
              <button className="btn btn-secondary" onClick={() => handleNav('login')} style={{ width: '100%' }}>Entrar</button>
              <button className="btn btn-primary" onClick={() => handleNav('register')} style={{ width: '100%', marginTop: '10px' }}>Criar conta</button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    backgroundColor: 'var(--neutral-white)',
    borderBottom: '1px solid var(--neutral-light)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    height: '75px',
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    height: '100%',
  },
  logoIcon: {
    backgroundColor: 'var(--primary)',
    padding: '8px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: '1.4rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
    color: 'var(--neutral-dark)',
    letterSpacing: '-0.02em',
  },
  desktopNav: {
    gap: '1.5rem',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  },
  link: {
    fontWeight: 500,
    fontSize: '0.95rem',
    color: 'var(--neutral-muted)',
    padding: '0.5rem 0.25rem',
  },
  activeLink: {
    fontWeight: 600,
    fontSize: '0.95rem',
    color: 'var(--primary)',
    borderBottom: '2px solid var(--primary)',
    padding: '0.5rem 0.25rem',
  },
  mobileToggle: {
    display: 'none',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    color: 'var(--neutral-dark)',
  },
  mobileNav: {
    position: 'absolute',
    top: '75px',
    left: 0,
    right: 0,
    backgroundColor: 'var(--neutral-white)',
    borderBottom: '1px solid var(--neutral-light)',
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    boxShadow: 'var(--box-shadow-md)',
  },
  mobileLink: {
    fontSize: '1.1rem',
    fontWeight: 500,
    color: 'var(--neutral-muted)',
    padding: '0.5rem 0',
  },
  activeMobileLink: {
    fontSize: '1.1rem',
    fontWeight: 600,
    color: 'var(--primary)',
    padding: '0.5rem 0',
  },
  mobileActionGroup: {
    marginTop: '1rem',
    borderTop: '1px solid var(--neutral-light)',
    paddingTop: '1rem',
  },
  // Injetando media queries na navegação desktop
  '@media (max-width: 768px)': {
    desktopNav: { display: 'none' },
    mobileToggle: { display: 'block' }
  }
};

// Adicionando um hack de tag style no runtime para garantir o comportamento responsivo do header sem CSS modules adicionais
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 768px) {
      header nav.flex { display: none !important; }
      header button { display: block !important; }
    }
    @media (min-width: 769px) {
      header button { display: none !important; }
      header nav.flex { display: flex !important; }
    }
  `;
  document.head.appendChild(styleEl);
}
