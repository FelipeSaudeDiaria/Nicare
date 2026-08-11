// Banco de dados simulado no localStorage para a Plataforma Nicare Saúde

const DB_KEY = 'nicare_db';

const initialSeed = {
  users: [
    { id: 'u-1', name: 'Ana Paula Silva', email: 'ana@gmail.com', password: '123', role: 'patient' },
    { id: 'u-2', name: 'Carlos Henrique', email: 'carlos@gmail.com', password: '123', role: 'patient' },
    
    { id: 'psy-1', name: 'Dra. Paula R. Souza', email: 'paula@nicare.com.br', password: '123', role: 'psychologist' },
    { id: 'psy-2', name: 'Dr. Marcos V. Lima', email: 'marcos@nicare.com.br', password: '123', role: 'psychologist' },
    { id: 'psy-3', name: 'Dra. Julia K. Mendes', email: 'julia@nicare.com.br', password: '123', role: 'psychologist' },
    { id: 'psy-4', name: 'Dr. Roberto Santos', email: 'roberto@nicare.com.br', password: '123', role: 'psychologist' },
    
    { id: 'adm-1', name: 'Administrador Nicare', email: 'admin@nicare.com.br', password: 'admin123', role: 'admin' }
  ],
  
  patients: [
    { 
      userId: 'u-1', 
      whatsapp: '(11) 98765-4321', 
      reminderSettings: { email24h: true, whatsapp24h: true, email2h: true, whatsapp2h: true }
    },
    { 
      userId: 'u-2', 
      whatsapp: '(21) 99876-5432', 
      reminderSettings: { email24h: true, whatsapp24h: false, email2h: true, whatsapp2h: false }
    }
  ],

  psychologists: [
    {
      userId: 'psy-1',
      crp: '06/12345',
      crpStatus: 'approved', // approved, pending, rejected
      specialties: ['Ansiedade', 'Depressão', 'TDAH', 'Relacionamentos'],
      biography: 'Psicóloga clínica há 8 anos, pós-graduada em Terapia Cognitivo-Comportamental. Dedicada a ajudar pessoas a gerenciar estresse, ansiedade crônica e a desenvolver relacionamentos saudáveis em um ambiente acolhedor.',
      photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      price: 120.00,
      modalities: ['online', 'presencial'],
      region: 'São Paulo - SP',
      availability: 'Segunda a Sexta, das 09h às 18h',
      plantaoOnline: true,
      plantaoTermsAccepted: true,
      planName: 'Ouro',
      planStatus: 'active', // in_progress, active, inactive, cancelled
      visitsCount: 342,
      whatsappClicksCount: 86,
      agendaClicksCount: 52,
      portfolioImages: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400',
        'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&q=80&w=400'
      ],
      plantaoFaltas: 0
    },
    {
      userId: 'psy-2',
      crp: '06/54321',
      crpStatus: 'approved',
      specialties: ['Ansiedade', 'LGBTQIA+', 'TDAH', 'Autoestima'],
      biography: 'Especialista em psicologia humanista e existencial, acolhendo demandas de autoestima, autoaceitação e diversidade de gênero. Trabalho focado na escuta afetiva e sem julgamentos.',
      photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
      price: 150.00,
      modalities: ['online'],
      region: 'Rio de Janeiro - RJ',
      availability: 'Terça e Quinta, das 14h às 21h',
      plantaoOnline: false,
      plantaoTermsAccepted: false,
      planName: 'Prata',
      planStatus: 'active',
      visitsCount: 198,
      whatsappClicksCount: 45,
      agendaClicksCount: 22,
      portfolioImages: [],
      plantaoFaltas: 1 // 1 falta registrada
    },
    {
      userId: 'psy-3',
      crp: '06/98765',
      crpStatus: 'approved',
      specialties: ['Relacionamentos', 'Carreira', 'Transição de Vida'],
      biography: 'Foco em psicologia sistêmica familiar e aconselhamento de carreira. Ajudo meus pacientes a compreenderem dinâmicas afetivas e a lidarem com momentos importantes de mudança profissional.',
      photoUrl: 'https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=200',
      price: 100.00,
      modalities: ['online', 'presencial'],
      region: 'Belo Horizonte - MG',
      availability: 'Quarta e Sexta, das 08h às 14h',
      plantaoOnline: true,
      plantaoTermsAccepted: true,
      planName: 'Bronze',
      planStatus: 'active',
      visitsCount: 112,
      whatsappClicksCount: 29,
      agendaClicksCount: 15,
      portfolioImages: [],
      plantaoFaltas: 0
    },
    {
      userId: 'psy-4',
      crp: '12/44556',
      crpStatus: 'pending', // Cadastro aguardando aprovação de CRP
      specialties: ['Depressão', 'Fobias', 'Luto'],
      biography: 'Psicólogo com foco em Terapia de Aceitação e Compromisso (ACT). Apoio nos processos de luto e no tratamento de depressão profunda.',
      photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
      price: 130.00,
      modalities: ['presencial'],
      region: 'Porto Alegre - RS',
      availability: 'Segunda a Quarta, das 13h às 19h',
      plantaoOnline: false,
      plantaoTermsAccepted: false,
      planName: 'Bronze',
      planStatus: 'in_progress', // Plano ainda não ativado / pago
      visitsCount: 12,
      whatsappClicksCount: 2,
      agendaClicksCount: 1,
      portfolioImages: [],
      plantaoFaltas: 0
    }
  ],

  contacts: [
    {
      id: 'c-1',
      patientId: 'u-1',
      patientName: 'Ana Paula Silva',
      patientWhatsapp: '(11) 98765-4321',
      psychologistId: 'psy-1',
      psychologistName: 'Dra. Paula R. Souza',
      date: '2026-08-01T10:00:00Z',
      outcome: 'success', // success, no_response, too_expensive, wrong_specialty, undecided
      notes: 'Iniciou terapia regular todas as segundas-feiras.'
    },
    {
      id: 'c-2',
      patientId: 'u-1',
      patientName: 'Ana Paula Silva',
      patientWhatsapp: '(11) 98765-4321',
      psychologistId: 'psy-2',
      psychologistName: 'Dr. Marcos V. Lima',
      date: '2026-08-05T14:30:00Z',
      outcome: 'too_expensive',
      notes: 'Paciente achou o preço um pouco acima do orçamento.'
    },
    {
      id: 'c-3',
      patientId: 'u-2',
      patientName: 'Carlos Henrique',
      patientWhatsapp: '(21) 99876-5432',
      psychologistId: 'psy-1',
      psychologistName: 'Dra. Paula R. Souza',
      date: '2026-08-08T16:00:00Z',
      outcome: 'success',
      notes: 'Contato de plantão imediato. Fechou pacote mensal.'
    }
  ],

  financials: [
    { id: 'f-1', psychologistId: 'psy-1', type: 'income', amount: 480.00, category: 'Consultas', date: '2026-08-01', description: 'Mensalidade paciente Ana Paula' },
    { id: 'f-2', psychologistId: 'psy-1', type: 'income', amount: 120.00, category: 'Consultas', date: '2026-08-08', description: 'Sessão avulsa plantão Carlos' },
    { id: 'f-3', psychologistId: 'psy-1', type: 'expense', amount: 69.90, category: 'Marketing', date: '2026-08-03', description: 'Assinatura Nicare Saúde Plano Ouro' },
    { id: 'f-4', psychologistId: 'psy-1', type: 'expense', amount: 50.00, category: 'Internet', date: '2026-08-05', description: 'Internet do consultório' },
    
    { id: 'f-5', psychologistId: 'psy-2', type: 'income', amount: 150.00, category: 'Consultas', date: '2026-08-04', description: 'Primeira consulta de acolhimento' },
    { id: 'f-6', psychologistId: 'psy-2', type: 'expense', amount: 49.90, category: 'Marketing', date: '2026-08-01', description: 'Assinatura Nicare Saúde Plano Prata' }
  ],

  blog: [
    {
      id: 'post-1',
      title: 'Como lidar com crises de ansiedade no dia a dia?',
      summary: 'Dicas práticas fundamentadas na TCC para acalmar a mente nos momentos mais difíceis.',
      content: `A ansiedade é uma reação natural do corpo ao estresse, mas quando se torna crônica ou desencadeia ataques de pânico, precisamos de ferramentas para lidar com ela. Aqui estão 3 técnicas simples e eficazes:\n\n**1. Respiração Diafragmática (4-2-6):**\nExpire todo o ar do pulmão. Inspire pelo nariz contando até 4, expandindo o abdômen. Segure o ar por 2 segundos. Expire lentamente pela boca contando até 6. Repita por 5 minutos.\n\n**2. A Técnica dos 5 Sentidos (Ancoragem):**\nOlhe ao seu redor e identifique:\n- 5 coisas que você pode ver\n- 4 coisas que você pode tocar\n- 3 coisas que você pode ouvir\n- 2 coisas que você pode cheirar\n- 1 coisa que você pode provar\nEsse exercício ajuda a desviar o foco dos pensamentos ansiosos e traz sua mente de volta ao momento presente.\n\n**3. Distanciamento Cognitivo:**\nLembre-se de que pensamentos não são fatos. Quando vier a frase "Tudo vai dar errado", questione: "Qual a evidência real disso?". Ter a ajuda de um terapeuta é essencial para aprofundar essas práticas e tratar a causa raiz.`,
      coverImage: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=400',
      author: 'Dra. Paula R. Souza',
      date: '2026-08-01'
    },
    {
      id: 'post-2',
      title: 'Terapia online funciona? Entenda os benefícios',
      summary: 'Praticidade, conforto e a mesma eficácia científica do atendimento presencial.',
      content: `Desde a regulamentação oficial pelo Conselho Federal de Psicologia, o atendimento online cresceu muito no Brasil. Mas será que é tão eficaz quanto o presencial?\n\nEstudos científicos mostram que a aliança terapêutica — que é o vínculo de confiança entre paciente e psicólogo — é igualmente forte no ambiente digital. Veja alguns dos principais benefícios:\n\n- **Economia de tempo:** Sem trânsito e sem deslocamento.\n- **Conforto:** Fazer a sessão no aconchego do seu lar ou escritório.\n- **Acesso a especialistas:** Você não está limitado aos terapeutas do seu bairro. Pode ser atendido por profissionais de qualquer lugar do país.\n- **Segurança e Privacidade:** Sessões encriptadas e sigilo ético absoluto.\n\nPara que funcione da melhor forma, basta garantir uma conexão de internet estável, fones de ouvido e um ambiente privado onde você se sinta livre para falar.`,
      coverImage: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&q=80&w=400',
      author: 'Dr. Marcos V. Lima',
      date: '2026-08-05'
    },
    {
      id: 'post-3',
      title: 'A importância da autocompaixão na saúde mental',
      summary: 'Por que somos nossos juízes mais implacáveis e como mudar esse hábito autodestrutivo.',
      content: `Muitas vezes, somos extremamente generosos com os erros dos nossos amigos, mas nos punimos de forma implacável quando falhamos. A autocompaixão é a prática de tratar a si mesmo com a mesma bondade, cuidado e apoio que você ofereceria a um bom amigo.\n\nSegundo a pesquisadora Kristin Neff, a autocompaixão possui três pilares:\n1. **Autobondade:** Ser compreensivo consigo mesmo em vez de se criticar severamente.\n2. **Humanidade Comum:** Reconhecer que o sofrimento e a imperfeição fazem parte da experiência humana compartilhada.\n3. **Atenção Plena (Mindfulness):** Observar nossas emoções difíceis sem julgá-las ou nos identificarmos excessivamente com elas.\n\nSer autocompassivo não é ter pena de si mesmo, mas sim acolher-se nos momentos de dor para que possamos nos curar.`,
      coverImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400',
      author: 'Nicare Editorial',
      date: '2026-08-10'
    }
  ],

  faq: [
    {
      id: 'faq-1',
      category: 'Geral',
      question: 'Qual o valor médio das consultas na Nicare Saúde?',
      answer: 'O preço da consulta é definido de forma independente por cada psicólogo na plataforma. Os valores iniciam a partir de R$ 80,00 por sessão e são exibidos de forma transparente nos perfis dos profissionais.'
    },
    {
      id: 'faq-2',
      category: 'Funcionamento',
      question: 'Como faço para agendar e falar com o psicólogo?',
      answer: 'É muito simples! Você pode navegar pela página de busca de psicólogos, filtrar por especialidades ou preço, ver o perfil completo do profissional e clicar no botão "Falar no WhatsApp" para iniciar o contato e acertar os detalhes da sessão.'
    },
    {
      id: 'faq-3',
      category: 'Urgências',
      question: 'O que devo fazer em caso de crise ou urgência psiquiátrica?',
      answer: 'A Nicare Saúde realiza psicoterapia programada e plantões informais de escuta, mas não presta serviço médico de urgência. Caso você esteja passando por uma crise grave ou ideias de automutilação/suicídio, por favor, ligue imediatamente para o CVV (Centro de Valorização da Vida) no número 188 ou dirija-se à UPA/Pronto Socorro mais próximo.'
    },
    {
      id: 'faq-4',
      category: 'Psicólogos',
      question: 'Como os psicólogos são validados?',
      answer: 'Todos os profissionais cadastrados passam por uma verificação de sua identidade e da situação ativa de seu CRP (Conselho Regional de Psicologia). Somente psicólogos com CRP ativo e aprovados por nossa equipe administrativa ficam visíveis para busca pública.'
    },
    {
      id: 'faq-5',
      category: 'Geral',
      question: 'Qual a diferença entre atendimento online e presencial?',
      answer: 'O atendimento online ocorre por videochamada criptografada (pelo WhatsApp, Google Meet ou Zoom) e tem a mesma eficácia científica. O presencial ocorre no consultório do psicólogo indicado em seu perfil. Cada profissional exibe as modalidades que atende.'
    }
  ],

  support_messages: [
    { id: 's-1', userId: 'u-1', userRole: 'patient', type: 'suggestion', message: 'Seria ótimo poder filtrar também por psicólogos que atendem aos finais de semana.', date: '2026-08-09' }
  ],

  marketingMetrics: {
    cac: [
      { month: 'Jun', value: 35.00 },
      { month: 'Jul', value: 32.50 },
      { month: 'Ago', value: 28.90 }
    ],
    ltv: [
      { month: 'Jun', value: 210.00 },
      { month: 'Jul', value: 245.00 },
      { month: 'Ago', value: 298.00 }
    ],
    sources: [
      { name: 'Instagram Ads', count: 187 },
      { name: 'Google Search', count: 124 },
      { name: 'Indicação', count: 68 },
      { name: 'Orgânico/Blog', count: 95 }
    ]
  }
};

// Carrega os dados ou inicializa o seed se vazio
export const getDB = () => {
  const data = localStorage.getItem(DB_KEY);
  if (!data) {
    localStorage.setItem(DB_KEY, JSON.stringify(initialSeed));
    return initialSeed;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    localStorage.setItem(DB_KEY, JSON.stringify(initialSeed));
    return initialSeed;
  }
};

// Salva os dados de volta
export const saveDB = (db) => {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// Funções Helpers úteis
export const dbAPI = {
  // Autenticação
  login: (email, password) => {
    const db = getDB();
    const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) return null;
    
    // Anexa dados específicos
    let extra = {};
    if (user.role === 'patient') {
      extra = db.patients.find(p => p.userId === user.id) || {};
    } else if (user.role === 'psychologist') {
      extra = db.psychologists.find(p => p.userId === user.id) || {};
    }
    return { ...user, ...extra };
  },

  registerPatient: (name, email, password, whatsapp) => {
    const db = getDB();
    if (db.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('E-mail já cadastrado.');
    }
    const newUserId = 'u-' + Date.now();
    const newUser = { id: newUserId, name, email, password, role: 'patient' };
    const newPatient = {
      userId: newUserId,
      whatsapp,
      reminderSettings: { email24h: true, whatsapp24h: true, email2h: true, whatsapp2h: true }
    };
    db.users.push(newUser);
    db.patients.push(newPatient);
    saveDB(db);
    return { ...newUser, ...newPatient };
  },

  registerPsychologist: (name, email, password, crp) => {
    const db = getDB();
    if (db.users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('E-mail já cadastrado.');
    }
    const newUserId = 'psy-' + Date.now();
    const newUser = { id: newUserId, name, email, password, role: 'psychologist' };
    const newPsy = {
      userId: newUserId,
      crp,
      crpStatus: 'pending',
      specialties: ['Geral'],
      biography: '',
      photoUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      price: 100.00,
      modalities: ['online'],
      region: 'Brasil',
      availability: 'Segunda a Sexta, em horário comercial',
      plantaoOnline: false,
      plantaoTermsAccepted: false,
      planName: 'Bronze',
      planStatus: 'in_progress', // Precisa escolher o plano e pagar
      visitsCount: 0,
      whatsappClicksCount: 0,
      agendaClicksCount: 0,
      portfolioImages: [],
      plantaoFaltas: 0
    };
    db.users.push(newUser);
    db.psychologists.push(newPsy);
    saveDB(db);
    return { ...newUser, ...newPsy };
  },

  // Busca e Filtros
  getPsychologists: (filters = {}, activeOnly = true) => {
    const db = getDB();
    return db.psychologists.map(psy => {
      const u = db.users.find(user => user.id === psy.userId);
      return { ...psy, name: u ? u.name : 'Psicólogo' };
    }).filter(psy => {
      if (activeOnly && psy.planStatus !== 'active') return false;
      if (activeOnly && psy.crpStatus !== 'approved') return false;
      
      if (filters.specialty && !psy.specialties.includes(filters.specialty)) return false;
      if (filters.modality && !psy.modalities.includes(filters.modality)) return false;
      if (filters.plantao && !psy.plantaoOnline) return false;
      if (filters.maxPrice && psy.price > filters.maxPrice) return false;
      if (filters.query) {
        const q = filters.query.toLowerCase();
        const matchesName = psy.name.toLowerCase().includes(q);
        const matchesBio = psy.biography.toLowerCase().includes(q);
        const matchesRegion = psy.region.toLowerCase().includes(q);
        if (!matchesName && !matchesBio && !matchesRegion) return false;
      }
      return true;
    });
  },

  getPsychologistById: (id) => {
    const db = getDB();
    const psy = db.psychologists.find(p => p.userId === id);
    if (!psy) return null;
    const u = db.users.find(user => user.id === id);
    return { ...psy, name: u ? u.name : 'Psicólogo', email: u ? u.email : '' };
  },

  updatePsychologistProfile: (id, updates) => {
    const db = getDB();
    const index = db.psychologists.findIndex(p => p.userId === id);
    if (index !== -1) {
      db.psychologists[index] = { ...db.psychologists[index], ...updates };
      
      // Se atualizou o nome no perfil
      if (updates.name) {
        const uIndex = db.users.findIndex(u => u.id === id);
        if (uIndex !== -1) {
          db.users[uIndex].name = updates.name;
        }
      }
      saveDB(db);
      return db.psychologists[index];
    }
    return null;
  },

  incrementMetric: (id, metricName) => {
    const db = getDB();
    const index = db.psychologists.findIndex(p => p.userId === id);
    if (index !== -1) {
      if (metricName === 'visits') db.psychologists[index].visitsCount++;
      if (metricName === 'whatsapp') db.psychologists[index].whatsappClicksCount++;
      if (metricName === 'agenda') db.psychologists[index].agendaClicksCount++;
      saveDB(db);
    }
  },

  // Contatos (Ficha de Pacientes)
  addContact: (patientId, patientName, patientWhatsapp, psyId, psyName) => {
    const db = getDB();
    const newContact = {
      id: 'c-' + Date.now(),
      patientId,
      patientName,
      patientWhatsapp,
      psychologistId: psyId,
      psychologistName: psyName,
      date: new Date().toISOString(),
      outcome: 'undecided',
      notes: ''
    };
    db.contacts.push(newContact);
    // Incrementa cliques de WhatsApp do psicólogo
    const index = db.psychologists.findIndex(p => p.userId === psyId);
    if (index !== -1) {
      db.psychologists[index].whatsappClicksCount++;
    }
    saveDB(db);
    return newContact;
  },

  getContactsForPsychologist: (psyId) => {
    const db = getDB();
    return db.contacts.filter(c => c.psychologistId === psyId);
  },

  updateContactOutcome: (contactId, outcome, notes) => {
    const db = getDB();
    const index = db.contacts.findIndex(c => c.id === contactId);
    if (index !== -1) {
      db.contacts[index].outcome = outcome;
      db.contacts[index].notes = notes;
      saveDB(db);
      return db.contacts[index];
    }
    return null;
  },

  // Financeiro
  getFinancialsForPsychologist: (psyId) => {
    const db = getDB();
    return db.financials.filter(f => f.psychologistId === psyId);
  },

  addFinancialRecord: (psyId, type, amount, category, date, description) => {
    const db = getDB();
    const record = {
      id: 'f-' + Date.now(),
      psychologistId: psyId,
      type,
      amount: parseFloat(amount),
      category,
      date,
      description
    };
    db.financials.push(record);
    saveDB(db);
    return record;
  },

  deleteFinancialRecord: (id) => {
    const db = getDB();
    db.financials = db.financials.filter(f => f.id !== id);
    saveDB(db);
  },

  // Blog CRUD
  getBlogPosts: () => {
    return getDB().blog;
  },

  getBlogPostById: (id) => {
    return getDB().blog.find(p => p.id === id);
  },

  createBlogPost: (title, summary, content, coverImage, author) => {
    const db = getDB();
    const newPost = {
      id: 'post-' + Date.now(),
      title,
      summary,
      content,
      coverImage: coverImage || 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=400',
      author: author || 'Redação Nicare',
      date: new Date().toISOString().split('T')[0]
    };
    db.blog.unshift(newPost);
    saveDB(db);
    return newPost;
  },

  updateBlogPost: (id, title, summary, content, coverImage) => {
    const db = getDB();
    const idx = db.blog.findIndex(p => p.id === id);
    if (idx !== -1) {
      db.blog[idx] = { ...db.blog[idx], title, summary, content, coverImage };
      saveDB(db);
      return db.blog[idx];
    }
    return null;
  },

  deleteBlogPost: (id) => {
    const db = getDB();
    db.blog = db.blog.filter(p => p.id !== id);
    saveDB(db);
  },

  // FAQ CRUD
  getFAQs: () => {
    return getDB().faq;
  },

  createFAQ: (category, question, answer) => {
    const db = getDB();
    const newFAQ = {
      id: 'faq-' + Date.now(),
      category,
      question,
      answer
    };
    db.faq.push(newFAQ);
    saveDB(db);
    return newFAQ;
  },

  updateFAQ: (id, category, question, answer) => {
    const db = getDB();
    const idx = db.faq.findIndex(f => f.id === id);
    if (idx !== -1) {
      db.faq[idx] = { ...db.faq[idx], category, question, answer };
      saveDB(db);
      return db.faq[idx];
    }
    return null;
  },

  deleteFAQ: (id) => {
    const db = getDB();
    db.faq = db.faq.filter(f => f.id !== id);
    saveDB(db);
  },

  // Admin específico
  getAdminPsychologistsList: () => {
    const db = getDB();
    return db.psychologists.map(psy => {
      const u = db.users.find(user => user.id === psy.userId);
      return {
        ...psy,
        name: u ? u.name : 'Desconhecido',
        email: u ? u.email : ''
      };
    });
  },

  updatePsychologistStatusByAdmin: (psyId, planStatus, crpStatus) => {
    const db = getDB();
    const index = db.psychologists.findIndex(p => p.userId === psyId);
    if (index !== -1) {
      if (planStatus !== undefined) db.psychologists[index].planStatus = planStatus;
      if (crpStatus !== undefined) db.psychologists[index].crpStatus = crpStatus;
      saveDB(db);
      return db.psychologists[index];
    }
    return null;
  },

  // Formulário de Suporte
  addSupportMessage: (userId, userRole, type, message) => {
    const db = getDB();
    const msg = {
      id: 's-' + Date.now(),
      userId,
      userRole,
      type,
      message,
      date: new Date().toISOString().split('T')[0]
    };
    db.support_messages.push(msg);
    saveDB(db);
    return msg;
  }
};
