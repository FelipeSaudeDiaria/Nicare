import React from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function Blog() {
  const { navigateTo } = useApp();
  const posts = dbAPI.getBlogPosts();

  return (
    <div className="container animate-fade" style={{ padding: '3rem 1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={styles.iconWrapper}>
          <BookOpen size={32} color="var(--primary)" />
        </div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>Nosso Blog Nicare</h2>
        <p style={{ color: 'var(--neutral-muted)', marginTop: '4px', maxWidth: '600px', margin: '8px auto 0 auto' }}>
          Explore artigos fundamentados cientificamente, dicas práticas e reflexões sobre bem-estar emocional, autoconhecimento e terapia.
        </p>
      </div>

      <div className="grid grid-3">
        {posts.map((post) => (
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
  blogCard: {
    padding: 0,
    overflow: 'hidden',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
  },
  blogImg: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
  },
  blogCardBody: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    flexGrow: 1,
  },
  blogDate: {
    fontSize: '0.75rem',
    color: 'var(--neutral-muted)',
    fontWeight: 600,
  },
  blogTitle: {
    fontSize: '1.2rem',
    fontWeight: 700,
    lineHeight: '1.3',
  },
  blogSummary: {
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
    lineHeight: '1.5',
    flexGrow: 1,
  },
  blogReadLink: {
    fontSize: '0.85rem',
    color: 'var(--primary)',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    marginTop: 'auto',
  },
};
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = `
    .blogCard:hover { border-color: var(--primary) !important; }
  `;
  document.head.appendChild(styleEl);
}
