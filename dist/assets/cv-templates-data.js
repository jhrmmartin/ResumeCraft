// cv-templates-data.js — 6 Curriculum Vitae Templates Metadata, Theme Colors, JPEG Portrait Presets & Phone QR Sync

export const CV_TEMPLATES_META = [
  {
    id: 'cv-navy-gold',
    name: 'CV 1: Executive Navy & Gold',
    tagline: 'Dark navy sidebar, circular photo, gold skill bars & serif heading.',
    atsNote: 'Executive CV · Photo & Color Customizer',
    defaultPrimary: '#122338',
    defaultAccent: '#c99e5a',
    defaultBg: '#f9f8f6'
  },
  {
    id: 'cv-modern-tech',
    name: 'CV 2: Modern Tech Banner',
    tagline: 'Full-width obsidian header banner, 2-column body & 5-circle skill meter.',
    atsNote: 'Modern Tech CV · Circular Photo & 5-Dot Skills',
    defaultPrimary: '#0b0e14',
    defaultAccent: '#111827',
    defaultBg: '#ffffff'
  },
  {
    id: 'cv-classic-teal',
    name: 'CV 3: Classic Teal Sidebar',
    tagline: 'Deep teal column, cyan skill bars, centered header box & clean dates.',
    atsNote: 'Classic Sidebar CV · Progress Bars & Clean Grid',
    defaultPrimary: '#00557a',
    defaultAccent: '#5bc0eb',
    defaultBg: '#ffffff'
  },
  {
    id: 'cv-minimal-blush',
    name: 'CV 4: Minimal Blush Editorial',
    tagline: 'Soft blush-sand sidebar, rectangular editorial photo & tracked display type.',
    atsNote: 'Editorial CV · Warm Minimalist Layout',
    defaultPrimary: '#eee4e1',
    defaultAccent: '#7a5c53',
    defaultBg: '#ffffff'
  },
  {
    id: 'cv-centered-timeline',
    name: 'CV 5: Centered Timeline Studio',
    tagline: 'Cool-gray centered portrait banner paired with vertical timeline nodes.',
    atsNote: 'Creative Studio CV · Timeline Experience Track',
    defaultPrimary: '#eff1f3',
    defaultAccent: '#1e1f22',
    defaultBg: '#ffffff'
  },
  {
    id: 'cv-arch-lavender',
    name: 'CV 6: Arch Lavender Creative',
    tagline: 'Pill-arch rounded-top sidebar, plum typography & bordered summary band.',
    atsNote: 'Creative Arch CV · Soft Pastel Sidebar',
    defaultPrimary: '#c5c6d8',
    defaultAccent: '#7b4b7a',
    defaultBg: '#ffffff'
  }
];

export const CV_TEMPLATE_IDS = new Set(CV_TEMPLATES_META.map(t => t.id));

export function isCvTemplate(templateId) {
  return CV_TEMPLATE_IDS.has(templateId);
}

export function getCvMeta(templateId) {
  return CV_TEMPLATES_META.find(t => t.id === templateId) || CV_TEMPLATES_META[0];
}

export function getContrastInk(hex) {
  const clean = String(hex || '').replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '#ffffff';
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.58 ? '#1a1d24' : '#ffffff';
}

export function getCvThemeColors(resume) {
  const meta = getCvMeta(resume?.templateId);
  const theme = resume?.theme || {};
  const primary = theme.cvPrimaryColor || meta.defaultPrimary;
  const accent = theme.cvAccentColor || (theme.accentColor && theme.accentColor !== '#1c3d33' ? theme.accentColor : meta.defaultAccent);
  const bg = theme.cvBgColor || meta.defaultBg;
  return {
    primary,
    accent,
    bg,
    primaryInk: getContrastInk(primary),
    accentInk: getContrastInk(accent),
    text: '#1f2937'
  };
}

export const CV_PALETTE_PRESETS = [
  { name: 'Navy & Gold', primary: '#122338', accent: '#c99e5a', bg: '#f9f8f6' },
  { name: 'Obsidian Tech', primary: '#0b0e14', accent: '#2563eb', bg: '#ffffff' },
  { name: 'Oceanic Teal', primary: '#00557a', accent: '#5bc0eb', bg: '#ffffff' },
  { name: 'Blush Sand', primary: '#eee4e1', accent: '#7a5c53', bg: '#ffffff' },
  { name: 'Studio Slate', primary: '#eff1f3', accent: '#1e1f22', bg: '#ffffff' },
  { name: 'Arch Lavender', primary: '#c5c6d8', accent: '#7b4b7a', bg: '#ffffff' },
  { name: 'Forest Emerald', primary: '#1c3d33', accent: '#c99e5a', bg: '#fcfbf8' },
  { name: 'Burgundy Noir', primary: '#4a1525', accent: '#c88a9b', bg: '#ffffff' }
];

const portraitCache = new Map();

function drawPortraitJpeg({ id, bg1, bg2, skin, hair, blazer, shirt, accent, longHair }) {
  if (portraitCache.has(id)) return portraitCache.get(id);
  if (typeof document === 'undefined') return '';
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 240;
    canvas.height = 240;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const grad = ctx.createLinearGradient(0, 0, 240, 240);
    grad.addColorStop(0, bg1);
    grad.addColorStop(1, bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 240, 240);

    // Subtle background halo
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.16;
    ctx.beginPath();
    ctx.arc(120, 120, 102, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    // Back hair
    ctx.fillStyle = hair;
    ctx.beginPath();
    if (longHair) {
      ctx.ellipse(120, 125, 64, 78, 0, 0, Math.PI * 2);
    } else {
      ctx.arc(120, 96, 52, Math.PI, 0);
      ctx.lineTo(172, 124);
      ctx.lineTo(68, 124);
      ctx.closePath();
    }
    ctx.fill();

    // Shoulders / blazer
    ctx.fillStyle = blazer;
    ctx.beginPath();
    ctx.moveTo(42, 240);
    ctx.quadraticCurveTo(50, 174, 120, 174);
    ctx.quadraticCurveTo(190, 174, 198, 240);
    ctx.closePath();
    ctx.fill();

    // Shirt collar V
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.moveTo(92, 175);
    ctx.lineTo(120, 218);
    ctx.lineTo(148, 175);
    ctx.closePath();
    ctx.fill();

    // Neck
    ctx.fillStyle = skin;
    ctx.fillRect(104, 146, 32, 36);

    // Ears
    ctx.beginPath();
    ctx.ellipse(76, 116, 7, 11, 0, 0, Math.PI * 2);
    ctx.ellipse(164, 116, 7, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Face
    ctx.beginPath();
    ctx.ellipse(120, 110, 44, 52, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front hair swoop
    ctx.fillStyle = hair;
    ctx.beginPath();
    ctx.ellipse(120, 74, 46, 24, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(75, 92);
    ctx.quadraticCurveTo(116, 62, 165, 92);
    ctx.quadraticCurveTo(132, 74, 75, 92);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#1f2937';
    ctx.beginPath();
    ctx.arc(101, 112, 4, 0, Math.PI * 2);
    ctx.arc(139, 112, 4, 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.strokeStyle = '#8c4a42';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(120, 126, 16, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();

    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    portraitCache.set(id, dataUrl);
    return dataUrl;
  } catch {
    return '';
  }
}

export const CV_PORTRAIT_CONFIGS = [
  { id: 'p-elena', label: 'Elena', bg1: '#e6eaef', bg2: '#cfd8e3', skin: '#f4cbb4', hair: '#4a2e20', blazer: '#ffffff', shirt: '#f8fafc', accent: '#c99e5a', longHair: true },
  { id: 'p-connor', label: 'Connor', bg1: '#143328', bg2: '#091611', skin: '#c98e6b', hair: '#231b17', blazer: '#e7decb', shirt: '#f5f0e6', accent: '#34d399', longHair: false },
  { id: 'p-richard', label: 'Richard', bg1: '#d8dde3', bg2: '#bac3cc', skin: '#cf9570', hair: '#1e1c1a', blazer: '#243b55', shirt: '#e2e8f0', accent: '#5bc0eb', longHair: false },
  { id: 'p-greta', label: 'Greta', bg1: '#e6e3df', bg2: '#d5cec8', skin: '#f6d2be', hair: '#b89768', blazer: '#efe8de', shirt: '#faf8f5', accent: '#d8b4a6', longHair: true },
  { id: 'p-sarah', label: 'Sarah', bg1: '#e4e7ec', bg2: '#d0d5dd', skin: '#f1c6ab', hair: '#2e2421', blazer: '#6d7382', shirt: '#eef2f6', accent: '#6366f1', longHair: true },
  { id: 'p-henrietta', label: 'Henrietta', bg1: '#e3e7ea', bg2: '#cfd5dc', skin: '#dba582', hair: '#1c1b1d', blazer: '#8b92a1', shirt: '#f1f5f9', accent: '#7b4b7a', longHair: true }
];

export function getPortraitPresets() {
  return CV_PORTRAIT_CONFIGS.map(cfg => ({
    id: cfg.id,
    label: cfg.label,
    src: drawPortraitJpeg(cfg)
  }));
}

export function getFallbackPortraitDataUrl(templateId) {
  const idx = CV_TEMPLATES_META.findIndex(t => t.id === templateId);
  const cfg = CV_PORTRAIT_CONFIGS[idx >= 0 ? idx : 0];
  return drawPortraitJpeg(cfg);
}

// =========================================================
// PHONE SYNC (#sync=z. URL HASH + ISO 18004 QR SVG)
// =========================================================
function bytesToBase64Url(bytes) {
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(b64u) {
  const b64 = b64u.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64u.length + 3) % 4);
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function stripEmptyAndIds(obj) {
  if (Array.isArray(obj)) {
    return obj.map(stripEmptyAndIds);
  }
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (k === 'id' || k === 'snapshots' || k === 'targetJobDescription' || k === 'scratchpadNotes') continue;
      if (k === 'visible' && v === true) continue;
      if (v === '' || v === null || v === undefined) continue;
      if (Array.isArray(v) && v.length === 0) continue;
      out[k] = stripEmptyAndIds(v);
    }
    return out;
  }
  return obj;
}

function restoreIds(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  const fixArr = (arr, pfx) => (Array.isArray(arr) ? arr.map(item => {
    const next = { id: item.id || uid(pfx), visible: item.visible !== false, ...item };
    next.bullets = Array.isArray(next.bullets)
      ? next.bullets.map(b => (typeof b === 'string' ? { id: uid('b'), text: b, visible: true } : { id: b.id || uid('b'), visible: b.visible !== false, text: b.text || '', ...b }))
      : [];
    return next;
  }) : []);
  obj.coreHighlights = fixArr(obj.coreHighlights, 'hl');
  obj.experience = fixArr(obj.experience, 'exp');
  obj.education = fixArr(obj.education, 'edu');
  obj.projects = fixArr(obj.projects, 'proj');
  obj.skills = fixArr(obj.skills, 'sk').map(s => ({ items: [], functionalBullets: [], ...s }));
  obj.certifications = fixArr(obj.certifications, 'cert');
  obj.leadership = fixArr(obj.leadership, 'lead');
  obj.publications = fixArr(obj.publications, 'pub');
  obj.customItems = fixArr(obj.customItems, 'cust');
  obj.summary = obj.summary || '';
  obj.personalInfo = { fullName: '', headline: '', email: '', phone: '', location: '', linkedin: '', github: '', website: '', ...(obj.personalInfo || {}) };
  obj.theme = { accentColor: '#1c3d33', fontPairing: 'sans', paperSize: 'LETTER', density: 'balanced', ...(obj.theme || {}) };
  return obj;
}

async function compressObjToUrl(obj, origin) {
  const rawBytes = new TextEncoder().encode(JSON.stringify(obj));
  let token = '';
  if (typeof CompressionStream !== 'undefined') {
    const cs = new CompressionStream('deflate-raw');
    const w = cs.writable.getWriter();
    w.write(rawBytes);
    w.close();
    const buf = await new Response(cs.readable).arrayBuffer();
    token = 'z.' + bytesToBase64Url(new Uint8Array(buf));
  } else {
    token = bytesToBase64Url(rawBytes);
  }
  return `${origin}/editor#sync=${token}`;
}

export async function encodeResumeSyncUrl(resume) {
  const origin = window.location.origin;
  const clean = JSON.parse(JSON.stringify(resume));
  let strippedPhoto = false;
  if (clean.personalInfo?.photoDataUrl && clean.personalInfo.photoDataUrl.length > 1500) {
    delete clean.personalInfo.photoDataUrl;
    strippedPhoto = true;
  }
  const compact = stripEmptyAndIds(clean);
  const url = await compressObjToUrl(compact, origin);
  if (url.length <= 2850) {
    return { url, strippedPhoto };
  }
  // Progressive trim so QR code is always scannable even for very long multi-page CVs
  const qrCompact = JSON.parse(JSON.stringify(compact));
  delete qrCompact.sectionTitles;
  delete qrCompact.sectionVisibility;
  let qrUrl = await compressObjToUrl(qrCompact, origin);
  if (qrUrl.length > 2850 && Array.isArray(qrCompact.experience)) {
    qrCompact.experience = qrCompact.experience.slice(0, 2);
    qrUrl = await compressObjToUrl(qrCompact, origin);
  }
  if (qrUrl.length > 2850 && Array.isArray(qrCompact.projects)) {
    qrCompact.projects = qrCompact.projects.slice(0, 2);
    qrUrl = await compressObjToUrl(qrCompact, origin);
  }
  if (qrUrl.length > 2850 && Array.isArray(qrCompact.skills)) {
    qrCompact.skills = qrCompact.skills.slice(0, 3);
    qrUrl = await compressObjToUrl(qrCompact, origin);
  }
  if (qrUrl.length > 2750 && qrCompact.summary) {
    qrCompact.summary = String(qrCompact.summary).slice(0, 180);
    qrUrl = await compressObjToUrl(qrCompact, origin);
  }
  if (qrUrl.length > 2750) {
    for (const sec of ['experience', 'projects', 'education', 'leadership']) {
      if (Array.isArray(qrCompact[sec])) {
        qrCompact[sec] = qrCompact[sec].map(item => ({
          ...item,
          bullets: Array.isArray(item.bullets) ? item.bullets.slice(0, 1) : item.bullets
        }));
      }
    }
    qrUrl = await compressObjToUrl(qrCompact, origin);
  }
  if (qrUrl.length > 2750) {
    delete qrCompact.leadership;
    delete qrCompact.certifications;
    delete qrCompact.customItems;
    qrUrl = await compressObjToUrl(qrCompact, origin);
  }
  return { url: qrUrl, strippedPhoto };
}

export async function decodeSyncHashToken(hashStr) {
  const hash = hashStr || (typeof window !== 'undefined' ? window.location.hash : '');
  if (!hash || !hash.startsWith('#sync=')) return null;
  const token = hash.slice(6);
  let jsonStr = '';
  if (token.startsWith('z.') && typeof DecompressionStream !== 'undefined') {
    const bytes = base64UrlToBytes(token.slice(2));
    const ds = new DecompressionStream('deflate-raw');
    const w = ds.writable.getWriter();
    w.write(bytes);
    w.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    jsonStr = new TextDecoder().decode(new Uint8Array(buf));
  } else {
    jsonStr = new TextDecoder().decode(base64UrlToBytes(token));
  }
  return restoreIds(JSON.parse(jsonStr));
}

const QR_LEVEL_L = [
  null,
  [7, 1, 19, 0, 0], [10, 1, 34, 0, 0], [15, 1, 55, 0, 0], [20, 1, 80, 0, 0], [26, 1, 108, 0, 0],
  [18, 2, 68, 0, 0], [20, 2, 78, 0, 0], [24, 2, 97, 0, 0], [30, 2, 116, 0, 0], [18, 2, 68, 2, 69],
  [20, 4, 81, 0, 0], [24, 2, 92, 2, 93], [26, 4, 107, 0, 0], [30, 3, 115, 1, 116], [22, 5, 87, 1, 88],
  [24, 5, 98, 1, 99], [28, 1, 107, 5, 108], [30, 5, 120, 1, 121], [28, 3, 113, 4, 114], [28, 3, 107, 5, 108],
  [28, 4, 116, 4, 117], [28, 2, 111, 7, 112], [30, 4, 121, 5, 122], [30, 6, 117, 4, 118], [26, 8, 106, 4, 107],
  [28, 10, 114, 2, 115], [30, 8, 122, 4, 123], [30, 3, 117, 10, 118], [30, 7, 116, 7, 117], [30, 5, 115, 10, 116],
  [30, 13, 115, 3, 116], [30, 17, 115, 0, 0], [30, 17, 115, 1, 116], [30, 13, 115, 6, 116], [30, 12, 121, 7, 122],
  [30, 6, 121, 14, 122], [30, 17, 122, 4, 123], [30, 4, 122, 18, 123], [30, 20, 117, 4, 118], [30, 19, 118, 6, 119]
];

const QR_ALIGN_POS = [
  [], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
  [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62],
  [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
  [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118],
  [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146],
  [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]
];

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 256) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
})();

function rsRemainder(data, ecLen) {
  let gen = [1];
  for (let i = 0; i < ecLen; i++) {
    const next = new Array(gen.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= gen[j] === 0 ? 0 : GF_EXP[(GF_LOG[gen[j]] + GF_LOG[factor]) % 255];
    }
    gen = next;
  }
  const res = new Uint8Array(data.length + ecLen);
  res.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = res[i];
    if (coef === 0) continue;
    for (let j = 0; j < gen.length; j++) {
      res[i + j] ^= gen[j] === 0 ? 0 : GF_EXP[(GF_LOG[coef] + GF_LOG[gen[j]]) % 255];
    }
  }
  return res.slice(data.length);
}

export function generateQrSvg(text) {
  const bytes = new TextEncoder().encode(text);
  let ver = -1;
  for (let v = 1; v <= 40; v++) {
    const [, g1c, g1d, g2c, g2d] = QR_LEVEL_L[v];
    const dataCap = g1c * g1d + g2c * g2d;
    const hdrBits = 4 + (v < 10 ? 8 : 16);
    if (hdrBits + bytes.length * 8 <= dataCap * 8) {
      ver = v;
      break;
    }
  }
  if (ver < 0) return null;

  const [ecLen, g1c, g1d, g2c, g2d] = QR_LEVEL_L[ver];
  const dataCap = g1c * g1d + g2c * g2d;
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  pushBits(0b0100, 4);
  pushBits(bytes.length, ver < 10 ? 8 : 16);
  for (const b of bytes) pushBits(b, 8);
  const term = Math.min(4, dataCap * 8 - bits.length);
  for (let i = 0; i < term; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes = [];
  for (let i = 0; i < bits.length; i += 8) {
    let vByte = 0;
    for (let j = 0; j < 8; j++) vByte = (vByte << 1) | bits[i + j];
    dataBytes.push(vByte);
  }
  const padBytes = [0xec, 0x11];
  for (let p = 0; dataBytes.length < dataCap; p++) dataBytes.push(padBytes[p % 2]);

  const blocks = [];
  const ecs = [];
  let off = 0;
  for (let i = 0; i < g1c; i++) {
    const blk = dataBytes.slice(off, off + g1d);
    blocks.push(blk);
    ecs.push(rsRemainder(blk, ecLen));
    off += g1d;
  }
  for (let i = 0; i < g2c; i++) {
    const blk = dataBytes.slice(off, off + g2d);
    blocks.push(blk);
    ecs.push(rsRemainder(blk, ecLen));
    off += g2d;
  }

  const codewords = [];
  const maxData = Math.max(g1d, g2d);
  for (let i = 0; i < maxData; i++) {
    for (const blk of blocks) if (i < blk.length) codewords.push(blk[i]);
  }
  for (let i = 0; i < ecLen; i++) {
    for (const ec of ecs) codewords.push(ec[i]);
  }

  const size = 17 + 4 * ver;
  const mat = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));
  const setFunc = (r, c, v) => {
    if (r >= 0 && r < size && c >= 0 && c < size) {
      mat[r][c] = v ? 1 : 0;
      isFunc[r][c] = 1;
    }
  };
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const dark = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(r0 + dr, c0 + dc, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);
  for (let i = 8; i < size - 8; i++) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }
  for (const ar of QR_ALIGN_POS[ver]) {
    for (const ac of QR_ALIGN_POS[ver]) {
      if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 8) || (ar >= size - 8 && ac <= 8)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
    }
  }
  setFunc(size - 8, 8, true);
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i++) {
    isFunc[8][size - 1 - i] = 1;
    if (i < 7) isFunc[size - 1 - i][8] = 1;
  }
  if (ver >= 7) {
    let rem = ver << 12;
    for (let i = 17; i >= 12; i--) if ((rem >> i) & 1) rem ^= 0x1f25 << (i - 12);
    const vBits = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = (vBits >> i) & 1;
      const a = Math.floor(i / 3);
      const b = size - 11 + (i % 3);
      setFunc(a, b, bit);
      setFunc(b, a, bit);
    }
  }

  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let vert = 0; vert < size; vert++) {
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        const upward = ((right + 1) & 2) === 0;
        const r = upward ? size - 1 - vert : vert;
        if (isFunc[r][c]) continue;
        let dark = false;
        if (bitIdx < totalBits) {
          dark = ((codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1) === 1;
          bitIdx++;
        }
        if ((r + c) % 2 === 0) dark = !dark;
        mat[r][c] = dark ? 1 : 0;
      }
    }
  }

  const fmtData = (1 << 3) | 0;
  let fmtRem = fmtData << 10;
  for (let i = 14; i >= 10; i--) if ((fmtRem >> i) & 1) fmtRem ^= 0x537 << (i - 10);
  const fmtBits = ((fmtData << 10) | fmtRem) ^ 0x5412;
  for (let i = 0; i <= 5; i++) mat[i][8] = (fmtBits >> i) & 1;
  mat[7][8] = (fmtBits >> 6) & 1;
  mat[8][8] = (fmtBits >> 7) & 1;
  mat[8][7] = (fmtBits >> 8) & 1;
  for (let i = 9; i < 15; i++) mat[8][14 - i] = (fmtBits >> i) & 1;
  for (let i = 0; i < 8; i++) mat[8][size - 1 - i] = (fmtBits >> i) & 1;
  for (let i = 8; i < 15; i++) mat[size - 15 + i][8] = (fmtBits >> i) & 1;

  const rects = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (mat[r][c] === 1) rects.push(`M${c},${r}h1v1h-1z`);
    }
  }
  const qz = 4;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-qz} ${-qz} ${size + qz * 2} ${size + qz * 2}" shape-rendering="crispEdges"><rect x="${-qz}" y="${-qz}" width="${size + qz * 2}" height="${size + qz * 2}" fill="#ffffff"/><path d="${rects.join('')}" fill="#0f172a"/></svg>`;
}
