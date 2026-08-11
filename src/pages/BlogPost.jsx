import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { dbAPI } from '../db/state';
import { ArrowLeft, Calendar, User, BookOpen } from 'lucide-react';

export default function BlogPost() {
  const { routeParams, navigateTo } = useApp();
  const [post, setPost] = useState(null);

  useEffect(() => {
    if (routeParams.id) {
      setPost(dbAPI.getBlogPostById(routeParams.id));
    }
  }, [routeParams.id]);

  if (!post) {
    return (
      <div className="container text-center" style={{ padding: '4rem 1.5rem' }}>
        <h3>Artigo não encontrado</h3>
        <button className="btn btn-primary btn-sm" style={{ marginTop: '1rem' }} onClick={() => navigateTo('blog')}>
          Voltar para o Blog
        </button>
      </div>
    );
  }

  return (
    <div className="container animate-fade" style={{ padding: '2.5rem 1.5rem', maxWidth: '800px' }}>
      <button className="btn btn-text" onClick={() => navigateTo('blog')} style={{ paddingLeft: 0, marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Voltar para o Blog
      </button>

      <article style={styles.article}>
        <span style={styles.date} className="badge badge-primary">{post.date}</span>
        <h1 style={styles.title}>{post.title}</h1>
        
        <div style={styles.authorRow}>
          <div style={styles.avatar}>
            <User size={16} color="var(--primary)" />
          </div>
          <span>Escrito por <strong>{post.author}</strong></span>
        </div>

        <img src={post.coverImage} alt={post.title} style={styles.cover} />

        <div style={styles.body}>
          {post.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('**') || paragraph.includes('**')) {
              // Hack simples de renderização de títulos/negritos no conteúdo
              return (
                <p key={index} style={styles.paragraph}>
                  {paragraph.split('**').map((txt, i) => i % 2 === 1 ? <strong key={i}>{txt}</strong> : txt)}
                </p>
              );
            }
            return (
              <p key={index} style={styles.paragraph}>
                {paragraph}
              </p>
            );
          })}
        </div>
      </article>
      
      <div style={styles.footerNav}>
        <button className="btn btn-secondary" onClick={() => navigateTo('search')}>
          Encontre o psicólogo ideal agora
        </button>
      </div>
    </div>
  );
}

const styles = {
  article: {
    backgroundColor: 'var(--neutral-white)',
    padding: '2.5rem',
    borderRadius: 'var(--border-radius-md)',
    boxShadow: 'var(--box-shadow-sm)',
    border: '1px solid var(--neutral-light)',
  },
  date: {
    marginBottom: '1rem',
  },
  title: {
    fontSize: '2.2rem',
    fontWeight: 800,
    fontFamily: 'var(--font-title)',
    lineHeight: '1.2',
    color: 'var(--neutral-dark)',
  },
  authorRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    margin: '1.25rem 0 2rem 0',
    fontSize: '0.9rem',
    color: 'var(--neutral-muted)',
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cover: {
    width: '100%',
    maxHeight: '380px',
    objectFit: 'cover',
    borderRadius: 'var(--border-radius-sm)',
    marginBottom: '2rem',
  },
  body: {
    lineHeight: '1.7',
    fontSize: '1.05rem',
    color: 'var(--neutral-dark)',
  },
  paragraph: {
    marginBottom: '1.25rem',
  },
  footerNav: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '2.5rem',
  }
};
