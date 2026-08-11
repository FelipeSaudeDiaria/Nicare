import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsappButton from './components/WhatsappButton';
import ErrorPopup from './components/ErrorPopup';

// Páginas
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Onboarding from './pages/Onboarding';
import Search from './pages/Search';
import PsychologistProfile from './pages/PsychologistProfile';
import PatientDashboard from './pages/PatientDashboard';
import PsychologistDashboard from './pages/PsychologistDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import FAQPage from './pages/FAQPage';
import Terms from './pages/Terms';

function AppShell() {
  const { currentRoute, successToast } = useApp();

  // Roteador dinâmico
  const renderActivePage = () => {
    switch (currentRoute) {
      case 'home':
        return <Home />;
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'onboarding-patient':
      case 'onboarding-psychologist':
        return <Onboarding />;
      case 'search':
        return <Search />;
      case 'psychologist':
        return <PsychologistProfile />;
      case 'dashboard-patient':
        return <PatientDashboard />;
      case 'dashboard-psychologist':
        return <PsychologistDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'blog':
        return <Blog />;
      case 'blog-post':
        return <BlogPost />;
      case 'faq':
        return <FAQPage />;
      case 'terms':
        return <Terms />;
      default:
        return <Home />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      {/* Container principal para as páginas */}
      <div style={{ flex: 1 }}>
        {renderActivePage()}
      </div>

      <Footer />
      <WhatsappButton />
      <ErrorPopup />

      {/* Toast de Sucesso Global */}
      {successToast && (
        <div style={styles.toast} className="animate-scale">
          <span style={{ fontWeight: 600 }}>{successToast}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

const styles = {
  toast: {
    position: 'fixed',
    bottom: '2rem',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: 'var(--neutral-dark)',
    color: 'var(--neutral-white)',
    padding: '0.75rem 2rem',
    borderRadius: 'var(--border-radius-full)',
    boxShadow: 'var(--box-shadow-lg)',
    zIndex: 3000,
    fontSize: '0.9rem',
    pointerEvents: 'none',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  }
};
