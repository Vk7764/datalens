import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  BarChart3,
  LineChart,
  PieChart,
  Table,
  Upload,
  Download,
  Search,
  Filter,
  ArrowUpDown,
  Code2,
  Copy,
  Check,
  Volume2,
  VolumeX,
  Sparkles,
  Database,
  Sliders,
  FileSpreadsheet,
  RotateCcw
} from 'lucide-react';

// ============================================================================
// STORAGE KEYS & BUILT-IN REALISTIC DATASETS
// ============================================================================

const STORAGE_KEYS = {
  DATASET_ID: 'datalens_dataset_id_v1',
  CUSTOM_DATASET: 'datalens_custom_dataset_v1',
  CHART_CONFIG: 'datalens_chart_config_v1',
  THEME: 'datalens_theme_v1',
  SOUND: 'datalens_sound_v1'
};

const BUILTIN_DATASETS = [
  {
    id: 'ai-api-usage',
    name: 'AI API Usage & Model Latency',
    shortName: 'AI API & Latency',
    description: 'Production LLM inference telemetry across providers, latency percentiles & cost',
    defaultX: 'Model',
    defaultY: 'Requests',
    defaultAgg: 'sum',
    rows: [
      { Model: 'Gemini 2.5 Flash', Provider: 'Google', Requests: 482000, Avg_Latency_ms: 210, Cost_USD: 144.6, Success_Rate: 99.94 },
      { Model: 'Gemini 2.5 Pro', Provider: 'Google', Requests: 164000, Avg_Latency_ms: 540, Cost_USD: 615.0, Success_Rate: 99.89 },
      { Model: 'Claude 3.7 Sonnet', Provider: 'Anthropic', Requests: 238000, Avg_Latency_ms: 485, Cost_USD: 892.5, Success_Rate: 99.85 },
      { Model: 'Claude 3.5 Haiku', Provider: 'Anthropic', Requests: 312000, Avg_Latency_ms: 245, Cost_USD: 249.6, Success_Rate: 99.91 },
      { Model: 'GPT-4o', Provider: 'OpenAI', Requests: 295000, Avg_Latency_ms: 430, Cost_USD: 944.0, Success_Rate: 99.82 },
      { Model: 'GPT-4o Mini', Provider: 'OpenAI', Requests: 510000, Avg_Latency_ms: 195, Cost_USD: 127.5, Success_Rate: 99.95 },
      { Model: 'Llama 3.3 70B', Provider: 'Meta / Groq', Requests: 276000, Avg_Latency_ms: 145, Cost_USD: 165.6, Success_Rate: 99.78 },
      { Model: 'DeepSeek R1', Provider: 'DeepSeek', Requests: 142000, Avg_Latency_ms: 780, Cost_USD: 213.0, Success_Rate: 99.64 },
      { Model: 'Mistral Large 2', Provider: 'Mistral', Requests: 98000, Avg_Latency_ms: 390, Cost_USD: 294.0, Success_Rate: 99.81 },
      { Model: 'Qwen 2.5 Coder 32B', Provider: 'Alibaba Cloud', Requests: 185000, Avg_Latency_ms: 260, Cost_USD: 111.0, Success_Rate: 99.87 },
      { Model: 'o3-mini High', Provider: 'OpenAI', Requests: 118000, Avg_Latency_ms: 890, Cost_USD: 472.0, Success_Rate: 99.76 },
      { Model: 'Gemini Flash-Lite', Provider: 'Google', Requests: 620000, Avg_Latency_ms: 130, Cost_USD: 74.4, Success_Rate: 99.97 },
      { Model: 'Command R+', Provider: 'Cohere', Requests: 74000, Avg_Latency_ms: 410, Cost_USD: 185.0, Success_Rate: 99.79 },
      { Model: 'Llama 3.1 8B Edge', Provider: 'Meta / Groq', Requests: 415000, Avg_Latency_ms: 95, Cost_USD: 49.8, Success_Rate: 99.93 }
    ]
  },
  {
    id: 'saas-revenue-cohorts',
    name: 'Global SaaS Revenue & Cohorts',
    shortName: 'SaaS Revenue',
    description: 'Monthly recurring revenue, expansion ARR, active seats & support load by region',
    defaultX: 'Month',
    defaultY: 'Revenue_USD',
    defaultAgg: 'sum',
    rows: [
      { Month: 'Jan', Region: 'North America', Active_Users: 14200, Revenue_USD: 184500, Expansion_USD: 24800, Support_Tickets: 312 },
      { Month: 'Feb', Region: 'Europe', Active_Users: 11800, Revenue_USD: 152400, Expansion_USD: 19600, Support_Tickets: 268 },
      { Month: 'Mar', Region: 'Asia-Pacific', Active_Users: 9650, Revenue_USD: 118900, Expansion_USD: 16400, Support_Tickets: 224 },
      { Month: 'Apr', Region: 'North America', Active_Users: 15900, Revenue_USD: 212000, Expansion_USD: 31500, Support_Tickets: 295 },
      { Month: 'May', Region: 'Europe', Active_Users: 13100, Revenue_USD: 171800, Expansion_USD: 23900, Support_Tickets: 251 },
      { Month: 'Jun', Region: 'Latin America', Active_Users: 6400, Revenue_USD: 74200, Expansion_USD: 9800, Support_Tickets: 164 },
      { Month: 'Jul', Region: 'Asia-Pacific', Active_Users: 11400, Revenue_USD: 146500, Expansion_USD: 21200, Support_Tickets: 239 },
      { Month: 'Aug', Region: 'North America', Active_Users: 17850, Revenue_USD: 244600, Expansion_USD: 38900, Support_Tickets: 280 },
      { Month: 'Sep', Region: 'Europe', Active_Users: 14900, Revenue_USD: 198300, Expansion_USD: 29400, Support_Tickets: 242 },
      { Month: 'Oct', Region: 'Asia-Pacific', Active_Users: 13250, Revenue_USD: 173400, Expansion_USD: 26700, Support_Tickets: 218 },
      { Month: 'Nov', Region: 'Latin America', Active_Users: 7900, Revenue_USD: 94800, Expansion_USD: 13500, Support_Tickets: 152 },
      { Month: 'Dec', Region: 'North America', Active_Users: 20400, Revenue_USD: 289500, Expansion_USD: 49200, Support_Tickets: 264 }
    ]
  },
  {
    id: 'ecommerce-performance',
    name: 'E-Commerce Product Performance',
    shortName: 'E-Commerce SKU',
    description: 'Unit velocity, gross merchandise sales, contribution margin & buyer ratings',
    defaultX: 'Product',
    defaultY: 'Gross_Sales',
    defaultAgg: 'sum',
    rows: [
      { Product: 'Studio ANC Headphones', Category: 'Audio', Units_Sold: 3420, Gross_Sales: 680580, Margin_Pct: 44.5, Rating: 4.9 },
      { Product: 'Mechanical Keychron Pro', Category: 'Peripherals', Units_Sold: 4890, Gross_Sales: 630810, Margin_Pct: 48.2, Rating: 4.8 },
      { Product: '4K OLED Creator Monitor', Category: 'Displays', Units_Sold: 1290, Gross_Sales: 966210, Margin_Pct: 36.8, Rating: 4.9 },
      { Product: 'Thunderbolt 5 Dock', Category: 'Accessories', Units_Sold: 2740, Gross_Sales: 545260, Margin_Pct: 52.0, Rating: 4.7 },
      { Product: 'Ergonomic Mesh Chair', Category: 'Workspace', Units_Sold: 1580, Gross_Sales: 711000, Margin_Pct: 41.0, Rating: 4.8 },
      { Product: 'MagSafe GaN 140W Hub', Category: 'Accessories', Units_Sold: 6150, Gross_Sales: 485850, Margin_Pct: 56.4, Rating: 4.6 },
      { Product: 'Condenser Podcast Mic', Category: 'Audio', Units_Sold: 3910, Gross_Sales: 504390, Margin_Pct: 49.5, Rating: 4.8 },
      { Product: 'Ultrawide Curved 38"', Category: 'Displays', Units_Sold: 940, Gross_Sales: 892060, Margin_Pct: 34.2, Rating: 4.7 },
      { Product: 'Precision Wireless Mouse', Category: 'Peripherals', Units_Sold: 7420, Gross_Sales: 586180, Margin_Pct: 53.8, Rating: 4.9 },
      { Product: 'Motorized Standing Desk', Category: 'Workspace', Units_Sold: 1410, Gross_Sales: 831900, Margin_Pct: 39.5, Rating: 4.8 },
      { Product: 'Portable NVMe 4TB SSD', Category: 'Storage', Units_Sold: 3180, Gross_Sales: 760020, Margin_Pct: 38.0, Rating: 4.7 },
      { Product: 'Smart Desk Light Bar', Category: 'Workspace', Units_Sold: 5320, Gross_Sales: 367080, Margin_Pct: 58.1, Rating: 4.6 }
    ]
  }
];

// ============================================================================
// 3 STUDIO THEMES
// ============================================================================

const STUDIO_THEMES = {
  obsidian: {
    id: 'obsidian',
    label: 'Obsidian Analytics Dark',
    shortLabel: 'Obsidian',
    isLight: false,
    shellBg: 'bg-[#070A12] text-slate-100',
    headerBg: 'bg-[#0B101D]/95 border-slate-800/90',
    cardBg: 'bg-[#0D1322] border-slate-800/90',
    subCardBg: 'bg-[#131B2E] border-slate-700/70',
    inputBg: 'bg-[#0A0F1C] border-slate-700/80 text-slate-100 placeholder-slate-500',
    mutedBtn: 'bg-slate-800/80 hover:bg-slate-700/90 text-slate-200 border-slate-700/80',
    activeBtn: 'bg-cyan-500 text-slate-950 border-cyan-400 font-bold',
    badgeBg: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    tableHeaderBg: 'bg-[#11182A] text-slate-300 border-slate-800',
    tableRowHover: 'hover:bg-slate-800/45 border-slate-800/70',
    svgBg: '#0B101D',
    svgGrid: 'rgba(148, 163, 184, 0.12)',
    svgText: '#94A3B8',
    svgTitle: '#F8FAFC',
    palette: ['#22D3EE', '#818CF8', '#34D399', '#F59E0B', '#F472B6', '#38BDF8', '#A78BFA', '#2DD4BF']
  },
  fintech: {
    id: 'fintech',
    label: 'Crisp Fintech Light',
    shortLabel: 'Fintech Light',
    isLight: true,
    shellBg: 'bg-[#F5F7FB] text-slate-900',
    headerBg: 'bg-white/95 border-slate-200/90',
    cardBg: 'bg-white border-slate-200/90 shadow-sm',
    subCardBg: 'bg-slate-50 border-slate-200/80',
    inputBg: 'bg-white border-slate-300 text-slate-900 placeholder-slate-400',
    mutedBtn: 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border-slate-300/80',
    activeBtn: 'bg-blue-600 text-white border-blue-600 font-bold',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    tableHeaderBg: 'bg-slate-100/90 text-slate-700 border-slate-200',
    tableRowHover: 'hover:bg-blue-50/50 border-slate-200/80',
    svgBg: '#FFFFFF',
    svgGrid: 'rgba(15, 23, 42, 0.08)',
    svgText: '#64748B',
    svgTitle: '#0F172A',
    palette: ['#2563EB', '#0D9488', '#7C3AED', '#EA580C', '#DB2777', '#0284C7', '#059669', '#D97706']
  },
  nordic: {
    id: 'nordic',
    label: 'Nordic Slate',
    shortLabel: 'Nordic Slate',
    isLight: false,
    shellBg: 'bg-[#121721] text-slate-100',
    headerBg: 'bg-[#171E2B]/95 border-slate-700/80',
    cardBg: 'bg-[#192130] border-slate-700/80',
    subCardBg: 'bg-[#202A3C] border-slate-600/60',
    inputBg: 'bg-[#141A26] border-slate-600/80 text-slate-100 placeholder-slate-400',
    mutedBtn: 'bg-slate-700/75 hover:bg-slate-600/80 text-slate-100 border-slate-600/80',
    activeBtn: 'bg-teal-400 text-slate-950 border-teal-300 font-bold',
    badgeBg: 'bg-teal-400/15 text-teal-300 border-teal-400/30',
    tableHeaderBg: 'bg-[#1F293B] text-slate-200 border-slate-700',
    tableRowHover: 'hover:bg-slate-700/40 border-slate-700/70',
    svgBg: '#192130',
    svgGrid: 'rgba(203, 213, 225, 0.1)',
    svgText: '#94A3B8',
    svgTitle: '#F1F5F9',
    palette: ['#2DD4BF', '#60A5FA', '#A78BFA', '#FBBF24', '#FB7185', '#34D399', '#38BDF8', '#F472B6']
  }
};

const CHART_TYPES = [
  { id: 'bar', label: 'Vertical Gradient Bar Chart', shortLabel: 'Gradient Bars', Icon: BarChart3 },
  { id: 'area', label: 'Smooth Trend Area & Line Chart', shortLabel: 'Area & Line', Icon: LineChart },
  { id: 'horizontal', label: 'Horizontal Ranked Breakdown', shortLabel: 'Ranked Bars', Icon: Sliders },
  { id: 'donut', label: 'Interactive Donut Distribution', shortLabel: 'Donut Chart', Icon: PieChart }
];

// ============================================================================
// NATIVE WEB AUDIO API TACTILE CLICK & CHIME SYNTHESIZER
// ============================================================================

class TactileAudioEngine {
  constructor() {
    this.ctx = null;
  }

  _getCtx() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playClick(enabled, pitch = 680) {
    if (!enabled) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.65, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.055, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
  }

  playSuccessChime(enabled) {
    if (!enabled) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const notes = [587.33, 880, 1174.66];
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.045 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.28);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.3);
    });
  }
}

const audioFeedback = new TactileAudioEngine();

// ============================================================================
// SAFE LOCALSTORAGE & NUMERIC / CSV / JSON PARSING HELPERS
// ============================================================================

function loadStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function parseNumericValue(val) {
  if (typeof val === 'number') {
    return Number.isFinite(val) ? val : NaN;
  }
  if (typeof val !== 'string') return NaN;
  const trimmed = val.trim();
  if (!trimmed) return NaN;
  // Strip currency symbols, commas, and trailing percent signs safely
  const cleaned = trimmed.replace(/^[$€£¥₹\s]+|[%,\s]+$/g, '');
  if (!cleaned || !/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(cleaned)) return NaN;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function coerceCell(raw) {
  if (raw === null || raw === undefined) return '';
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : 0;
  if (typeof raw === 'boolean') return raw ? 'True' : 'False';
  const str = String(raw).trim();
  if (str === '') return '';
  // Check pure number strings
  if (/^-?\d+(\.\d+)?$/.test(str)) {
    const n = Number(str);
    if (Number.isFinite(n)) return n;
  }
  return str;
}

/**
 * Reliable RFC-4180 compliant client-side CSV parser supporting quoted commas,
 * escaped quotes, and auto-detected delimiters (comma, semicolon, or tab).
 */
function parseCsvText(csvText) {
  const text = String(csvText || '').replace(/^\uFEFF/, '').trim();
  if (!text) {
    throw new Error('CSV input is empty. Paste CSV rows or upload a .csv file.');
  }

  // Detect delimiter from first non-empty line outside quotes
  const firstLine = text.split(/\r?\n/)[0] || '';
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const tabCount = (firstLine.match(/\t/g) || []).length;
  let delimiter = ',';
  if (tabCount > commaCount && tabCount >= semiCount) delimiter = '\t';
  else if (semiCount > commaCount) delimiter = ';';

  const matrix = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        row.push(field);
        field = '';
      } else if (ch === '\r' && next === '\n') {
        row.push(field);
        matrix.push(row);
        row = [];
        field = '';
        i++;
      } else if (ch === '\n' || ch === '\r') {
        row.push(field);
        matrix.push(row);
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  row.push(field);
  if (row.some((c) => c.trim() !== '')) {
    matrix.push(row);
  }

  if (matrix.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }

  const rawHeaders = matrix[0].map((h, idx) => {
    const clean = String(h || '').trim();
    return clean || `Column_${idx + 1}`;
  });

  // Deduplicate header names if needed
  const seen = {};
  const headers = rawHeaders.map((h) => {
    if (!seen[h]) {
      seen[h] = 1;
      return h;
    }
    seen[h] += 1;
    return `${h}_${seen[h]}`;
  });

  const rows = [];
  for (let r = 1; r < matrix.length; r++) {
    const cells = matrix[r];
    if (!cells || cells.every((c) => String(c || '').trim() === '')) continue;
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = coerceCell(cells[idx] !== undefined ? cells[idx] : '');
    });
    rows.push(obj);
  }

  if (rows.length === 0) {
    throw new Error('No valid data rows found below the CSV header.');
  }

  return rows;
}

/**
 * Reliable client-side JSON parser supporting arrays of objects or wrapped { data/rows/items }
 */
function parseJsonText(jsonText) {
  const text = String(jsonText || '').trim();
  if (!text) {
    throw new Error('JSON input is empty. Paste a JSON array of objects or upload a .json file.');
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (err) {
    throw new Error(`Invalid JSON syntax: ${err.message}`);
  }

  let list = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object'
    ? parsed.data || parsed.rows || parsed.items || parsed.results || parsed.records
    : null;

  if (!Array.isArray(list) || list.length === 0) {
    throw new Error('JSON must be a non-empty array of objects (or contain a "data" / "rows" array).');
  }

  const validObjects = list.filter((item) => item && typeof item === 'object' && !Array.isArray(item));
  if (validObjects.length === 0) {
    throw new Error('JSON array elements must be key-value objects.');
  }

  const headerSet = new Set();
  validObjects.forEach((obj) => {
    Object.keys(obj).forEach((k) => headerSet.add(k));
  });
  const headers = Array.from(headerSet);

  return validObjects.map((obj) => {
    const normalized = {};
    headers.forEach((h) => {
      const val = obj[h];
      if (val && typeof val === 'object') {
        normalized[h] = JSON.stringify(val);
      } else {
        normalized[h] = coerceCell(val);
      }
    });
    return normalized;
  });
}

function parseAutoData(rawText) {
  const trimmed = String(rawText || '').trim();
  if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
    return parseJsonText(trimmed);
  }
  return parseCsvText(trimmed);
}

// ============================================================================
// SMART METRIC & NUMBER FORMATTING HELPERS
// ============================================================================

function formatMetricValue(val, columnName = '', compact = false) {
  const num = Number(val);
  if (!Number.isFinite(num)) return '0';

  const lower = String(columnName || '').toLowerCase();
  const isCurrency =
    lower.includes('usd') ||
    lower.includes('cost') ||
    lower.includes('revenue') ||
    lower.includes('sales') ||
    lower.includes('price') ||
    lower.includes('arr') ||
    lower.includes('mrr');
  const isPercent = lower.includes('pct') || lower.includes('rate') || lower.includes('percent');
  const isMs = lower.endsWith('_ms') || lower.includes('latency');

  let formatted;
  if (compact && Math.abs(num) >= 1_000_000) {
    formatted = `${(num / 1_000_000).toFixed(2)}M`;
  } else if (compact && Math.abs(num) >= 10_000) {
    formatted = `${(num / 1_000).toFixed(1)}K`;
  } else if (Number.isInteger(num)) {
    formatted = num.toLocaleString('en-US');
  } else {
    formatted = num.toLocaleString('en-US', {
      minimumFractionDigits: Math.abs(num) < 10 ? 2 : 1,
      maximumFractionDigits: 2
    });
  }

  if (isCurrency) return `$${formatted}`;
  if (isPercent) return `${formatted}%`;
  if (isMs) return `${formatted} ms`;
  return formatted;
}

function computeMedian(values) {
  if (!Array.isArray(values) || values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  return sorted[mid];
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Persisted Studio State
  const [datasetId, setDatasetId] = useState(() =>
    loadStorage(STORAGE_KEYS.DATASET_ID, 'ai-api-usage')
  );
  const [customDataset, setCustomDataset] = useState(() =>
    loadStorage(STORAGE_KEYS.CUSTOM_DATASET, null)
  );
  const [chartConfig, setChartConfig] = useState(() =>
    loadStorage(STORAGE_KEYS.CHART_CONFIG, {
      xAxis: 'Model',
      yAxis: 'Requests',
      aggMode: 'sum', // 'sum' | 'avg' | 'max'
      chartType: 'bar' // 'bar' | 'area' | 'horizontal' | 'donut'
    })
  );
  const [themeId, setThemeId] = useState(() =>
    loadStorage(STORAGE_KEYS.THEME, 'obsidian')
  );
  const [soundEnabled, setSoundEnabled] = useState(() =>
    loadStorage(STORAGE_KEYS.SOUND, true)
  );

  // Interactive Table & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'desc' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Import CSV/JSON Modal State
  const [importModalOpen, setImportModalOpen] = useState(false);
  const [importName, setImportName] = useState('Custom Dataset');
  const [importRawText, setImportRawText] = useState('');
  const [importError, setImportError] = useState('');
  const fileInputRef = useRef(null);

  // Export JSX / JSON Modal State
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [exportTab, setExportTab] = useState('jsx'); // 'jsx' | 'json'
  const [copiedCode, setCopiedCode] = useState(false);

  const svgContainerRef = useRef(null);

  // Persist Preferences to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.DATASET_ID, JSON.stringify(datasetId));
    } catch {}
  }, [datasetId]);

  useEffect(() => {
    try {
      if (customDataset) {
        window.localStorage.setItem(STORAGE_KEYS.CUSTOM_DATASET, JSON.stringify(customDataset));
      }
    } catch {}
  }, [customDataset]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.CHART_CONFIG, JSON.stringify(chartConfig));
    } catch {}
  }, [chartConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(themeId));
    } catch {}
  }, [themeId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.SOUND, JSON.stringify(soundEnabled));
    } catch {}
  }, [soundEnabled]);

  const theme = STUDIO_THEMES[themeId] || STUDIO_THEMES.obsidian;

  // Resolve Active Dataset Safely
  const activeDataset = useMemo(() => {
    if (datasetId === 'custom' && customDataset && Array.isArray(customDataset.rows) && customDataset.rows.length > 0) {
      return customDataset;
    }
    return BUILTIN_DATASETS.find((d) => d.id === datasetId) || BUILTIN_DATASETS[0];
  }, [datasetId, customDataset]);

  // Introspect All Columns & Numeric Columns Safely
  const { allColumns, numericColumns, categoricalColumns, filterColumn } = useMemo(() => {
    const rows = activeDataset.rows || [];
    if (rows.length === 0) {
      return { allColumns: [], numericColumns: [], categoricalColumns: [], filterColumn: null };
    }

    const cols = Object.keys(rows[0]);
    const numCols = [];
    const catCols = [];

    cols.forEach((col) => {
      let validNumCount = 0;
      let nonEmptyCount = 0;
      rows.forEach((r) => {
        const val = r[col];
        if (val !== '' && val !== null && val !== undefined) {
          nonEmptyCount += 1;
          if (!Number.isNaN(parseNumericValue(val))) {
            validNumCount += 1;
          }
        }
      });
      if (nonEmptyCount > 0 && validNumCount / nonEmptyCount >= 0.7) {
        numCols.push(col);
      } else {
        catCols.push(col);
      }
    });

    // Fallback: if all columns are numeric, allow numeric columns on Y-axis and first col on X-axis
    const effectiveNumCols = numCols.length > 0 ? numCols : cols;

    // Pick the best discrete column for Quick Category Filter Pills (2 to 10 unique values)
    let bestFilterCol = null;
    for (const c of catCols) {
      const uniq = new Set(rows.map((r) => String(r[c] ?? '').trim()).filter(Boolean));
      if (uniq.size >= 2 && uniq.size <= 10) {
        bestFilterCol = c;
        break;
      }
    }
    if (!bestFilterCol && catCols.length > 0) {
      bestFilterCol = catCols[0];
    }

    return {
      allColumns: cols,
      numericColumns: effectiveNumCols,
      categoricalColumns: catCols,
      filterColumn: bestFilterCol
    };
  }, [activeDataset]);

  // Keep X-Axis and Y-Axis valid whenever dataset changes
  useEffect(() => {
    if (allColumns.length === 0) return;
    setChartConfig((prev) => {
      const nextX = allColumns.includes(prev.xAxis)
        ? prev.xAxis
        : activeDataset.defaultX && allColumns.includes(activeDataset.defaultX)
        ? activeDataset.defaultX
        : categoricalColumns[0] || allColumns[0];

      const nextY = numericColumns.includes(prev.yAxis)
        ? prev.yAxis
        : activeDataset.defaultY && numericColumns.includes(activeDataset.defaultY)
        ? activeDataset.defaultY
        : numericColumns[0] || allColumns[0];

      if (nextX === prev.xAxis && nextY === prev.yAxis) return prev;
      return { ...prev, xAxis: nextX, yAxis: nextY };
    });
  }, [allColumns, numericColumns, categoricalColumns, activeDataset]);

  // Unique Category Pills for Quick Filtering
  const categoryOptions = useMemo(() => {
    if (!filterColumn) return [];
    const rows = activeDataset.rows || [];
    const counts = new Map();
    rows.forEach((r) => {
      const val = String(r[filterColumn] ?? '').trim();
      if (val) {
        counts.set(val, (counts.get(val) || 0) + 1);
      }
    });
    return Array.from(counts.entries())
      .slice(0, 10)
      .map(([value, count]) => ({ value, count }));
  }, [activeDataset, filterColumn]);

  // Filtered & Sorted Dataset Rows
  const filteredRows = useMemo(() => {
    const rows = activeDataset.rows || [];
    const q = searchQuery.trim().toLowerCase();

    const filtered = rows.filter((row) => {
      if (selectedCategory !== 'ALL' && filterColumn) {
        if (String(row[filterColumn] ?? '').trim() !== selectedCategory) {
          return false;
        }
      }
      if (!q) return true;
      return allColumns.some((col) =>
        String(row[col] ?? '')
          .toLowerCase()
          .includes(q)
      );
    });

    if (!sortConfig.key || !allColumns.includes(sortConfig.key)) {
      return filtered;
    }

    const { key, direction } = sortConfig;
    const mult = direction === 'asc' ? 1 : -1;

    return [...filtered].sort((a, b) => {
      const numA = parseNumericValue(a[key]);
      const numB = parseNumericValue(b[key]);
      if (!Number.isNaN(numA) && !Number.isNaN(numB)) {
        return (numA - numB) * mult;
      }
      return String(a[key] ?? '').localeCompare(String(b[key] ?? ''), undefined, {
        numeric: true,
        sensitivity: 'base'
      }) * mult;
    });
  }, [activeDataset, searchQuery, selectedCategory, filterColumn, allColumns, sortConfig]);

  // ============================================================================
  // AGGREGATED CHART DATA SERIES (WITH ZERO-DIVISION & NAN GUARDS)
  // ============================================================================

  const aggregatedSeries = useMemo(() => {
    const xCol = chartConfig.xAxis;
    const yCol = chartConfig.yAxis;
    const aggMode = chartConfig.aggMode;

    if (!xCol || !yCol || filteredRows.length === 0) return [];

    const groups = new Map();

    filteredRows.forEach((row) => {
      const rawLabel = String(row[xCol] ?? 'Unknown').trim() || 'Unknown';
      const numVal = parseNumericValue(row[yCol]);
      const safeVal = Number.isFinite(numVal) ? numVal : 0;

      if (!groups.has(rawLabel)) {
        groups.set(rawLabel, {
          label: rawLabel,
          sum: 0,
          count: 0,
          max: -Infinity
        });
      }
      const entry = groups.get(rawLabel);
      entry.sum += safeVal;
      entry.count += 1;
      if (safeVal > entry.max) entry.max = safeVal;
    });

    const items = Array.from(groups.values()).map((g, idx) => {
      const avg = g.count > 0 ? g.sum / g.count : 0;
      const maxVal = Number.isFinite(g.max) ? g.max : 0;
      const value =
        aggMode === 'avg' ? avg : aggMode === 'max' ? maxVal : g.sum;
      return {
        label: g.label,
        value: Number.isFinite(value) ? value : 0,
        count: g.count,
        color: theme.palette[idx % theme.palette.length]
      };
    });

    const totalSum = items.reduce((acc, item) => acc + Math.max(0, item.value), 0);

    return items.map((item) => ({
      ...item,
      sharePct: totalSum > 0 ? (Math.max(0, item.value) / totalSum) * 100 : 0
    }));
  }, [filteredRows, chartConfig, theme.palette]);

  // ============================================================================
  // AUTO-COMPUTED KPI SUMMARY STRIP METRICS
  // ============================================================================

  const kpiStats = useMemo(() => {
    const totalDatasetRows = (activeDataset.rows || []).length;
    const filteredCount = filteredRows.length;
    const pctRows =
      totalDatasetRows > 0 ? ((filteredCount / totalDatasetRows) * 100).toFixed(1) : '0.0';

    const yCol = chartConfig.yAxis;
    const rawValues = filteredRows
      .map((r) => parseNumericValue(r[yCol]))
      .filter((n) => Number.isFinite(n));

    const sum = rawValues.reduce((acc, v) => acc + v, 0);
    const avg = rawValues.length > 0 ? sum / rawValues.length : 0;
    const median = computeMedian(rawValues);

    let topGroup = null;
    if (aggregatedSeries.length > 0) {
      topGroup = aggregatedSeries.reduce(
        (best, cur) => (cur.value > best.value ? cur : best),
        aggregatedSeries[0]
      );
    }

    return {
      totalDatasetRows,
      filteredCount,
      pctRows,
      sum,
      avg,
      median,
      topGroup
    };
  }, [activeDataset, filteredRows, chartConfig.yAxis, aggregatedSeries]);

  // ============================================================================
  // HANDLERS: DATASET SWITCH, IMPORT CSV/JSON, DOWNLOAD SVG/CSV, EXPORT JSX
  // ============================================================================

  const handleSelectBuiltinDataset = (ds) => {
    setDatasetId(ds.id);
    setSelectedCategory('ALL');
    setSearchQuery('');
    setSortConfig({ key: null, direction: 'desc' });
    setHoveredIndex(null);
    setChartConfig((prev) => ({
      ...prev,
      xAxis: ds.defaultX,
      yAxis: ds.defaultY,
      aggMode: ds.defaultAgg || 'sum'
    }));
    audioFeedback.playClick(soundEnabled, 740);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const baseName = file.name.replace(/\.[^/.]+$/, '');
    setImportName(baseName || 'Uploaded Dataset');
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content = String(ev.target?.result || '');
      setImportRawText(content);
      setImportError('');
    };
    reader.onerror = () => {
      setImportError('Failed to read local file. Please try pasting the text directly.');
    };
    reader.readAsText(file);
  };

  const handleConfirmImport = () => {
    try {
      const parsedRows = parseAutoData(importRawText);
      const cols = Object.keys(parsedRows[0]);
      const numCol =
        cols.find((c) => parsedRows.some((r) => !Number.isNaN(parseNumericValue(r[c])))) ||
        cols[0];
      const catCol =
        cols.find((c) => parsedRows.some((r) => Number.isNaN(parseNumericValue(r[c])))) ||
        cols[0];

      const newCustom = {
        id: 'custom',
        name: importName.trim() || 'Imported Dataset',
        shortName: (importName.trim() || 'Imported').slice(0, 18),
        description: `Imported dataset (${parsedRows.length} rows • ${cols.length} columns)`,
        defaultX: catCol,
        defaultY: numCol,
        defaultAgg: 'sum',
        rows: parsedRows
      };

      setCustomDataset(newCustom);
      setDatasetId('custom');
      setSelectedCategory('ALL');
      setSearchQuery('');
      setSortConfig({ key: null, direction: 'desc' });
      setChartConfig((prev) => ({
        ...prev,
        xAxis: catCol,
        yAxis: numCol,
        aggMode: 'sum'
      }));
      setImportError('');
      setImportModalOpen(false);
      audioFeedback.playSuccessChime(soundEnabled);
    } catch (err) {
      setImportError(err.message || 'Unable to parse CSV/JSON input.');
    }
  };

  const handleDownloadSvg = () => {
    const svgEl = svgContainerRef.current?.querySelector('svg');
    if (!svgEl) return;

    const cloned = svgEl.cloneNode(true);
    cloned.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    cloned.setAttribute('style', `background-color: ${theme.svgBg}; font-family: system-ui, -apple-system, sans-serif;`);

    const serializer = new XMLSerializer();
    const svgString = '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(cloned);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `datalens-${activeDataset.id}-${chartConfig.chartType}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    audioFeedback.playSuccessChime(soundEnabled);
  };

  const handleDownloadCsv = () => {
    if (allColumns.length === 0 || filteredRows.length === 0) return;

    const escapeCsv = (val) => {
      const str = String(val ?? '');
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const lines = [
      allColumns.map(escapeCsv).join(','),
      ...filteredRows.map((row) => allColumns.map((c) => escapeCsv(row[c])).join(','))
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `datalens-${activeDataset.id}-filtered.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    audioFeedback.playSuccessChime(soundEnabled);
  };

  const handleToggleSort = (col) => {
    setSortConfig((prev) => {
      if (prev.key === col) {
        return { key: col, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key: col, direction: 'desc' };
    });
    audioFeedback.playClick(soundEnabled, 820);
  };

  // ============================================================================
  // EXPORT REACT + SVG CHART COMPONENT JSX & CLEAN JSON SUMMARY GENERATOR
  // ============================================================================

  const exportedReactJsx = useMemo(() => {
    const cleanSeries = aggregatedSeries.map((s) => ({
      label: s.label,
      value: Number(s.value.toFixed(2)),
      sharePct: Number(s.sharePct.toFixed(1)),
      color: s.color
    }));

    return `import React from 'react';

/**
 * Generated by DataLens Studio — Interactive CSV/JSON Analytics Lab
 * Dataset: ${activeDataset.name}
 * Metric: ${chartConfig.aggMode.toUpperCase()}(${chartConfig.yAxis}) grouped by ${chartConfig.xAxis}
 */
const CHART_DATA = ${JSON.stringify(cleanSeries, null, 2)};

export function AnalyticsChartCard() {
  const maxVal = Math.max(1, ...CHART_DATA.map((d) => d.value));

  return (
    <div className="w-full max-w-4xl rounded-2xl border border-slate-800 bg-[#0D1322] p-6 text-slate-100 shadow-xl tabular-nums">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold tracking-tight">${activeDataset.name}</h3>
          <p className="text-xs text-slate-400">
            ${chartConfig.aggMode.toUpperCase()} of ${chartConfig.yAxis} by ${chartConfig.xAxis}
          </p>
        </div>
        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
          {CHART_DATA.length} Segments
        </span>
      </div>

      <div className="space-y-3">
        {CHART_DATA.map((item) => {
          const widthPct = Math.max(3, (item.value / maxVal) * 100);
          return (
            <div key={item.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-200">{item.label}</span>
                <span className="font-mono text-cyan-300">
                  {item.value.toLocaleString()} ({item.sharePct}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  style={{ width: \`\${widthPct}%\`, backgroundColor: item.color }}
                  className="h-full rounded-full transition-all duration-500"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}`;
  }, [aggregatedSeries, activeDataset.name, chartConfig]);

  const exportedJsonSummary = useMemo(() => {
    return JSON.stringify(
      {
        studio: 'DataLens Studio',
        dataset: {
          id: activeDataset.id,
          name: activeDataset.name,
          totalRows: kpiStats.totalDatasetRows,
          filteredRows: kpiStats.filteredCount
        },
        configuration: {
          xAxis: chartConfig.xAxis,
          yAxis: chartConfig.yAxis,
          aggregation: chartConfig.aggMode,
          visualization: chartConfig.chartType
        },
        kpis: {
          totalSum: Number(kpiStats.sum.toFixed(2)),
          average: Number(kpiStats.avg.toFixed(2)),
          median: Number(kpiStats.median.toFixed(2)),
          topPerformer: kpiStats.topGroup
            ? {
                label: kpiStats.topGroup.label,
                value: Number(kpiStats.topGroup.value.toFixed(2)),
                sharePct: Number(kpiStats.topGroup.sharePct.toFixed(1))
              }
            : null
        },
        series: aggregatedSeries.map((s) => ({
          label: s.label,
          value: Number(s.value.toFixed(2)),
          records: s.count,
          sharePct: Number(s.sharePct.toFixed(1))
        }))
      },
      null,
      2
    );
  }, [activeDataset, kpiStats, chartConfig, aggregatedSeries]);

  const handleCopyCode = async () => {
    const content = exportTab === 'jsx' ? exportedReactJsx : exportedJsonSummary;
    try {
      await navigator.clipboard.writeText(content);
      setCopiedCode(true);
      audioFeedback.playSuccessChime(soundEnabled);
      setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = content;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopiedCode(true);
      audioFeedback.playSuccessChime(soundEnabled);
      setTimeout(() => setCopiedCode(false), 2200);
    }
  };

  // ============================================================================
  // CUSTOM HD INLINE SVG CHART RENDERERS (4 MODES + SAFE ZERO-DATA GUARDS)
  // ============================================================================

  const renderSvgChartStage = () => {
    const data = aggregatedSeries;
    const width = 880;
    const height = 350;

    if (!data || data.length === 0) {
      return (
        <div className="flex h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-600/40 p-6 text-center">
          <Database className="mb-2 h-8 w-8 opacity-40" />
          <p className="text-sm font-bold">No matching records to visualize</p>
          <p className="mt-1 text-xs opacity-65">
            Clear your search filter or select &ldquo;All Categories&rdquo; to restore chart telemetry.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
            }}
            className={`mt-3 rounded-xl border px-3.5 py-1.5 text-xs font-bold ${theme.activeBtn}`}
          >
            Reset Filters
          </button>
        </div>
      );
    }

    const rawMax = Math.max(...data.map((d) => d.value), 0);
    const safeMax = rawMax > 0 ? rawMax * 1.14 : 10;

    // ------------------------------------------------------------------------
    // CHART MODE 1: VERTICAL GRADIENT BAR CHART
    // ------------------------------------------------------------------------
    if (chartConfig.chartType === 'bar') {
      const padLeft = 72;
      const padRight = 28;
      const padTop = 34;
      const padBottom = 64;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;
      const stepW = plotW / Math.max(1, data.length);
      const barW = Math.min(54, Math.max(14, stepW * 0.62));
      const yTicks = [0, 0.25, 0.5, 0.75, 1];

      return (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none overflow-visible"
        >
          <defs>
            {data.map((item, idx) => (
              <linearGradient
                key={idx}
                id={`barGrad-${idx}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={item.color} stopOpacity="0.98" />
                <stop offset="100%" stopColor={item.color} stopOpacity="0.28" />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal Gridlines & Y-Axis Scale Ticks */}
          {yTicks.map((t, idx) => {
            const y = padTop + plotH - t * plotH;
            const tickVal = safeMax * t;
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={theme.svgGrid}
                  strokeWidth="1"
                  strokeDasharray={t === 0 ? undefined : '4 4'}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill={theme.svgText}
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {formatMetricValue(tickVal, chartConfig.yAxis, true)}
                </text>
              </g>
            );
          })}

          {/* Bars + Value Labels + X-Axis Labels */}
          {data.map((item, idx) => {
            const ratio = Math.max(0, Math.min(1, item.value / safeMax));
            const barH = Math.max(4, ratio * plotH);
            const x = padLeft + idx * stepW + (stepW - barW) / 2;
            const y = padTop + plotH - barH;
            const isHovered = hoveredIndex === idx;
            const shortLabel =
              item.label.length > 13 ? `${item.label.slice(0, 12)}…` : item.label;

            return (
              <g
                key={item.label}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer transition-opacity duration-200"
                opacity={hoveredIndex !== null && !isHovered ? 0.52 : 1}
              >
                {/* Hover Column Highlight */}
                {isHovered && (
                  <rect
                    x={padLeft + idx * stepW + 2}
                    y={padTop}
                    width={Math.max(4, stepW - 4)}
                    height={plotH}
                    rx="8"
                    fill={item.color}
                    fillOpacity="0.08"
                  />
                )}

                {/* Gradient Bar */}
                <rect
                  x={x}
                  y={y}
                  width={barW}
                  height={barH}
                  rx="6"
                  fill={`url(#barGrad-${idx})`}
                  stroke={item.color}
                  strokeWidth={isHovered ? '2' : '1'}
                />

                {/* Top Value Label */}
                <text
                  x={x + barW / 2}
                  y={y - 8}
                  textAnchor="middle"
                  fill={isHovered ? theme.svgTitle : theme.svgText}
                  fontSize="11"
                  fontWeight={isHovered ? '700' : '600'}
                  fontFamily="monospace"
                >
                  {formatMetricValue(item.value, chartConfig.yAxis, true)}
                </text>

                {/* X-Axis Category Label */}
                <text
                  x={x + barW / 2}
                  y={padTop + plotH + 22}
                  textAnchor="middle"
                  fill={isHovered ? theme.svgTitle : theme.svgText}
                  fontSize="11"
                  fontWeight={isHovered ? '700' : '500'}
                >
                  {shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // ------------------------------------------------------------------------
    // CHART MODE 2: SMOOTH TREND AREA & LINE CHART
    // ------------------------------------------------------------------------
    if (chartConfig.chartType === 'area') {
      const padLeft = 72;
      const padRight = 34;
      const padTop = 36;
      const padBottom = 64;
      const plotW = width - padLeft - padRight;
      const plotH = height - padTop - padBottom;
      const accent = theme.palette[0];
      const secondaryAccent = theme.palette[1];

      const points = data.map((item, idx) => {
        const x =
          data.length === 1
            ? padLeft + plotW / 2
            : padLeft + (idx / (data.length - 1)) * plotW;
        const ratio = Math.max(0, Math.min(1, item.value / safeMax));
        const y = padTop + plotH - ratio * plotH;
        return { ...item, x, y };
      });

      // Build smooth cubic Bezier path through data nodes
      let linePath = '';
      if (points.length === 1) {
        linePath = `M ${points[0].x - 30} ${points[0].y} L ${points[0].x + 30} ${points[0].y}`;
      } else {
        linePath = points.reduce((acc, pt, idx, arr) => {
          if (idx === 0) return `M ${pt.x} ${pt.y}`;
          const prev = arr[idx - 1];
          const cpX = (prev.x + pt.x) / 2;
          return `${acc} C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
        }, '');
      }

      const firstPt = points[0];
      const lastPt = points[points.length - 1];
      const areaPath =
        points.length === 1
          ? `M ${firstPt.x - 30} ${padTop + plotH} L ${firstPt.x - 30} ${firstPt.y} L ${firstPt.x + 30} ${firstPt.y} L ${firstPt.x + 30} ${padTop + plotH} Z`
          : `${linePath} L ${lastPt.x} ${padTop + plotH} L ${firstPt.x} ${padTop + plotH} Z`;

      const yTicks = [0, 0.25, 0.5, 0.75, 1];

      return (
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full select-none overflow-visible"
        >
          <defs>
            <linearGradient id="areaFillGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.38" />
              <stop offset="100%" stopColor={secondaryAccent} stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="lineStrokeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={accent} />
              <stop offset="100%" stopColor={secondaryAccent} />
            </linearGradient>
          </defs>

          {yTicks.map((t, idx) => {
            const y = padTop + plotH - t * plotH;
            const tickVal = safeMax * t;
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke={theme.svgGrid}
                  strokeWidth="1"
                  strokeDasharray={t === 0 ? undefined : '4 4'}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill={theme.svgText}
                  fontSize="11"
                  fontFamily="monospace"
                >
                  {formatMetricValue(tickVal, chartConfig.yAxis, true)}
                </text>
              </g>
            );
          })}

          {/* Gradient Area & Trend Line */}
          <path d={areaPath} fill="url(#areaFillGrad)" />
          <path
            d={linePath}
            fill="none"
            stroke="url(#lineStrokeGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Interactive Data Point Nodes */}
          {points.map((pt, idx) => {
            const isHovered = hoveredIndex === idx;
            const shortLabel =
              pt.label.length > 12 ? `${pt.label.slice(0, 11)}…` : pt.label;

            return (
              <g
                key={pt.label}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
              >
                {isHovered && (
                  <line
                    x1={pt.x}
                    y1={padTop}
                    x2={pt.x}
                    y2={padTop + plotH}
                    stroke={accent}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                )}

                {/* Invisible wide hit target for effortless hovering */}
                <rect
                  x={pt.x - 18}
                  y={padTop}
                  width="36"
                  height={plotH + 30}
                  fill="transparent"
                />

                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 7 : 4.5}
                  fill={theme.svgBg}
                  stroke={pt.color}
                  strokeWidth={isHovered ? '3.5' : '2.5'}
                />

                {(isHovered || points.length <= 10) && (
                  <text
                    x={pt.x}
                    y={pt.y - 12}
                    textAnchor="middle"
                    fill={isHovered ? theme.svgTitle : theme.svgText}
                    fontSize="11"
                    fontWeight={isHovered ? '700' : '600'}
                    fontFamily="monospace"
                  >
                    {formatMetricValue(pt.value, chartConfig.yAxis, true)}
                  </text>
                )}

                <text
                  x={pt.x}
                  y={padTop + plotH + 22}
                  textAnchor="middle"
                  fill={isHovered ? theme.svgTitle : theme.svgText}
                  fontSize="11"
                  fontWeight={isHovered ? '700' : '500'}
                >
                  {shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // ------------------------------------------------------------------------
    // CHART MODE 3: HORIZONTAL RANKED BREAKDOWN
    // ------------------------------------------------------------------------
    if (chartConfig.chartType === 'horizontal') {
      const sorted = [...data].sort((a, b) => b.value - a.value).slice(0, 10);
      const topMax = Math.max(...sorted.map((s) => s.value), 1);
      const dynamicH = Math.max(280, sorted.length * 36 + 34);
      const labelColW = 195;
      const rightLabelW = 145;
      const trackW = width - labelColW - rightLabelW - 24;

      return (
        <svg
          viewBox={`0 0 ${width} ${dynamicH}`}
          className="h-auto w-full select-none overflow-visible"
        >
          {sorted.map((item, idx) => {
            const y = 20 + idx * 35;
            const fillW = Math.max(8, (item.value / topMax) * trackW);
            const isHovered = hoveredIndex === idx;
            const shortLabel =
              item.label.length > 22 ? `${item.label.slice(0, 21)}…` : item.label;

            return (
              <g
                key={item.label}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer"
                opacity={hoveredIndex !== null && !isHovered ? 0.55 : 1}
              >
                {/* Rank Badge */}
                <rect
                  x="12"
                  y={y}
                  width="24"
                  height="22"
                  rx="6"
                  fill={item.color}
                  fillOpacity="0.2"
                />
                <text
                  x="24"
                  y={y + 15}
                  textAnchor="middle"
                  fill={item.color}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  #{idx + 1}
                </text>

                {/* Category Label */}
                <text
                  x="46"
                  y={y + 15}
                  fill={isHovered ? theme.svgTitle : theme.svgText}
                  fontSize="12"
                  fontWeight={isHovered ? '700' : '600'}
                >
                  {shortLabel}
                </text>

                {/* Background Progress Track */}
                <rect
                  x={labelColW}
                  y={y + 3}
                  width={trackW}
                  height="16"
                  rx="8"
                  fill={theme.svgGrid}
                />

                {/* Filled Progress Bar */}
                <rect
                  x={labelColW}
                  y={y + 3}
                  width={fillW}
                  height="16"
                  rx="8"
                  fill={item.color}
                />

                {/* Right Value & Share % */}
                <text
                  x={labelColW + trackW + 14}
                  y={y + 15}
                  fill={theme.svgTitle}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {formatMetricValue(item.value, chartConfig.yAxis, true)} (
                  {item.sharePct.toFixed(1)}%)
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    // ------------------------------------------------------------------------
    // CHART MODE 4: INTERACTIVE DONUT DISTRIBUTION
    // ------------------------------------------------------------------------
    const cx = 255;
    const cy = 175;
    const outerR = 122;
    const innerR = 76;
    const totalVal = data.reduce((acc, d) => acc + Math.max(0, d.value), 0) || 1;

    let currentAngle = -Math.PI / 2;
    const slices = data.slice(0, 10).map((item, idx) => {
      const fraction = Math.max(0, item.value) / totalVal;
      const sweep = fraction * Math.PI * 2;
      const startAngle = currentAngle;
      const endAngle = currentAngle + sweep;
      currentAngle = endAngle;

      const isHovered = hoveredIndex === idx;
      const rOut = isHovered ? outerR + 8 : outerR;
      const rIn = innerR;

      // Guard full 360-degree single-slice arc
      const safeSweep = Math.min(sweep, Math.PI * 1.999);
      const endA = startAngle + safeSweep;
      const largeArc = safeSweep > Math.PI ? 1 : 0;

      const x1Out = cx + rOut * Math.cos(startAngle);
      const y1Out = cy + rOut * Math.sin(startAngle);
      const x2Out = cx + rOut * Math.cos(endA);
      const y2Out = cy + rOut * Math.sin(endA);

      const x2In = cx + rIn * Math.cos(endA);
      const y2In = cy + rIn * Math.sin(endA);
      const x1In = cx + rIn * Math.cos(startAngle);
      const y1In = cy + rIn * Math.sin(startAngle);

      const pathData = [
        `M ${x1Out} ${y1Out}`,
        `A ${rOut} ${rOut} 0 ${largeArc} 1 ${x2Out} ${y2Out}`,
        `L ${x2In} ${y2In}`,
        `A ${rIn} ${rIn} 0 ${largeArc} 0 ${x1In} ${y1In}`,
        'Z'
      ].join(' ');

      return { ...item, idx, pathData, isHovered };
    });

    const focusedSlice =
      hoveredIndex !== null && slices[hoveredIndex] ? slices[hoveredIndex] : null;

    return (
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full select-none overflow-visible"
      >
        {/* Donut Slices */}
        {slices.map((sl) => (
          <path
            key={sl.label}
            d={sl.pathData}
            fill={sl.color}
            stroke={theme.svgBg}
            strokeWidth="2.5"
            onMouseEnter={() => setHoveredIndex(sl.idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="cursor-pointer transition-all duration-200"
            opacity={hoveredIndex !== null && !sl.isHovered ? 0.55 : 1}
          />
        ))}

        {/* Center Donut Readout */}
        <text
          x={cx}
          y={cy - 10}
          textAnchor="middle"
          fill={theme.svgText}
          fontSize="11"
          fontWeight="600"
        >
          {focusedSlice
            ? focusedSlice.label.slice(0, 18)
            : `${chartConfig.aggMode.toUpperCase()} TOTAL`}
        </text>
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          fill={theme.svgTitle}
          fontSize="18"
          fontWeight="800"
          fontFamily="monospace"
        >
          {formatMetricValue(
            focusedSlice ? focusedSlice.value : totalVal,
            chartConfig.yAxis,
            true
          )}
        </text>
        {focusedSlice && (
          <text
            x={cx}
            y={cy + 32}
            textAnchor="middle"
            fill={focusedSlice.color}
            fontSize="11"
            fontWeight="700"
            fontFamily="monospace"
          >
            {focusedSlice.sharePct.toFixed(1)}% share
          </text>
        )}

        {/* Right Interactive Color Legend */}
        {slices.map((sl, i) => {
          const ly = 26 + i * 30;
          const shortLabel =
            sl.label.length > 22 ? `${sl.label.slice(0, 21)}…` : sl.label;

          return (
            <g
              key={sl.label}
              onMouseEnter={() => setHoveredIndex(sl.idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="cursor-pointer"
              opacity={hoveredIndex !== null && !sl.isHovered ? 0.55 : 1}
            >
              <rect
                x="445"
                y={ly - 11}
                width="415"
                height="24"
                rx="6"
                fill={sl.isHovered ? sl.color : 'transparent'}
                fillOpacity={sl.isHovered ? '0.14' : '0'}
              />
              <circle cx="460" cy={ly + 1} r="5.5" fill={sl.color} />
              <text
                x="475"
                y={ly + 5}
                fill={sl.isHovered ? theme.svgTitle : theme.svgText}
                fontSize="12"
                fontWeight={sl.isHovered ? '700' : '500'}
              >
                {shortLabel}
              </text>
              <text
                x="848"
                y={ly + 5}
                textAnchor="end"
                fill={theme.svgTitle}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                {formatMetricValue(sl.value, chartConfig.yAxis, true)} ({sl.sharePct.toFixed(1)}%)
              </text>
            </g>
          );
        })}
      </svg>
    );
  };

  // ============================================================================
  // RENDER STUDIO INTERFACE
  // ============================================================================

  return (
    <div
      className={`min-h-screen w-full overflow-x-hidden tabular-nums transition-colors duration-200 ${theme.shellBg}`}
    >
      {/* ==================================================================== */}
      {/* 1. TOP STUDIO HEADER                                                 */}
      {/* ==================================================================== */}
      <header
        className={`sticky top-0 z-30 border-b px-3 py-2.5 backdrop-blur-md lg:px-6 ${theme.headerBg}`}
      >
        <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-3">
          {/* Custom SVG Bar-Lens Logo + Title & Badge */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-0.5 shadow-md">
              <div
                className={`flex h-full w-full items-center justify-center rounded-[10px] ${
                  theme.isLight ? 'bg-white' : 'bg-[#080C16]'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect x="4" y="12" width="3" height="7" rx="1.2" fill="#22D3EE" />
                  <rect x="9.5" y="7" width="3" height="12" rx="1.2" fill="#3B82F6" />
                  <rect x="15" y="9" width="3" height="10" rx="1.2" fill="#818CF8" />
                  <circle
                    cx="15.5"
                    cy="8.5"
                    r="4.2"
                    stroke="#22D3EE"
                    strokeWidth="1.6"
                  />
                  <line
                    x1="18.6"
                    y1="11.6"
                    x2="21"
                    y2="14"
                    stroke="#22D3EE"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <h1 className="text-sm font-extrabold tracking-tight sm:text-base">
                DataLens Studio
              </h1>
              <span
                className={`hidden items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${theme.badgeBg}`}
              >
                <Sparkles className="h-3 w-3" />
                CSV/JSON Analytics & Chart Lab
              </span>
            </div>
          </div>

          {/* 3 Built-In Realistic Datasets + Custom Dataset Pill + Import CSV/JSON */}
          <div className="flex flex-wrap items-center gap-1.5">
            {BUILTIN_DATASETS.map((ds) => {
              const isSelected = datasetId === ds.id;
              return (
                <button
                  key={ds.id}
                  onClick={() => handleSelectBuiltinDataset(ds)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                    isSelected ? theme.activeBtn : theme.mutedBtn
                  }`}
                >
                  <span className="hidden 2xl:inline">{ds.name}</span>
                  <span className="2xl:hidden">{ds.shortName}</span>
                </button>
              );
            })}

            {customDataset && (
              <button
                onClick={() => {
                  setDatasetId('custom');
                  setSelectedCategory('ALL');
                  audioFeedback.playClick(soundEnabled, 780);
                }}
                className={`flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  datasetId === 'custom' ? theme.activeBtn : theme.mutedBtn
                }`}
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>{customDataset.shortName}</span>
              </button>
            )}

            <button
              onClick={() => {
                setImportError('');
                setImportModalOpen(true);
                audioFeedback.playClick(soundEnabled, 840);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400 transition hover:bg-emerald-500/25"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>+ Import CSV / JSON</span>
            </button>
          </div>

          {/* Right Controls: 3 Studio Themes, Sound Toggle, Export Chart & Table JSX */}
          <div className="flex items-center gap-2">
            {/* 3 Studio Themes Switcher */}
            <div
              className={`hidden md:flex items-center rounded-xl border p-0.5 ${theme.subCardBg}`}
            >
              {Object.values(STUDIO_THEMES).map((th) => {
                const active = themeId === th.id;
                return (
                  <button
                    key={th.id}
                    onClick={() => {
                      setThemeId(th.id);
                      audioFeedback.playClick(soundEnabled, 660);
                    }}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      active
                        ? theme.activeBtn
                        : theme.isLight
                        ? 'text-slate-600 hover:text-slate-900'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="hidden xl:inline">{th.label}</span>
                    <span className="xl:hidden">{th.shortLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Sound Effects Toggle */}
            <button
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) audioFeedback.playClick(true, 880);
              }}
              title={soundEnabled ? 'Sound Feedback: ON' : 'Sound Feedback: OFF'}
              className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${theme.mutedBtn}`}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <VolumeX className="h-4 w-4 opacity-50" />
              )}
              <span className="hidden sm:inline">{soundEnabled ? 'Sound' : 'Muted'}</span>
            </button>

            {/* Primary Export Chart & Table JSX Button */}
            <button
              onClick={() => {
                setCopiedCode(false);
                setExportModalOpen(true);
                audioFeedback.playSuccessChime(soundEnabled);
              }}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white shadow-md transition hover:opacity-95"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Export Chart &amp; Table JSX</span>
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MAIN ANALYTICS WORKSPACE                                             */}
      {/* ==================================================================== */}
      <main className="mx-auto max-w-[1480px] space-y-5 px-3 py-5 lg:px-6">
        {/* Dataset Title & Quick Meta Banner */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-cyan-400" />
              <h2 className="text-base font-extrabold tracking-tight sm:text-lg">
                {activeDataset.name}
              </h2>
            </div>
            <p className="mt-0.5 text-xs opacity-70">{activeDataset.description}</p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold opacity-75">
            <span>{allColumns.length} Columns</span>
            <span>•</span>
            <span>{numericColumns.length} Numeric Metrics</span>
          </div>
        </div>

        {/* ================================================================== */}
        {/* 2. AUTO-COMPUTED KPI SUMMARY STRIP                                 */}
        {/* ================================================================== */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {/* KPI 1: Total Filtered Rows */}
          <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
            <div className="flex items-center justify-between text-xs font-semibold opacity-70">
              <span>Total Filtered Rows</span>
              <Table className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-mono text-2xl font-extrabold">
                {kpiStats.filteredCount.toLocaleString()}
              </span>
              <span className="text-xs font-semibold opacity-65">
                / {kpiStats.totalDatasetRows.toLocaleString()} ({kpiStats.pctRows}%)
              </span>
            </div>
            <p className="mt-1 text-[11px] opacity-60">
              Active records matching current filters
            </p>
          </div>

          {/* KPI 2: Selected Metric Total (Sum) */}
          <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
            <div className="flex items-center justify-between text-xs font-semibold opacity-70">
              <span className="truncate">Total {chartConfig.yAxis} (Sum)</span>
              <BarChart3 className="h-4 w-4 text-blue-400" />
            </div>
            <div className="mt-2 font-mono text-2xl font-extrabold">
              {formatMetricValue(kpiStats.sum, chartConfig.yAxis, false)}
            </div>
            <p className="mt-1 text-[11px] opacity-60">
              Cumulative sum across {kpiStats.filteredCount} filtered rows
            </p>
          </div>

          {/* KPI 3: Selected Metric Average & Median */}
          <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
            <div className="flex items-center justify-between text-xs font-semibold opacity-70">
              <span className="truncate">{chartConfig.yAxis} Mean &amp; Median</span>
              <LineChart className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2 font-mono">
              <span className="text-2xl font-extrabold">
                {formatMetricValue(kpiStats.avg, chartConfig.yAxis, true)}
              </span>
              <span className="text-xs font-semibold opacity-70">
                med: {formatMetricValue(kpiStats.median, chartConfig.yAxis, true)}
              </span>
            </div>
            <p className="mt-1 text-[11px] opacity-60">
              Arithmetic average &amp; 50th percentile
            </p>
          </div>

          {/* KPI 4: Peak Category / Top Performer Badge */}
          <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
            <div className="flex items-center justify-between text-xs font-semibold opacity-70">
              <span>Top Performer ({chartConfig.xAxis})</span>
              <Sparkles className="h-4 w-4 text-amber-400" />
            </div>
            {kpiStats.topGroup ? (
              <>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="truncate text-lg font-extrabold">
                    {kpiStats.topGroup.label}
                  </span>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[11px] font-bold ${theme.badgeBg}`}
                  >
                    {kpiStats.topGroup.sharePct.toFixed(1)}%
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs font-semibold opacity-75">
                  {formatMetricValue(kpiStats.topGroup.value, chartConfig.yAxis, false)} (
                  {chartConfig.aggMode})
                </p>
              </>
            ) : (
              <div className="mt-2 text-sm font-bold opacity-50">No active data</div>
            )}
          </div>
        </section>

        {/* ================================================================== */}
        {/* 3. INTERACTIVE VISUAL CHART STAGE (CUSTOM HD SVG)                  */}
        {/* ================================================================== */}
        <section className={`rounded-2xl border p-4 sm:p-5 ${theme.cardBg}`}>
          {/* Dynamic Axis & Chart Configurator Bar */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-500/20 pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* X-Axis / Group-By Dropdown */}
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-bold opacity-75">X-Axis:</label>
                <select
                  value={chartConfig.xAxis}
                  onChange={(e) => {
                    setChartConfig((prev) => ({ ...prev, xAxis: e.target.value }));
                    audioFeedback.playClick(soundEnabled, 700);
                  }}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold outline-none ${theme.inputBg}`}
                >
                  {allColumns.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))}
                </select>
              </div>

              {/* Y-Axis / Value Metric Dropdown */}
              <div className="flex items-center gap-1.5">
                <label className="text-xs font-bold opacity-75">Y-Axis:</label>
                <select
                  value={chartConfig.yAxis}
                  onChange={(e) => {
                    setChartConfig((prev) => ({ ...prev, yAxis: e.target.value }));
                    audioFeedback.playClick(soundEnabled, 750);
                  }}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold outline-none ${theme.inputBg}`}
                >
                  {numericColumns.map((col) => (
                    <option key={col} value={col}>
                      {col}
                    </option>
                  ))}
                </select>
              </div>

              {/* Aggregation Mode Pill (Sum, Average, Max) */}
              <div
                className={`flex items-center rounded-xl border p-0.5 ${theme.subCardBg}`}
              >
                {[
                  { id: 'sum', label: 'Sum' },
                  { id: 'avg', label: 'Average' },
                  { id: 'max', label: 'Max' }
                ].map((agg) => {
                  const active = chartConfig.aggMode === agg.id;
                  return (
                    <button
                      key={agg.id}
                      onClick={() => {
                        setChartConfig((prev) => ({ ...prev, aggMode: agg.id }));
                        audioFeedback.playClick(soundEnabled, 790);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                        active ? theme.activeBtn : 'opacity-75 hover:opacity-100'
                      }`}
                    >
                      {agg.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4 Switchable Custom SVG Chart Types + Download Chart SVG */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CHART_TYPES.map(({ id, label, shortLabel, Icon }) => {
                const active = chartConfig.chartType === id;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      setChartConfig((prev) => ({ ...prev, chartType: id }));
                      setHoveredIndex(null);
                      audioFeedback.playClick(soundEnabled, 850);
                    }}
                    title={label}
                    className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                      active ? theme.activeBtn : theme.mutedBtn
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span className="hidden xl:inline">{label}</span>
                    <span className="xl:hidden">{shortLabel}</span>
                  </button>
                );
              })}

              <button
                onClick={handleDownloadSvg}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${theme.mutedBtn}`}
              >
                <Download className="h-3.5 w-3.5 text-cyan-400" />
                <span>Download Chart SVG</span>
              </button>
            </div>
          </div>

          {/* Interactive Hover Readout Bar */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="font-semibold opacity-75">
              Showing{' '}
              <span className="font-bold opacity-100">
                {chartConfig.aggMode === 'sum'
                  ? 'Total Sum'
                  : chartConfig.aggMode === 'avg'
                  ? 'Average'
                  : 'Peak Max'}
              </span>{' '}
              of <span className="font-mono font-bold text-cyan-400">{chartConfig.yAxis}</span>{' '}
              grouped by <span className="font-mono font-bold">{chartConfig.xAxis}</span>
            </div>

            {hoveredIndex !== null && aggregatedSeries[hoveredIndex] ? (
              <div
                className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-bold ${theme.badgeBg}`}
              >
                <span
                  style={{ backgroundColor: aggregatedSeries[hoveredIndex].color }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span>{aggregatedSeries[hoveredIndex].label}:</span>
                <span>
                  {formatMetricValue(
                    aggregatedSeries[hoveredIndex].value,
                    chartConfig.yAxis,
                    false
                  )}
                </span>
                <span className="opacity-75">
                  ({aggregatedSeries[hoveredIndex].sharePct.toFixed(1)}%)
                </span>
              </div>
            ) : (
              <span className="text-[11px] opacity-60">
                Hover any chart segment to inspect exact values &amp; share
              </span>
            )}
          </div>

          {/* HD SVG Visualization Stage */}
          <div
            ref={svgContainerRef}
            className={`rounded-xl border p-2 sm:p-4 ${theme.subCardBg}`}
          >
            {renderSvgChartStage()}
          </div>
        </section>

        {/* ================================================================== */}
        {/* 4. INTERACTIVE DATA EXPLORER GRID (SEARCH, FILTER & SORT)          */}
        {/* ================================================================== */}
        <section className={`rounded-2xl border p-4 sm:p-5 ${theme.cardBg}`}>
          {/* Search Input, Category Filter Pills & Download Filtered CSV */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              {/* Live Search Input Across All Columns */}
              <div className="relative min-w-[230px] flex-1 sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search across all columns..."
                  className={`w-full rounded-xl border py-1.5 pl-9 pr-3 text-xs font-medium outline-none transition focus:border-cyan-400 ${theme.inputBg}`}
                />
              </div>

              {/* Quick Category Filter Pills */}
              {filterColumn && categoryOptions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="flex items-center gap-1 text-xs font-bold opacity-65">
                    <Filter className="h-3.5 w-3.5" />
                    <span>{filterColumn}:</span>
                  </span>

                  <button
                    onClick={() => {
                      setSelectedCategory('ALL');
                      audioFeedback.playClick(soundEnabled, 660);
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition ${
                      selectedCategory === 'ALL' ? theme.activeBtn : theme.mutedBtn
                    }`}
                  >
                    All ({activeDataset.rows.length})
                  </button>

                  {categoryOptions.map((cat) => {
                    const active = selectedCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        onClick={() => {
                          setSelectedCategory(active ? 'ALL' : cat.value);
                          audioFeedback.playClick(soundEnabled, 720);
                        }}
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold transition ${
                          active ? theme.activeBtn : theme.mutedBtn
                        }`}
                      >
                        {cat.value} ({cat.count})
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Reset Filters + Download Filtered CSV */}
            <div className="flex items-center gap-2">
              {(searchQuery || selectedCategory !== 'ALL' || sortConfig.key) && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('ALL');
                    setSortConfig({ key: null, direction: 'desc' });
                    audioFeedback.playClick(soundEnabled, 620);
                  }}
                  className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold ${theme.mutedBtn}`}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              )}

              <button
                onClick={handleDownloadCsv}
                className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${theme.mutedBtn}`}
              >
                <Download className="h-3.5 w-3.5 text-emerald-400" />
                <span>Download Filtered CSV</span>
              </button>
            </div>
          </div>

          {/* Sortable Tabular-Nums Data Grid */}
          <div className="overflow-x-auto rounded-xl border border-slate-500/20">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className={`border-b ${theme.tableHeaderBg}`}>
                  {allColumns.map((col) => {
                    const isNumeric = numericColumns.includes(col);
                    const isSorted = sortConfig.key === col;
                    return (
                      <th
                        key={col}
                        onClick={() => handleToggleSort(col)}
                        className={`cursor-pointer select-none whitespace-nowrap px-3.5 py-3 font-extrabold tracking-wide transition hover:opacity-80 ${
                          isNumeric ? 'text-right' : 'text-left'
                        }`}
                      >
                        <div
                          className={`inline-flex items-center gap-1.5 ${
                            isNumeric ? 'justify-end' : 'justify-start'
                          }`}
                        >
                          <span>{col}</span>
                          <ArrowUpDown
                            className={`h-3.5 w-3.5 ${
                              isSorted ? 'text-cyan-400' : 'opacity-40'
                            }`}
                          />
                          {isSorted && (
                            <span className="font-mono text-[10px] text-cyan-400">
                              {sortConfig.direction === 'asc' ? 'ASC' : 'DESC'}
                            </span>
                          )}
                        </div>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={Math.max(1, allColumns.length)}
                      className="px-4 py-8 text-center text-xs opacity-65"
                    >
                      No rows match your current filter query.
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={`border-b transition-colors last:border-b-0 ${theme.tableRowHover}`}
                    >
                      {allColumns.map((col) => {
                        const rawVal = row[col];
                        const isNumeric = numericColumns.includes(col);
                        const isCategoryBadge = col === filterColumn;
                        const badgeColor =
                          theme.palette[
                            Math.abs(
                              String(rawVal || '')
                                .split('')
                                .reduce((a, c) => a + c.charCodeAt(0), 0)
                            ) % theme.palette.length
                          ];

                        return (
                          <td
                            key={col}
                            className={`whitespace-nowrap px-3.5 py-2.5 ${
                              isNumeric ? 'text-right font-mono font-semibold' : 'text-left'
                            }`}
                          >
                            {isNumeric ? (
                              formatMetricValue(parseNumericValue(rawVal), col, false)
                            ) : isCategoryBadge ? (
                              <span
                                style={{
                                  borderColor: `${badgeColor}55`,
                                  backgroundColor: `${badgeColor}18`,
                                  color: badgeColor
                                }}
                                className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
                              >
                                {String(rawVal ?? '')}
                              </span>
                            ) : (
                              <span className="font-semibold">{String(rawVal ?? '')}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* ==================================================================== */}
      {/* 5. "+ IMPORT CSV / JSON" MODAL                                       */}
      {/* ==================================================================== */}
      {importModalOpen && (
        <div
          onClick={() => setImportModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${theme.cardBg}`}
          >
            <div className="flex items-center justify-between border-b border-slate-500/20 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
                  <Upload className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold">Import CSV or JSON Dataset</h3>
                  <p className="text-xs opacity-65">
                    Upload a local .csv / .json file or paste raw tabular data directly
                  </p>
                </div>
              </div>

              <button
                onClick={() => setImportModalOpen(false)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${theme.mutedBtn}`}
              >
                Close
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-5">
              {/* Dataset Title & Local File Picker */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-bold opacity-75">
                    Dataset Label
                  </label>
                  <input
                    type="text"
                    value={importName}
                    onChange={(e) => setImportName(e.target.value)}
                    placeholder="e.g., Q4 Cloud Infrastructure Spend"
                    className={`w-full rounded-xl border px-3 py-2 text-xs font-semibold outline-none focus:border-cyan-400 ${theme.inputBg}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold opacity-75">
                    Upload Local File (.csv / .json)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".csv,.json,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${theme.mutedBtn}`}
                  >
                    <FileSpreadsheet className="h-4 w-4 text-emerald-400" />
                    <span>Choose .CSV or .JSON File</span>
                  </button>
                </div>
              </div>

              {/* Quick Sample Fillers */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold opacity-65">Quick Sample:</span>
                <button
                  onClick={() => {
                    setImportName('Cloud GPU Cluster Telemetry');
                    setImportRawText(
                      `Cluster,Region,GPUs_Active,Utilization_Pct,Hourly_Cost_USD\nUS-East-H100,North America,256,94.2,768.00\nEU-Central-H100,Europe,192,88.6,576.00\nAP-Tokyo-A100,Asia-Pacific,128,91.5,281.60\nUS-West-B200,North America,384,96.8,1536.00\nEU-North-A100,Europe,96,82.4,211.20`
                    );
                    setImportError('');
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${theme.mutedBtn}`}
                >
                  Load Sample CSV
                </button>
                <button
                  onClick={() => {
                    setImportName('Fintech Payment Corridors');
                    setImportRawText(
                      JSON.stringify(
                        [
                          { Corridor: 'US → EU', Volume_USD: 4820000, Tx_Count: 18400, Avg_Fee_Pct: 0.42 },
                          { Corridor: 'US → India', Volume_USD: 3910000, Tx_Count: 42100, Avg_Fee_Pct: 0.35 },
                          { Corridor: 'UK → Singapore', Volume_USD: 2650000, Tx_Count: 11200, Avg_Fee_Pct: 0.48 },
                          { Corridor: 'EU → Brazil', Volume_USD: 1740000, Tx_Count: 9800, Avg_Fee_Pct: 0.65 }
                        ],
                        null,
                        2
                      )
                    );
                    setImportError('');
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${theme.mutedBtn}`}
                >
                  Load Sample JSON
                </button>
              </div>

              {/* Raw CSV / JSON Textarea */}
              <div>
                <label className="mb-1 block text-xs font-bold opacity-75">
                  Paste Raw CSV or JSON Data
                </label>
                <textarea
                  rows={8}
                  value={importRawText}
                  onChange={(e) => {
                    setImportRawText(e.target.value);
                    if (importError) setImportError('');
                  }}
                  placeholder={`Model,Provider,Requests,Cost_USD\nGemini 2.5 Flash,Google,482000,144.60\nClaude 3.7 Sonnet,Anthropic,238000,892.50`}
                  className={`w-full rounded-xl border p-3 font-mono text-xs leading-relaxed outline-none focus:border-cyan-400 ${theme.inputBg}`}
                />
              </div>

              {importError && (
                <div className="rounded-xl border border-rose-500/40 bg-rose-500/15 px-3.5 py-2.5 text-xs font-semibold text-rose-400">
                  {importError}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-500/20 px-5 py-3.5">
              <button
                onClick={() => setImportModalOpen(false)}
                className={`rounded-xl border px-4 py-2 text-xs font-bold ${theme.mutedBtn}`}
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmImport}
                className="rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-md transition hover:opacity-95"
              >
                Parse &amp; Visualize Dataset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 6. "EXPORT CHART & TABLE JSX" MODAL                                  */}
      {/* ==================================================================== */}
      {exportModalOpen && (
        <div
          onClick={() => setExportModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border shadow-2xl ${theme.cardBg}`}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-500/20 px-5 py-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setExportTab('jsx');
                    setCopiedCode(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    exportTab === 'jsx' ? theme.activeBtn : theme.mutedBtn
                  }`}
                >
                  React + SVG Chart Component JSX
                </button>
                <button
                  onClick={() => {
                    setExportTab('json');
                    setCopiedCode(false);
                  }}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    exportTab === 'json' ? theme.activeBtn : theme.mutedBtn
                  }`}
                >
                  Clean JSON Summary
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold text-white transition ${
                    copiedCode ? 'bg-emerald-600' : 'bg-cyan-600 hover:bg-cyan-500'
                  }`}
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setExportModalOpen(false)}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold ${theme.mutedBtn}`}
                >
                  Close
                </button>
              </div>
            </div>

            {/* Code Output Body */}
            <div className="flex-1 overflow-auto p-5">
              <pre
                className={`overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed ${
                  theme.isLight
                    ? 'border-slate-200 bg-slate-950 text-slate-100'
                    : 'border-slate-800 bg-[#05080F] text-slate-200'
                }`}
              >
                <code>{exportTab === 'jsx' ? exportedReactJsx : exportedJsonSummary}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}