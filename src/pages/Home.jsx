import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import Quiz from '../components/Quiz';
import { 
  Smile, 
  Search, 
  Calendar, 
  MessageSquare, 
  CheckCircle, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight,
  BookOpen,
  HelpCircle
} from 'lucide-react';

export default function Home() {
  const { navigateTo } = useApp();
  
  // Carrossel de Depoimentos
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonials = [
    {
      name: 'Mariana G. S.',
      role: 'Paciente há 6 meses',
      text: 'A Nicare facilitou muito a minha busca. Respondi o quiz e encontrei a Dra. Paula. A terapia online mudou minha rotina e me ajudou a controlar as crises de ansiedade de forma muito acolhedora.',
      rating: 5
    },
    {
      name: 'Thiago M. Rocha',
      role: 'Paciente há 3 meses',
      text: 'O contato direto pelo WhatsApp sem intermediários é sensacional. Consegui agendar com o Dr. Marcos super rápido. Indico a plataforma para todos os meus amigos.',
      rating: 5
    },
    {
      name: 'Beatriz Costa',
      role: 'Paciente há 9 meses',
      text: 'Eu tinha muito receio se a terapia online funcionaria. A apresentação visual dos consultórios e a clareza nos perfis me deram muita segurança para dar o primeiro passo.',
      rating: 5
    }
  ];

  // Acordeão FAQ (Home)
  const [openFaq, setOpenFaq] = useState(null);
  const homeFaqs = dbAPI.getFAQs().slice(0, 3);

  // Posts do Blog
  const blogPosts = dbAPI.getBlogPosts().slice(0, 3);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const specialties = [
    { name: 'Ansiedade', icon: '🍃', desc: 'Tratamento de fobias, pânico e estresse.' },
    { name: 'Depressão', icon: '☀️', desc: 'Apoio no desânimo, luto e perda de sentido.' },
    { name: 'Relacionamentos', icon: '❤️', desc: 'Terapia de casal, familiar e afetiva.' },
    { name: 'TDAH', icon: '🎯', desc: 'Foco, organização, TDAH e neurodiversidade.' },
    { name: 'LGBTQIA+', icon: '🌈', desc: 'Acolhimento afetivo e respeito à diversidade.' }
  ];

  return (
    <div style={styles.page} className="animate-fade">
      {/* 1. Hero Section */}
      <section style={styles.heroSection}>
        <div className="container" style={styles.heroContainer}>
          <div style={styles.heroContent}>
            <div style={styles.badgeHighlight}>
              <Sparkles size={14} color="var(--primary)" /> 100% de Acolhimento e Sigilo Ético
            </div>
            <h1 style={styles.heroTitle}>
              Cuidar da sua mente <br />
              <span style={{ color: 'var(--primary)' }}>pode ser simples.</span>
            </h1>
            <p style={styles.heroSubtitle}>
              Conectamos você aos melhores psicólogos do país para consultas online ou presenciais. Terapia humanizada, sem burocracia e com contato direto via WhatsApp.
            </p>
            <div style={styles.heroActions}>
              <button className="btn btn-primary" onClick={() => navigateTo('search')}>
                Encontrar meu psicólogo <ArrowRight size={18} />
              </button>
              <button className="btn btn-secondary" onClick={() => navigateTo('register')}>
                Sou psicólogo, quero me cadastrar
              </button>
            </div>
          </div>
          
          <div style={styles.heroImageCol}>
            <img 
              src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600" 
              alt="Acolhimento e Terapia" 
              style={styles.heroImg}
            />
          </div>
        </div>
      </section>

      {/* 2. Dashboard Explicativo Inicial */}
      <section style={styles.explicativoSection}>
        <div className="container">
          <div style={styles.explicativoCard} className="card">
            <h3 style={styles.explicativoTitle}>Como funciona a Nicare?</h3>
            <p style={styles.explicativoSubtitle}>Tudo pensado para que seu início seja o mais suave e confortável possível.</p>
            
            <div style={styles.stepsGrid}>
              <div style={styles.stepCard}>
                <div style={styles.stepNumber}>1</div>
                <h5 style={styles.stepTitle}>Faça o Quiz ou Filtre</h5>
                <p style={styles.stepText}>Responda nosso quiz de afinidade para recomendações rápidas ou filtre psicólogos por preço, abordagem e região.</p>
              </div>

              <div style={styles.stepCard}>
                <div style={styles.stepNumber}>2</div>
                <h5 style={styles.stepTitle}>Conheça o Perfil</h5>
                <p style={styles.stepText}>Analise a apresentação, CRP ativo, fotos do consultório, valor da consulta e horários disponíveis para sessões.</p>
              </div>

              <div style={styles.stepCard}>
                <div style={styles.stepNumber}>3</div>
                <h5 style={styles.stepTitle}>Contato Direto</h5>
                <p style={styles.stepText}>Clique no botão de WhatsApp do psicólogo e combine os detalhes. Sem taxas extras ou intermediários.</p>
              </div>
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <button className="btn btn-accent" onClick={() => navigateTo('search')}>
                <Search size={18} /> Buscar Profissionais Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Seção Educativa: Por que fazer terapia? */}
      <section style={styles.educativaSection}>
        <div className="container" style={styles.educativaContainer}>
          <div style={styles.educativaImageCol}>
            <img 
              src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=500" 
              alt="Bem estar e autoconhecimento" 
              style={styles.educativaImg}
            />
          </div>
          
          <div style={styles.educativaContent}>
            <h2 style={styles.secTitle}>Por que fazer terapia?</h2>
            <p style={styles.educativaText}>
              A psicoterapia é um investimento valioso no seu desenvolvimento pessoal e saúde emocional. Cuidar de si mesmo ajuda a estruturar respostas saudáveis para os desafios da vida.
            </p>
            
            <div style={styles.benefitsList}>
              <div style={styles.benefitItem}>
                <CheckCircle size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
                <span><strong>Desenvolva o Autoconhecimento:</strong> Compreenda seus padrões de comportamento, pensamentos e reações.</span>
              </div>
              <div style={styles.benefitItem}>
                <CheckCircle size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
                <span><strong>Gerencie o Estresse e Ansiedade:</strong> Aprenda técnicas cientificamente comprovadas para manter o foco e equilíbrio.</span>
              </div>
              <div style={styles.benefitItem}>
                <CheckCircle size={20} color="var(--secondary)" style={{ flexShrink: 0 }} />
                <span><strong>Melhore seus Relacionamentos:</strong> Comunique-se melhor e estabeleça limites saudáveis em suas conexões.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Quiz Interativo Section */}
      <section style={styles.quizSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={styles.secTitle}>Qual psicólogo combina mais com você?</h2>
            <p style={styles.secSubtitle}>Deixe-nos te guiar. Responda nosso quiz e encontre indicações perfeitas para você.</p>
          </div>
          <Quiz />
        </div>
      </section>

      {/* 5. Especialidades em Destaque */}
      <section style={styles.specialtiesSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <h2 style={styles.secTitle}>Especialidades em Destaque</h2>
            <p style={styles.secSubtitle}>Encontre suporte específico para as suas principais necessidades emocionais.</p>
          </div>

          <div style={styles.specialtiesGrid}>
            {specialties.map((spec, i) => (
              <div 
                key={i} 
                style={styles.specCard} 
                onClick={() => navigateTo('search', { specialty: spec.name })}
              >
                <span style={styles.specIcon}>{spec.icon}</span>
                <h4 style={styles.specName}>{spec.name}</h4>
                <p style={styles.specDesc}>{spec.desc}</p>
                <span style={styles.specLink}>Ver psicólogos <ArrowRight size={14} /></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Depoimentos (Carrossel) */}
      <section style={styles.testimonialSection}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h2 style={styles.secTitle}>O que dizem nossos pacientes</h2>
            <p style={styles.secSubtitle}>Relatos reais de quem transformou a sua relação consigo mesmo e com o mundo.</p>
          </div>

          <div style={styles.carouselWrapper}>
            <button style={styles.carouselNavBtn} onClick={prevTestimonial}>
              <ChevronLeft size={24} />
            </button>

            <div style={styles.testimonialCard} className="card animate-scale">
              <span style={styles.quoteIcon}>“</span>
              <p style={styles.testimonialText}>{testimonials[activeTestimonial].text}</p>
              <div style={styles.testimonialAuthor}>
                <h5 style={styles.authorName}>{testimonials[activeTestimonial].name}</h5>
                <span style={styles.authorRole}>{testimonials[activeTestimonial].role}</span>
              </div>
            </div>

            <button style={styles.carouselNavBtn} onClick={nextTestimonial}>
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. Posts do Blog Feed */}
      <section style={styles.blogSection}>
        <div className="container">
          <div className="flex-between" style={{ marginBottom: '2.5rem', flexWrap: 'wrap' }}>
            <div>
              <h2 style={styles.secTitle}>Dicas de Saúde Mental</h2>
              <p style={styles.secSubtitle}>Artigos informativos escritos por especialistas para o seu desenvolvimento.</p>
            </div>
            <button className="btn btn-secondary" onClick={() => navigateTo('blog')}>
              <BookOpen size={16} /> Ir para o Blog completo
            </button>
          </div>

          <div className="grid grid-3">
            {blogPosts.map((post) => (
              <div 
                key={post.id} 
                className="card" 
                style={styles.blogCard} 
                onClick={() => navigateTo('blog-post', { id: post.id })}
              >
                <img src={post.coverImage} alt={post.title} style={styles.blogImg} />
                <div style={styles.blogCardBody}>
                  <span style={styles.blogDate}>{post.date}</span>
                  <h4 style={styles.blogTitle}>{post.title}</h4>
                  <p style={styles.blogSummary}>{post.summary}</p>
                  <span style={styles.blogReadLink}>Ler artigo completo <ArrowRight size={14} /></span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Resumido */}
      <section style={styles.faqSection}>
        <div className="container" style={styles.faqContainer}>
          <div style={styles.faqSidebar}>
            <h2 style={styles.secTitle}>Dúvidas Frequentes</h2>
            <p style={styles.secSubtitle}>Ficou com alguma dúvida? Confira as respostas mais comuns sobre o funcionamento do atendimento.</p>
            <button 
              className="btn btn-primary" 
              style={{ marginTop: '1rem' }} 
              onClick={() => navigateTo('faq')}
            >
              <HelpCircle size={16} /> Ver Central de Ajuda
            </button>
          </div>
          
          <div style={styles.faqContent}>
            {homeFaqs.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div key={faq.id} className="accordion">
                  <div 
                    className="accordion-header" 
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  >
                    {faq.question}
                    <span style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>▼</span>
                  </div>
                  {isOpen && (
                    <div className="accordion-content animate-fade">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4rem',
    paddingBottom: '4rem',
  },
  heroSection: {
    backgroundColor: 'var(--neutral-white)',
    borderBottom: '1px solid var(--neutral-light)',
    padding: '3rem 0',
  },
  heroContainer: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: '3rem',
    alignItems: 'center',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1.25rem',
  },
  badgeHighlight: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'var(--primary-light)',
    color: 'var(--primary)',
    padding: '0.4rem 1rem',
    borderRadius: 'var(--border-radius-full)',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  heroTitle: {
    fontSize: '3rem',
    fontWeight: 800,
    lineHeight: '1.15',
    letterSpacing: '-0.02em',
  },
  heroSubtitle: {
    fontSize: '1.15rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.6',
    maxWidth: '560px',
  },
  heroActions: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginTop: '0.5rem',
  },
  heroImageCol: {
    display: 'flex',
    justifyContent: 'center',
  },
  heroImg: {
    borderRadius: 'var(--border-radius-lg)',
    boxShadow: 'var(--box-shadow-lg)',
    maxHeight: '380px',
    width: '100%',
    objectFit: 'cover',
  },
  explicativoSection: {
    marginTop: '-5.5rem',
    zIndex: 10,
    position: 'relative',
  },
  explicativoCard: {
    padding: '2.5rem',
  },
  explicativoTitle: {
    textAlign: 'center',
    fontSize: '1.75rem',
    fontWeight: 800,
    marginBottom: '0.5rem',
  },
  explicativoSubtitle: {
    textAlign: 'center',
    color: 'var(--neutral-muted)',
    marginBottom: '2.5rem',
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2.5rem',
  },
  stepCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    position: 'relative',
  },
  stepNumber: {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'var(--secondary)',
    color: 'var(--neutral-white)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 700,
    fontSize: '1.2rem',
    marginBottom: '1rem',
  },
  stepTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    marginBottom: '0.5rem',
  },
  stepText: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.5',
  },
  educativaSection: {
    backgroundColor: 'var(--neutral-white)',
    padding: '4rem 0',
    borderTop: '1px solid var(--neutral-light)',
    borderBottom: '1px solid var(--neutral-light)',
  },
  educativaContainer: {
    display: 'grid',
    gridTemplateColumns: '0.9fr 1.1fr',
    gap: '4rem',
    alignItems: 'center',
  },
  educativaImageCol: {
    display: 'flex',
    justifyContent: 'center',
  },
  educativaImg: {
    borderRadius: 'var(--border-radius-md)',
    boxShadow: 'var(--box-shadow-md)',
    maxHeight: '340px',
    width: '100%',
    objectFit: 'cover',
  },
  educativaContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  secTitle: {
    fontSize: '2rem',
    fontWeight: 800,
    color: 'var(--neutral-dark)',
  },
  secSubtitle: {
    color: 'var(--neutral-muted)',
    marginTop: '0.5rem',
    fontSize: '1rem',
  },
  educativaText: {
    color: 'var(--neutral-muted)',
    fontSize: '1.05rem',
  },
  benefitsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginTop: '1rem',
  },
  benefitItem: {
    display: 'flex',
    gap: '12px',
    alignItems: 'flex-start',
    fontSize: '0.95rem',
  },
  quizSection: {
    padding: '2rem 0',
  },
  specialtiesSection: {
    padding: '2rem 0',
  },
  specialtiesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
  },
  specCard: {
    backgroundColor: 'var(--neutral-white)',
    padding: '1.5rem',
    borderRadius: 'var(--border-radius-md)',
    border: '1px solid var(--neutral-light)',
    cursor: 'pointer',
    transition: 'all var(--transition-normal)',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  specIcon: {
    fontSize: '2rem',
    marginBottom: '0.5rem',
  },
  specName: {
    fontSize: '1.15rem',
    fontWeight: 700,
  },
  specDesc: {
    fontSize: '0.85rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.4',
    flexGrow: 1,
  },
  specLink: {
    fontSize: '0.85rem',
    color: 'var(--primary)',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginTop: '0.5rem',
  },
  testimonialSection: {
    padding: '2rem 0',
  },
  carouselWrapper: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1.5rem',
    maxWidth: '750px',
    margin: '0 auto',
  },
  carouselNavBtn: {
    background: 'var(--neutral-white)',
    border: '1px solid var(--neutral-light)',
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    boxShadow: 'var(--box-shadow-sm)',
    color: 'var(--neutral-dark)',
    transition: 'all var(--transition-fast)',
    flexShrink: 0,
  },
  testimonialCard: {
    padding: '2.5rem',
    textAlign: 'center',
    flexGrow: 1,
  },
  quoteIcon: {
    fontSize: '4rem',
    fontFamily: 'serif',
    color: 'var(--primary-light)',
    lineHeight: 1,
    height: '2rem',
    display: 'block',
    marginBottom: '1rem',
  },
  testimonialText: {
    fontSize: '1.1rem',
    fontStyle: 'italic',
    color: 'var(--neutral-dark)',
    marginBottom: '1.5rem',
  },
  testimonialAuthor: {
    display: 'flex',
    flexDirection: 'column',
  },
  authorName: {
    fontSize: '1rem',
    fontWeight: 700,
  },
  authorRole: {
    fontSize: '0.85rem',
    color: 'var(--neutral-muted)',
  },
  blogSection: {
    padding: '2rem 0',
  },
  blogCard: {
    padding: 0,
    overflow: 'hidden',
    cursor: 'pointer',
  },
  blogImg: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
  },
  blogCardBody: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  blogDate: {
    fontSize: '0.75rem',
    color: 'var(--neutral-muted)',
    fontWeight: 600,
  },
  blogTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    lineHeight: '1.3',
  },
  blogSummary: {
    fontSize: '0.875rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.4',
    flexGrow: 1,
  },
  blogReadLink: {
    fontSize: '0.85rem',
    color: 'var(--primary)',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginTop: '0.5rem',
  },
  faqSection: {
    padding: '2rem 0',
  },
  faqContainer: {
    display: 'grid',
    gridTemplateColumns: '0.8fr 1.2fr',
    gap: '3rem',
  },
  faqSidebar: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '0.75rem',
  },
  faqContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  }
};

// Responsividade Hack de Layout
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 768px) {
      .heroSection_container,
      .educativaSection_container,
      .faqSection_container {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
      }
      .explicativoSection {
        margin-top: -2rem !important;
      }
      .heroTitle {
        font-size: 2.2rem !important;
      }
      .carouselWrapper {
        gap: 0.5rem !important;
      }
      .carouselNavBtn {
        width: 36px !important;
        height: 36px !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}
