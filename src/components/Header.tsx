import React from 'react';
import { Cpu, CloudLightning, Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header style={{ padding: '24px 20px', borderBottom: '1px solid rgba(0, 240, 255, 0.15)', background: 'rgba(8, 8, 16, 0.9)' }}>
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
            background: 'rgba(255, 0, 85, 0.1)',
            border: '1px solid var(--neon-pink)',
            borderRadius: '4px',
            padding: '8px',
            boxShadow: 'var(--glow-pink)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <CloudLightning size={24} className="neon-icon" style={{ color: 'var(--neon-pink)', filter: 'drop-shadow(0 0 5px var(--neon-pink))' }} />
          </div>
          <div>
            <h1 className="glitch-text" style={{ fontSize: '28px', letterSpacing: '2px', margin: 0, color: '#fff' }}>
              CYBERCLOUD
            </h1>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--neon-cyan)', textShadow: '0 0 3px rgba(0, 240, 255, 0.5)', marginTop: '2px' }}>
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
