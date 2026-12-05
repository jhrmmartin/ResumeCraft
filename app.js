// app.js — ResumeCraft Studio State Management, Live Editing & Controls

import {
  TEMPLATES,
  PERSONA_PRESETS,
  AVATAR_PRESETS,
  FONT_PAIRINGS,
  PALETTE_PRESETS,
  renderCVTemplate
} from './templates.js';

import {
  PAPER_SIZES,
  getPaperSpec,
  applyPaperSizeToDOM,
  triggerPrintCV,
  exportCVToPDF
} from './pdf-export.js';

const STORAGE_KEY = 'resumecraft_studio_v1';

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function getContrastInk(hex) {
  const clean = String(hex || '').replace('#', '');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '#ffffff';
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum > 0.58 ? '#1a1d24' : '#ffffff';
}

function getTemplateMeta(templateId) {
  return TEMPLATES.find(t => t.id === templateId) || TEMPLATES[0];
}

function createInitialState() {
  const defaultTpl = TEMPLATES[0];
  const preset = deepClone(PERSONA_PRESETS[defaultTpl.id]);
  return {
    templateId: defaultTpl.id,
    keepUserEdits: true,
    hasUserEdited: false,
    paperSize: 'a4',
    printMargin: 'bleed',
    inlineEdit: true,
    zoom: 0.76,
    zoomFitMode: true,
    contentScale: 100,
    fontId: defaultTpl.defaultFont,
    colors: { ...defaultTpl.defaultColors },
    photo: {
      src: preset.photoSrc,
      isCustom: false,
      show: true,
      shape: 'default',
      zoom: 1,
      panX: 50,
      panY: 50
    },
    cv: {
      name: preset.name,
      title: preset.title,
      summary: preset.summary,
      phone: preset.phone,
      email: preset.email,
      location: preset.location,
      linkedin: preset.linkedin,
      website: preset.website,
      experience: preset.experience,
      education: preset.education,
      projects: preset.projects,
      skills: preset.skills,
      languages: preset.languages,
      certifications: preset.certifications,
      awards: preset.awards,
      interests: preset.interests
    }
  };
}

function loadState() {
  const base = createInitialState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const saved = JSON.parse(raw);
    return {
      ...base,
      ...saved,
      colors: { ...base.colors, ...(saved.colors || {}) },
      photo: { ...base.photo, ...(saved.photo || {}) },
      cv: { ...base.cv, ...(saved.cv || {}) }
    };
  } catch {
    return base;
  }
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors (e.g. very large uploaded images)
  }
}

// DOM References
const el = {
  templateSelect: document.getElementById('template-select'),
  btnLoadSample: document.getElementById('btn-load-sample'),
  paperSizeSelect: document.getElementById('paper-size-select'),
  printMarginSelect: document.getElementById('print-margin-select'),
  toggleInlineEdit: document.getElementById('toggle-inline-edit'),
  btnPrintCv: document.getElementById('btn-print-cv'),
  btnExportPdf: document.getElementById('btn-export-pdf'),

  templateGallery: document.getElementById('template-gallery'),
  toggleKeepData: document.getElementById('toggle-keep-data'),
  btnResetColors: document.getElementById('btn-reset-colors'),
  colorPrimary: document.getElementById('color-primary'),
  colorPrimaryHex: document.getElementById('color-primary-hex'),
  colorAccent: document.getElementById('color-accent'),
  colorAccentHex: document.getElementById('color-accent-hex'),
  colorBg: document.getElementById('color-bg'),
  colorBgHex: document.getElementById('color-bg-hex'),
  colorText: document.getElementById('color-text'),
  colorTextHex: document.getElementById('color-text-hex'),
  palettePresets: document.getElementById('palette-presets'),
  fontFamilySelect: document.getElementById('font-family-select'),
  contentScaleRange: document.getElementById('content-scale-range'),
  contentScaleVal: document.getElementById('content-scale-val'),

  toggleShowPhoto: document.getElementById('toggle-show-photo'),
  editorPhotoThumb: document.getElementById('editor-photo-thumb'),
  photoUploadInput: document.getElementById('photo-upload-input'),
  photoShapeSelect: document.getElementById('photo-shape-select'),
  avatarPresets: document.getElementById('avatar-presets'),
  photoZoomRange: document.getElementById('photo-zoom-range'),
  photoZoomVal: document.getElementById('photo-zoom-val'),
  photoPanX: document.getElementById('photo-pan-x'),
  photoPanXVal: document.getElementById('photo-pan-x-val'),
  photoPanY: document.getElementById('photo-pan-y'),
  photoPanYVal: document.getElementById('photo-pan-y-val'),

  inputName: document.getElementById('input-name'),
  inputTitle: document.getElementById('input-title'),
  inputSummary: document.getElementById('input-summary'),
  inputPhone: document.getElementById('input-phone'),
  inputEmail: document.getElementById('input-email'),
  inputLocation: document.getElementById('input-location'),
  inputWebsite: document.getElementById('input-website'),
  inputLinkedin: document.getElementById('input-linkedin'),

  experienceList: document.getElementById('experience-list'),
  btnAddExperience: document.getElementById('btn-add-experience'),
  projectsList: document.getElementById('projects-list'),
  btnAddProject: document.getElementById('btn-add-project'),
  educationList: document.getElementById('education-list'),
  btnAddEducation: document.getElementById('btn-add-education'),
  certificationsList: document.getElementById('certifications-list'),
  btnAddCertification: document.getElementById('btn-add-certification'),
  awardsList: document.getElementById('awards-list'),
  btnAddAward: document.getElementById('btn-add-award'),
  skillsList: document.getElementById('skills-list'),
  btnAddSkill: document.getElementById('btn-add-skill'),
  languagesList: document.getElementById('languages-list'),
  btnAddLanguage: document.getElementById('btn-add-language'),
  interestsList: document.getElementById('interests-list'),
  btnAddInterest: document.getElementById('btn-add-interest'),

  previewTemplateName: document.getElementById('preview-template-name'),
  previewPaperBadge: document.getElementById('preview-paper-badge'),
  previewColorDots: document.getElementById('preview-color-dots'),
  inlineEditBadge: document.getElementById('inline-edit-badge'),
  zoomOut: document.getElementById('zoom-out'),
  zoomLevel: document.getElementById('zoom-level'),
  zoomIn: document.getElementById('zoom-in'),
  zoomFit: document.getElementById('zoom-fit'),
  previewViewport: document.getElementById('preview-viewport'),
  previewScaleWrap: document.getElementById('preview-scale-wrap'),
  cvPage: document.getElementById('cv-page'),
  toastContainer: document.getElementById('toast-container'),

  appShell: document.getElementById('app'),
  btnOpenTemplatesModal: document.getElementById('btn-open-templates-modal'),
  templatesModal: document.getElementById('templates-modal'),
  templatesModalGrid: document.getElementById('templates-modal-grid'),
  btnCloseTemplatesModal: document.getElementById('btn-close-templates-modal'),

  btnPhoneSync: document.getElementById('btn-phone-sync'),
  syncModal: document.getElementById('sync-modal'),
  btnCloseSyncModal: document.getElementById('btn-close-sync-modal'),
  syncQrBox: document.getElementById('sync-qr-box'),
  syncUrlInput: document.getElementById('sync-url-input'),
  btnCopySyncUrl: document.getElementById('btn-copy-sync-url'),
  syncPhotoNote: document.getElementById('sync-photo-note'),
  btnExportJson: document.getElementById('btn-export-json'),
  inputImportJson: document.getElementById('input-import-json')
};

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

// Template Thumbnails (miniature visual layout diagrams)
function getTemplateMiniMarkup(templateId) {
  switch (templateId) {
    case 'modern-tech':
      return `
        <div class="mini-cv mini-mt">
          <div class="mini-mt-top">
            <div class="mini-mt-photo"></div>
            <div style="flex:1;display:flex;flex-direction:column;gap:3px">
              <div class="mini-bar" style="width:60%;height:5px;background:#fff"></div>
              <div class="mini-bar" style="width:45%"></div>
              <div class="mini-bar" style="width:85%"></div>
            </div>
          </div>
          <div class="mini-mt-body">
            <div style="display:flex;flex-direction:column;gap:4px">
              <div class="mini-line dark"></div><div class="mini-line"></div><div class="mini-line" style="width:80%"></div>
              <div class="mini-line dark" style="margin-top:4px"></div><div class="mini-line"></div>
            </div>
            <div class="mini-mt-div"></div>
            <div style="display:flex;flex-direction:column;gap:4px">
              <div class="mini-line dark"></div><div class="mini-line"></div><div class="mini-line"></div>
              <div class="mini-line dark" style="margin-top:4px"></div>
              <div style="display:flex;gap:3px"><span style="width:8px;height:8px;border-radius:99px;background:#111"></span><span style="width:8px;height:8px;border-radius:99px;background:#111"></span><span style="width:8px;height:8px;border-radius:99px;background:#bbb"></span></div>
            </div>
          </div>
        </div>`;
    case 'classic-teal':
      return `
        <div class="mini-cv">
          <div class="mini-ct-side">
            <div class="mini-exec-dot"></div>
            <div class="mini-bar" style="background:#5bc0eb;width:70%"></div>
            <div class="mini-bar"></div><div class="mini-bar"></div>
            <div class="mini-bar" style="background:#5bc0eb;margin-top:4px"></div>
            <div class="mini-bar" style="background:#5bc0eb;width:75%"></div>
          </div>
          <div class="mini-ct-main">
            <div class="mini-ct-head">
              <div class="mini-line dark" style="width:65%"></div>
              <div class="mini-line" style="width:45%"></div>
            </div>
            <div class="mini-line dark" style="background:#00557a;width:45%;height:4px"></div>
            <div class="mini-line"></div><div class="mini-line" style="width:85%"></div>
            <div class="mini-line dark" style="background:#00557a;width:45%;height:4px;margin-top:3px"></div>
            <div class="mini-line"></div><div class="mini-line"></div>
          </div>
        </div>`;
    case 'minimal-blush':
      return `
        <div class="mini-cv" style="padding:0 5px">
          <div class="mini-mb-side">
            <div class="mini-mb-sq"></div>
            <div class="mini-line dark" style="width:60%"></div>
            <div class="mini-line"></div><div class="mini-line" style="width:80%"></div>
            <div class="mini-line dark" style="width:70%;margin-top:auto"></div>
            <div class="mini-line"></div>
          </div>
          <div class="mini-mb-main">
            <div class="mini-line dark" style="height:6px;width:80%"></div>
            <div class="mini-line dark" style="height:6px;width:55%"></div>
            <div class="mini-line" style="width:40%;margin-bottom:4px"></div>
            <div class="mini-line dark" style="width:50%"></div>
            <div class="mini-line"></div><div class="mini-line" style="width:75%"></div>
            <div class="mini-line dark" style="width:55%;margin-top:4px"></div>
            <div class="mini-line"></div>
          </div>
        </div>`;
    case 'centered-timeline':
      return `
        <div class="mini-cv mini-ctl">
          <div class="mini-ctl-head">
            <div class="mini-exec-dot" style="border-width:2px"></div>
            <div class="mini-line dark" style="width:48%;height:4px"></div>
            <div class="mini-line" style="width:28%"></div>
          </div>
          <div class="mini-ctl-body">
            <div style="display:flex;flex-direction:column;gap:4px">
              <div class="mini-line dark" style="width:70%"></div>
              <div class="mini-line"></div><div class="mini-line"></div>
              <div class="mini-line dark" style="width:60%;margin-top:4px"></div>
              <div class="mini-line"></div>
            </div>
            <div style="border-left:1.5px solid #1e1f22;padding-left:6px;display:flex;flex-direction:column;gap:5px">
              <div class="mini-line dark" style="width:75%"></div>
              <div class="mini-line"></div>
              <div class="mini-line dark" style="width:65%;margin-top:3px"></div>
              <div class="mini-line"></div>
            </div>
          </div>
        </div>`;
    case 'arch-lavender':
      return `
        <div class="mini-cv mini-al">
          <div class="mini-al-arch">
            <div class="mini-exec-dot" style="width:26px;height:26px;border:none"></div>
            <div class="mini-bar" style="background:#7b4b7a;width:70%"></div>
            <div class="mini-bar" style="background:rgba(0,0,0,0.2)"></div>
            <div class="mini-bar" style="background:rgba(0,0,0,0.2);width:80%"></div>
          </div>
          <div class="mini-al-main">
            <div class="mini-line" style="background:#7b4b7a;height:6px;width:78%"></div>
            <div class="mini-line" style="background:#7b4b7a;height:6px;width:62%"></div>
            <div class="mini-line" style="width:55%"></div>
            <div style="border-top:1px solid #d1d5db;border-bottom:1px solid #d1d5db;padding:4px 0;display:flex;flex-direction:column;gap:2px">
              <div class="mini-line"></div><div class="mini-line" style="width:85%"></div>
            </div>
            <div class="mini-line" style="background:#7b4b7a;width:50%"></div>
            <div class="mini-line"></div><div class="mini-line"></div>
          </div>
        </div>`;
    case 'executive-navy':
    default:
      return `
        <div class="mini-cv">
          <div class="mini-exec-side">
            <div class="mini-exec-dot"></div>
            <div class="mini-bar gold"></div>
            <div class="mini-bar"></div><div class="mini-bar"></div>
            <div class="mini-bar gold" style="margin-top:4px"></div>
            <div class="mini-bar"></div>
          </div>
          <div class="mini-exec-main">
            <div class="mini-line dark"></div>
            <div class="mini-line accent"></div>
            <div class="mini-line" style="margin-top:4px"></div>
            <div class="mini-line"></div>
            <div class="mini-line dark" style="width:50%;margin-top:4px"></div>
            <div class="mini-line"></div>
            <div class="mini-line" style="width:80%"></div>
          </div>
        </div>`;
  }
}

function buildStaticUI() {
  // Topbar template select
  el.templateSelect.innerHTML = TEMPLATES.map(
    t => `<option value="${t.id}">${t.name}</option>`
  ).join('');

  // Template Gallery (6 cards)
  el.templateGallery.innerHTML = TEMPLATES.map(t => `
    <button type="button" class="tpl-card" data-template-id="${t.id}">
      <div class="tpl-thumb">${getTemplateMiniMarkup(t.id)}</div>
      <div class="tpl-card-meta">
        <span class="tpl-card-name">${t.name}</span>
        <span class="tpl-card-tag">${t.tagline}</span>
      </div>
    </button>
  `).join('');

  // Template Showcase Modal (6 large cards)
  if (el.templatesModalGrid) {
    el.templatesModalGrid.innerHTML = TEMPLATES.map(t => `
      <button type="button" class="tpl-modal-card" data-template-id="${t.id}">
        <div class="tpl-modal-thumb">${getTemplateMiniMarkup(t.id)}</div>
        <div class="tpl-card-meta">
          <span class="tpl-card-name">${t.name}</span>
          <span class="tpl-card-tag">${t.tagline}</span>
        </div>
        <div class="tpl-modal-footer">
          <span class="meta-colors" aria-hidden="true">
            <span class="meta-color-dot" style="background:${t.defaultColors.primary}"></span>
            <span class="meta-color-dot" style="background:${t.defaultColors.accent}"></span>
            <span class="meta-color-dot" style="background:${t.defaultColors.bg}"></span>
          </span>
          <span class="btn-link">Use Template →</span>
        </div>
      </button>
    `).join('');
  }

  // Curated Color Palettes
  el.palettePresets.innerHTML = PALETTE_PRESETS.map((p, i) => `
    <button type="button" class="palette-btn" data-palette-idx="${i}" title="${p.name}">
      <div class="palette-swatches">
        <span style="background:${p.primary}"></span>
        <span style="background:${p.accent}"></span>
        <span style="background:${p.bg}"></span>
      </div>
      <span class="palette-name">${p.name}</span>
    </button>
  `).join('');

  // Font Pairings
  el.fontFamilySelect.innerHTML = FONT_PAIRINGS.map(
    f => `<option value="${f.id}">${f.label}</option>`
  ).join('');

  // Built-in Avatar Presets
  el.avatarPresets.innerHTML = AVATAR_PRESETS.map((av, i) => `
    <button type="button" class="avatar-btn" data-avatar-preset="${i}" title="${av.label}">
      <img src="${av.src}" alt="${av.label}" />
    </button>
  `).join('');
}

function applyThemeCSSVars() {
  const root = document.documentElement;
  const font = FONT_PAIRINGS.find(f => f.id === state.fontId) || FONT_PAIRINGS[0];
  root.style.setProperty('--cv-primary', state.colors.primary);
  root.style.setProperty('--cv-primary-ink', getContrastInk(state.colors.primary));
  root.style.setProperty('--cv-accent', state.colors.accent);
  root.style.setProperty('--cv-accent-ink', getContrastInk(state.colors.accent));
  root.style.setProperty('--cv-bg', state.colors.bg);
  root.style.setProperty('--cv-text', state.colors.text);
  root.style.setProperty('--cv-font-heading', font.heading);
  root.style.setProperty('--cv-font-body', font.body);
  root.style.setProperty('--cv-content-scale', String((state.contentScale || 100) / 100));
}

function computeFitZoom() {
  const spec = getPaperSpec(state.paperSize);
  const availW = Math.max(320, el.previewViewport.clientWidth - 64);
  const availH = Math.max(360, el.previewViewport.clientHeight - 72);
  const ratioW = availW / spec.widthPx;
  const ratioH = availH / spec.heightPx;
  return Math.max(0.4, Math.min(1.15, Math.min(ratioW, ratioH)));
}

function applyZoom() {
  const spec = getPaperSpec(state.paperSize);
  const z = state.zoomFitMode ? computeFitZoom() : state.zoom;
  state.zoom = Number(z.toFixed(2));

  el.previewScaleWrap.style.width = `${Math.round(spec.widthPx * z)}px`;
  el.previewScaleWrap.style.height = `${Math.round(spec.heightPx * z)}px`;
  el.cvPage.style.transform = `scale(${z})`;
  el.zoomLevel.textContent = `${Math.round(z * 100)}%`;
}

function renderPreviewHeaderMeta() {
  const tpl = getTemplateMeta(state.templateId);
  const spec = getPaperSpec(state.paperSize);
  el.previewTemplateName.textContent = tpl.name;
  el.previewPaperBadge.textContent = spec.shortBadge;
  el.previewColorDots.innerHTML = `
    <span class="meta-color-dot" style="background:${state.colors.primary}" title="Primary"></span>
    <span class="meta-color-dot" style="background:${state.colors.accent}" title="Accent"></span>
    <span class="meta-color-dot" style="background:${state.colors.bg}" title="Background"></span>
  `;
  el.inlineEditBadge.style.display = state.inlineEdit ? 'inline-flex' : 'none';
}

function renderCVPreview() {
  applyThemeCSSVars();
  applyPaperSizeToDOM(state.paperSize, state.printMargin);
  el.cvPage.dataset.template = state.templateId;
  el.cvPage.innerHTML = renderCVTemplate(state);
  renderPreviewHeaderMeta();
  applyZoom();
}

function syncControlsFromState() {
  el.templateSelect.value = state.templateId;
  el.paperSizeSelect.value = state.paperSize;
  el.printMarginSelect.value = state.printMargin;
  el.toggleInlineEdit.checked = state.inlineEdit;
  el.toggleKeepData.checked = state.keepUserEdits;

  document.querySelectorAll('.tpl-card, .tpl-modal-card').forEach(btn => {
    btn.classList.toggle('is-selected', btn.dataset.templateId === state.templateId);
  });

  el.colorPrimary.value = state.colors.primary;
  el.colorPrimaryHex.textContent = state.colors.primary;
  el.colorAccent.value = state.colors.accent;
  el.colorAccentHex.textContent = state.colors.accent;
  el.colorBg.value = state.colors.bg;
  el.colorBgHex.textContent = state.colors.bg;
  el.colorText.value = state.colors.text;
  el.colorTextHex.textContent = state.colors.text;

  el.fontFamilySelect.value = state.fontId;
  el.contentScaleRange.value = String(state.contentScale);
  el.contentScaleVal.textContent = `${state.contentScale}%`;

  el.toggleShowPhoto.checked = state.photo.show;
  el.editorPhotoThumb.src = state.photo.src;
  el.photoShapeSelect.value = state.photo.shape;
  el.photoZoomRange.value = String(state.photo.zoom);
  el.photoZoomVal.textContent = `${Math.round(state.photo.zoom * 100)}%`;
  el.photoPanX.value = String(state.photo.panX);
  el.photoPanXVal.textContent = `${state.photo.panX}%`;
  el.photoPanY.value = String(state.photo.panY);
  el.photoPanYVal.textContent = `${state.photo.panY}%`;

  document.querySelectorAll('.avatar-btn').forEach((btn, idx) => {
    const preset = AVATAR_PRESETS[idx];
    btn.classList.toggle('is-active', Boolean(preset && preset.src === state.photo.src));
  });

  el.inputName.value = state.cv.name || '';
  el.inputTitle.value = state.cv.title || '';
  el.inputSummary.value = state.cv.summary || '';
  el.inputPhone.value = state.cv.phone || '';
  el.inputEmail.value = state.cv.email || '';
  el.inputLocation.value = state.cv.location || '';
  el.inputWebsite.value = state.cv.website || '';
  el.inputLinkedin.value = state.cv.linkedin || '';

  renderExperienceList();
  renderProjectsList();
  renderEducationList();
  renderCertificationsList();
  renderAwardsList();
  renderSkillsList();
  renderLanguagesList();
  renderInterestsList();
}

function escapeAttr(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderExperienceList() {
  el.experienceList.innerHTML = state.cv.experience.map((exp, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">${escapeAttr(exp.role || 'Position')} ${exp.company ? `@ ${escapeAttr(exp.company)}` : ''}</span>
        <div class="entry-card-actions">
          <button type="button" class="xyz-btn" data-action="xyz" title="Insert a quantified XYZ achievement bullet (no API key needed)">+ XYZ Bullet</button>
          <button type="button" class="icon-btn" data-action="up" title="Move up">↑</button>
          <button type="button" class="icon-btn" data-action="down" title="Move down">↓</button>
          <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
        </div>
      </div>
      <div class="two-col-fields">
        <div class="form-field compact"><label>Role / Job Title</label><input type="text" class="form-control" data-k="role" value="${escapeAttr(exp.role)}" /></div>
        <div class="form-field compact"><label>Company</label><input type="text" class="form-control" data-k="company" value="${escapeAttr(exp.company)}" /></div>
      </div>
      <div class="two-col-fields">
        <div class="form-field compact"><label>Date Range</label><input type="text" class="form-control" data-k="date" value="${escapeAttr(exp.date)}" /></div>
        <div class="form-field compact"><label>Location</label><input type="text" class="form-control" data-k="location" value="${escapeAttr(exp.location)}" /></div>
      </div>
      <div class="form-field compact">
        <label>Highlights (one bullet per line)</label>
        <textarea class="form-control" rows="3" data-k="bullets">${escapeAttr((exp.bullets || []).join('\n'))}</textarea>
      </div>
    </div>
  `).join('');
}

function renderProjectsList() {
  el.projectsList.innerHTML = state.cv.projects.map((p, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">${escapeAttr(p.title || 'Project')}</span>
        <div class="entry-card-actions">
          <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
        </div>
      </div>
      <div class="two-col-fields">
        <div class="form-field compact"><label>Project Title</label><input type="text" class="form-control" data-k="title" value="${escapeAttr(p.title)}" /></div>
        <div class="form-field compact"><label>Date / Year</label><input type="text" class="form-control" data-k="date" value="${escapeAttr(p.date)}" /></div>
      </div>
      <div class="form-field compact">
        <label>Details (one bullet per line)</label>
        <textarea class="form-control" rows="2" data-k="bullets">${escapeAttr((p.bullets || []).join('\n'))}</textarea>
      </div>
    </div>
  `).join('');
}

function renderEducationList() {
  el.educationList.innerHTML = state.cv.education.map((edu, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">${escapeAttr(edu.degree || 'Degree')}</span>
        <div class="entry-card-actions">
          <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
        </div>
      </div>
      <div class="form-field compact"><label>Degree / Program</label><input type="text" class="form-control" data-k="degree" value="${escapeAttr(edu.degree)}" /></div>
      <div class="two-col-fields">
        <div class="form-field compact"><label>Institution</label><input type="text" class="form-control" data-k="school" value="${escapeAttr(edu.school)}" /></div>
        <div class="form-field compact"><label>Years</label><input type="text" class="form-control" data-k="date" value="${escapeAttr(edu.date)}" /></div>
      </div>
      <div class="form-field compact"><label>Honors / Coursework</label><input type="text" class="form-control" data-k="details" value="${escapeAttr(edu.details)}" /></div>
    </div>
  `).join('');
}

function renderCertificationsList() {
  el.certificationsList.innerHTML = state.cv.certifications.map((c, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">${escapeAttr(c.name || 'Certification')}</span>
        <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
      </div>
      <input type="text" class="form-control" data-k="name" value="${escapeAttr(c.name)}" placeholder="e.g. AWS Solutions Architect, 2024" />
    </div>
  `).join('');
}

function renderAwardsList() {
  el.awardsList.innerHTML = state.cv.awards.map((a, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">Award / Reference</span>
        <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
      </div>
      <input type="text" class="form-control" data-k="text" value="${escapeAttr(a.text)}" placeholder="e.g. Best Innovation Award, 2024" />
    </div>
  `).join('');
}

function renderSkillsList() {
  el.skillsList.innerHTML = state.cv.skills.map((sk, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">${escapeAttr(sk.name || 'Skill')}</span>
        <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
      </div>
      <div class="form-field compact">
        <input type="text" class="form-control" data-k="name" value="${escapeAttr(sk.name)}" placeholder="Skill name" />
      </div>
      <div class="form-field compact">
        <div class="range-label-row">
          <label>Proficiency</label>
          <span class="range-val skill-pct-val">${Math.round(sk.level)}%</span>
        </div>
        <input type="range" min="10" max="100" step="5" data-k="level" value="${Math.round(sk.level)}" />
      </div>
    </div>
  `).join('');
}

function renderLanguagesList() {
  el.languagesList.innerHTML = state.cv.languages.map((lg, idx) => `
    <div class="entry-card" data-idx="${idx}">
      <div class="entry-card-head">
        <span class="entry-card-title">${escapeAttr(lg.name || 'Language')}</span>
        <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
      </div>
      <div class="two-col-fields">
        <div class="form-field compact"><label>Language</label><input type="text" class="form-control" data-k="name" value="${escapeAttr(lg.name)}" /></div>
        <div class="form-field compact"><label>Level</label><input type="text" class="form-control" data-k="proficiency" value="${escapeAttr(lg.proficiency)}" placeholder="e.g. Fluent" /></div>
      </div>
      <div class="form-field compact">
        <label>Dot Rating (1–5)</label>
        <select class="form-control" data-k="dots">
          ${[5, 4, 3, 2, 1].map(d => `<option value="${d}" ${Number(lg.dots || 4) === d ? 'selected' : ''}>${d} / 5</option>`).join('')}
        </select>
      </div>
    </div>
  `).join('');
}

function renderInterestsList() {
  el.interestsList.innerHTML = state.cv.interests.map((item, idx) => `
    <div class="entry-card" data-idx="${idx}" style="display:flex;align-items:center;gap:8px;">
      <input type="text" class="form-control" data-k="interest" value="${escapeAttr(item)}" placeholder="Interest" />
      <button type="button" class="icon-btn danger" data-action="remove" title="Remove">×</button>
    </div>
  `).join('');
}

function applyTemplateSwitch(templateId, forceLoadSample = false) {
  const tpl = getTemplateMeta(templateId);
  const preset = deepClone(PERSONA_PRESETS[tpl.id]);

  state.templateId = tpl.id;
  state.colors = { ...tpl.defaultColors };
  state.fontId = tpl.defaultFont;
  state.photo.shape = 'default';

  const shouldLoadSample = forceLoadSample || !state.keepUserEdits || !state.hasUserEdited;
  if (shouldLoadSample && preset) {
    if (!state.photo.isCustom || forceLoadSample) {
      state.photo.src = preset.photoSrc;
      state.photo.isCustom = false;
      state.photo.zoom = 1;
      state.photo.panX = 50;
      state.photo.panY = 50;
    }
    state.cv = {
      name: preset.name,
      title: preset.title,
      summary: preset.summary,
      phone: preset.phone,
      email: preset.email,
      location: preset.location,
      linkedin: preset.linkedin,
      website: preset.website,
      experience: preset.experience,
      education: preset.education,
      projects: preset.projects,
      skills: preset.skills,
      languages: preset.languages,
      certifications: preset.certifications,
      awards: preset.awards,
      interests: preset.interests
    };
    if (forceLoadSample) {
      state.hasUserEdited = false;
    }
  }

  saveState();
  syncControlsFromState();
  renderCVPreview();
}

function updateCVFieldFromPath(path, rawValue) {
  const parts = path.split('.');
  const text = rawValue.replace(/\n/g, ' ').trim();
  state.hasUserEdited = true;

  if (parts.length === 1) {
    state.cv[parts[0]] = text;
  } else if (parts[0] === 'interests' && parts.length === 2) {
    const idx = Number(parts[1]);
    if (state.cv.interests[idx] !== undefined) state.cv.interests[idx] = text;
  } else if (parts.length === 3 && Array.isArray(state.cv[parts[0]])) {
    const arr = state.cv[parts[0]];
    const idx = Number(parts[1]);
    if (arr[idx]) arr[idx][parts[2]] = text;
  } else if (parts.length === 4 && parts[2] === 'bullets') {
    const arr = state.cv[parts[0]];
    const idx = Number(parts[1]);
    const bIdx = Number(parts[3]);
    if (arr[idx]?.bullets) arr[idx].bullets[bIdx] = text;
  }

  saveState();
  // Sync personal text inputs silently without rebuilding the live CV DOM while typing
  el.inputName.value = state.cv.name || '';
  el.inputTitle.value = state.cv.title || '';
  el.inputSummary.value = state.cv.summary || '';
  el.inputPhone.value = state.cv.phone || '';
  el.inputEmail.value = state.cv.email || '';
  el.inputLocation.value = state.cv.location || '';
  el.inputWebsite.value = state.cv.website || '';
  el.inputLinkedin.value = state.cv.linkedin || '';
}

function wireEvents() {
  // Navigation Tabs
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('.tab-panel').forEach(p => {
        p.classList.toggle('is-active', p.id === targetId);
      });
    });
  });

  // Template Selection (Dropdown & Gallery Cards)
  el.templateSelect.addEventListener('change', (e) => {
    applyTemplateSwitch(e.target.value, false);
  });

  el.templateGallery.addEventListener('click', (e) => {
    const card = e.target.closest('[data-template-id]');
    if (!card) return;
    applyTemplateSwitch(card.dataset.templateId, false);
  });

  el.btnLoadSample.addEventListener('click', () => {
    applyTemplateSwitch(state.templateId, true);
    showToast(`Loaded sample persona for ${getTemplateMeta(state.templateId).name}`);
  });

  el.toggleKeepData.addEventListener('change', (e) => {
    state.keepUserEdits = e.target.checked;
    saveState();
  });

  // Paper Size & Print Margin
  el.paperSizeSelect.addEventListener('change', (e) => {
    state.paperSize = e.target.value;
    saveState();
    renderCVPreview();
    showToast(`Paper size set to ${getPaperSpec(state.paperSize).label}`);
  });

  el.printMarginSelect.addEventListener('change', (e) => {
    state.printMargin = e.target.value;
    saveState();
    applyPaperSizeToDOM(state.paperSize, state.printMargin);
  });

  // Inline Editing Toggle
  el.toggleInlineEdit.addEventListener('change', (e) => {
    state.inlineEdit = e.target.checked;
    saveState();
    renderCVPreview();
  });

  // Direct Inline Editing on CV Preview
  el.cvPage.addEventListener('input', (e) => {
    const fieldEl = e.target.closest('[data-field]');
    if (!fieldEl) return;
    updateCVFieldFromPath(fieldEl.dataset.field, fieldEl.textContent || '');
  });

  el.cvPage.addEventListener('blur', (e) => {
    if (e.target.closest('[data-field]')) {
      syncControlsFromState();
    }
  }, true);

  // Print & PDF Export
  el.btnPrintCv.addEventListener('click', () => {
    triggerPrintCV(state);
  });

  el.btnExportPdf.addEventListener('click', async () => {
    const btn = el.btnExportPdf;
    const origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = 'Exporting PDF...';
    try {
      const result = await exportCVToPDF(el.cvPage, state);
      showToast(`Downloaded ${result.filename} (${result.paper})`);
    } catch (err) {
      console.error('PDF export error:', err);
      showToast('PDF export encountered an issue — check console.');
    } finally {
      btn.disabled = false;
      btn.innerHTML = origHtml;
    }
  });

  // Color Pickers & Palettes
  const bindColor = (inputEl, hexEl, key) => {
    inputEl.addEventListener('input', (e) => {
      state.colors[key] = e.target.value;
      hexEl.textContent = e.target.value;
      saveState();
      applyThemeCSSVars();
      renderPreviewHeaderMeta();
    });
  };
  bindColor(el.colorPrimary, el.colorPrimaryHex, 'primary');
  bindColor(el.colorAccent, el.colorAccentHex, 'accent');
  bindColor(el.colorBg, el.colorBgHex, 'bg');
  bindColor(el.colorText, el.colorTextHex, 'text');

  el.palettePresets.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-palette-idx]');
    if (!btn) return;
    const p = PALETTE_PRESETS[Number(btn.dataset.paletteIdx)];
    if (!p) return;
    state.colors = { primary: p.primary, accent: p.accent, bg: p.bg, text: p.text };
    saveState();
    syncControlsFromState();
    renderCVPreview();
    showToast(`Applied "${p.name}" palette`);
  });

  el.btnResetColors.addEventListener('click', () => {
    const tpl = getTemplateMeta(state.templateId);
    state.colors = { ...tpl.defaultColors };
    saveState();
    syncControlsFromState();
    renderCVPreview();
    showToast('Reset to template default colors');
  });

  // Typography & Scale
  el.fontFamilySelect.addEventListener('change', (e) => {
    state.fontId = e.target.value;
    saveState();
    applyThemeCSSVars();
  });

  el.contentScaleRange.addEventListener('input', (e) => {
    state.contentScale = Number(e.target.value);
    el.contentScaleVal.textContent = `${state.contentScale}%`;
    saveState();
    applyThemeCSSVars();
  });

  // Photo Upload & Framing
  el.toggleShowPhoto.addEventListener('change', (e) => {
    state.photo.show = e.target.checked;
    saveState();
    renderCVPreview();
  });

  el.photoUploadInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      state.photo.src = String(reader.result);
      state.photo.isCustom = true;
      state.hasUserEdited = true;
      saveState();
      syncControlsFromState();
      renderCVPreview();
      showToast('Profile photo updated');
    };
    reader.readAsDataURL(file);
  });

  el.avatarPresets.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-avatar-preset]');
    if (!btn) return;
    const preset = AVATAR_PRESETS[Number(btn.dataset.avatarPreset)];
    if (!preset) return;
    state.photo.src = preset.src;
    state.photo.isCustom = true;
    state.photo.show = true;
    saveState();
    syncControlsFromState();
    renderCVPreview();
  });

  el.photoShapeSelect.addEventListener('change', (e) => {
    state.photo.shape = e.target.value;
    saveState();
    renderCVPreview();
  });

  el.photoZoomRange.addEventListener('input', (e) => {
    state.photo.zoom = Number(e.target.value);
    el.photoZoomVal.textContent = `${Math.round(state.photo.zoom * 100)}%`;
    saveState();
    renderCVPreview();
  });

  el.photoPanX.addEventListener('input', (e) => {
    state.photo.panX = Number(e.target.value);
    el.photoPanXVal.textContent = `${state.photo.panX}%`;
    saveState();
    renderCVPreview();
  });

  el.photoPanY.addEventListener('input', (e) => {
    state.photo.panY = Number(e.target.value);
    el.photoPanYVal.textContent = `${state.photo.panY}%`;
    saveState();
    renderCVPreview();
  });

  // Personal Details Inputs
  const bindText = (inputEl, key) => {
    inputEl.addEventListener('input', (e) => {
      state.cv[key] = e.target.value;
      state.hasUserEdited = true;
      saveState();
      renderCVPreview();
    });
  };
  bindText(el.inputName, 'name');
  bindText(el.inputTitle, 'title');
  bindText(el.inputSummary, 'summary');
  bindText(el.inputPhone, 'phone');
  bindText(el.inputEmail, 'email');
  bindText(el.inputLocation, 'location');
  bindText(el.inputWebsite, 'website');
  bindText(el.inputLinkedin, 'linkedin');

  // Experience List Delegation
  el.btnAddExperience.addEventListener('click', () => {
    state.cv.experience.unshift({
      id: uid('exp'),
      role: 'New Role Title',
      company: 'Company Name',
      location: 'City, Country',
      date: '2024 – Present',
      bullets: ['Key achievement or measurable responsibility.']
    });
    state.hasUserEdited = true;
    saveState();
    renderExperienceList();
    renderCVPreview();
  });

  el.experienceList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const k = e.target.dataset.k;
    if (!k || !state.cv.experience[idx]) return;
    state.hasUserEdited = true;
    if (k === 'bullets') {
      state.cv.experience[idx].bullets = e.target.value.split('\n').filter(line => line.trim() !== '');
    } else {
      state.cv.experience[idx][k] = e.target.value;
      if (k === 'role' || k === 'company') {
        const titleEl = card.querySelector('.entry-card-title');
        const item = state.cv.experience[idx];
        titleEl.textContent = `${item.role || 'Position'} ${item.company ? `@ ${item.company}` : ''}`;
      }
    }
    saveState();
    renderCVPreview();
  });

  const XYZ_TEMPLATES = [
    'Accomplished [measurable outcome] as measured by [30% improvement], by implementing [automated workflow / tool].',
    'Reduced [operational bottleneck / turnaround time] by [25%], by redesigning [core process] across cross-functional teams.',
    'Delivered [key initiative] ahead of schedule, driving [18% increase in customer retention / throughput].',
    'Streamlined [reporting / deployment pipeline] for [50+ stakeholders], cutting manual effort by [10 hours/week].'
  ];
  let xyzCursor = 0;

  el.experienceList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    const idx = Number(card.dataset.idx);
    const act = btn.dataset.action;
    if (act === 'remove') {
      state.cv.experience.splice(idx, 1);
    } else if (act === 'up' && idx > 0) {
      [state.cv.experience[idx - 1], state.cv.experience[idx]] = [state.cv.experience[idx], state.cv.experience[idx - 1]];
    } else if (act === 'down' && idx < state.cv.experience.length - 1) {
      [state.cv.experience[idx + 1], state.cv.experience[idx]] = [state.cv.experience[idx], state.cv.experience[idx + 1]];
    } else if (act === 'xyz' && state.cv.experience[idx]) {
      const sample = XYZ_TEMPLATES[xyzCursor % XYZ_TEMPLATES.length];
      xyzCursor += 1;
      state.cv.experience[idx].bullets = state.cv.experience[idx].bullets || [];
      state.cv.experience[idx].bullets.push(sample);
      showToast('Added quantified XYZ bullet locally (no API key needed)');
    }
    state.hasUserEdited = true;
    saveState();
    renderExperienceList();
    renderCVPreview();
  });

  // Projects List Delegation
  el.btnAddProject.addEventListener('click', () => {
    state.cv.projects.push({
      id: uid('proj'),
      title: 'Featured Project',
      date: '2025',
      bullets: ['Built and delivered measurable impact.']
    });
    state.hasUserEdited = true;
    saveState();
    renderProjectsList();
    renderCVPreview();
  });

  el.projectsList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const k = e.target.dataset.k;
    if (!k || !state.cv.projects[idx]) return;
    state.hasUserEdited = true;
    if (k === 'bullets') {
      state.cv.projects[idx].bullets = e.target.value.split('\n').filter(l => l.trim() !== '');
    } else {
      state.cv.projects[idx][k] = e.target.value;
    }
    saveState();
    renderCVPreview();
  });

  el.projectsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.projects.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderProjectsList();
    renderCVPreview();
  });

  // Education List Delegation
  el.btnAddEducation.addEventListener('click', () => {
    state.cv.education.push({
      id: uid('edu'),
      degree: 'Bachelor of Science',
      school: 'State University',
      date: '2020 – 2024',
      details: 'Honors & relevant coursework'
    });
    state.hasUserEdited = true;
    saveState();
    renderEducationList();
    renderCVPreview();
  });

  el.educationList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const k = e.target.dataset.k;
    if (!k || !state.cv.education[idx]) return;
    state.hasUserEdited = true;
    state.cv.education[idx][k] = e.target.value;
    saveState();
    renderCVPreview();
  });

  el.educationList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.education.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderEducationList();
    renderCVPreview();
  });

  // Certifications
  el.btnAddCertification.addEventListener('click', () => {
    state.cv.certifications.push({ id: uid('cert'), name: 'Professional Certification, 2025' });
    state.hasUserEdited = true;
    saveState();
    renderCertificationsList();
    renderCVPreview();
  });

  el.certificationsList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    state.cv.certifications[idx].name = e.target.value;
    state.hasUserEdited = true;
    saveState();
    renderCVPreview();
  });

  el.certificationsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.certifications.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderCertificationsList();
    renderCVPreview();
  });

  // Awards
  el.btnAddAward.addEventListener('click', () => {
    state.cv.awards.push({ id: uid('aw'), text: 'Excellence Award — 2025' });
    state.hasUserEdited = true;
    saveState();
    renderAwardsList();
    renderCVPreview();
  });

  el.awardsList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    state.cv.awards[Number(card.dataset.idx)].text = e.target.value;
    state.hasUserEdited = true;
    saveState();
    renderCVPreview();
  });

  el.awardsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.awards.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderAwardsList();
    renderCVPreview();
  });

  // Skills
  el.btnAddSkill.addEventListener('click', () => {
    state.cv.skills.push({ id: uid('sk'), name: 'New Skill', level: 85 });
    state.hasUserEdited = true;
    saveState();
    renderSkillsList();
    renderCVPreview();
  });

  el.skillsList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const k = e.target.dataset.k;
    if (!k || !state.cv.skills[idx]) return;
    state.hasUserEdited = true;
    if (k === 'level') {
      state.cv.skills[idx].level = Number(e.target.value);
      card.querySelector('.skill-pct-val').textContent = `${state.cv.skills[idx].level}%`;
    } else {
      state.cv.skills[idx].name = e.target.value;
      card.querySelector('.entry-card-title').textContent = e.target.value || 'Skill';
    }
    saveState();
    renderCVPreview();
  });

  el.skillsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.skills.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderSkillsList();
    renderCVPreview();
  });

  // Languages
  el.btnAddLanguage.addEventListener('click', () => {
    state.cv.languages.push({ id: uid('lang'), name: 'Japanese', proficiency: 'Conversational', dots: 3 });
    state.hasUserEdited = true;
    saveState();
    renderLanguagesList();
    renderCVPreview();
  });

  el.languagesList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    const idx = Number(card.dataset.idx);
    const k = e.target.dataset.k;
    if (!k || !state.cv.languages[idx]) return;
    state.hasUserEdited = true;
    state.cv.languages[idx][k] = k === 'dots' ? Number(e.target.value) : e.target.value;
    saveState();
    renderCVPreview();
  });

  el.languagesList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.languages.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderLanguagesList();
    renderCVPreview();
  });

  // Interests
  el.btnAddInterest.addEventListener('click', () => {
    state.cv.interests.push('Photography');
    state.hasUserEdited = true;
    saveState();
    renderInterestsList();
    renderCVPreview();
  });

  el.interestsList.addEventListener('input', (e) => {
    const card = e.target.closest('.entry-card');
    if (!card) return;
    state.cv.interests[Number(card.dataset.idx)] = e.target.value;
    state.hasUserEdited = true;
    saveState();
    renderCVPreview();
  });

  el.interestsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    const card = e.target.closest('.entry-card');
    if (!btn || !card) return;
    state.cv.interests.splice(Number(card.dataset.idx), 1);
    state.hasUserEdited = true;
    saveState();
    renderInterestsList();
    renderCVPreview();
  });

  // Zoom Controls
  el.zoomOut.addEventListener('click', () => {
    state.zoomFitMode = false;
    state.zoom = Math.max(0.4, Number((state.zoom - 0.1).toFixed(2)));
    saveState();
    applyZoom();
  });

  el.zoomIn.addEventListener('click', () => {
    state.zoomFitMode = false;
    state.zoom = Math.min(1.5, Number((state.zoom + 0.1).toFixed(2)));
    saveState();
    applyZoom();
  });

  el.zoomFit.addEventListener('click', () => {
    state.zoomFitMode = true;
    saveState();
    applyZoom();
  });

  window.addEventListener('resize', () => {
    if (state.zoomFitMode) applyZoom();
  });

  // 6 CV Templates Showcase Modal
  const openTemplatesModal = () => {
    if (!el.templatesModal) return;
    el.templatesModal.hidden = false;
  };
  const closeTemplatesModal = () => {
    if (!el.templatesModal) return;
    el.templatesModal.hidden = true;
  };
  el.btnOpenTemplatesModal?.addEventListener('click', openTemplatesModal);
  el.btnCloseTemplatesModal?.addEventListener('click', closeTemplatesModal);
  el.templatesModal?.addEventListener('click', (e) => {
    if (e.target === el.templatesModal) closeTemplatesModal();
  });
  el.templatesModalGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-template-id]');
    if (!card) return;
    applyTemplateSwitch(card.dataset.templateId, false);
    closeTemplatesModal();
    showToast(`Switched to ${getTemplateMeta(state.templateId).name}`);
  });

  // Phone Sync Modal (QR Code + #sync= URL + JSON Backup)
  const openSyncModal = () => {
    if (!el.syncModal) return;
    refreshSyncModalUI();
    el.syncModal.hidden = false;
  };
  const closeSyncModal = () => {
    if (!el.syncModal) return;
    el.syncModal.hidden = true;
  };
  el.btnPhoneSync?.addEventListener('click', openSyncModal);
  el.btnCloseSyncModal?.addEventListener('click', closeSyncModal);
  el.syncModal?.addEventListener('click', (e) => {
    if (e.target === el.syncModal) closeSyncModal();
  });

  el.btnCopySyncUrl?.addEventListener('click', async () => {
    const url = el.syncUrlInput?.value || '';
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Copied phone sync link to clipboard');
    } catch {
      el.syncUrlInput.select();
      document.execCommand('copy');
      showToast('Copied phone sync link');
    }
  });

  el.btnExportJson?.addEventListener('click', exportJsonBackup);
  el.inputImportJson?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) importJsonBackup(file);
    e.target.value = '';
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeTemplatesModal();
      closeSyncModal();
    }
  });

  // Mobile View Toggle (< 860px)
  document.querySelectorAll('.mobile-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.dataset.mobileView;
      if (view === 'templates') {
        openTemplatesModal();
        return;
      }
      document.querySelectorAll('.mobile-view-btn').forEach(b => {
        b.classList.toggle('is-active', b === btn);
      });
      if (el.appShell) el.appShell.dataset.mobileView = view;
      if (view === 'preview') applyZoom();
    });
  });

  window.addEventListener('hashchange', async () => {
    if (await loadFromUrlHashIfPresent()) {
      syncControlsFromState();
      renderCVPreview();
    }
  });
}

// =========================================================
// PHONE SYNC (#sync= URL HASH + JSON BACKUP + ISO QR SVG)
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

async function compressStringDeflate(str) {
  const rawBytes = new TextEncoder().encode(str);
  if (typeof CompressionStream === 'undefined') {
    return { prefix: '', encoded: bytesToBase64Url(rawBytes) };
  }
  const cs = new CompressionStream('deflate-raw');
  const writer = cs.writable.getWriter();
  writer.write(rawBytes);
  writer.close();
  const buf = await new Response(cs.readable).arrayBuffer();
  return { prefix: 'z.', encoded: bytesToBase64Url(new Uint8Array(buf)) };
}

async function decompressSyncToken(token) {
  if (token.startsWith('z.') && typeof DecompressionStream !== 'undefined') {
    const bytes = base64UrlToBytes(token.slice(2));
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(bytes);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new TextDecoder().decode(new Uint8Array(buf));
  }
  return new TextDecoder().decode(base64UrlToBytes(token));
}

function buildCompactSyncPayload() {
  const avIdx = AVATAR_PRESETS.findIndex(av => av.src === state.photo.src);
  return {
    v: 1,
    t: state.templateId,
    p: state.paperSize,
    m: state.printMargin,
    f: state.fontId,
    s: state.contentScale,
    c: state.colors,
    ph: {
      sh: state.photo.show,
      sp: state.photo.shape,
      av: avIdx >= 0 ? avIdx : 0,
      z: state.photo.zoom,
      x: state.photo.panX,
      y: state.photo.panY
    },
    cv: state.cv
  };
}

async function buildSyncUrl() {
  const payload = buildCompactSyncPayload();
  const { prefix, encoded } = await compressStringDeflate(JSON.stringify(payload));
  const baseUrl = window.location.href.split('#')[0];
  return `${baseUrl}#sync=${prefix}${encoded}`;
}

async function loadFromUrlHashIfPresent() {
  const hash = window.location.hash || '';
  if (!hash.startsWith('#sync=')) return false;
  try {
    const jsonStr = await decompressSyncToken(hash.slice(6));
    const data = JSON.parse(jsonStr);
    if (!data || !data.cv) return false;
    const tpl = getTemplateMeta(data.t);
    state.templateId = tpl.id;
    state.paperSize = PAPER_SIZES[data.p] ? data.p : 'a4';
    state.printMargin = data.m === 'standard' ? 'standard' : 'bleed';
    state.fontId = data.f || tpl.defaultFont;
    state.contentScale = Number(data.s) || 100;
    state.colors = { ...tpl.defaultColors, ...(data.c || {}) };
    if (data.ph) {
      const avIdx = Number(data.ph.av);
      const avSrc = AVATAR_PRESETS[avIdx]?.src || AVATAR_PRESETS[0].src;
      state.photo = {
        src: avSrc,
        isCustom: false,
        show: data.ph.sh !== false,
        shape: data.ph.sp || 'default',
        zoom: Number(data.ph.z) || 1,
        panX: Number(data.ph.x ?? 50),
        panY: Number(data.ph.y ?? 50)
      };
    }
    state.cv = { ...state.cv, ...data.cv };
    state.hasUserEdited = true;
    saveState();
    showToast('Synced CV loaded from phone sync link');
    return true;
  } catch (err) {
    console.warn('Could not parse #sync= link:', err);
    return false;
  }
}

function exportJsonBackup() {
  const safeName = (state.cv.name || 'Curriculum-Vitae')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${safeName || 'ResumeCraft'}-Backup.resumecraft.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    a.remove();
    URL.revokeObjectURL(url);
  }, 1500);
  showToast('Downloaded full CV backup (.json)');
}

function importJsonBackup(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(String(reader.result));
      if (!imported || !imported.cv) throw new Error('Invalid ResumeCraft backup file.');
      const base = createInitialState();
      state = {
        ...base,
        ...imported,
        colors: { ...base.colors, ...(imported.colors || {}) },
        photo: { ...base.photo, ...(imported.photo || {}) },
        cv: { ...base.cv, ...(imported.cv || {}) },
        hasUserEdited: true
      };
      saveState();
      syncControlsFromState();
      renderCVPreview();
      if (el.syncModal) el.syncModal.hidden = true;
      showToast('CV backup imported successfully');
    } catch {
      showToast('Invalid CV backup file (.json)');
    }
  };
  reader.readAsText(file);
}

async function refreshSyncModalUI() {
  if (el.syncUrlInput) el.syncUrlInput.value = 'Generating sync link...';
  const syncUrl = await buildSyncUrl();
  if (el.syncUrlInput) el.syncUrlInput.value = syncUrl;
  if (el.syncPhotoNote) {
    el.syncPhotoNote.textContent = state.photo.isCustom
      ? 'Note: Custom photo uses .json backup; link syncs text & style.'
      : 'Syncs all CV text, template, colors & paper size.';
  }
  if (el.syncQrBox) {
    const svg = generateQrSvg(syncUrl);
    el.syncQrBox.innerHTML = svg || '<span style="font-size:11px;color:#64748b;text-align:center;">CV too long for QR.<br/>Copy Sync Link or download .json backup.</span>';
  }
}

// Pure ISO/IEC 18004 Byte-Mode QR Code SVG Generator (ECC Level L, Versions 1–40)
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

function rsGeneratorPoly(deg) {
  let poly = [1];
  for (let i = 0; i < deg; i++) {
    const next = new Array(poly.length + 1).fill(0);
    const factor = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= poly[j] === 0 ? 0 : GF_EXP[(GF_LOG[poly[j]] + GF_LOG[factor]) % 255];
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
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

function generateQrSvg(text) {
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

  const align = QR_ALIGN_POS[ver];
  for (const ar of align) {
    for (const ac of align) {
      if ((ar <= 8 && ac <= 8) || (ar <= 8 && ac >= size - 8) || (ar >= size - 8 && ac <= 8)) continue;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          setFunc(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
        }
      }
    }
  }

  setFunc(size - 8, 8, true);

  // Reserve format info modules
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

  // Version info for ver >= 7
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

  // Place data bits with Mask 0 ((r + c) % 2 === 0)
  const mask = 0;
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

  // Format Info (ECC L = 01, mask = 0)
  const fmtData = (1 << 3) | mask;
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

// Initialize App
(async function initApp() {
  await loadFromUrlHashIfPresent();
  buildStaticUI();
  syncControlsFromState();
  renderCVPreview();
  wireEvents();
})();

