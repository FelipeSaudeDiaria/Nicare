import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { Search as SearchIcon, Filter, MapPin, DollarSign, MessageCircle, Eye, AlertCircle } from 'lucide-react';

export default function Search() {
  const { navigateTo, routeParams } = useApp();
  
  // Estados de Filtros
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState(routeParams.specialty || '');
  const [modality, setModality] = useState('');
  const [maxPrice, setMaxPrice] = useState(200);
  const [plantaoOnly, setPlantaoOnly] = useState(false);
  const [orderBy, setOrderBy] = useState('visits'); // visits | price-asc | price-desc

  const [results, setResults] = useState([]);

  // Recarrega filtros se vierem por parâmetro de rota (ex: da home)
  useEffect(() => {
    if (routeParams.specialty) {
      setSpecialty(routeParams.specialty);
    }
  }, [routeParams]);

  // Executa busca reativa
  useEffect(() => {
    const list = dbAPI.getPsychologists({
      query,
      specialty,
      modality,
      maxPrice,
      plantao: plantaoOnly
    }, true);

    // Ordenação
    const sorted = [...list].sort((a, b) => {
      if (orderBy === 'visits') return b.visitsCount - a.visitsCount;
      if (orderBy === 'price-asc') return a.price - b.price;
      if (orderBy === 'price-desc') return b.price - a.price;
      return 0;
    });

    setResults(sorted);
  }, [query, specialty, modality, maxPrice, plantaoOnly, orderBy]);

  const handleClearFilters = () => {
    setQuery('');
    setSpecialty('');
    setModality('');
    setMaxPrice(200);
    setPlantaoOnly(false);
    setOrderBy('visits');
  };

  const specialtiesList = ['Ansiedade', 'Depressão', 'Relacionamentos', 'TDAH', 'LGBTQIA+', 'Carreira', 'Autoestima'];

  return (
    <div className="container animate-fade" style={{ padding: '2.5rem 1.5rem' }}>
      
      {/* Banner de Plantão Imediato */}
      <div style={styles.plantaoBanner}>
        <div style={styles.plantaoLeft}>
          <span className="plantao-live-badge">
            <span className="plantao-live-dot"></span> Plantão Online
          </span>
          <h3 style={styles.plantaoTitle}>Precisa de acolhimento agora?</h3>
          <p style={styles.plantaoText}>Psicólogos disponíveis neste exato momento para escuta imediata e acolhimento emergencial.</p>
        </div>
        <button 
          className="btn btn-accent" 
          onClick={() => {
            setPlantaoOnly(!plantaoOnly);
            if (!plantaoOnly) {
              setSpecialty('');
            }
          }}
          style={{ 
            backgroundColor: plantaoOnly ? 'var(--neutral-dark)' : 'var(--accent-gold)',
            color: plantaoOnly ? 'white' : 'var(--neutral-dark)'
          }}
        >
          {plantaoOnly ? 'Ver Todos os Psicólogos' : 'Quero ser atendido agora'}
        </button>
      </div>

      <div style={styles.searchLayout}>
        
        {/* Painel Lateral de Filtros */}
        <aside style={styles.filterSidebar} className="card">
          <div className="flex-between" style={{ marginBottom: '1.25rem' }}>
            <h4 className="flex" style={{ gap: '8px', fontSize: '1.1rem' }}><Filter size={18} /> Filtros</h4>
            <button style={styles.clearBtn} onClick={handleClearFilters}>Limpar</button>
          </div>

          {/* Busca por texto */}
          <div className="form-group">
            <label htmlFor="search-query">Buscar por nome ou região</label>
            <div style={styles.inputWrapper}>
              <SearchIcon size={16} style={styles.inputIcon} />
              <input 
                id="search-query"
                type="text" 
                className="form-control" 
                placeholder="Ex: São Paulo, Paula..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{ paddingLeft: '2.2rem', width: '100%' }}
              />
            </div>
          </div>

          {/* Filtro Especialidade */}
          <div className="form-group">
            <label htmlFor="filter-specialty">Especialidade / Demanda</label>
            <select 
              id="filter-specialty"
              className="form-control" 
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
            >
              <option value="">Todas as especialidades</option>
              {specialtiesList.map((s, idx) => (
                <option key={idx} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Filtro Modalidade */}
          <div className="form-group">
            <label htmlFor="filter-modality">Modalidade de Atendimento</label>
            <select 
              id="filter-modality"
              className="form-control" 
              value={modality}
              onChange={(e) => setModality(e.target.value)}
            >
              <option value="">Online & Presencial</option>
              <option value="online">Apenas Online</option>
              <option value="presencial">Apenas Presencial</option>
            </select>
          </div>

          {/* Preço Máximo */}
          <div className="form-group">
            <div className="flex-between">
              <label htmlFor="price-slider">Preço máximo da sessão</label>
              <strong style={{ color: 'var(--primary)' }}>R$ {maxPrice}</strong>
            </div>
            <input 
              id="price-slider"
              type="range" 
              min="80" 
              max="250" 
              step="10" 
              value={maxPrice} 
              onChange={(e) => setMaxPrice(parseInt(e.target.value))}
              style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
            />
          </div>

          {/* Ordenação */}
          <div className="form-group">
            <label htmlFor="sort-order">Ordenar por</label>
            <select 
              id="sort-order"
              className="form-control" 
              value={orderBy}
              onChange={(e) => setOrderBy(e.target.value)}
            >
              <option value="visits">Mais Relevantes</option>
              <option value="price-asc">Preço: Menor ao Maior</option>
              <option value="price-desc">Preço: Maior ao Menor</option>
            </select>
          </div>
        </aside>

        {/* Listagem de Resultados */}
        <main style={styles.resultsGrid}>
          <div className="flex-between" style={{ marginBottom: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--neutral-muted)', fontWeight: 600 }}>
              {results.length} {results.length === 1 ? 'psicólogo encontrado' : 'psicólogos encontrados'}
            </span>
          </div>

          {results.length > 0 ? (
            <div style={styles.cardsContainer}>
              {results.map((psy) => (
                <div key={psy.userId} className="card animate-fade" style={styles.psyCard}>
                  <div style={styles.psyHeader}>
                    <img src={psy.photoUrl} alt={psy.name} style={styles.avatar} />
                    
                    <div style={styles.psyInfo}>
                      <div className="flex" style={{ gap: '8px', flexWrap: 'wrap' }}>
                        <h4 style={styles.psyName}>{psy.name}</h4>
                        {psy.plantaoOnline && (
                          <span className="plantao-live-badge" style={{ fontSize: '0.65rem', padding: '0.1rem 0.5rem' }}>
                            <span className="plantao-live-dot"></span> Plantão
                          </span>
                        )}
                      </div>
                      <span style={styles.crp}>CRP: {psy.crp} • <span style={{ color: 'var(--success-color)', fontWeight: 600 }}>Verificado</span></span>
                      
                      <div className="flex" style={{ gap: '6px', fontSize: '0.8rem', color: 'var(--neutral-muted)', marginTop: '4px' }}>
                        <MapPin size={14} /> {psy.region}
                      </div>
                    </div>
                  </div>

                  <p style={styles.bio}>
                    {psy.biography ? psy.biography.slice(0, 150) + '...' : 'Nenhuma biografia disponível no momento.'}
                  </p>

                  <div style={styles.tagsRow}>
                    {psy.specialties.map((spec, i) => (
                      <span key={i} className="badge badge-primary">{spec}</span>
                    ))}
                  </div>

                  <hr style={styles.divider} />

                  <div style={styles.cardFooter}>
                    <div style={styles.priceCol}>
                      <span style={styles.priceLabel}>Valor da sessão</span>
                      <strong style={styles.priceValue}>R$ {psy.price.toFixed(2)}</strong>
                    </div>

                    <div style={styles.actionCol}>
                      <button 
                        className="btn btn-secondary btn-sm" 
                        onClick={() => navigateTo('psychologist', { id: psy.userId })}
                      >
                        <Eye size={14} /> Ver Perfil
                      </button>
                      <button 
                        className="btn btn-whatsapp btn-sm"
                        onClick={() => navigateTo('psychologist', { id: psy.userId, autoContact: true })}
                      >
                        <MessageCircle size={14} /> WhatsApp
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={styles.emptyContainer} className="card">
              <AlertCircle size={40} color="var(--neutral-muted)" />
              <h4>Nenhum profissional encontrado</h4>
              <p style={{ color: 'var(--neutral-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
                Tente limpar ou ajustar os filtros de busca para encontrar mais terapeutas.
              </p>
              <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={handleClearFilters}>
                Limpar Todos os Filtros
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

const styles = {
  plantaoBanner: {
    background: 'linear-gradient(135deg, var(--neutral-dark) 0%, #1e282d 100%)',
    borderRadius: 'var(--border-radius-md)',
    padding: '2rem',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2.5rem',
    flexWrap: 'wrap',
    gap: '1.5rem',
  },
  plantaoLeft: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '8px',
  },
  plantaoTitle: {
    color: 'white',
    fontSize: '1.5rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
  },
  plantaoText: {
    fontSize: '0.95rem',
    color: 'rgba(255, 255, 255, 0.8)',
    maxWidth: '600px',
  },
  searchLayout: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '2.5rem',
    alignItems: 'start',
  },
  filterSidebar: {
    padding: '1.5rem',
    position: 'sticky',
    top: '100px',
  },
  clearBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--primary)',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: '0.85rem',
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
  resultsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  cardsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  psyCard: {
    padding: '1.5rem',
  },
  psyHeader: {
    display: 'flex',
    gap: '1.25rem',
    marginBottom: '1rem',
  },
  avatar: {
    width: '72px',
    height: '72px',
    borderRadius: '16px',
    objectFit: 'cover',
    boxShadow: 'var(--box-shadow-sm)',
  },
  psyInfo: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  psyName: {
    fontSize: '1.2rem',
    fontWeight: 700,
    color: 'var(--neutral-dark)',
  },
  crp: {
    fontSize: '0.8rem',
    color: 'var(--neutral-muted)',
  },
  bio: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.5',
    marginBottom: '1rem',
  },
  tagsRow: {
    display: 'flex',
    gap: '6px',
    flexWrap: 'wrap',
    marginBottom: '1rem',
  },
  divider: {
    border: 'none',
    borderBottom: '1px solid var(--neutral-light)',
    margin: '1rem 0',
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  priceCol: {
    display: 'flex',
    flexDirection: 'column',
  },
  priceLabel: {
    fontSize: '0.75rem',
    color: 'var(--neutral-muted)',
    textTransform: 'uppercase',
    fontWeight: 600,
  },
  priceValue: {
    fontSize: '1.25rem',
    color: 'var(--primary)',
    fontWeight: 800,
  },
  actionCol: {
    display: 'flex',
    gap: '8px',
  },
  emptyContainer: {
    textAlign: 'center',
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  }
};

// Responsividade Hack de Layout
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    @media (max-width: 768px) {
      div[class*="searchLayout"] {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
      }
      aside[class*="filterSidebar"] {
        position: static !important;
      }
    }
  `;
  document.head.appendChild(styleEl);
}
