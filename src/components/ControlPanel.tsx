import React from 'react';
import { Sliders, RefreshCw } from 'lucide-react';

export type CyberTheme = 'cyber-neon' | 'toxic-acid' | 'synthwave' | 'matrix-digital';

export interface ControlOptions {
  maxWords: number;
  minFontSize: number;
  maxFontSize: number;
  allowRotation: boolean;
  theme: CyberTheme;
  exclusions: string;
}

interface ControlPanelProps {
  options: ControlOptions;
  onChange: (options: ControlOptions) => void;
  onRefresh: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  options,
  onChange,
  onRefresh
}) => {
  const updateOption = <K extends keyof ControlOptions>(key: K, value: ControlOptions[K]) => {
    onChange({
      ...options,
      [key]: value
    });
  };

  return (
    <div className="cyber-panel purple" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(185, 0, 255, 0.15)', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={16} style={{ color: 'var(--neon-purple)' }} />
          <h2 style={{ fontSize: '18px', fontFamily: 'var(--font-cyber)', margin: 0, textShadow: '0 0 5px rgba(185,0,255,0.3)' }}>
            SYSTEM.CONFIG // 設定
          </h2>
        </div>
        <button
          className="cyber-button pink"
          onClick={onRefresh}
          style={{ padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}
          title="重新布局文字雲"
        >
          <RefreshCw size={12} />
          <span>REGEN // 刷新</span>
        </button>
      </div>

      {/* Theme selection */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--neon-purple)' }}>
          COLOR_THEME // 霓虹配色
        </label>
        <select
          className="cyber-select"
          value={options.theme}
          onChange={(e) => updateOption('theme', e.target.value as CyberTheme)}
        >
          <option value="cyber-neon">CYBER NEON (極限霓虹)</option>
          <option value="toxic-acid">TOXIC ACID (生化劇毒)</option>
          <option value="synthwave">SYNTHWAVE DREAM (復古電音)</option>
          <option value="matrix-digital">MATRIX DIGITAL (駭客矩陣)</option>
        </select>
      </div>

      {/* Max words */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
          <span style={{ color: 'var(--neon-purple)' }}>MAX_WORDS // 最大詞數</span>
          <span style={{ color: '#fff' }}>{options.maxWords}</span>
        </div>
        <input
          type="range"
          className="cyber-slider"
          min="10"
          max="150"
          value={options.maxWords}
          onChange={(e) => updateOption('maxWords', parseInt(e.target.value))}
        />
      </div>

      {/* Font Size Bounds */}
      <div style={{ display: 'flex', gap: '15px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            <span style={{ color: 'var(--neon-purple)' }}>MIN_SIZE</span>
            <span style={{ color: '#fff' }}>{options.minFontSize}px</span>
          </div>
          <input
            type="range"
            className="cyber-slider"
            min="8"
            max="24"
            value={options.minFontSize}
            onChange={(e) => updateOption('minFontSize', parseInt(e.target.value))}
          />
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            <span style={{ color: 'var(--neon-purple)' }}>MAX_SIZE</span>
            <span style={{ color: '#fff' }}>{options.maxFontSize}px</span>
          </div>
          <input
            type="range"
            className="cyber-slider"
            min="30"
            max="100"
            value={options.maxFontSize}
            onChange={(e) => updateOption('maxFontSize', parseInt(e.target.value))}
          />
        </div>
      </div>

      {/* Rotation toggle */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '5px 0' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--neon-purple)' }}>
          ALLOW_ROTATION // 垂直旋轉
        </span>
        <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '20px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={options.allowRotation}
            onChange={(e) => updateOption('allowRotation', e.target.checked)}
            style={{ opacity: 0, width: 0, height: 0 }}
          />
          <span style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: options.allowRotation ? 'rgba(185, 0, 255, 0.2)' : 'rgba(255,255,255,0.05)',
            border: options.allowRotation ? '1px solid var(--neon-purple)' : '1px solid rgba(255,255,255,0.1)',
            transition: '.3s',
            clipPath: 'polygon(5px 0%, 100% 0%, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0% 100%, 0% 5px)'
          }}>
            <span style={{
              position: 'absolute',
              content: '""',
              height: '10px',
              width: '10px',
              left: options.allowRotation ? '28px' : '4px',
              bottom: '4px',
              backgroundColor: options.allowRotation ? 'var(--neon-purple)' : '#6b7280',
              boxShadow: options.allowRotation ? 'var(--glow-purple)' : 'none',
              transition: '.3s',
              clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
            }} />
          </span>
        </label>
      </div>

      {/* Exclusions */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <label style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--neon-purple)' }}>
          EXCLUDE_WORDS // 排除詞庫 (以逗號分隔)
        </label>
        <input
          type="text"
          className="cyber-input"
          placeholder="例如：我們, 你們, 賽博"
          value={options.exclusions}
          onChange={(e) => updateOption('exclusions', e.target.value)}
          style={{ fontSize: '13px' }}
        />
      </div>
    </div>
  );
};
