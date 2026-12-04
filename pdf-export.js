// pdf-export.js — Paper Size Management, Exact Print Formatting & Self-Contained PDF-1.4 Exporter

export const PAPER_SIZES = {
  a4: {
    key: 'a4',
    name: 'A4',
    label: 'A4 (210 × 297 mm)',
    shortBadge: 'A4 • 210 × 297 mm',
    widthMm: 210,
    heightMm: 297,
    widthPx: 794,
    heightPx: 1123,
    cssSize: 'A4 portrait',
    ptWidth: 595.28,
    ptHeight: 841.89
  },
  letter: {
    key: 'letter',
    name: 'Letter',
    label: 'US Letter (8.5 × 11 in)',
    shortBadge: 'US Letter • 8.5 × 11 in',
    widthMm: 215.9,
    heightMm: 279.4,
    widthPx: 816,
    heightPx: 1056,
    cssSize: 'letter portrait',
    ptWidth: 612,
    ptHeight: 792
  },
  legal: {
    key: 'legal',
    name: 'Legal',
    label: 'US Legal (8.5 × 14 in)',
    shortBadge: 'US Legal • 8.5 × 14 in',
    widthMm: 215.9,
    heightMm: 355.6,
    widthPx: 816,
    heightPx: 1344,
    cssSize: 'legal portrait',
    ptWidth: 612,
    ptHeight: 1008
  }
};

export function getPaperSpec(paperKey) {
  return PAPER_SIZES[paperKey] || PAPER_SIZES.a4;
}

export function applyPaperSizeToDOM(paperKey, marginMode = 'bleed') {
  const spec = getPaperSpec(paperKey);
  const root = document.documentElement;
  const marginMm = marginMode === 'standard' ? 8 : 0;

  root.style.setProperty('--cv-paper-width', `${spec.widthPx}px`);
  root.style.setProperty('--cv-paper-height', `${spec.heightPx}px`);
  root.style.setProperty('--cv-print-margin', `${marginMm}mm`);

  const cvPage = document.getElementById('cv-page');
  if (cvPage) {
    cvPage.style.width = `${spec.widthPx}px`;
    cvPage.style.minHeight = `${spec.heightPx}px`;
    cvPage.style.height = `${spec.heightPx}px`;
    cvPage.dataset.paperSize = spec.key;
    cvPage.dataset.printMargin = marginMode;
  }

  let styleEl = document.getElementById('dynamic-print-style');
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'dynamic-print-style';
    document.head.appendChild(styleEl);
  }

  styleEl.textContent = `
    @page {
      size: ${spec.cssSize};
      margin: ${marginMm}mm;
    }
    @media print {
      html, body {
        width: ${spec.widthMm}mm !important;
        height: ${spec.heightMm}mm !important;
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
      }
      #cv-page.cv-page {
        width: ${marginMm > 0 ? `calc(${spec.widthMm}mm - ${marginMm * 2}mm)` : `${spec.widthMm}mm`} !important;
        height: ${marginMm > 0 ? `calc(${spec.heightMm}mm - ${marginMm * 2}mm)` : `${spec.heightMm}mm`} !important;
        min-height: ${marginMm > 0 ? `calc(${spec.heightMm}mm - ${marginMm * 2}mm)` : `${spec.heightMm}mm`} !important;
        box-shadow: none !important;
        margin: 0 auto !important;
      }
    }
  `;

  return spec;
}

export function triggerPrintCV(state) {
  const spec = applyPaperSizeToDOM(state.paperSize, state.printMargin);
  const safeName = (state.cv.name || 'Curriculum_Vitae')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  const prevTitle = document.title;
  document.title = `${safeName || 'Curriculum_Vitae'}_CV_${spec.name}`;

  const restore = () => {
    document.title = prevTitle;
  };
  window.addEventListener('afterprint', restore, { once: true });
  setTimeout(() => {
    window.print();
    setTimeout(restore, 1500);
  }, 60);
}

function collectLocalCSSRules() {
  const chunks = [];
  for (const sheet of Array.from(document.styleSheets)) {
    // Only read same-origin / inline stylesheets (skip Google Fonts remote CSS to prevent foreignObject CORS issues)
    if (sheet.href && !sheet.href.startsWith(window.location.origin)) {
      continue;
    }
    try {
      const rules = sheet.cssRules;
      if (!rules) continue;
      for (const rule of Array.from(rules)) {
        const text = rule.cssText;
        if (!text || text.startsWith('@import') || text.startsWith('@media print')) continue;
        chunks.push(text);
      }
    } catch {
      // Ignore inaccessible stylesheets
    }
  }
  return chunks.join('\n');
}

function base64ToUint8Array(base64) {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

function buildPdfFromJpeg(jpgBytes, imgWidth, imgHeight, ptWidth, ptHeight) {
  const encoder = new TextEncoder();
  const parts = [];
  let currentOffset = 0;
  const offsets = [0]; // index 0 unused; 1..5 are PDF object offsets

  function pushText(str) {
    const buf = encoder.encode(str);
    parts.push(buf);
    currentOffset += buf.length;
  }

  function pushBytes(buf) {
    parts.push(buf);
    currentOffset += buf.length;
  }

  function startObj(id) {
    offsets[id] = currentOffset;
    pushText(`${id} 0 obj\n`);
  }

  function endObj() {
    pushText('\nendobj\n');
  }

  // Header with binary marker
  pushText('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

  // 1: Catalog
  startObj(1);
  pushText('<< /Type /Catalog /Pages 2 0 R >>');
  endObj();

  // 2: Pages
  startObj(2);
  pushText('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  endObj();

  const wPt = ptWidth.toFixed(2);
  const hPt = ptHeight.toFixed(2);

  // 3: Page
  startObj(3);
  pushText(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wPt} ${hPt}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  endObj();

  // 4: Image XObject
  startObj(4);
  pushText(`<< /Type /XObject /Subtype /Image /Width ${imgWidth} /Height ${imgHeight} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgBytes.length} >>\nstream\n`);
  pushBytes(jpgBytes);
  pushText('\nendstream');
  endObj();

  // 5: Page Content Stream
  const contentStream = `q\n${wPt} 0 0 ${hPt} 0 0 cm\n/Im0 Do\nQ\n`;
  const contentBytes = encoder.encode(contentStream);
  startObj(5);
  pushText(`<< /Length ${contentBytes.length} >>\nstream\n`);
  pushBytes(contentBytes);
  pushText('\nendstream');
  endObj();

  // Cross-reference table
  const xrefOffset = currentOffset;
  pushText('xref\n');
  pushText('0 6\n');
  pushText('0000000000 65535 f \n');
  for (let id = 1; id <= 5; id++) {
    const offStr = String(offsets[id]).padStart(10, '0');
    pushText(`${offStr} 00000 n \n`);
  }

  // Trailer
  pushText(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  return new Blob(parts, { type: 'application/pdf' });
}

async function ensureImagesAreDataUrls(rootEl) {
  const imgs = Array.from(rootEl.querySelectorAll('img'));
  await Promise.all(imgs.map(async (img) => {
    const src = img.getAttribute('src') || '';
    if (!src || src.startsWith('data:')) return;
    try {
      const resp = await fetch(src);
      const blob = await resp.blob();
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
      img.setAttribute('src', String(dataUrl));
    } catch {
      // Keep original src if conversion fails
    }
  }));
}

export async function exportCVToPDF(cvPageElement, state) {
  if (!cvPageElement) {
    throw new Error('CV preview element not found.');
  }

  const spec = getPaperSpec(state.paperSize);
  const scale = 2; // 2x high-DPI rasterization (~192 DPI)
  const canvasW = spec.widthPx * scale;
  const canvasH = spec.heightPx * scale;

  // Clone the live CV DOM element without preview zoom or contenteditable UI hints
  const clone = cvPageElement.cloneNode(true);
  clone.removeAttribute('id');
  clone.style.transform = 'none';
  clone.style.margin = '0';
  clone.style.boxShadow = 'none';
  clone.style.width = `${spec.widthPx}px`;
  clone.style.height = `${spec.heightPx}px`;
  clone.style.minHeight = `${spec.heightPx}px`;
  clone.style.overflow = 'hidden';

  const marginPad = state.printMargin === 'standard' ? 30 : 0; // ~8mm visual frame in PDF if selected
  if (marginPad > 0) {
    clone.style.padding = `${marginPad}px`;
    clone.style.boxSizing = 'border-box';
  }

  clone.querySelectorAll('[contenteditable]').forEach(el => {
    el.removeAttribute('contenteditable');
    el.removeAttribute('spellcheck');
  });

  await ensureImagesAreDataUrls(clone);

  const localCss = collectLocalCSSRules();
  const rootComputed = getComputedStyle(cvPageElement);
  const varNames = [
    '--cv-primary',
    '--cv-accent',
    '--cv-bg',
    '--cv-text',
    '--cv-font-heading',
    '--cv-font-body',
    '--cv-paper-width',
    '--cv-paper-height',
    '--cv-content-scale'
  ];
  const inlineVarCss = varNames
    .map(name => `${name}: ${rootComputed.getPropertyValue(name) || cvPageElement.style.getPropertyValue(name)};`)
    .join('\n');

  const wrapper = document.createElement('div');
  wrapper.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
  wrapper.style.width = `${spec.widthPx}px`;
  wrapper.style.height = `${spec.heightPx}px`;
  wrapper.style.margin = '0';
  wrapper.style.padding = '0';
  wrapper.style.background = '#ffffff';
  wrapper.appendChild(clone);

  const serializedHtml = new XMLSerializer().serializeToString(wrapper);

  const safeCss = `${inlineVarCss}\n* { box-sizing: border-box; }\n${localCss}`.replace(/]]>/g, ']]&gt;');

  const svgMarkup = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${spec.widthPx}" height="${spec.heightPx}" viewBox="0 0 ${spec.widthPx} ${spec.heightPx}">
      <foreignObject x="0" y="0" width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml" style="width:${spec.widthPx}px;height:${spec.heightPx}px;margin:0;padding:0;overflow:hidden;">
          <style><![CDATA[
            :root, .cv-page {
              ${inlineVarCss.replace(/]]>/g, '')}
            }
            ${safeCss}
          ]]></style>
          ${serializedHtml}
        </div>
      </foreignObject>
    </svg>
  `.trim();

  const svgDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgMarkup)}`;

  const img = await new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Failed to render CV SVG snapshot for PDF export.'));
    image.src = svgDataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvasW, canvasH);
  ctx.scale(scale, scale);
  ctx.drawImage(img, 0, 0, spec.widthPx, spec.heightPx);

  const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.94);
  const base64Data = jpegDataUrl.split(',')[1];
  const jpgBytes = base64ToUint8Array(base64Data);

  const pdfBlob = buildPdfFromJpeg(jpgBytes, canvasW, canvasH, spec.ptWidth, spec.ptHeight);

  const safeName = (state.cv.name || 'Curriculum-Vitae')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const filename = `${safeName || 'Curriculum-Vitae'}-CV-${spec.name}.pdf`;

  const url = URL.createObjectURL(pdfBlob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 2000);

  return { filename, paper: spec.name, bytes: pdfBlob.size };
}
