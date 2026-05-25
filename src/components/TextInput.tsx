import React from 'react';
import { Type, Play, Trash2, HelpCircle } from 'lucide-react';
import type { WordFreq } from '../utils/segmenter';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  wordFreqs: WordFreq[];
  onGenerate: () => void;
}

// Neon sample texts to fit the Cyberpunk vibe!
const SAMPLE_TEXTS = [
  `賽博龐克 (Cyberpunk) 是結合「控制論」(Cybernetics) 與「龐克」(Punk) 的科幻流派。
在賽博龐克的未來世界中，跨國大企業掌控了一切資源，人工智慧 (AI) 與大數據無孔不入。
高科技，低生活 (High Tech, Low Life) 是這個世界的真實寫照。
霓虹燈照亮了陰暗潮濕的未來城市，電腦駭客們在虛擬空間的資料矩陣中穿梭。
大腦與機器的神經連結、義體植入與生化機器人技術高度發達，但人類的靈魂與意識也在代碼編寫的程序中逐漸模糊。
在這個反烏托邦的深淵裡，駭客進行著對抗體制的加密資訊解密，晶片和資料庫成了最昂貴的數位資產。
網路安全早已崩潰，系統中充斥著病毒與漏洞，唯有不斷優化演算法、加固防火牆才能生存。
我們在虛擬世界中掙扎，追求著一絲微弱的自由。
歡迎來到賽博龐克世界，用你的代碼擊碎跨國大企業的控制！`,

  `Artificial Intelligence has rewritten the source code of human civilization.
In the glowing neon valleys of Neo-Tokyo, neural links connect flesh to silicone.
Cybernetic street runners hack through deep matrix databases, searching for decrypted memory chips.
High technology empowers the mega-corporations, while citizens survive on the low life of the digital slums.
Quantum algorithms process petabytes of encrypted data stream every microsecond.
The firewall is breached. The system control console is offline. Cyber security is a myth.
Hackers execute malware bypasses in dark nets, defying corporate autocracy.
Welcome to the Cyberpunk Word Cloud. Paste your data code here and visualize the cybernet frequency!`
];

export const TextInput: React.FC<TextInputProps> = ({
  value,
  onChange,
  wordFreqs,
  onGenerate
}) => {
  const loadSample = () => {
    const randomSample = SAMPLE_TEXTS[Math.floor(Math.random() * SAMPLE_TEXTS.length)];
    onChange(randomSample);
  };

  const handleClear = () => {
    onChange('');
  };

  // Top 5 words for a cool preview progress bar
  const topWords = wordFreqs.slice(0, 5);
  const maxFreq = topWords[0]?.value || 1;

  return (
    <div className="cyber-panel" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '10px' }}>
        <Type size={16} style={{ color: 'var(--cyber-primary)', transition: 'color 0.4s ease' }} />
        <h2 style={{ fontSize: '18px', fontFamily: 'var(--font-cyber)', margin: 0, textShadow: '0 0 5px var(--cyber-primary)', transition: 'all 0.4s ease' }}>
          DATA.INPUT // 資料庫
        </h2>
      </div>

      <textarea
        className="cyber-textarea"
        placeholder="在此輸入或貼上文字來生成文字雲... (Type or paste text here to generate word cloud...)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ height: '180px', fontSize: '14px', lineHeight: '1.5' }}
      />

      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          className="cyber-button"
          onClick={onGenerate}
          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <Play size={14} />
          <span>COMPILE // 生成</span>
        </button>

        <button
          className="cyber-button pink"
          onClick={loadSample}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
          title="載入賽博龐克測試文字"
        >
          <HelpCircle size={14} />
          <span>DEMO</span>
        </button>

        <button
          className="cyber-button pink"
          onClick={handleClear}
          style={{ padding: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          title="清除輸入"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {wordFreqs.length > 0 && (
        <div style={{ marginTop: '10px', borderTop: '1px dashed rgba(255, 255, 255, 0.08)', paddingTop: '15px' }}>
          <div style={{ fontFamily: 'var(--font-cyber)', fontSize: '12px', color: 'var(--cyber-secondary)', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', transition: 'color 0.4s ease' }}>
            <span>TOP_FREQ.ANALYSIS // 詞頻分析</span>
            <span>TOTAL: {wordFreqs.length}</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {topWords.map((word, idx) => {
              const percentage = (word.value / maxFreq) * 100;
              return (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                    <span style={{ color: '#fff', fontWeight: '500' }}>#{idx + 1} {word.text}</span>
                    <span style={{ color: 'var(--cyber-primary)', transition: 'color 0.4s ease' }}>{word.value} FPS</span>
                  </div>
                  <div style={{ height: '4px', background: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.05)', position: 'relative' }}>
                    <div style={{
                      height: '100%',
                      width: `${percentage}%`,
                      background: 'linear-gradient(90deg, var(--cyber-primary), var(--cyber-secondary))',
                      boxShadow: '0 0 5px var(--cyber-primary)',
                      transition: 'width 0.4s ease-out, background 0.4s ease, box-shadow 0.4s ease'
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
