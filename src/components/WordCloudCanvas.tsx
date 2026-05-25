import { useEffect, useRef, useState } from 'react';
import { Download, Info, RefreshCw } from 'lucide-react';
import type { WordFreq } from '../utils/segmenter';
import { calculateWordCloudLayout } from '../utils/wordcloudLayout';
import type { PositionedWord } from '../utils/wordcloudLayout';
import type { CyberTheme } from './ControlPanel';

interface WordCloudCanvasProps {
  wordFreqs: WordFreq[];
  theme: CyberTheme;
  maxWords: number;
  minFontSize: number;
  maxFontSize: number;
  allowRotation: boolean;
  exclusions: string;
  refreshKey: number;
}

const THEME_COLORS: Record<CyberTheme, string[]> = {
  'cyber-neon': ['#ff0055', '#00f0ff', '#b900ff', '#fffb00', '#ff00ff'],
  'toxic-acid': ['#39ff14', '#fffb00', '#00ffaa', '#88ff00', '#ffffff'],
  'synthwave': ['#ff007f', '#00a8ff', '#9b59b6', '#f39c12', '#e74c3c'],
  'matrix': ['#39ff14', '#00dd00', '#00aa00', '#55ff55', '#228822'],
  'chrome': ['#ffffff', '#00d2ff', '#e2e8f0', '#94a3b8', '#38bdf8'],
  'vampire': ['#ff0033', '#ffd700', '#ff3366', '#ff0000', '#b30000'],
  'solarpunk': ['#10b981', '#f59e0b', '#34d399', '#fbbf24', '#6ee7b7'],
  'frozen': ['#a5f3fc', '#3b82f6', '#06b6d4', '#60a5fa', '#e0f2fe'],
  'burning': ['#f97316', '#fbbf24', '#ef4444', '#f97316', '#ea580c'],
  'royal': ['#eab308', '#facc15', '#ffd700', '#ca8a04', '#ffffff']
};

const THEME_BG: Record<CyberTheme, string> = {
  'cyber-neon': '#070710',
  'toxic-acid': '#040804',
  'synthwave': '#0f0514',
  'matrix': '#000000',
  'chrome': '#161920',
  'vampire': '#080004',
  'solarpunk': '#09100c',
  'frozen': '#050a14',
  'burning': '#0b0402',
  'royal': '#050505'
};

const THEME_GRID: Record<CyberTheme, string> = {
  'cyber-neon': 'rgba(0, 240, 255, 0.04)',
  'toxic-acid': 'rgba(57, 255, 20, 0.03)',
  'synthwave': 'rgba(255, 0, 127, 0.04)',
  'matrix': 'rgba(0, 255, 0, 0.05)',
  'chrome': 'rgba(255, 255, 255, 0.03)',
  'vampire': 'rgba(255, 0, 50, 0.04)',
  'solarpunk': 'rgba(16, 185, 129, 0.04)',
  'frozen': 'rgba(165, 243, 252, 0.04)',
  'burning': 'rgba(249, 115, 22, 0.04)',
  'royal': 'rgba(234, 179, 8, 0.04)'
};

export const WordCloudCanvas = ({
  wordFreqs,
  theme,
  maxWords,
  minFontSize,
  maxFontSize,
  allowRotation,
  exclusions,
  refreshKey
}: WordCloudCanvasProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [layoutWords, setLayoutWords] = useState<PositionedWord[]>([]);
  const [wordColors, setWordColors] = useState<string[]>([]);
  const [hoveredWord, setHoveredWord] = useState<PositionedWord | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isRegenerating, setIsRegenerating] = useState(false);

  const canvasWidth = 850;
  const canvasHeight = 520;

  // Generate layouts whenever relevant parameters or data change
  useEffect(() => {
    if (wordFreqs.length === 0) {
      setLayoutWords([]);
      return;
    }

    setIsRegenerating(true);
    
    // Simulate minor delay to show Cyberpunk regeneration matrix animation
    const timer = setTimeout(() => {
      const positioned = calculateWordCloudLayout(wordFreqs, {
        width: canvasWidth,
        height: canvasHeight,
        minFontSize,
        maxFontSize,
        fontFamily: "'Orbitron', 'Noto Sans TC', sans-serif",
        allowRotation,
        maxWords,
        padding: 6
      });

      // Generate a static color for each successfully placed word
      const colors = THEME_COLORS[theme];
      const assignedColors = positioned.map(() => {
        return colors[Math.floor(Math.random() * colors.length)];
      });

      setLayoutWords(positioned);
      setWordColors(assignedColors);
      setHoveredWord(null);
      setHoveredIndex(null);
      setIsRegenerating(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [wordFreqs, maxWords, minFontSize, maxFontSize, allowRotation, exclusions, theme, refreshKey]);

  // Main Canvas drawing logic (runs every time layout, theme, or hover state changes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear Canvas with Theme Background
    ctx.fillStyle = THEME_BG[theme];
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw Cyberpunk Grid
    ctx.strokeStyle = THEME_GRID[theme];
    ctx.lineWidth = 1;
    
    // Vertical grid lines
    for (let x = 0; x < canvasWidth; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvasHeight);
      ctx.stroke();
    }
    
    // Horizontal grid lines
    for (let y = 0; y < canvasHeight; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvasWidth, y);
      ctx.stroke();
    }

    // Draw tech markings (corner brackets, matrix codes)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 1.5;
    const margin = 15;
    const bracketSize = 10;
    
    // Top-Left Bracket
    ctx.beginPath();
    ctx.moveTo(margin, margin + bracketSize);
    ctx.lineTo(margin, margin);
    ctx.lineTo(margin + bracketSize, margin);
    ctx.stroke();

    // Top-Right Bracket
    ctx.beginPath();
    ctx.moveTo(canvasWidth - margin, margin + bracketSize);
    ctx.lineTo(canvasWidth - margin, margin);
    ctx.lineTo(canvasWidth - margin - bracketSize, margin);
    ctx.stroke();

    // Bottom-Left Bracket
    ctx.beginPath();
    ctx.moveTo(margin, canvasHeight - margin - bracketSize);
    ctx.lineTo(margin, canvasHeight - margin);
    ctx.lineTo(margin + bracketSize, canvasHeight - margin);
    ctx.stroke();

    // Bottom-Right Bracket
    ctx.beginPath();
    ctx.moveTo(canvasWidth - margin, canvasHeight - margin - bracketSize);
    ctx.lineTo(canvasWidth - margin, canvasHeight - margin);
    ctx.lineTo(canvasWidth - margin - bracketSize, canvasHeight - margin);
    ctx.stroke();

    // Draw words
    layoutWords.forEach((word, index) => {
      const isHovered = hoveredIndex === index;
      const color = wordColors[index] || '#ffffff';

      ctx.save();
      ctx.translate(word.x, word.y);
      ctx.rotate(word.rotate);

      // Neon shadow effect
      if (isHovered) {
        ctx.shadowBlur = 22;
        ctx.shadowColor = color;
        ctx.fillStyle = '#ffffff'; // White out the word to make it glow heavily!
      } else {
        ctx.shadowBlur = Math.min(word.size / 3, 10);
        ctx.shadowColor = color;
        ctx.fillStyle = color;
      }

      ctx.font = `bold ${word.size}px 'Orbitron', 'Noto Sans TC', sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Draw text
      ctx.fillText(word.text, 0, 0);

      // Draw light digital glitch line on hover
      if (isHovered) {
        ctx.strokeStyle = 'var(--neon-pink)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        // Shift a bit to simulate scanning/glitching
        ctx.moveTo(-word.width / 2, -word.size / 4);
        ctx.lineTo(word.width / 2, -word.size / 4);
        ctx.stroke();
      }

      ctx.restore();
    });
  }, [layoutWords, wordColors, hoveredIndex, theme]);

  // Handle mouse move to detect word hover (using OBB inverse rotation transformation)
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || layoutWords.length === 0) return;

    // Calculate actual mouse coordinates inside the canvas relative to canvas size
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const mx = (e.clientX - rect.left) * scaleX;
    const my = (e.clientY - rect.top) * scaleY;

    // Save actual screen coordinates for Tooltip positioning
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });

    let foundHoverIndex: number | null = null;

    // Check collision in reverse order (top elements first)
    for (let i = layoutWords.length - 1; i >= 0; i--) {
      const word = layoutWords[i];

      // OBB Point Collision Detection:
      // Translate point to word center
      const dx = mx - word.x;
      const dy = my - word.y;

      // Rotate point back by negative angle
      const cos = Math.cos(-word.rotate);
      const sin = Math.sin(-word.rotate);
      const rx = dx * cos - dy * sin;
      const ry = dx * sin + dy * cos;

      // Check if inside bounding box (halved since center is (0,0))
      if (Math.abs(rx) <= word.width / 2 && Math.abs(ry) <= word.height / 2) {
        foundHoverIndex = i;
        break;
      }
    }

    if (foundHoverIndex !== hoveredIndex) {
      setHoveredIndex(foundHoverIndex);
      setHoveredWord(foundHoverIndex !== null ? layoutWords[foundHoverIndex] : null);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    setHoveredWord(null);
  };

  // Download word cloud as PNG image
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || layoutWords.length === 0) return;

    const link = document.createElement('a');
    link.download = `cyber-wordcloud-${theme}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div className="cyber-panel pink" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '15px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Info size={16} style={{ color: 'var(--neon-pink)' }} />
            <h2 style={{ fontSize: '18px', fontFamily: 'var(--font-cyber)', margin: 0, textShadow: '0 0 5px rgba(255,0,85,0.3)' }}>
              CORE.VISUALIZER // 核心顯示器
            </h2>
          </div>
          
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className="cyber-button pink"
              onClick={handleDownload}
              disabled={layoutWords.length === 0 || isRegenerating}
              style={{
                padding: '6px 12px',
                fontSize: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                opacity: layoutWords.length === 0 ? 0.5 : 1,
                cursor: layoutWords.length === 0 ? 'not-allowed' : 'pointer'
              }}
            >
              <Download size={12} />
              <span>DOWNLOAD // 下載</span>
            </button>
          </div>
        </div>

        {/* Canvas Display Port */}
        <div
          ref={containerRef}
          style={{
            width: '100%',
            background: '#04040a',
            border: '1px solid rgba(255, 0, 85, 0.2)',
            position: 'relative',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            overflow: 'hidden',
            aspectRatio: '850/520',
            clipPath: 'polygon(0 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%)'
          }}
        >
          <canvas
            ref={canvasRef}
            width={canvasWidth}
            height={canvasHeight}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              width: '100%',
              height: '100%',
              display: 'block',
              cursor: hoveredIndex !== null ? 'pointer' : 'default',
              transition: 'filter 0.3s ease'
            }}
          />

          {/* Glitch Overlay Matrix Animation while regenerating */}
          {isRegenerating && (
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              background: 'rgba(7, 7, 16, 0.85)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '15px',
              zIndex: 10
            }}>
              <RefreshCw size={40} className="neon-icon" style={{
                color: 'var(--neon-cyan)',
                animation: 'spin 1s linear infinite',
                filter: 'drop-shadow(0 0 8px var(--neon-cyan))'
              }} />
              <div style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '14px',
                color: 'var(--neon-cyan)',
                letterSpacing: '2px',
                textShadow: 'var(--glow-cyan)'
              }}>
                REGENERATING LAYOUT MATRIX...
              </div>
            </div>
          )}

          {/* Empty State warning */}
          {wordFreqs.length === 0 && !isRegenerating && (
            <div style={{
              position: 'absolute',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              maxWidth: '320px'
            }}>
              <div style={{
                fontFamily: 'var(--font-cyber)',
                fontSize: '16px',
                color: 'var(--neon-pink)',
                textShadow: 'var(--glow-pink)'
              }}>
                [ NO DATA INGESTED ]
              </div>
              <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#94a3b8' }}>
                請在左方面板中輸入或載入文字，並點擊 COMPILE 編譯以啟動文字雲渲染。
              </p>
            </div>
          )}

          {/* Interactivity Tooltip */}
          {hoveredWord && !isRegenerating && (
            <div style={{
              position: 'absolute',
              left: `${mousePos.x + 15}px`,
              top: `${mousePos.y + 15}px`,
              background: 'rgba(8, 8, 16, 0.95)',
              border: `1px solid ${wordColors[hoveredIndex!] || 'var(--neon-cyan)'}`,
              boxShadow: `0 0 10px ${wordColors[hoveredIndex!] || 'var(--neon-cyan)'}`,
              padding: '6px 10px',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: '#fff',
              pointerEvents: 'none',
              zIndex: 100,
              clipPath: 'polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px))'
            }}>
              <div style={{ color: wordColors[hoveredIndex!] || 'var(--neon-cyan)', fontWeight: 'bold' }}>
                {hoveredWord.text}
              </div>
              <div style={{ fontSize: '10px', color: '#94a3b8', marginTop: '2px' }}>
                FREQ: {wordFreqs[hoveredIndex!]?.value || 0} // WT: {Math.round(hoveredWord.weight * 100)}%
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Footer Info tag */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0 5px',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        color: '#64748b'
      }}>
        <span>GRID_RESOLUTION: 850X520 // HACKER_MODE: ACTIVE</span>
        <span>WORDS_RENDERED: {layoutWords.length} / {maxWords}</span>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
