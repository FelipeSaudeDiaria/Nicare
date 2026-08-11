import React from 'react';

export default function SimpleChart({ type = 'bar', data = [], title = '', prefix = '', suffix = '' }) {
  if (data.length === 0) {
    return <p style={{ textAlign: 'center', color: 'var(--neutral-muted)' }}>Sem dados disponíveis para exibição.</p>;
  }

  // Acha o valor máximo para escala
  const maxValue = Math.max(...data.map(item => item.value || item.count || 1));

  if (type === 'bar') {
    return (
      <div className="chart-container">
        {title && <h5 style={styles.chartTitle}>{title}</h5>}
        <div className="bar-chart">
          {data.map((item, idx) => {
            const val = item.value !== undefined ? item.value : item.count;
            const percentage = maxValue > 0 ? (val / maxValue) * 100 : 0;
            return (
              <div key={idx} className="chart-bar-wrapper">
                <div 
                  className="chart-bar" 
                  style={{ height: `${percentage}%` }}
                >
                  <span className="chart-value">
                    {prefix}{val.toLocaleString('pt-BR', { minimumFractionDigits: prefix ? 2 : 0 })}{suffix}
                  </span>
                </div>
                <span className="chart-label">{item.month || item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="chart-container">
        {title && <h5 style={styles.chartTitle}>{title}</h5>}
        <div style={styles.listContainer}>
          {data.map((item, idx) => {
            const val = item.value !== undefined ? item.value : item.count;
            const percentage = maxValue > 0 ? (val / maxValue) * 100 : 0;
            return (
              <div key={idx} style={styles.listItem}>
                <div style={styles.listTextRow}>
                  <span style={styles.itemName}>{item.name}</span>
                  <span style={styles.itemVal}>{prefix}{val}{suffix}</span>
                </div>
                <div style={styles.listBarBackground}>
                  <div style={{ ...styles.listBarFill, width: `${percentage}%` }}></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}

const styles = {
  chartTitle: {
    fontSize: '0.95rem',
    fontWeight: 700,
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
    color: 'var(--neutral-dark)',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  listContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  listItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  listTextRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  itemName: {
    color: 'var(--neutral-dark)',
  },
  itemVal: {
    color: 'var(--primary)',
  },
  listBarBackground: {
    width: '100%',
    height: '8px',
    backgroundColor: 'var(--neutral-light)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  listBarFill: {
    height: '100%',
    backgroundColor: 'var(--primary)',
    borderRadius: '4px',
    transition: 'width 0.6s ease',
  }
};
