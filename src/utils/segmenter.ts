/**
 * Clean & Segment text for word cloud generation.
 * Built-in Maximum Matching tokenizer for Chinese and Regex tokenizer for English.
 */

// Common English Stop Words
const ENGLISH_STOP_WORDS = new Set([
  'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'arent', 'as', 'at',
  'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by', 'cant', 'cannot', 'could',
  'couldnt', 'did', 'didnt', 'do', 'does', 'doesnt', 'doing', 'dont', 'down', 'during', 'each', 'few', 'for', 'from',
  'further', 'had', 'hadnt', 'has', 'hasnt', 'have', 'havent', 'having', 'he', 'hed', 'hell', 'hes', 'her', 'here',
  'heres', 'hers', 'herself', 'him', 'himself', 'his', 'how', 'hows', 'i', 'id', 'ill', 'im', 'ive', 'if', 'in', 'into',
  'is', 'isnt', 'it', 'its', 'itself', 'lets', 'me', 'more', 'most', 'mustnt', 'my', 'myself', 'no', 'nor', 'not', 'of',
  'off', 'on', 'once', 'only', 'or', 'other', 'ought', 'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'shant',
  'she', 'shed', 'shell', 'shes', 'should', 'shouldnt', 'so', 'some', 'such', 'than', 'that', 'thats', 'the', 'their',
  'theirs', 'them', 'themselves', 'then', 'there', 'theres', 'these', 'they', 'theyd', 'theyll', 'theyre', 'theyve',
  'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasnt', 'we', 'wed', 'well', 'were',
  'weve', 'werent', 'what', 'whats', 'when', 'whens', 'where', 'wheres', 'which', 'while', 'who', 'whos', 'whom', 'why',
  'whys', 'with', 'wont', 'would', 'wouldnt', 'you', 'youd', 'youll', 'youre', 'youve', 'your', 'yours', 'yourself',
  'yourselves', 'can', 'will', 'just', 'go', 'get', 'make', 'one', 'like', 'time', 'know', 'take', 'people', 'year'
]);

// Common Chinese Stop Words
const CHINESE_STOP_WORDS = new Set([
  '的', '了', '在', '是', '我', '你', '他', '她', '它', '們', '這', '那', '之', '與', '和', '或', '並', '而', '及',
  '的', '地', '得', '著', '一個', '沒有', '我們', '你們', '他們', '也是', '就是', '這個', '那個', '這樣', '那樣',
  '有些', '有些', '有些', '並且', '雖然', '但是', '因此', '所以', '因為', '如果', '或者', '甚至', '以及', '除了',
  '由於', '同時', '雖然', '而且', '然後', '接著', '最後', '於是', '那麼', '關於', '對於', '甚至於', '一項', '一樣',
  '一切', '所有', '部分', '自己', '人家', '大家', '有些', '某人', '某些', '每當', '如何', '什麼', '哪個', '哪些',
  '誰的', '怎麼', '怎樣', '多麼', '幾時', '哪裡', '什麼時候', '多少', '有些', '為甚麼', '為什麼', '這兒', '那兒',
  '這裡', '那裡', '這樣', '那樣', '如此', '一般', '經常', '通常', '一直', '已經', '曾經', '剛剛', '正在', '將要',
  '就要', '立刻', '馬上', '頓時', '忽然', '突然', '居然', '竟然', '果然', '顯然', '竟然', '難怪', '幸好', '幸虧',
  '反而', '卻是', '只是', '只有', '只要', '除非', '不管', '不論', '無論', '即使', '即便', '哪怕', '就算', '雖然',
  '一邊', '一面', '一會兒', '一會', '一向', '一直', '一再', '一次', '一共', '一齊', '一同', '一起', '一路', '一生',
  '一切', '一樣', '一般', '一來', '一連', '一旦', '一經', '一夥', '一陣', '一遍', '一口', '一下', '一手', '一步',
  '有些', '有些', '有些', '有些', '的', '有', '無', '去', '來', '出', '入', '到', '過', '過', '以', '於', '由',
  '自', '向', '往', '朝', '沿', '順', '對', '給', '替', '幫', '為', '因', '被', '叫', '讓', '使', '令', '把',
  '將', '被', '由', '於', '自', '從', '到', '在', '向', '對', '朝', '沿', '順', '由', '至', '自', '從', '到', '在'
]);

// Pre-defined Cyberpunk & General dictionary for Maximum Matching Tokenizer (最長匹配詞庫)
const CHINESE_DICTIONARY = [
  // Cyberpunk & Tech theme
  '賽博龐克', '賽博', '龐克', '虛擬現實', '虛擬', '增強現實', '混合現實', '人工智慧', '智能', '智慧', '科技', 
  '電腦駭客', '駭客', '網路安全', '網路', '伺服器', '資料庫', '大數據', '區塊鏈', '加密貨幣', '比特幣', 
  '乙太幣', '智慧合約', '元宇宙', '數位孿生', '機器學習', '深度學習', '神經網路', '演算法', '量子計算',
  '機器人', '無人機', '仿生人', '生化人', '電子人', '義體', '晶片', '奈米科技', '基因工程', '複製人',
  '霓虹燈', '霓虹', '雷射', '全息投影', '全息', '投影', '數位化', '數字', '代碼', '源代碼', '程式碼', 
  '軟體', '硬體', '系統', '終端', '控制台', '介面', '使用者介面', '雲端計算', '雲端', '物聯網', '感測器',
  '虛擬空間', '母體', '矩陣', '高科技', '低生活', '反烏托邦', '烏托邦', '大企業', '跨國企業', '控制狂',
  '資訊安全', '隱私', '暗網', '深網', '防火牆', '漏洞', '滲透測試', '特洛伊木馬', '病毒', '惡意軟體',
  '神經連結', '腦機介面', '意識上傳', '記憶載入', '虛擬化身', '賽博空間', '數據流', '光纖', '無線網路',
  '科幻', '未來主義', '末日', '廢土', '龐克風', '蒸氣龐克', '齒輪龐克', '真空管龐克', '極簡主義',
  
  // General & Business
  '線上版', '文字雲', '產生器', '輸入框', '呈現', '網站', '開發', '規格', '設計', '實作', '功能',
  '使用者', '體驗', '介面', '專案', '工程師', '程式設計', '代碼編寫', '原始碼', '版本控制', '分支',
  '提交', '推送', '倉庫', '測試', '驗證', '自動化', '效能優化', '安全性', '雲端服務', '部署'
];

// Build a quick lookup array grouped by first character, sorted by length descending
const DICTIONARY_MAP: { [key: string]: string[] } = {};
CHINESE_DICTIONARY.forEach(word => {
  const firstChar = word.charAt(0);
  if (!DICTIONARY_MAP[firstChar]) {
    DICTIONARY_MAP[firstChar] = [];
  }
  DICTIONARY_MAP[firstChar].push(word);
});

// Sort words by length descending to match longest word first
for (const firstChar in DICTIONARY_MAP) {
  DICTIONARY_MAP[firstChar].sort((a, b) => b.length - a.length);
}

/**
 * Perform Maximum Matching Chinese tokenization on a segment of Chinese characters.
 */
function tokenizeChineseSegment(text: string): string[] {
  const tokens: string[] = [];
  let i = 0;
  const len = text.length;

  while (i < len) {
    const char = text.charAt(i);
    const candidates = DICTIONARY_MAP[char];
    let matched = false;

    if (candidates) {
      for (const candidate of candidates) {
        if (i + candidate.length <= len && text.substring(i, i + candidate.length) === candidate) {
          tokens.push(candidate);
          i += candidate.length;
          matched = true;
          break;
        }
      }
    }

    if (!matched) {
      // Try to extract a 2-character word (Bi-gram) if it's not in the dictionary, but looks like a word
      // Or just a single character
      if (i + 1 < len) {
        const nextChar = text.charAt(i + 1);
        // Ensure both characters are Chinese and not punctuation
        if (/[\u4e00-\u9fa5]/.test(char) && /[\u4e00-\u9fa5]/.test(nextChar)) {
          tokens.push(text.substring(i, i + 2));
          i += 2;
          matched = true;
        }
      }
      
      if (!matched) {
        tokens.push(char);
        i += 1;
      }
    }
  }

  return tokens;
}

export interface WordFreq {
  text: string;
  value: number;
}

/**
 * Clean text, tokenize, and calculate word frequencies.
 * @param text Raw input string.
 * @param minWordLength Minimum word length to include (1 for Chinese/English).
 * @param customExclusions Array of words to exclude manually.
 */
export function processText(
  text: string,
  minWordLength: number = 2,
  customExclusions: string[] = []
): WordFreq[] {
  if (!text || text.trim() === '') return [];

  const wordCounts: { [key: string]: number } = {};
  const exclusionSet = new Set(customExclusions.map(w => w.toLowerCase().trim()));

  // 1. Separate English/Numbers and Chinese text segments
  // This helps apply regex tokenization to English and Max-Matching to Chinese.
  const regex = /([\u4e00-\u9fa5]+)|([a-zA-Z0-9'\-]+)/g;
  let match;

  while ((match = regex.exec(text)) !== null) {
    const chineseSegment = match[1];
    const englishSegment = match[2];

    if (chineseSegment) {
      // Tokenize Chinese segment
      const tokens = tokenizeChineseSegment(chineseSegment);
      for (const token of tokens) {
        const cleaned = token.trim();
        // Chinese words can be length 1 if they carry strong meaning, but we respect minWordLength
        // Many Chinese nouns are 2+ characters.
        if (cleaned.length >= minWordLength && !CHINESE_STOP_WORDS.has(cleaned) && !exclusionSet.has(cleaned.toLowerCase())) {
          wordCounts[cleaned] = (wordCounts[cleaned] || 0) + 1;
        }
      }
    } else if (englishSegment) {
      const cleaned = englishSegment.toLowerCase().trim();
      if (
        cleaned.length >= minWordLength &&
        !ENGLISH_STOP_WORDS.has(cleaned) &&
        !exclusionSet.has(cleaned) &&
        !/^[0-9]+$/.test(cleaned) // Skip pure numbers to avoid noise in word cloud
      ) {
        wordCounts[cleaned] = (wordCounts[cleaned] || 0) + 1;
      }
    }
  }

  // Convert to sorted WordFreq array
  return Object.keys(wordCounts)
    .map(key => ({ text: key, value: wordCounts[key] }))
    .sort((a, b) => b.value - a.value);
}
