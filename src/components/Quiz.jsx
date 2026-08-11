import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { ArrowRight, HelpCircle, Check, Sparkles, RefreshCw } from 'lucide-react';

export default function Quiz() {
  const { navigateTo } = useApp();
  const [step, setStep] = useState(0); // 0: intro, 1-4: questions, 5: results
  const [answers, setAnswers] = useState({
    feeling: '',
    goal: '',
    style: '',
    modality: ''
  });
  const [recommendations, setRecommendations] = useState([]);

  const questions = [
    {
      id: 'feeling',
      title: 'Como você tem se sentido ultimamente?',
      options: [
        { label: 'Muito ansioso(a) ou estressado(a)', value: 'Ansiedade' },
        { label: 'Triste, desanimado(a) ou sem energia', value: 'Depressão' },
        { label: 'Com conflitos nos relacionamentos', value: 'Relacionamentos' },
        { label: 'Desorganizado(a), sem foco ou procrastinando', value: 'TDAH' },
        { label: 'Em busca de autoconhecimento geral', value: 'Geral' }
      ]
    },
    {
      id: 'goal',
      title: 'Qual o seu objetivo principal com a terapia?',
      options: [
        { label: 'Aprender a controlar crises e medos', value: 'Ansiedade' },
        { label: 'Superar o desânimo e recuperar o prazer', value: 'Depressão' },
        { label: 'Resolver problemas conjugais ou familiares', value: 'Relacionamentos' },
        { label: 'Desenvolver foco, rotina ou transição de carreira', value: 'TDAH' },
        { label: 'Acolhimento afetivo e respeito à diversidade', value: 'LGBTQIA+' }
      ]
    },
    {
      id: 'style',
      title: 'Que perfil de psicólogo(a) você prefere?',
      options: [
        { label: 'Mais prático, que passa tarefas e exercícios', value: 'direto' },
        { label: 'Que priorize a escuta profunda, afetiva e reflexiva', value: 'escuta' },
        { label: 'Uma mistura equilibrada de ambos', value: 'misto' }
      ]
    },
    {
      id: 'modality',
      title: 'Qual a modalidade de consulta de sua preferência?',
      options: [
        { label: 'Online (por videochamada)', value: 'online' },
        { label: 'Presencial no consultório', value: 'presencial' },
        { label: 'Qualquer uma das duas opções', value: 'both' }
      ]
    }
  ];

  const handleSelect = (field, value) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
    setTimeout(() => {
      if (step < questions.length) {
        setStep(prev => prev + 1);
      }
    }, 300);
  };

  const calculateMatches = () => {
    // Busca psicólogos ativos
    const allPsy = dbAPI.getPsychologists({}, true);
    
    // Algoritmo simples de pontuação (matching por especialidades e modalidade)
    const scored = allPsy.map(psy => {
      let score = 0;
      
      // Pontua especialidade
      if (psy.specialties.includes(answers.feeling)) score += 3;
      if (psy.specialties.includes(answers.goal)) score += 3;
      
      // Pontua modalidade
      if (answers.modality === 'both') {
        score += 2;
      } else if (psy.modalities.includes(answers.modality)) {
        score += 2;
      }
      
      // Peso aleatório pequeno para desempatar e rotacionar
      score += Math.random() * 0.5;

      return { psy, score };
    });

    // Ordena decrescente e pega os top 3
    const top3 = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(item => item.psy);

    setRecommendations(top3);
    setStep(5);
  };

  const resetQuiz = () => {
    setAnswers({ feeling: '', goal: '', style: '', modality: '' });
    setStep(0);
    setRecommendations([]);
  };

  const currentQuestion = questions[step - 1];

  return (
    <div style={styles.quizCard} className="card animate-fade">
      {/* Intro */}
      {step === 0 && (
        <div style={{ textAlign: 'center' }}>
          <div style={styles.iconContainer}>
            <Sparkles size={32} color="var(--primary)" />
          </div>
          <h3 style={styles.quizTitle}>Encontre seu Psicólogo Ideal</h3>
          <p style={styles.quizText}>
            Responda a 4 perguntas simples sobre suas preferências e necessidades atuais. Nosso sistema de recomendação selecionará os 3 profissionais mais alinhados com o seu perfil.
          </p>
          <button className="btn btn-primary" onClick={() => setStep(1)} style={{ width: '100%' }}>
            Começar Quiz de Recomendação <ArrowRight size={18} />
          </button>
        </div>
      )}

      {/* Questions */}
      {step > 0 && step <= questions.length && (
        <div>
          <div style={styles.progressContainer}>
            <span style={styles.progressText}>Pergunta {step} de {questions.length}</span>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${(step / questions.length) * 100}%` }}></div>
            </div>
          </div>
          
          <h4 style={styles.questionTitle}>{currentQuestion.title}</h4>
          
          <div style={styles.optionsList}>
            {currentQuestion.options.map((opt, index) => {
              const isSelected = answers[currentQuestion.id] === opt.value;
              return (
                <button 
                  key={index} 
                  style={{
                    ...styles.optionBtn,
                    borderColor: isSelected ? 'var(--primary)' : 'var(--neutral-light)',
                    backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--neutral-white)',
                    color: isSelected ? 'var(--primary)' : 'var(--neutral-dark)'
                  }} 
                  onClick={() => handleSelect(currentQuestion.id, opt.value)}
                >
                  <span style={styles.optionLabel}>{opt.label}</span>
                  {isSelected && <Check size={18} color="var(--primary)" />}
                </button>
              );
            })}
          </div>

          <div style={styles.footerNav}>
            {step > 1 && (
              <button className="btn btn-text" onClick={() => setStep(step - 1)}>
                Voltar
              </button>
            )}
            
            {answers[currentQuestion.id] && (
              <button 
                className="btn btn-primary btn-sm" 
                style={{ marginLeft: 'auto' }}
                onClick={() => {
                  if (step === questions.length) {
                    calculateMatches();
                  } else {
                    setStep(step + 1);
                  }
                }}
              >
                {step === questions.length ? 'Ver Recomendações' : 'Próxima'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Results */}
      {step === 5 && (
        <div>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <h3 style={styles.resultsTitle}>Seus Psicólogos Recomendados</h3>
            <p style={styles.resultsText}>Com base nas suas respostas, estes são os profissionais com maior afinidade para te acolher hoje:</p>
          </div>

          <div style={styles.recommendationsList}>
            {recommendations.length > 0 ? (
              recommendations.map(psy => (
                <div key={psy.userId} style={styles.recommendCard} onClick={() => navigateTo('psychologist', { id: psy.userId })}>
                  <img src={psy.photoUrl} alt={psy.name} style={styles.recommendPhoto} />
                  <div style={styles.recommendInfo}>
                    <h5 style={styles.recommendName}>{psy.name}</h5>
                    <span style={styles.recommendCrp}>CRP {psy.crp}</span>
                    <div style={styles.tagsContainer}>
                      {psy.specialties.slice(0, 3).map((spec, i) => (
                        <span key={i} className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem' }}>{spec}</span>
                      ))}
                    </div>
                    <span style={styles.recommendPrice}>R$ {psy.price.toFixed(2)} / sessão</span>
                  </div>
                  <ArrowRight size={20} color="var(--primary)" style={{ marginLeft: 'auto', alignSelf: 'center' }} />
                </div>
              ))
            ) : (
              <p style={{ textAlign: 'center', color: 'var(--neutral-muted)' }}>Nenhum psicólogo correspondente encontrado no momento.</p>
            )}
          </div>

          <div style={styles.resultsFooter}>
            <button className="btn btn-secondary btn-sm" onClick={resetQuiz}>
              <RefreshCw size={14} /> Responder Novamente
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => navigateTo('search')}>
              Ver Todos os Psicólogos
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  quizCard: {
    maxWidth: '520px',
    margin: '0 auto',
    padding: '2.5rem 2rem',
  },
  iconContainer: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem auto',
  },
  quizTitle: {
    fontFamily: 'var(--font-title)',
    fontSize: '1.6rem',
    fontWeight: 800,
    marginBottom: '0.75rem',
  },
  quizText: {
    fontSize: '0.95rem',
    color: 'var(--neutral-muted)',
    marginBottom: '1.75rem',
    lineHeight: '1.5',
  },
  progressContainer: {
    marginBottom: '1.5rem',
  },
  progressText: {
    fontSize: '0.8rem',
    fontWeight: 600,
    color: 'var(--neutral-muted)',
    display: 'block',
    marginBottom: '0.5rem',
  },
  progressBar: {
    width: '100%',
    height: '6px',
    backgroundColor: 'var(--neutral-light)',
    borderRadius: '3px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'var(--primary)',
    transition: 'width 0.3s ease',
  },
  questionTitle: {
    fontSize: '1.25rem',
    fontWeight: 700,
    marginBottom: '1.5rem',
    color: 'var(--neutral-dark)',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    marginBottom: '1.5rem',
  },
  optionBtn: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 1.25rem',
    border: '2px solid',
    borderRadius: 'var(--border-radius-sm)',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all var(--transition-fast)',
  },
  optionLabel: {
    fontWeight: 500,
    fontSize: '0.95rem',
  },
  footerNav: {
    display: 'flex',
    alignItems: 'center',
    borderTop: '1px solid var(--neutral-light)',
    paddingTop: '1rem',
  },
  resultsTitle: {
    fontSize: '1.5rem',
    fontWeight: 800,
    color: 'var(--neutral-dark)',
  },
  resultsText: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
  },
  recommendationsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '1.75rem',
  },
  recommendCard: {
    display: 'flex',
    gap: '1rem',
    padding: '1rem',
    border: '1px solid var(--neutral-light)',
    borderRadius: 'var(--border-radius-md)',
    backgroundColor: 'var(--neutral-white)',
    cursor: 'pointer',
    transition: 'all var(--transition-fast)',
  },
  recommendPhoto: {
    width: '75px',
    height: '75px',
    borderRadius: '12px',
    objectFit: 'cover',
  },
  recommendInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  recommendName: {
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--neutral-dark)',
  },
  recommendCrp: {
    fontSize: '0.75rem',
    color: 'var(--neutral-muted)',
  },
  tagsContainer: {
    display: 'flex',
    gap: '4px',
    flexWrap: 'wrap',
    margin: '4px 0',
  },
  recommendPrice: {
    fontSize: '0.85rem',
    fontWeight: 600,
    color: 'var(--primary)',
  },
  resultsFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    borderTop: '1px solid var(--neutral-light)',
    paddingTop: '1.25rem',
  }
};
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .recommendCard:hover { border-color: var(--primary) !important; background-color: var(--primary-light) !important; }
  `;
  document.head.appendChild(styleEl);
}
