import React, { createContext, useContext, useState, useEffect } from 'react';
import { dbAPI, getDB, saveDB } from '../db/state';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Roteamento customizado (SPA simples)
  const [currentRoute, setCurrentRoute] = useState('home');
  const [routeParams, setRouteParams] = useState({});
  
  // Usuário Autenticado
  const [currentUser, setCurrentUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  
  // Alertas Globais (Pop-up de erro apontando para o WhatsApp de Suporte)
  const [globalError, setGlobalError] = useState(null);
  const [successToast, setSuccessToast] = useState(null);
  
  // Sincronização do Banco no Estado do React para renderização reativa
  const [dbState, setDbState] = useState(getDB());

  // Tenta restaurar a sessão ao carregar a página
  useEffect(() => {
    const savedSession = localStorage.getItem('nicare_session');
    if (savedSession) {
      try {
        const session = JSON.parse(savedSession);
        const refreshedUser = dbAPI.login(session.email, session.password);
        if (refreshedUser) {
          setCurrentUser(refreshedUser);
          // Recarrega o perfil estendido específico
          refreshUserProfile(refreshedUser.id, refreshedUser.role);
        } else {
          localStorage.removeItem('nicare_session');
        }
      } catch (e) {
        localStorage.removeItem('nicare_session');
      }
    }
  }, []);

  const refreshUserProfile = (userId, role) => {
    const db = getDB();
    if (role === 'patient') {
      const patient = db.patients.find(p => p.userId === userId);
      setUserProfile(patient);
    } else if (role === 'psychologist') {
      const psy = db.psychologists.find(p => p.userId === userId);
      setUserProfile(psy);
    }
  };

  const navigateTo = (route, params = {}) => {
    setCurrentRoute(route);
    setRouteParams(params);
    window.scrollTo(0, 0);
  };

  // Funções de Autenticação
  const login = (email, password) => {
    try {
      const user = dbAPI.login(email, password);
      if (user) {
        setCurrentUser(user);
        refreshUserProfile(user.id, user.role);
        localStorage.setItem('nicare_session', JSON.stringify({ email, password }));
        
        // Direciona para o Onboarding ou Dashboard correto
        if (user.role === 'admin') {
          navigateTo('admin');
        } else if (user.role === 'patient') {
          // Se for paciente novo, vai para onboarding, senão dashboard
          navigateTo('dashboard-patient');
        } else if (user.role === 'psychologist') {
          if (user.planStatus === 'in_progress') {
            navigateTo('onboarding-psychologist');
          } else {
            navigateTo('dashboard-psychologist');
          }
        }
        showSuccess('Bem-vindo de volta, ' + user.name + '!');
        return true;
      } else {
        triggerError('Credenciais inválidas. Verifique seu e-mail e senha.');
        return false;
      }
    } catch (err) {
      triggerError(err.message || 'Erro inesperado ao realizar login.');
      return false;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    setUserProfile(null);
    localStorage.removeItem('nicare_session');
    navigateTo('home');
    showSuccess('Você saiu da sua conta.');
  };

  const registerPatient = (name, email, password, whatsapp) => {
    try {
      const user = dbAPI.registerPatient(name, email, password, whatsapp);
      setCurrentUser(user);
      setUserProfile({ userId: user.id, whatsapp, reminderSettings: user.reminderSettings });
      localStorage.setItem('nicare_session', JSON.stringify({ email, password }));
      
      // Onboarding de Paciente
      navigateTo('onboarding-patient');
      showSuccess('Cadastro realizado com sucesso!');
      syncState();
    } catch (err) {
      triggerError(err.message || 'Erro ao realizar cadastro do paciente.');
    }
  };

  const registerPsychologist = (name, email, password, crp) => {
    try {
      const user = dbAPI.registerPsychologist(name, email, password, crp);
      setCurrentUser(user);
      setUserProfile(user); // Contém os campos estendidos do psicólogo
      localStorage.setItem('nicare_session', JSON.stringify({ email, password }));
      
      // Psicólogo vai direto para onboarding para escolher plano
      navigateTo('onboarding-psychologist');
      showSuccess('Cadastro prévio realizado! Selecione seu plano.');
      syncState();
    } catch (err) {
      triggerError(err.message || 'Erro ao realizar cadastro do psicólogo.');
    }
  };

  // Sincroniza o React State com as modificações no LocalStorage
  const syncState = () => {
    const updatedDb = getDB();
    setDbState(updatedDb);
    if (currentUser) {
      refreshUserProfile(currentUser.id, currentUser.role);
    }
  };

  // Exibe pop-up de erro com botão de WhatsApp de Suporte
  const triggerError = (msg) => {
    setGlobalError(msg);
  };

  const showSuccess = (msg) => {
    setSuccessToast(msg);
    setTimeout(() => {
      setSuccessToast(null);
    }, 4000);
  };

  // Gatilhos de Integração de Eventos (RD Station simulado)
  const triggerExternalIntegration = (event, data) => {
    console.log(`[RD Station Integration Triggered] Evento: ${event}`, data);
    // Aqui seria feito o fetch/post real para a ferramenta de automação.
  };

  return (
    <AppContext.Provider
      value={{
        currentRoute,
        routeParams,
        currentUser,
        userProfile,
        globalError,
        successToast,
        dbState,
        navigateTo,
        login,
        logout,
        registerPatient,
        registerPsychologist,
        triggerError,
        setGlobalError,
        showSuccess,
        syncState,
        triggerExternalIntegration
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
