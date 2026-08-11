import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { HelpCircle, Search, ChevronDown } from 'lucide-react';

export default function FAQPage() {
  const { navigateTo } = useApp();
  const faqs = dbAPI.getFAQs();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [openFaqId, setOpenFaqId] = useState(null);

  const categories = ['Geral', 'Funcionamento', 'Urgências', 'Psicólogos'];

  const filteredFaqs = faqs.filter(faq => {
    const term = searchTerm.toLowerCase();
    return faq.question.toLowerCase().includes(term) || faq.answer.toLowerCase().includes(term);
  });

  const toggleFaq = (id) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <div className="container animate-fade" style={{ padding: '3rem 1.5rem', maxWidth: '850px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={styles.iconWrapper}>
          <HelpCircle size={32} color="var(--primary)" />
        </div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>Central de Ajuda & FAQ</h2>
        <p style={{ color: 'var(--neutral-muted)', marginTop: '4px' }}>
          Tire suas dúvidas rápidas sobre agendamentos, preços, modalidade online e segurança.
        </p>

        {/* Barra de Pesquisa */}
        <div style={styles.searchWrapper}>
          <Search size={18} color="var(--neutral-muted)" style={styles.searchIcon} />
          <input 
            type="text" 
            className="form-control" 
            placeholder="Digite sua dúvida... (Ex: preço, plantão, crp)" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>
      </div>

      {/* Accordions */}
      {categories.map((cat, idx) => {
        const catFaqs = filteredFaqs.filter(f => f.category === cat);
        if (catFaqs.length === 0) return null;

        return (
          <div key={idx} style={{ marginBottom: '2.5rem' }}>
            <h4 style={styles.catTitle}>{cat}</h4>
            <div style={styles.accordionGroup}>
              {catFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="accordion" style={{ borderColor: isOpen ? 'var(--primary)' : 'var(--neutral-light)' }}>
                    <div 
                      className="accordion-header" 
                      onClick={() => toggleFaq(faq.id)}
                      style={{ color: isOpen ? 'var(--primary)' : 'var(--neutral-dark)' }}
                    >
                      <span>{faq.question}</span>
                      <ChevronDown 
                        size={18} 
                        style={{ 
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform var(--transition-fast)',
                          color: isOpen ? 'var(--primary)' : 'var(--neutral-muted)'
                        }} 
                      />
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
        );
      })}

      {filteredFaqs.length === 0 && (
        <div className="card text-center" style={{ padding: '3rem' }}>
          <HelpCircle size={40} color="var(--neutral-light)" style={{ margin: '0 auto 1rem auto' }} />
          <h5>Nenhuma dúvida correspondente encontrada</h5>
          <p style={{ color: 'var(--neutral-muted)', fontSize: '0.85rem' }}>Tente pesquisar por outros termos de sua dúvida.</p>
        </div>
      )}

      {/* Box de Suporte Fixo */}
      <div className="card text-center" style={styles.supportBox}>
        <h5>Não encontrou o que precisava?</h5>
        <p style={{ color: 'var(--neutral-muted)', fontSize: '0.9rem', margin: '4px 0 1rem 0' }}>
          Estamos prontos para te acolher e tirar qualquer dúvida diretamente por chat.
        </p>
        <button 
          className="btn btn-whatsapp" 
          onClick={() => window.open('https://wa.me/5511999998888?text=Olá,%20gostaria%20de%20tirar%20dúvidas%20sobre%20a%20Nicare.')}
        >
          Falar com Suporte Técnico no WhatsApp
        </button>
      </div>

    </div>
  );
}

const styles = {
  iconWrapper: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.25rem auto',
  },
  searchWrapper: {
    position: 'relative',
    maxWidth: '500px',
    margin: '1.5rem auto 0 auto',
    display: 'flex',
    alignItems: 'center',
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
  },
  searchInput: {
    paddingLeft: '2.5rem',
    width: '100%',
    borderRadius: 'var(--border-radius-full)',
  },
  catTitle: {
    fontSize: '1.15rem',
    fontWeight: 700,
    fontFamily: 'var(--font-title)',
    color: 'var(--primary)',
    marginBottom: '1rem',
    borderLeft: '4px solid var(--primary)',
    paddingLeft: '10px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  accordionGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  supportBox: {
    marginTop: '3.5rem',
    padding: '2.5rem',
  }
};
