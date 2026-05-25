import { Cpu, CloudLightning, Terminal } from 'lucide-react';

export const Header = () => {
  return (
    <header style={{ padding: '24px 20px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', background: 'var(--cyber-bg-input)', transition: 'background 0.4s ease' }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--cyber-secondary)',
            borderRadius: '4px',
            padding: '8px',
            boxShadow: 'var(--cyber-glow-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.4s ease'
          }}>
            <CloudLightning size={24} className="neon-icon" style={{ color: 'var(--cyber-secondary)', filter: 'drop-shadow(0 0 5px var(--cyber-secondary))', transition: 'all 0.4s ease' }} />
          </div>
          <div>
            <h1 className="glitch-text" style={{ fontSize: '28px', letterSpacing: '2px', margin: 0, color: '#fff' }}>
              CYBERCLOUD
            </h1>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--cyber-primary)', textShadow: '0 0 3px var(--cyber-primary)', marginTop: '2px', transition: 'all 0.4s ease' }}>
              ONLINE NEON WORD CLOUD ENGINE // V1.0
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <div className="cyber-tag green">
            <Cpu size={14} />
            <span>NEURAL.ACTIVE</span>
          </div>
          <div className="cyber-tag">
            <Terminal size={14} />
            <span>PORT.3000</span>
          </div>
        </div>
      </div>
      <div className="glow-line" style={{ marginTop: '16px', marginBottom: 0 }}></div>
    </header>
  );
};
