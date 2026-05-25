import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TextInput } from './components/TextInput';
import { ControlPanel } from './components/ControlPanel';
import type { ControlOptions } from './components/ControlPanel';
import { WordCloudCanvas } from './components/WordCloudCanvas';
import { processText } from './utils/segmenter';
import type { WordFreq } from './utils/segmenter';

function App() {
  const [inputText, setInputText] = useState('');
  const [wordFreqs, setWordFreqs] = useState<WordFreq[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [options, setOptions] = useState<ControlOptions>({
    maxWords: 80,
    minFontSize: 12,
    maxFontSize: 60,
    allowRotation: true,
    theme: 'cyber-neon',
    exclusions: ''
  });

  // Calculate exclusions list in real-time
  const getExclusionsArray = () => {
    return options.exclusions
      .split(/[,，\s]+/)
      .map(w => w.trim())
      .filter(w => w.length > 0);
  };

  // Real-time statistical analysis for input text (Top 5 list)
  useEffect(() => {
    const exclusionsArray = getExclusionsArray();
    const freqs = processText(inputText, 2, exclusionsArray);
    setWordFreqs(freqs);
  }, [inputText, options.exclusions]);

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className={`theme-${options.theme}`} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      
      <main style={{ flex: 1, width: '100%' }}>
        <div className="grid-container">
          {/* Controls & Inputs Side Column */}
          <div className="controls-col">
            <TextInput
              value={inputText}
              onChange={setInputText}
              wordFreqs={wordFreqs}
              onGenerate={handleRefresh}
            />
            
            <ControlPanel
              options={options}
              onChange={setOptions}
              onRefresh={handleRefresh}
            />
          </div>

          {/* Word Cloud Display Main Column */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <WordCloudCanvas
              wordFreqs={wordFreqs}
              theme={options.theme}
              maxWords={options.maxWords}
              minFontSize={options.minFontSize}
              maxFontSize={options.maxFontSize}
              allowRotation={options.allowRotation}
              exclusions={options.exclusions}
              refreshKey={refreshKey}
            />
          </div>
        </div>
      </main>
      
      {/* Decorative Cyberpunk bottom grid lines */}
      <footer style={{
        textAlign: 'center',
        padding: '20px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(5, 5, 10, 0.95)',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: '#475569',
        letterSpacing: '1px'
      }}>
        <div>CYBERCLOUD NETWORK // LICENSED FOR DEEP_NET RUNNERS</div>
        <div style={{ marginTop: '5px', opacity: 0.7 }}>
          DESIGNED FOR METROPOLIS // CORE BUILD TERMINAL 0xFF3E
        </div>
      </footer>
    </div>
  );
}

export default App;
