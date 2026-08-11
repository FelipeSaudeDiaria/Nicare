import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, FileText } from 'lucide-react';

export default function Terms() {
  const { navigateTo } = useApp();

  return (
    <div className="container animate-fade" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <div style={styles.card} className="card">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={styles.iconContainer}>
            <ShieldCheck size={32} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'var(--font-title)' }}>Termos de Uso e Política de Privacidade</h2>
          <span style={{ fontSize: '0.85rem', color: 'var(--neutral-muted)', marginTop: '4px', display: 'block' }}>Última atualização: 11 de Agosto de 2026</span>
        </div>

        <section style={styles.section}>
          <h4 style={styles.secTitle}>1. Relação e Escopo do Serviço</h4>
          <p style={styles.text}>
            A Nicare Saúde é uma plataforma de conexão independente. O serviço prestado é limitado a conectar profissionais autônomos de psicologia (psicólogos) a pacientes. Todo o atendimento clínico, acordos financeiros, e condutas éticas são de total responsabilidade individual do psicólogo e do paciente.
          </p>
        </section>

        <section style={styles.section}>
          <h4 style={styles.secTitle}>2. Cadastro e Veracidade de Informações</h4>
          <p style={styles.text}>
            Os psicólogos declaram no cadastro que possuem registro ativo junto ao Conselho Regional de Psicologia (CRP) de sua jurisdição e que estão autorizados pelo CFP a realizar atendimentos online. Qualquer alteração ou cassação de registro profissional deve ser comunicada e causará a suspensão do perfil.
          </p>
        </section>

        <section style={styles.section}>
          <h4 style={styles.secTitle}>3. Uso dos Dados e Privacidade</h4>
          <p style={styles.text}>
            Seguindo as normas da LGPD (Lei Geral de Proteção de Dados), coletamos apenas as informações cadastrais mínimas necessárias para a viabilização da conexão. As sessões virtuais ocorrem por meio de canais de videochamada encriptados de escolha mútua, não sendo gravadas ou armazenadas nos servidores da Nicare Saúde.
          </p>
        </section>

        <section style={styles.section}>
          <h4 style={styles.secTitle}>4. Responsabilidades do Plantão</h4>
          <p style={styles.text}>
            O profissional que habilitar o status "Plantão" concorda em manter-se ativamente disponível e responder aos contatos recebidos em tempo ágil. A reincidência de faltas (não responder aos pacientes no plantão) acarretará no bloqueio temporário do recurso pela equipe moderadora.
          </p>
        </section>

        <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
          <button className="btn btn-primary" onClick={() => navigateTo('home')}>
            Voltar para a Home
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    padding: '3rem 2.5rem',
  },
  iconContainer: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    backgroundColor: 'var(--primary-light)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.25rem auto',
  },
  section: {
    marginBottom: '2rem',
  },
  secTitle: {
    fontSize: '1.1rem',
    fontWeight: 700,
    fontFamily: 'var(--font-title)',
    marginBottom: '0.5rem',
    color: 'var(--neutral-dark)',
  },
  text: {
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: 'var(--neutral-muted)',
  }
};
