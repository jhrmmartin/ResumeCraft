// cv-preview-renderers.js — React Live Preview Renderers for the 6 Curriculum Vitae Templates

import {
  getCvThemeColors,
  getFallbackPortraitDataUrl
} from './cv-templates-data.js';

function getVisibleBullets(bullets) {
  return (Array.isArray(bullets) ? bullets : []).filter(b => b && b.visible !== false && b.text && b.text.trim());
}

function getContactItems(pi) {
  const out = [];
  if (pi.phone?.trim()) out.push({ label: 'Phone', value: pi.phone.trim(), icon: 'phone' });
  if (pi.email?.trim()) out.push({ label: 'Email', value: pi.email.trim(), icon: 'email' });
  if (pi.location?.trim()) out.push({ label: 'Location', value: pi.location.trim(), icon: 'location' });
  if (pi.linkedin?.trim()) out.push({ label: 'LinkedIn', value: pi.linkedin.trim(), icon: 'linkedin' });
  if (pi.github?.trim()) out.push({ label: 'GitHub', value: pi.github.trim(), icon: 'web' });
  if (pi.website?.trim()) out.push({ label: 'Web', value: pi.website.trim(), icon: 'web' });
  return out;
}

function renderIconSvg(e, kind, color = 'currentColor') {
  const paths = {
    phone: 'M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z',
    email: 'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z',
    location: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',
    web: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z',
    linkedin: 'M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z'
  };
  return e.jsx('svg', {
    viewBox: '0 0 24 24',
    width: 12,
    height: 12,
    fill: color,
    style: { flexShrink: 0 },
    'aria-hidden': 'true',
    children: e.jsx('path', { d: paths[kind] || paths.web })
  });
}

function getFontFamilies(fontPairing, defaultHeading, defaultBody) {
  if (fontPairing === 'serif') {
    return {
      heading: "'Source Serif 4', Georgia, serif",
      body: "'Source Serif 4', Georgia, serif"
    };
  }
  if (fontPairing === 'editorial') {
    return {
      heading: "'Fraunces', Georgia, serif",
      body: "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
    };
  }
  return {
    heading: defaultHeading || "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif",
    body: defaultBody || "'Plus Jakarta Sans', 'Inter', system-ui, sans-serif"
  };
}

function getDensityScale(density) {
  if (density === 'compact') return 0.92;
  if (density === 'comfortable') return 1.06;
  return 1;
}

function splitNameLines(name) {
  const parts = String(name || 'YOUR NAME').trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return [name || 'YOUR NAME', ''];
  if (parts.length === 2) return [parts[0], parts[1]];
  return [parts.slice(0, -1).join(' '), parts[parts.length - 1]];
}

function extractSkillChips(resume) {
  const vis = (resume.skills || []).filter(s => s.visible !== false && ((s.items && s.items.length > 0) || s.category?.trim()));
  const flat = [];
  vis.forEach((grp, idx) => {
    const label = grp.category?.trim();
    const items = (grp.items || []).filter(Boolean);
    if (items.length > 0 && flat.length < 10) {
      items.slice(0, 4).forEach((item, j) => {
        if (flat.length < 9) {
          flat.push({
            id: `${grp.id}-${j}`,
            name: item,
            level: Math.max(68, 95 - (idx * 6 + j * 4))
          });
        }
      });
    } else if (label) {
      flat.push({ id: grp.id, name: label, level: Math.max(70, 92 - idx * 6) });
    }
  });
  return flat;
}

export function renderCvTemplatePreview({ resume, e, paper, bodyFontFamily, headingFontFamily }) {
  const colors = getCvThemeColors(resume);
  const pi = resume.personalInfo || {};
  const photoUrl = pi.photoDataUrl || getFallbackPortraitDataUrl(resume.templateId);
  const scale = getDensityScale(resume.theme?.density);
  const contacts = getContactItems(pi);
  const visibleExp = (resume.experience || []).filter(x => x.visible !== false && (x.company?.trim() || x.role?.trim()));
  const visibleEdu = (resume.education || []).filter(x => x.visible !== false && (x.school?.trim() || x.degree?.trim()));
  const visibleProj = (resume.projects || []).filter(x => x.visible !== false && x.name?.trim());
  const visibleCerts = (resume.certifications || []).filter(x => x.visible !== false && x.name?.trim());
  const visibleLead = (resume.leadership || []).filter(x => x.visible !== false && (x.organization?.trim() || x.role?.trim()));
  const visibleCustom = (resume.customItems || []).filter(x => x.visible !== false && (x.heading?.trim() || x.subheading?.trim() || getVisibleBullets(x.bullets).length > 0));
  const renderCustomSec = (headFn) => visibleCustom.length > 0 && e.jsxs("section", {
    children: [
      headFn(resume.sectionTitles?.custom || "Additional Information & References"),
      visibleCustom.map(ci => {
        const bullets = getVisibleBullets(ci.bullets);
        return e.jsxs("div", {
          style: { marginBottom: "6px" },
          children: [
            e.jsxs("div", {
              style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" },
              children: [
                e.jsx("strong", { style: { fontSize: `${10.4 * scale}px` }, children: ci.heading }),
                ci.dateRange?.trim() && e.jsx("span", { style: { fontSize: `${9.6 * scale}px`, color: colors.accent }, children: ci.dateRange })
              ]
            }),
            ci.subheading?.trim() && e.jsx("div", { style: { fontSize: `${9.8 * scale}px`, color: "#475569" }, children: ci.subheading }),
            bullets.length > 0 && e.jsx("ul", { style: { margin: "2px 0 0", paddingLeft: "16px", fontSize: `${9.8 * scale}px` }, children: bullets.map(b => e.jsx("li", { children: b.text }, b.id)) })
          ]
        }, ci.id);
      })
    ]
  });
  const skillChips = extractSkillChips(resume);
  const showPhoto = pi.photoShape !== 'hidden';
  const fonts = getFontFamilies(resume.theme?.fontPairing, headingFontFamily, bodyFontFamily);

  const photoBorderRadius = (defaultCircle) => {
    if (pi.photoShape === 'square') return '4px';
    if (pi.photoShape === 'rounded') return '9999px';
    return defaultCircle ? '9999px' : '4px';
  };

  const renderPhotoImg = (sizePx, borderStr, defaultCircle = true, extraStyle = {}) => {
    if (!showPhoto || !photoUrl) return null;
    return e.jsx('img', {
      src: photoUrl,
      alt: `${pi.fullName || 'Candidate'} portrait`,
      style: {
        width: `${sizePx}px`,
        height: `${sizePx}px`,
        objectFit: 'cover',
        borderRadius: photoBorderRadius(defaultCircle),
        border: borderStr,
        display: 'block',
        flexShrink: 0,
        ...extraStyle
      }
    });
  };

  // =========================================================
  // 1. CV 1: EXECUTIVE NAVY & GOLD
  // =========================================================
  if (resume.templateId === 'cv-navy-gold') {
    const sideHeading = (txt) => e.jsx('h3', {
      style: {
        margin: '0 0 8px',
        fontSize: `${10.5 * scale}px`,
        fontWeight: 700,
        letterSpacing: '0.14em',
        color: colors.accent,
        paddingBottom: '4px',
        borderBottom: '1px solid rgba(255,255,255,0.22)',
        textTransform: 'uppercase'
      },
      children: txt
    });
    const mainHeading = (txt) => e.jsx('h2', {
      style: {
        margin: '0 0 7px',
        fontSize: `${11.5 * scale}px`,
        fontWeight: 700,
        letterSpacing: '0.12em',
        color: colors.primary,
        paddingBottom: '4px',
        borderBottom: `1.5px solid ${colors.accent}`,
        textTransform: 'uppercase'
      },
      children: txt
    });

    return e.jsxs('div', {
      className: 'cv-print-root',
      style: {
        display: 'grid',
        gridTemplateColumns: '32% 68%',
        width: '100%',
        minHeight: `${paper.heightPx}px`,
        backgroundColor: colors.bg,
        color: '#1f2937',
        fontFamily: fonts.body,
        fontSize: `${10.8 * scale}px`,
        lineHeight: 1.44
      },
      children: [
        e.jsxs('aside', {
          style: {
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            padding: '26px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          },
          children: [
            showPhoto && e.jsx('div', {
              style: { display: 'flex', justifyContent: 'center' },
              children: renderPhotoImg(118, '3px solid #ffffff', true)
            }),
            contacts.length > 0 && e.jsxs('section', {
              children: [
                sideHeading('Contact'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '5px', fontSize: `${9.8 * scale}px`, opacity: 0.94, wordBreak: 'break-word' },
                  children: contacts.map((c, i) => e.jsx('div', { children: c.value }, i))
                })
              ]
            }),
            skillChips.length > 0 && e.jsxs('section', {
              children: [
                sideHeading('Skills'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '8px' },
                  children: skillChips.map(sk => e.jsxs('div', {
                    children: [
                      e.jsx('div', { style: { fontSize: `${9.8 * scale}px`, fontWeight: 500, marginBottom: '3px' }, children: sk.name }),
                      e.jsxs('div', {
                        style: { display: 'flex', alignItems: 'center', gap: '6px' },
                        children: [
                          e.jsx('div', {
                            style: { flex: 1, height: '6px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '3px', overflow: 'hidden' },
                            children: e.jsx('div', { style: { width: `${sk.level}%`, height: '100%', backgroundColor: colors.accent, borderRadius: '3px' } })
                          }),
                          e.jsx('span', { style: { fontSize: `${9 * scale}px`, fontWeight: 700, color: colors.accent, minWidth: '24px', textAlign: 'right' }, children: `${sk.level}%` })
                        ]
                      })
                    ]
                  }, sk.id))
                })
              ]
            }),
            visibleCerts.length > 0 && e.jsxs('section', {
              children: [
                sideHeading(resume.sectionTitles?.certifications || 'Certifications'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '5px', fontSize: `${9.8 * scale}px`, opacity: 0.92 },
                  children: visibleCerts.map(c => e.jsx('div', { children: [c.name, c.date].filter(Boolean).join(', ') }, c.id))
                })
              ]
            }),
            visibleLead.length > 0 && e.jsxs('section', {
              children: [
                sideHeading(resume.sectionTitles?.leadership || 'Leadership'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '6px', fontSize: `${9.8 * scale}px`, opacity: 0.92 },
                  children: visibleLead.map(l => e.jsxs('div', {
                    children: [
                      e.jsx('div', { style: { fontWeight: 600 }, children: l.role }),
                      e.jsx('div', { style: { opacity: 0.85 }, children: l.organization })
                    ]
                  }, l.id))
                })
              ]
            })
          ]
        }),
        e.jsxs('main', {
          style: { padding: '28px 28px 24px', display: 'flex', flexDirection: 'column', gap: '14px' },
          children: [
            e.jsxs('header', {
              children: [
                e.jsx('h1', {
                  style: {
                    margin: 0,
                    fontFamily: resume.theme?.fontPairing === 'sans' ? "'Fraunces', Georgia, serif" : fonts.heading,
                    fontSize: `${28 * scale}px`,
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    color: colors.primary,
                    lineHeight: 1.08,
                    textTransform: 'uppercase'
                  },
                  children: pi.fullName || 'Your Full Name'
                }),
                pi.headline?.trim() && e.jsx('div', {
                  style: { marginTop: '4px', fontSize: `${11 * scale}px`, fontWeight: 600, letterSpacing: '0.14em', color: colors.accent, textTransform: 'uppercase' },
                  children: pi.headline
                })
              ]
            }),
            resume.summary?.trim() && e.jsxs('section', {
              children: [
                mainHeading(resume.sectionTitles?.summary || 'Profile'),
                e.jsx('p', { style: { margin: 0, fontSize: `${10.4 * scale}px`, lineHeight: 1.5 }, children: resume.summary })
              ]
            }),
            visibleExp.length > 0 && e.jsxs('section', {
              children: [
                mainHeading(resume.sectionTitles?.experience || 'Work Experience'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '10px' },
                  children: visibleExp.map(exp => {
                    const dates = [exp.startDate, exp.endDate].filter(Boolean).join(' – ');
                    const bullets = getVisibleBullets(exp.bullets);
                    return e.jsxs('div', {
                      children: [
                        e.jsxs('div', {
                          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' },
                          children: [
                            e.jsx('strong', { style: { fontSize: `${10.8 * scale}px` }, children: [exp.role, exp.company].filter(Boolean).join(', ') }),
                            dates && e.jsx('span', { style: { fontSize: `${9.8 * scale}px`, fontWeight: 600, color: colors.accent, whiteSpace: 'nowrap' }, children: dates })
                          ]
                        }),
                        exp.location?.trim() && e.jsx('div', { style: { fontSize: `${9.6 * scale}px`, fontStyle: 'italic', color: '#64748b' }, children: exp.location }),
                        bullets.length > 0 && e.jsx('ul', {
                          style: { margin: '4px 0 0', paddingLeft: '16px', fontSize: `${10 * scale}px`, lineHeight: 1.44 },
                          children: bullets.map(b => e.jsx('li', { style: { marginBottom: '2px' }, children: b.text }, b.id))
                        })
                      ]
                    }, exp.id);
                  })
                })
              ]
            }),
            visibleEdu.length > 0 && e.jsxs('section', {
              children: [
                mainHeading(resume.sectionTitles?.education || 'Education'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '8px' },
                  children: visibleEdu.map(edu => {
                    const deg = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ');
                    const dates = [edu.startDate, edu.endDate].filter(Boolean).join(' – ');
                    const bullets = getVisibleBullets(edu.bullets);
                    return e.jsxs('div', {
                      children: [
                        e.jsxs('div', {
                          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '10px' },
                          children: [
                            e.jsx('strong', { style: { fontSize: `${10.6 * scale}px` }, children: [deg || edu.school, deg && edu.school ? ` — ${edu.school}` : ''].join('') }),
                            dates && e.jsx('span', { style: { fontSize: `${9.8 * scale}px`, fontWeight: 600, color: colors.accent, whiteSpace: 'nowrap' }, children: dates })
                          ]
                        }),
                        (edu.gpa || edu.honors) && e.jsx('div', {
                          style: { fontSize: `${9.8 * scale}px`, color: '#475569' },
                          children: [edu.gpa ? `GPA: ${edu.gpa}` : '', edu.honors].filter(Boolean).join(' • ')
                        }),
                        bullets.length > 0 && e.jsx('ul', {
                          style: { margin: '3px 0 0', paddingLeft: '16px', fontSize: `${10 * scale}px` },
                          children: bullets.map(b => e.jsx('li', { children: b.text }, b.id))
                        })
                      ]
                    }, edu.id);
                  })
                })
              ]
            }),
            visibleProj.length > 0 && e.jsxs('section', {
              children: [
                mainHeading(resume.sectionTitles?.projects || 'Projects & Achievements'),
                e.jsx('ul', {
                  style: { margin: 0, paddingLeft: '16px', fontSize: `${10 * scale}px`, lineHeight: 1.44 },
                  children: visibleProj.map(pr => {
                    const b0 = getVisibleBullets(pr.bullets)[0];
                    return e.jsxs('li', {
                      style: { marginBottom: '3px' },
                      children: [
                        e.jsx('strong', { children: pr.name }),
                        pr.dateRange ? ` (${pr.dateRange})` : '',
                        b0 ? ` — ${b0.text}` : pr.subtitle ? ` — ${pr.subtitle}` : ''
                      ]
                    }, pr.id);
                  })
                })
              ]
            }),
            renderCustomSec(mainHeading)
          ]
        })
      ]
    });
  }

  // =========================================================
  // 2. CV 2: MODERN TECH BANNER
  // =========================================================
  if (resume.templateId === 'cv-modern-tech') {
    const [n1, n2] = splitNameLines(pi.fullName);
    const mtHead = (txt) => e.jsx('h2', {
      style: { margin: '0 0 8px', fontFamily: fonts.heading, fontSize: `${15 * scale}px`, fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase', color: '#111827' },
      children: txt
    });
    const renderDots = (pct) => {
      const score = (pct / 100) * 5;
      return e.jsx('div', {
        style: { display: 'flex', alignItems: 'center', gap: '4px' },
        children: [1, 2, 3, 4, 5].map(idx => {
          let bg = '#cbd5e1';
          if (score >= idx - 0.15) bg = colors.accent;
          else if (score >= idx - 0.65) bg = `linear-gradient(90deg, ${colors.accent} 50%, #cbd5e1 50%)`;
          return e.jsx('span', { style: { width: '18px', height: '18px', borderRadius: '9999px', display: 'inline-block', background: bg } }, idx);
        })
      });
    };

    return e.jsxs('div', {
      className: 'cv-print-root',
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minHeight: `${paper.heightPx}px`,
        backgroundColor: colors.bg,
        color: '#1f2937',
        fontFamily: fonts.body,
        fontSize: `${10.8 * scale}px`,
        position: 'relative'
      },
      children: [
        e.jsxs('header', {
          style: {
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            padding: '22px 32px',
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            position: 'relative',
            overflow: 'hidden'
          },
          children: [
            e.jsx('svg', {
              viewBox: '0 0 200 180',
              fill: 'none',
              stroke: 'rgba(255,255,255,0.28)',
              strokeWidth: 1.2,
              style: { position: 'absolute', top: '-10px', left: '-10px', width: '165px', height: '145px', pointerEvents: 'none' },
              'aria-hidden': 'true',
              children: [
                e.jsx('circle', { cx: 52, cy: 48, r: 90 }),
                e.jsx('ellipse', { cx: 52, cy: 48, rx: 60, ry: 90 }),
                e.jsx('ellipse', { cx: 52, cy: 48, rx: 32, ry: 90 }),
                e.jsx('path', { d: 'M-38,20 Q52,36 142,20' }),
                e.jsx('path', { d: 'M-38,76 Q52,60 142,76' })
              ]
            }),
            showPhoto && e.jsx('div', { style: { position: 'relative', zIndex: 2 }, children: renderPhotoImg(136, '5px solid #ffffff', true) }),
            e.jsxs('div', {
              style: { position: 'relative', zIndex: 2, flex: 1 },
              children: [
                e.jsxs('h1', {
                  style: { margin: 0, fontFamily: fonts.heading, fontSize: `${32 * scale}px`, fontWeight: 800, letterSpacing: '0.03em', lineHeight: 1.03, textTransform: 'uppercase', display: 'flex', flexDirection: 'column' },
                  children: [e.jsx('span', { children: n1 }), n2 && e.jsx('span', { children: n2 })]
                }),
                pi.headline?.trim() && e.jsx('div', { style: { marginTop: '5px', fontSize: `${13 * scale}px`, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.92 }, children: pi.headline }),
                resume.summary?.trim() && e.jsx('p', { style: { margin: '9px 0 0', fontSize: `${10.6 * scale}px`, lineHeight: 1.44, opacity: 0.88, maxWidth: '450px' }, children: resume.summary })
              ]
            })
          ]
        }),
        e.jsxs('div', {
          style: { flex: 1, padding: '24px 32px 28px', display: 'grid', gridTemplateColumns: '41% 1px 1fr', gap: '22px', position: 'relative', zIndex: 2 },
          children: [
            e.jsxs('div', {
              style: { display: 'flex', flexDirection: 'column', gap: '16px' },
              children: [
                contacts.length > 0 && e.jsxs('section', {
                  children: [
                    mtHead('Contact'),
                    e.jsx('div', {
                      style: { display: 'flex', flexDirection: 'column', gap: '7px', fontSize: `${10.4 * scale}px` },
                      children: contacts.map((c, i) => e.jsxs('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'break-word' }, children: [renderIconSvg(e, c.icon, '#111827'), e.jsx('span', { children: c.value })] }, i))
                    })
                  ]
                }),
                visibleEdu.length > 0 && e.jsxs('section', {
                  children: [
                    mtHead(resume.sectionTitles?.education || 'Education'),
                    visibleEdu.map(edu => {
                      const deg = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ');
                      const dates = [edu.startDate, edu.endDate].filter(Boolean).join(' - ');
                      return e.jsxs('div', {
                        style: { marginBottom: '8px' },
                        children: [
                          e.jsx('div', { style: { fontWeight: 700, fontSize: `${10.8 * scale}px` }, children: deg || edu.school }),
                          deg && edu.school && e.jsx('div', { style: { fontSize: `${10.2 * scale}px`, color: '#4b5563' }, children: edu.school }),
                          dates && e.jsx('div', { style: { fontSize: `${10 * scale}px`, color: '#6b7280' }, children: dates })
                        ]
                      }, edu.id);
                    })
                  ]
                }),
                visibleCerts.length > 0 && e.jsxs('section', {
                  children: [
                    mtHead(resume.sectionTitles?.certifications || 'Certification'),
                    e.jsx('ul', {
                      style: { margin: 0, paddingLeft: '16px', fontSize: `${10.2 * scale}px`, lineHeight: 1.48 },
                      children: visibleCerts.map(c => e.jsx('li', { children: [c.name, c.issuer].filter(Boolean).join(' — ') }, c.id))
                    })
                  ]
                })
              ]
            }),
            e.jsx('div', { style: { backgroundColor: '#94a3b8', width: '1px', height: '100%' } }),
            e.jsxs('div', {
              style: { display: 'flex', flexDirection: 'column', gap: '16px' },
              children: [
                visibleExp.length > 0 && e.jsxs('section', {
                  children: [
                    mtHead(resume.sectionTitles?.experience || 'Experience'),
                    visibleExp.map(exp => {
                      const dates = [exp.startDate, exp.endDate].filter(Boolean).join(' - ');
                      const bullets = getVisibleBullets(exp.bullets);
                      return e.jsxs('div', {
                        style: { marginBottom: '10px' },
                        children: [
                          e.jsxs('div', {
                            style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' },
                            children: [
                              e.jsx('strong', { style: { fontSize: `${11 * scale}px`, textTransform: 'uppercase' }, children: exp.role }),
                              dates && e.jsx('span', { style: { fontSize: `${10 * scale}px`, color: '#6b7280', whiteSpace: 'nowrap' }, children: dates })
                            ]
                          }),
                          exp.company && e.jsx('div', { style: { fontSize: `${10.4 * scale}px`, color: '#6b7280', marginBottom: '3px' }, children: exp.company }),
                          bullets.length > 0 && e.jsx('ul', {
                            style: { margin: 0, paddingLeft: '16px', fontSize: `${10.1 * scale}px`, lineHeight: 1.42, color: '#374151' },
                            children: bullets.map(b => e.jsx('li', { style: { marginBottom: '2px' }, children: b.text }, b.id))
                          })
                        ]
                      }, exp.id);
                    })
                  ]
                }),
                visibleProj.length > 0 && e.jsxs('section', {
                  children: [
                    mtHead(resume.sectionTitles?.projects || 'Projects'),
                    visibleProj.slice(0, 2).map(pr => e.jsxs('div', {
                      style: { marginBottom: '7px' },
                      children: [
                        e.jsxs('div', {
                          style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' },
                          children: [
                            e.jsx('strong', { style: { fontSize: `${10.6 * scale}px` }, children: pr.name }),
                            pr.dateRange && e.jsx('span', { style: { fontSize: `${9.8 * scale}px`, color: '#6b7280' }, children: pr.dateRange })
                          ]
                        }),
                        getVisibleBullets(pr.bullets)[0] && e.jsx('div', { style: { fontSize: `${10 * scale}px`, color: '#374151' }, children: getVisibleBullets(pr.bullets)[0].text })
                      ]
                    }, pr.id))
                  ]
                }),
                skillChips.length > 0 && e.jsxs('section', {
                  children: [
                    mtHead('Skills'),
                    e.jsx('div', {
                      style: { display: 'flex', flexDirection: 'column', gap: '7px' },
                      children: skillChips.slice(0, 6).map(sk => e.jsxs('div', {
                        style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' },
                        children: [
                          e.jsx('span', { style: { fontSize: `${10.6 * scale}px`, fontWeight: 500 }, children: sk.name }),
                          renderDots(sk.level)
                        ]
                      }, sk.id))
                    })
                  ]
                })
              ]
            }),
            renderCustomSec(mtHead)
          ]
        })
      ]
    });
  }

  // =========================================================
  // 3. CV 3: CLASSIC TEAL SIDEBAR
  // =========================================================
  if (resume.templateId === 'cv-classic-teal') {
    const ctSideH = (txt) => e.jsxs('div', {
      style: { marginBottom: '9px' },
      children: [
        e.jsx('h3', { style: { margin: 0, fontSize: `${12 * scale}px`, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }, children: txt }),
        e.jsx('div', { style: { width: '28px', height: '2px', backgroundColor: 'currentColor', marginTop: '4px' } })
      ]
    });
    const ctMainH = (txt) => e.jsxs('div', {
      style: { marginBottom: '8px' },
      children: [
        e.jsx('h2', { style: { margin: 0, fontSize: `${12.5 * scale}px`, fontWeight: 700, letterSpacing: '0.06em', color: colors.primary, textTransform: 'uppercase' }, children: txt }),
        e.jsx('div', { style: { width: '32px', height: '2px', backgroundColor: colors.primary, marginTop: '3px' } })
      ]
    });

    return e.jsxs('div', {
      className: 'cv-print-root',
      style: {
        display: 'grid',
        gridTemplateColumns: '33% 67%',
        width: '100%',
        minHeight: `${paper.heightPx}px`,
        backgroundColor: colors.bg,
        color: '#1e293b',
        fontFamily: fonts.body,
        fontSize: `${10.5 * scale}px`,
        lineHeight: 1.42
      },
      children: [
        e.jsxs('aside', {
          style: {
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            padding: '22px 18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          },
          children: [
            showPhoto && e.jsx('div', {
              style: { display: 'flex', justifyContent: 'center' },
              children: renderPhotoImg(108, '2px solid #ffffff', true)
            }),
            contacts.length > 0 && e.jsxs('section', {
              children: [
                ctSideH('Contact'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '7px', fontSize: `${9.8 * scale}px` },
                  children: contacts.map((c, i) => e.jsxs('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'break-word' }, children: [renderIconSvg(e, c.icon, colors.primaryInk), e.jsx('span', { children: c.value })] }, i))
                })
              ]
            }),
            skillChips.length > 0 && e.jsxs('section', {
              children: [
                ctSideH('Skills'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '7px' },
                  children: skillChips.map(sk => e.jsxs('div', {
                    children: [
                      e.jsx('div', { style: { fontSize: `${9.8 * scale}px`, marginBottom: '3px' }, children: sk.name }),
                      e.jsx('div', {
                        style: { width: '100%', height: '6px', backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: '9999px', overflow: 'hidden' },
                        children: e.jsx('div', { style: { width: `${sk.level}%`, height: '100%', backgroundColor: colors.accent, borderRadius: '9999px' } })
                      })
                    ]
                  }, sk.id))
                })
              ]
            }),
            visibleCerts.length > 0 && e.jsxs('section', {
              children: [
                ctSideH('Certifications'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '5px', fontSize: `${9.8 * scale}px` },
                  children: visibleCerts.map(c => e.jsx('div', { children: c.name }, c.id))
                })
              ]
            })
          ]
        }),
        e.jsxs('main', {
          style: { padding: '20px 26px', display: 'flex', flexDirection: 'column', gap: '14px' },
          children: [
            e.jsxs('header', {
              style: { backgroundColor: '#f3f4f6', padding: '18px 16px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' },
              children: [
                e.jsx('h1', { style: { margin: 0, fontFamily: fonts.heading, fontSize: `${23 * scale}px`, fontWeight: 700, letterSpacing: '0.08em', color: '#111827', textTransform: 'uppercase' }, children: pi.fullName || 'Your Full Name' }),
                e.jsx('div', { style: { width: '150px', height: '1px', backgroundColor: '#4b5563', margin: '7px 0 6px' } }),
                pi.headline?.trim() && e.jsx('div', { style: { fontSize: `${11.2 * scale}px`, letterSpacing: '0.14em', color: '#4b5563', textTransform: 'uppercase', fontWeight: 500 }, children: pi.headline })
              ]
            }),
            resume.summary?.trim() && e.jsxs('section', {
              children: [
                ctMainH(resume.sectionTitles?.summary || 'Summary'),
                e.jsx('p', { style: { margin: 0, fontSize: `${10.2 * scale}px`, lineHeight: 1.5 }, children: resume.summary })
              ]
            }),
            visibleExp.length > 0 && e.jsxs('section', {
              children: [
                ctMainH(resume.sectionTitles?.experience || 'Experience'),
                visibleExp.map(exp => {
                  const dates = [exp.startDate, exp.endDate].filter(Boolean).join(' - ');
                  const bullets = getVisibleBullets(exp.bullets);
                  return e.jsxs('div', {
                    style: { marginBottom: '9px' },
                    children: [
                      e.jsxs('div', {
                        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' },
                        children: [
                          e.jsx('strong', { style: { fontSize: `${10.6 * scale}px`, color: '#111827' }, children: exp.role }),
                          dates && e.jsx('span', { style: { fontSize: `${9.8 * scale}px`, fontWeight: 700, color: colors.primary, whiteSpace: 'nowrap' }, children: dates })
                        ]
                      }),
                      exp.company && e.jsx('div', { style: { fontSize: `${10.1 * scale}px`, fontWeight: 600, color: '#334155' }, children: exp.company }),
                      bullets.length > 0 && e.jsx('ul', {
                        style: { margin: '3px 0 0', paddingLeft: '16px', fontSize: `${10 * scale}px` },
                        children: bullets.map(b => e.jsx('li', { children: b.text }, b.id))
                      })
                    ]
                  }, exp.id);
                })
              ]
            }),
            visibleProj.length > 0 && e.jsxs('section', {
              children: [
                ctMainH(resume.sectionTitles?.projects || 'Projects'),
                visibleProj.map(pr => {
                  const bullets = getVisibleBullets(pr.bullets);
                  return e.jsxs('div', {
                    style: { marginBottom: '8px' },
                    children: [
                      e.jsxs('div', {
                        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          e.jsx('strong', { style: { fontSize: `${10.5 * scale}px` }, children: pr.name }),
                          pr.dateRange && e.jsx('span', { style: { fontSize: `${9.8 * scale}px`, fontWeight: 700, color: colors.primary }, children: pr.dateRange })
                        ]
                      }),
                      bullets.length > 0 && e.jsx('ul', {
                        style: { margin: '3px 0 0', paddingLeft: '16px', fontSize: `${10 * scale}px` },
                        children: bullets.map(b => e.jsx('li', { children: b.text }, b.id))
                      })
                    ]
                  }, pr.id);
                })
              ]
            }),
            visibleEdu.length > 0 && e.jsxs('section', {
              children: [
                ctMainH(resume.sectionTitles?.education || 'Education'),
                visibleEdu.map(edu => {
                  const deg = [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ');
                  const dates = [edu.startDate, edu.endDate].filter(Boolean).join(' - ');
                  return e.jsxs('div', {
                    style: { marginBottom: '7px' },
                    children: [
                      e.jsxs('div', {
                        style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          e.jsx('strong', { style: { fontSize: `${10.5 * scale}px` }, children: deg || edu.school }),
                          dates && e.jsx('span', { style: { fontSize: `${9.8 * scale}px`, fontWeight: 700, color: colors.primary }, children: dates })
                        ]
                      }),
                      deg && edu.school && e.jsx('div', { style: { fontSize: `${10.1 * scale}px`, fontWeight: 600 }, children: edu.school })
                    ]
                  }, edu.id);
                })
              ]
            }),
            renderCustomSec(ctMainH)
          ]
        })
      ]
    });
  }

  // =========================================================
  // 4. CV 4: MINIMAL BLUSH EDITORIAL
  // =========================================================
  if (resume.templateId === 'cv-minimal-blush') {
    const [n1, n2] = splitNameLines(pi.fullName);
    const mbH = (txt) => e.jsx('h3', {
      style: { margin: '0 0 9px', fontFamily: fonts.heading, fontSize: `${12 * scale}px`, fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase' },
      children: txt
    });

    return e.jsxs('div', {
      className: 'cv-print-root',
      style: {
        display: 'grid',
        gridTemplateColumns: '40% 60%',
        width: '100%',
        minHeight: `${paper.heightPx}px`,
        backgroundColor: colors.bg,
        color: '#1e1c1c',
        fontFamily: fonts.body,
        fontSize: `${11 * scale}px`,
        lineHeight: 1.5,
        padding: '0 26px 0 30px'
      },
      children: [
        e.jsxs('aside', {
          style: {
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            padding: '36px 24px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px'
          },
          children: [
            showPhoto && renderPhotoImg(220, 'none', false, { width: '100%', height: 'auto', aspectRatio: '1 / 1.05' }),
            resume.summary?.trim() && e.jsxs('section', {
              children: [
                mbH(resume.sectionTitles?.summary || 'Profile'),
                e.jsx('p', { style: { margin: 0, fontSize: `${10.8 * scale}px`, lineHeight: 1.58 }, children: resume.summary })
              ]
            }),
            contacts.length > 0 && e.jsxs('section', {
              style: { marginTop: 'auto', paddingBottom: '10px' },
              children: [
                mbH('Contact Me'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '9px', fontSize: `${10.5 * scale}px` },
                  children: contacts.map((c, i) => e.jsxs('div', { style: { display: 'flex', alignItems: 'center', gap: '9px', wordBreak: 'break-word' }, children: [renderIconSvg(e, c.icon, colors.primaryInk), e.jsx('span', { children: c.value })] }, i))
                })
              ]
            })
          ]
        }),
        e.jsxs('main', {
          style: { padding: '52px 18px 32px 32px', display: 'flex', flexDirection: 'column', gap: '20px' },
          children: [
            e.jsxs('header', {
              children: [
                e.jsxs('h1', {
                  style: { margin: 0, fontFamily: fonts.heading, fontSize: `${30 * scale}px`, fontWeight: 800, letterSpacing: '0.13em', lineHeight: 1.16, textTransform: 'uppercase', display: 'flex', flexDirection: 'column' },
                  children: [e.jsx('span', { children: n1 }), n2 && e.jsx('span', { children: n2 })]
                }),
                pi.headline?.trim() && e.jsx('div', { style: { marginTop: '7px', fontSize: `${13 * scale}px`, fontWeight: 700, letterSpacing: '0.12em', color: colors.accent }, children: pi.headline })
              ]
            }),
            visibleEdu.length > 0 && e.jsxs('section', {
              children: [
                mbH(resume.sectionTitles?.education || 'Education'),
                visibleEdu.map(edu => e.jsxs('div', {
                  style: { marginBottom: '10px' },
                  children: [
                    e.jsx('div', { style: { fontStyle: 'italic', textTransform: 'uppercase', fontSize: `${10.8 * scale}px` }, children: edu.school }),
                    e.jsx('div', { style: { fontStyle: 'italic', fontSize: `${10.6 * scale}px` }, children: [edu.startDate, edu.endDate].filter(Boolean).join('-') }),
                    e.jsx('div', { style: { fontStyle: 'italic', fontSize: `${10.6 * scale}px` }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') })
                  ]
                }, edu.id))
              ]
            }),
            skillChips.length > 0 && e.jsxs('section', {
              children: [
                mbH('Skills'),
                e.jsx('div', {
                  style: { display: 'flex', flexDirection: 'column', gap: '4px', fontSize: `${10.8 * scale}px` },
                  children: skillChips.slice(0, 7).map(sk => e.jsx('div', { children: sk.name }, sk.id))
                })
              ]
            }),
            visibleExp.length > 0 && e.jsxs('section', {
              children: [
                mbH(resume.sectionTitles?.experience || 'Experience'),
                visibleExp.map(exp => e.jsxs('div', {
                  style: { marginBottom: '10px' },
                  children: [
                    e.jsx('div', { style: { fontStyle: 'italic', textTransform: 'uppercase', fontSize: `${10.8 * scale}px` }, children: [exp.role, exp.company].filter(Boolean).join(' — ') }),
                    e.jsx('div', { style: { fontStyle: 'italic', fontSize: `${10.4 * scale}px` }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' - ') }),
                    getVisibleBullets(exp.bullets)[0] && e.jsx('div', { style: { fontSize: `${10.6 * scale}px`, marginTop: '2px' }, children: getVisibleBullets(exp.bullets)[0].text })
                  ]
                }, exp.id))
              ]
            }),
            renderCustomSec(mbH)
          ]
        })
      ]
    });
  }

  // =========================================================
  // 5. CV 5: CENTERED TIMELINE STUDIO
  // =========================================================
  if (resume.templateId === 'cv-centered-timeline') {
    const ctlH = (txt) => e.jsx('h2', {
      style: { margin: '0 0 9px', fontFamily: fonts.heading, fontSize: `${13 * scale}px`, fontWeight: 800, letterSpacing: '0.06em', textTransform: 'uppercase', color: colors.accent },
      children: txt
    });

    return e.jsxs('div', {
      className: 'cv-print-root',
      style: {
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        minHeight: `${paper.heightPx}px`,
        backgroundColor: colors.bg,
        color: '#1e1f22',
        fontFamily: fonts.body,
        fontSize: `${10.5 * scale}px`,
        lineHeight: 1.46
      },
      children: [
        e.jsxs('header', {
          style: {
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            padding: '24px 32px 22px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            boxShadow: '0 4px 12px rgba(15,23,42,0.08)'
          },
          children: [
            showPhoto && renderPhotoImg(118, '5px solid #ffffff', true, { marginBottom: '10px', boxShadow: '0 4px 10px rgba(15,23,42,0.14)' }),
            e.jsx('h1', { style: { margin: 0, fontFamily: fonts.heading, fontSize: `${26 * scale}px`, fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }, children: pi.fullName || 'Your Full Name' }),
            pi.headline?.trim() && e.jsx('div', { style: { marginTop: '4px', fontSize: `${12.5 * scale}px`, letterSpacing: '0.1em', opacity: 0.85 }, children: pi.headline })
          ]
        }),
        e.jsxs('div', {
          style: { flex: 1, padding: '28px 34px 24px', display: 'grid', gridTemplateColumns: '35% 65%', gap: '28px' },
          children: [
            e.jsxs('aside', {
              style: { display: 'flex', flexDirection: 'column', gap: '18px' },
              children: [
                visibleEdu.length > 0 && e.jsxs('section', {
                  children: [
                    ctlH(resume.sectionTitles?.education || 'Education'),
                    visibleEdu.map(edu => e.jsxs('div', {
                      style: { marginBottom: '10px' },
                      children: [
                        e.jsx('div', { style: { fontSize: `${10 * scale}px`, color: '#4b5563' }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' - ') }),
                        e.jsx('div', { style: { fontSize: `${10.4 * scale}px`, fontWeight: 700, textTransform: 'uppercase' }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') }),
                        e.jsx('div', { style: { fontSize: `${10.2 * scale}px`, fontWeight: 700, textTransform: 'uppercase' }, children: edu.school })
                      ]
                    }, edu.id))
                  ]
                }),
                skillChips.length > 0 && e.jsxs('section', {
                  children: [
                    ctlH('Skills'),
                    e.jsx('ul', {
                      style: { margin: 0, paddingLeft: '16px', fontSize: `${10.2 * scale}px`, lineHeight: 1.5 },
                      children: skillChips.map(sk => e.jsx('li', { children: sk.name }, sk.id))
                    })
                  ]
                }),
                contacts.length > 0 && e.jsxs('section', {
                  children: [
                    ctlH('Contact'),
                    e.jsx('div', {
                      style: { display: 'flex', flexDirection: 'column', gap: '7px', fontSize: `${10.2 * scale}px` },
                      children: contacts.map((c, i) => e.jsxs('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'break-word' }, children: [renderIconSvg(e, c.icon, colors.accent), e.jsx('span', { children: c.value })] }, i))
                    })
                  ]
                })
              ]
            }),
            e.jsxs('main', {
              style: { display: 'flex', flexDirection: 'column', gap: '18px' },
              children: [
                resume.summary?.trim() && e.jsxs('section', {
                  children: [
                    ctlH(resume.sectionTitles?.summary || 'Profile Info'),
                    e.jsx('p', { style: { margin: 0, fontSize: `${10.4 * scale}px`, lineHeight: 1.52 }, children: resume.summary })
                  ]
                }),
                visibleExp.length > 0 && e.jsxs('section', {
                  children: [
                    ctlH(resume.sectionTitles?.experience || 'Experience'),
                    e.jsxs('div', {
                      style: { position: 'relative', paddingLeft: '24px', display: 'flex', flexDirection: 'column', gap: '15px' },
                      children: [
                        e.jsx('div', { style: { position: 'absolute', left: '6px', top: '6px', bottom: '4px', width: '1.5px', backgroundColor: colors.accent } }),
                        visibleExp.map(exp => {
                          const dates = [exp.startDate, exp.endDate].filter(Boolean).join(' - ');
                          const bullets = getVisibleBullets(exp.bullets);
                          return e.jsxs('div', {
                            style: { position: 'relative' },
                            children: [
                              e.jsx('span', { style: { position: 'absolute', left: '-24px', top: '2px', width: '13px', height: '13px', borderRadius: '9999px', backgroundColor: colors.accent } }),
                              e.jsxs('div', {
                                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px' },
                                children: [
                                  e.jsx('strong', { style: { fontSize: `${10.6 * scale}px`, textTransform: 'uppercase' }, children: exp.role }),
                                  dates && e.jsx('span', { style: { fontSize: `${10 * scale}px`, color: '#4b5563', whiteSpace: 'nowrap' }, children: dates })
                                ]
                              }),
                              exp.company && e.jsx('div', { style: { fontSize: `${10.4 * scale}px`, fontWeight: 700, textTransform: 'uppercase' }, children: exp.company }),
                              bullets.length > 0 && e.jsx('ul', {
                                style: { margin: '4px 0 0', paddingLeft: '16px', fontSize: `${10 * scale}px`, lineHeight: 1.46 },
                                children: bullets.map(b => e.jsx('li', { style: { marginBottom: '2px' }, children: b.text }, b.id))
                              })
                            ]
                          }, exp.id);
                        })
                      ]
                    })
                  ]
                })
              ]
            }),
            renderCustomSec(ctlH)
          ]
        })
      ]
    });
  }

  // =========================================================
  // 6. CV 6: ARCH LAVENDER CREATIVE
  // =========================================================
  const [n1, n2] = splitNameLines(pi.fullName);
  const alSideH = (txt) => e.jsx('h3', {
    style: { margin: '0 0 8px', fontFamily: fonts.heading, fontSize: `${12.5 * scale}px`, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' },
    children: txt
  });

  return e.jsxs('div', {
    className: 'cv-print-root',
    style: {
      display: 'grid',
      gridTemplateColumns: '35% 65%',
      gap: '26px',
      width: '100%',
      minHeight: `${paper.heightPx}px`,
      backgroundColor: colors.bg,
      color: '#2d2d2d',
      fontFamily: fonts.body,
      fontSize: `${10.4 * scale}px`,
      lineHeight: 1.46,
      padding: '26px 32px 0 26px'
    },
    children: [
      e.jsxs('aside', {
        style: {
          backgroundColor: colors.primary,
          color: colors.primaryInk,
          borderRadius: '999px 999px 0 0',
          padding: '22px 18px 26px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px'
        },
        children: [
          showPhoto && e.jsx('div', {
            style: { display: 'flex', justifyContent: 'center' },
            children: renderPhotoImg(166, 'none', true)
          }),
          contacts.length > 0 && e.jsx('div', {
            style: { display: 'flex', flexDirection: 'column', gap: '8px', fontSize: `${9.8 * scale}px` },
            children: contacts.map((c, i) => e.jsxs('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', wordBreak: 'break-word' }, children: [renderIconSvg(e, c.icon, colors.accent), e.jsx('span', { children: c.value })] }, i))
          }),
          skillChips.length > 0 && e.jsxs('section', {
            children: [
              alSideH('Skills'),
              e.jsx('ul', {
                style: { margin: 0, paddingLeft: '16px', fontSize: `${10 * scale}px`, lineHeight: 1.5 },
                children: skillChips.map(sk => e.jsx('li', { children: sk.name }, sk.id))
              })
            ]
          }),
          visibleEdu.length > 0 && e.jsxs('section', {
            children: [
              alSideH('Education'),
              visibleEdu.map(edu => e.jsxs('div', {
                style: { marginBottom: '8px' },
                children: [
                  e.jsx('div', { style: { fontWeight: 700, fontSize: `${10.2 * scale}px`, textTransform: 'uppercase' }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                  edu.school && e.jsx('div', { style: { fontSize: `${9.8 * scale}px` }, children: edu.school }),
                  e.jsx('div', { style: { fontSize: `${9.8 * scale}px` }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' - ') })
                ]
              }, edu.id))
            ]
          })
        ]
      }),
      e.jsxs('main', {
        style: { padding: '16px 0 26px', display: 'flex', flexDirection: 'column', gap: '16px' },
        children: [
          e.jsxs('header', {
            children: [
              e.jsxs('h1', {
                style: { margin: 0, fontFamily: fonts.heading, fontSize: `${38 * scale}px`, fontWeight: 500, letterSpacing: '0.08em', lineHeight: 1.08, color: colors.accent, textTransform: 'uppercase', display: 'flex', flexDirection: 'column' },
                children: [e.jsx('span', { children: n1 }), n2 && e.jsx('span', { children: n2 })]
              }),
              pi.headline?.trim() && e.jsx('div', { style: { marginTop: '7px', fontSize: `${12 * scale}px`, fontWeight: 500, letterSpacing: '0.22em', color: '#3f3f46', textTransform: 'uppercase' }, children: pi.headline })
            ]
          }),
          resume.summary?.trim() && e.jsx('div', {
            style: { borderTop: '1px solid #d1d5db', borderBottom: '1px solid #d1d5db', padding: '12px 0' },
            children: e.jsx('p', { style: { margin: 0, fontSize: `${10.4 * scale}px`, lineHeight: 1.52, color: '#374151' }, children: resume.summary })
          }),
          visibleExp.length > 0 && e.jsxs('section', {
            children: [
              e.jsx('h2', { style: { margin: '0 0 10px', fontFamily: fonts.heading, fontSize: `${13 * scale}px`, fontWeight: 500, letterSpacing: '0.22em', color: colors.accent, textTransform: 'uppercase' }, children: resume.sectionTitles?.experience || 'Experience' }),
              visibleExp.map(exp => {
                const bullets = getVisibleBullets(exp.bullets);
                return e.jsxs('div', {
                  style: { marginBottom: '12px' },
                  children: [
                    e.jsx('div', { style: { fontSize: `${10.6 * scale}px`, fontWeight: 700, textTransform: 'uppercase' }, children: exp.role }),
                    exp.company && e.jsx('div', { style: { fontSize: `${10.2 * scale}px`, color: '#4b5563' }, children: exp.company }),
                    e.jsx('div', { style: { fontSize: `${10 * scale}px`, color: '#4b5563' }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' - ') }),
                    bullets.length > 0 && e.jsx('ul', {
                      style: { margin: '4px 0 0', paddingLeft: '16px', fontSize: `${10 * scale}px` },
                      children: bullets.map(b => e.jsx('li', { children: b.text }, b.id))
                    })
                  ]
                }, exp.id);
              }),
            renderCustomSec(t => e.jsx('h2', { style: { margin: '0 0 8px', fontFamily: fonts.heading, fontSize: `${13 * scale}px`, fontWeight: 500, letterSpacing: '0.22em', color: colors.accent, textTransform: 'uppercase' }, children: t }))
            ]
          }),
          visibleProj.length > 0 && e.jsxs('section', {
            children: [
              e.jsx('h2', { style: { margin: '0 0 8px', fontFamily: fonts.heading, fontSize: `${13 * scale}px`, fontWeight: 500, letterSpacing: '0.22em', color: colors.accent, textTransform: 'uppercase' }, children: resume.sectionTitles?.projects || 'Projects' }),
              visibleProj.map(pr => e.jsxs('div', {
                style: { marginBottom: '8px' },
                children: [
                  e.jsx('div', { style: { fontSize: `${10.4 * scale}px`, fontWeight: 700 }, children: pr.name }),
                  getVisibleBullets(pr.bullets)[0] && e.jsx('div', { style: { fontSize: `${10 * scale}px`, color: '#4b5563' }, children: getVisibleBullets(pr.bullets)[0].text })
                ]
              }, pr.id))
            ]
          })
        ]
      })
    ]
  });
}
