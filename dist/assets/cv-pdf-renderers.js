// cv-pdf-renderers.js — @react-pdf/renderer Vector PDF Layouts for all 6 Curriculum Vitae Templates

import {
  getCvThemeColors,
  getFallbackPortraitDataUrl
} from './cv-templates-data.js';

function getVisibleBullets(bullets) {
  return (Array.isArray(bullets) ? bullets : []).filter(b => b && b.visible !== false && b.text && b.text.trim());
}

function getContactLines(pi) {
  const out = [];
  if (pi.phone?.trim()) out.push(pi.phone.trim());
  if (pi.email?.trim()) out.push(pi.email.trim());
  if (pi.location?.trim()) out.push(pi.location.trim());
  if (pi.linkedin?.trim()) out.push(pi.linkedin.trim());
  if (pi.github?.trim()) out.push(pi.github.trim());
  if (pi.website?.trim()) out.push(pi.website.trim());
  return out;
}

function extractSkillChips(resume) {
  const vis = (resume.skills || []).filter(s => s.visible !== false && ((s.items && s.items.length > 0) || s.category?.trim()));
  const flat = [];
  vis.forEach((grp, idx) => {
    const label = grp.category?.trim();
    const items = (grp.items || []).filter(Boolean);
    if (items.length > 0 && flat.length < 9) {
      items.slice(0, 4).forEach((item, j) => {
        if (flat.length < 9) {
          flat.push({ id: `${grp.id}-${j}`, name: item, level: Math.max(68, 95 - (idx * 6 + j * 4)) });
        }
      });
    } else if (label) {
      flat.push({ id: grp.id, name: label, level: Math.max(70, 92 - idx * 6) });
    }
  });
  return flat;
}

function splitNameLines(name) {
  const parts = String(name || 'YOUR NAME').trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return [name || 'YOUR NAME', ''];
  if (parts.length === 2) return [parts[0], parts[1]];
  return [parts.slice(0, -1).join(' '), parts[parts.length - 1]];
}

function computePdfScale(resume, visibleExp, visibleEdu, visibleProj, visibleCustom) {
  const density = resume.theme?.density || 'balanced';
  let base = density === 'compact' ? 0.90 : density === 'comfortable' ? 1.02 : 0.96;
  const totalItems = visibleExp.length + visibleEdu.length + visibleProj.length + visibleCustom.length;
  const totalBullets = [...visibleExp, ...visibleProj, ...visibleCustom].reduce((acc, it) => acc + getVisibleBullets(it.bullets).length, 0);
  const weight = totalItems * 2 + totalBullets;
  if (weight > 26) base = Math.min(base, 0.80);
  else if (weight > 18) base = Math.min(base, 0.86);
  else if (weight > 13) base = Math.min(base, 0.91);
  if (resume.theme?.paperSize === 'LEGAL') base = Math.min(1.04, base + 0.06);
  return base;
}

export function renderCvTemplatePdf({ resume, t, Document, Page, View, Image, Text }) {
  const colors = getCvThemeColors(resume);
  const pi = resume.personalInfo || {};
  const photoUrl = pi.photoDataUrl || getFallbackPortraitDataUrl(resume.templateId);
  const showPhoto = pi.photoShape !== 'hidden' && Boolean(photoUrl);
  const contacts = getContactLines(pi);
  const visibleExp = (resume.experience || []).filter(x => x.visible !== false && (x.company?.trim() || x.role?.trim()));
  const visibleEdu = (resume.education || []).filter(x => x.visible !== false && (x.school?.trim() || x.degree?.trim()));
  const visibleProj = (resume.projects || []).filter(x => x.visible !== false && x.name?.trim());
  const visibleCerts = (resume.certifications || []).filter(x => x.visible !== false && x.name?.trim());
  const visibleLead = (resume.leadership || []).filter(x => x.visible !== false && (x.organization?.trim() || x.role?.trim()));
  const visibleCustom = (resume.customItems || []).filter(x => x.visible !== false && (x.heading?.trim() || x.subheading?.trim() || getVisibleBullets(x.bullets).length > 0));
  const skillChips = extractSkillChips(resume);

  const s = computePdfScale(resume, visibleExp, visibleEdu, visibleProj, visibleCustom);
  const serifMode = resume.theme?.fontPairing === 'serif';
  const fontBody = serifMode ? 'Times-Roman' : 'Helvetica';
  const fontBold = serifMode ? 'Times-Bold' : 'Helvetica-Bold';
  const fontHeading = serifMode || resume.theme?.fontPairing === 'editorial' ? 'Times-Bold' : 'Helvetica-Bold';
  const pageSize = resume.theme?.paperSize || 'LETTER';

  const imgRadius = (defaultCircle, sizePt) => {
    if (pi.photoShape === 'square') return 3;
    if (pi.photoShape === 'rounded') return Math.round(sizePt / 2);
    return defaultCircle ? Math.round(sizePt / 2) : 3;
  };

  const renderBulletsPdf = (bullets, textColor = '#1f2937', fontSize = 8.1 * s) => {
    const list = getVisibleBullets(bullets);
    if (!list.length) return null;
    return t.jsx(View, {
      style: { marginTop: 2.5 * s },
      children: list.map(b => t.jsxs(View, {
        wrap: false,
        style: { flexDirection: 'row', marginBottom: 1.5 * s, paddingLeft: 3 },
        children: [
          t.jsx(Text, { style: { width: 8, fontFamily: fontBold, fontSize, color: textColor }, children: '•' }),
          t.jsx(Text, { style: { flex: 1, fontSize, lineHeight: 1.32, color: textColor }, children: b.text })
        ]
      }, b.id))
    });
  };

  const renderCustomPdf = (titleColor, borderCol = null) => visibleCustom.length > 0 && t.jsxs(View, {
    style: { marginTop: 6 * s },
    children: [
      t.jsx(Text, {
        minPresenceAhead: 24,
        style: {
          fontFamily: fontBold,
          fontSize: 9.4 * s,
          letterSpacing: 0.9,
          color: titleColor,
          borderBottomWidth: borderCol ? 1 : 0,
          borderBottomColor: borderCol || 'transparent',
          paddingBottom: borderCol ? 2.5 : 0,
          marginBottom: 4 * s
        },
        children: (resume.sectionTitles?.custom || 'ADDITIONAL INFORMATION & REFERENCES').toUpperCase()
      }),
      visibleCustom.map(ci => t.jsxs(View, {
        wrap: false,
        style: { marginBottom: 4 * s },
        children: [
          t.jsxs(View, {
            style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
            children: [
              t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.5 * s, flex: 1, paddingRight: 6 }, children: ci.heading || '' }),
              ci.dateRange && t.jsx(Text, { style: { fontSize: 7.8 * s, color: '#475563' }, children: ci.dateRange })
            ]
          }),
          ci.subheading && t.jsx(Text, { style: { fontSize: 8 * s, color: '#475563', marginTop: 1 }, children: ci.subheading }),
          renderBulletsPdf(ci.bullets)
        ]
      }, ci.id))
    ]
  });

  // =========================================================
  // 1, 3, 4: SIDEBAR LEFT TEMPLATES (cv-navy-gold, cv-classic-teal, cv-minimal-blush)
  // =========================================================
  if (resume.templateId === 'cv-navy-gold' || resume.templateId === 'cv-classic-teal' || resume.templateId === 'cv-minimal-blush') {
    const isBlush = resume.templateId === 'cv-minimal-blush';
    const isTeal = resume.templateId === 'cv-classic-teal';
    const sidebarW = isBlush ? '37%' : '32%';
    const mainW = isBlush ? '63%' : '68%';
    const photoPt = Math.round((isBlush ? 114 : 80) * s);
    const headingColor = isBlush ? '#1e1c1c' : colors.primary;
    const ruleColor = isBlush ? colors.accent : isTeal ? colors.primary : colors.accent;

    const sectionTitle = (txt) => t.jsx(Text, {
      minPresenceAhead: 24,
      style: {
        fontFamily: fontBold,
        fontSize: 9.4 * s,
        letterSpacing: 0.9,
        color: headingColor,
        borderBottomWidth: 1.1,
        borderBottomColor: ruleColor,
        paddingBottom: 2.5,
        marginBottom: 4.5 * s
      },
      children: txt.toUpperCase()
    });

    const sideTitle = (txt) => t.jsx(Text, {
      style: {
        fontFamily: fontBold,
        fontSize: 9 * s,
        letterSpacing: 1.1,
        color: isBlush ? colors.primaryInk : isTeal ? '#ffffff' : colors.accent,
        borderBottomWidth: isBlush ? 0 : 1,
        borderBottomColor: 'rgba(255,255,255,0.28)',
        paddingBottom: 2.5,
        marginBottom: 5 * s
      },
      children: txt.toUpperCase()
    });

    return t.jsx(Document, {
      title: `${pi.fullName || 'Candidate'} — Curriculum Vitae`,
      author: pi.fullName || 'ResumeCraft',
      creator: 'ResumeCraft Studio',
      children: t.jsx(Page, {
        size: pageSize,
        style: { fontFamily: fontBody, fontSize: 8.4 * s, backgroundColor: colors.bg, color: '#1f2937', flexDirection: 'row' },
        children: [
          t.jsxs(View, {
            style: {
              width: sidebarW,
              minHeight: '100%',
              backgroundColor: colors.primary,
              color: colors.primaryInk,
              padding: Math.round(16 * s),
              flexDirection: 'column'
            },
            children: [
              showPhoto && t.jsx(View, {
                style: { alignItems: 'center', marginBottom: 11 * s },
                children: t.jsx(Image, {
                  src: photoUrl,
                  style: {
                    width: photoPt,
                    height: photoPt,
                    objectFit: 'cover',
                    borderRadius: imgRadius(!isBlush, photoPt),
                    borderWidth: isBlush ? 0 : 2,
                    borderColor: '#ffffff'
                  }
                })
              }),
              isBlush && resume.summary?.trim() && t.jsxs(View, {
                style: { marginBottom: 11 * s },
                children: [
                  sideTitle(resume.sectionTitles?.summary || 'PROFILE'),
                  t.jsx(Text, { style: { fontSize: 8.1 * s, lineHeight: 1.4, color: colors.primaryInk }, children: resume.summary })
                ]
              }),
              contacts.length > 0 && t.jsxs(View, {
                style: { marginBottom: 11 * s },
                children: [
                  sideTitle(isBlush ? 'CONTACT ME' : 'CONTACT'),
                  contacts.map((c, i) => t.jsx(Text, { style: { fontSize: 7.9 * s, lineHeight: 1.35, marginBottom: 2.5 * s, color: colors.primaryInk }, children: c }, i))
                ]
              }),
              !isBlush && skillChips.length > 0 && t.jsxs(View, {
                style: { marginBottom: 11 * s },
                children: [
                  sideTitle('SKILLS'),
                  skillChips.map(sk => t.jsxs(View, {
                    style: { marginBottom: 4.5 * s },
                    children: [
                      t.jsx(Text, { style: { fontSize: 7.9 * s, marginBottom: 2, color: colors.primaryInk }, children: sk.name }),
                      t.jsx(View, {
                        style: { width: '100%', height: 4.5, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 3 },
                        children: t.jsx(View, { style: { width: `${sk.level}%`, height: 4.5, backgroundColor: colors.accent, borderRadius: 3 } })
                      })
                    ]
                  }, sk.id))
                ]
              }),
              !isBlush && visibleCerts.length > 0 && t.jsxs(View, {
                style: { marginBottom: 10 * s },
                children: [
                  sideTitle('CERTIFICATIONS'),
                  visibleCerts.map(c => t.jsx(Text, { style: { fontSize: 7.8 * s, marginBottom: 2.5 * s, color: colors.primaryInk }, children: [c.name, c.date].filter(Boolean).join(', ') }, c.id))
                ]
              }),
              !isBlush && visibleLead.length > 0 && t.jsxs(View, {
                children: [
                  sideTitle('LEADERSHIP'),
                  visibleLead.map(l => t.jsxs(View, {
                    style: { marginBottom: 3.5 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 7.9 * s, color: colors.primaryInk }, children: l.role }),
                      t.jsx(Text, { style: { fontSize: 7.7 * s, color: colors.primaryInk }, children: l.organization })
                    ]
                  }, l.id))
                ]
              })
            ]
          }, 'side'),
          t.jsxs(View, {
            style: { width: mainW, padding: Math.round(20 * s), flexDirection: 'column' },
            children: [
              isTeal ? t.jsxs(View, {
                style: { backgroundColor: '#f3f4f6', padding: Math.round(11 * s), alignItems: 'center', marginBottom: 10 * s },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 16.5 * s, letterSpacing: 1.1, color: '#111827' }, children: (pi.fullName || 'Your Full Name').toUpperCase() }),
                  t.jsx(View, { style: { width: 100, height: 1, backgroundColor: '#4b5563', marginVertical: 4 } }),
                  pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 8.6 * s, letterSpacing: 1.3, color: '#4b5563' }, children: pi.headline.toUpperCase() })
                ]
              }) : t.jsxs(View, {
                style: { marginBottom: 10 * s },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 19.5 * s, letterSpacing: 0.9, color: headingColor }, children: (pi.fullName || 'Your Full Name').toUpperCase() }),
                  pi.headline?.trim() && t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.8 * s, letterSpacing: 1.3, color: colors.accent, marginTop: 2 }, children: pi.headline.toUpperCase() })
                ]
              }),
              !isBlush && resume.summary?.trim() && t.jsxs(View, {
                style: { marginBottom: 8 * s },
                children: [
                  sectionTitle(resume.sectionTitles?.summary || 'PROFILE'),
                  t.jsx(Text, { style: { fontSize: 8.3 * s, lineHeight: 1.38 }, children: resume.summary })
                ]
              }),
              visibleExp.length > 0 && t.jsxs(View, {
                style: { marginBottom: 8 * s },
                children: [
                  sectionTitle(resume.sectionTitles?.experience || 'WORK EXPERIENCE'),
                  visibleExp.map(exp => t.jsxs(View, {
                    wrap: false,
                    style: { marginBottom: 5.5 * s },
                    children: [
                      t.jsxs(View, {
                        style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.6 * s, flex: 1, paddingRight: 6 }, children: [exp.role, exp.company].filter(Boolean).join(', ') }),
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 7.9 * s, color: ruleColor }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' – ') })
                        ]
                      }),
                      renderBulletsPdf(exp.bullets)
                    ]
                  }, exp.id))
                ]
              }),
              visibleEdu.length > 0 && t.jsxs(View, {
                style: { marginBottom: 8 * s },
                children: [
                  sectionTitle(resume.sectionTitles?.education || 'EDUCATION'),
                  visibleEdu.map(edu => t.jsxs(View, {
                    wrap: false,
                    style: { marginBottom: 4.5 * s },
                    children: [
                      t.jsxs(View, {
                        style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.5 * s, flex: 1, paddingRight: 6 }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 7.9 * s, color: ruleColor }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' – ') })
                        ]
                      }),
                      edu.school && t.jsx(Text, { style: { fontSize: 8 * s, color: '#475563' }, children: edu.school })
                    ]
                  }, edu.id))
                ]
              }),
              isBlush && skillChips.length > 0 && t.jsxs(View, {
                style: { marginBottom: 8 * s },
                children: [
                  sectionTitle('SKILLS'),
                  t.jsx(Text, { style: { fontSize: 8.2 * s, lineHeight: 1.4 }, children: skillChips.map(sk => sk.name).join(' • ') })
                ]
              }),
              visibleProj.length > 0 && t.jsxs(View, {
                style: { marginBottom: 6 * s },
                children: [
                  sectionTitle(resume.sectionTitles?.projects || 'PROJECTS'),
                  visibleProj.map(pr => t.jsxs(View, {
                    wrap: false,
                    style: { marginBottom: 4.5 * s },
                    children: [
                      t.jsxs(View, {
                        style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.5 * s, flex: 1, paddingRight: 6 }, children: pr.name }),
                          pr.dateRange && t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 7.8 * s, color: ruleColor }, children: pr.dateRange })
                        ]
                      }),
                      renderBulletsPdf(pr.bullets)
                    ]
                  }, pr.id))
                ]
              }),
              renderCustomPdf(headingColor, ruleColor)
            ]
          }, 'main')
        ]
      })
    });
  }

  // =========================================================
  // 2 & 5: TOP BANNER TEMPLATES (cv-modern-tech, cv-centered-timeline)
  // =========================================================
  if (resume.templateId === 'cv-modern-tech' || resume.templateId === 'cv-centered-timeline') {
    const isCentered = resume.templateId === 'cv-centered-timeline';
    const [n1, n2] = splitNameLines(pi.fullName);

    return t.jsx(Document, {
      title: `${pi.fullName || 'Candidate'} — Curriculum Vitae`,
      author: pi.fullName || 'ResumeCraft',
      creator: 'ResumeCraft Studio',
      children: t.jsx(Page, {
        size: pageSize,
        style: { fontFamily: fontBody, fontSize: 8.4 * s, backgroundColor: colors.bg, color: '#1f2937', flexDirection: 'column' },
        children: [
          isCentered ? t.jsxs(View, {
            style: { backgroundColor: colors.primary, color: colors.primaryInk, padding: Math.round(16 * s), alignItems: 'center' },
            children: [
              showPhoto && t.jsx(Image, { src: photoUrl, style: { width: Math.round(76 * s), height: Math.round(76 * s), borderRadius: imgRadius(true, 76), borderWidth: 3, borderColor: '#ffffff', marginBottom: 6 * s } }),
              t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 17 * s, letterSpacing: 1.3 }, children: (pi.fullName || 'Your Full Name').toUpperCase() }),
              pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 9 * s, letterSpacing: 1.1, marginTop: 2.5 }, children: pi.headline })
            ]
          }, 'hdr') : t.jsxs(View, {
            style: { backgroundColor: colors.primary, color: colors.primaryInk, padding: Math.round(16 * s), flexDirection: 'row', alignItems: 'center' },
            children: [
              showPhoto && t.jsx(Image, { src: photoUrl, style: { width: Math.round(82 * s), height: Math.round(82 * s), borderRadius: imgRadius(true, 82), borderWidth: 3, borderColor: '#ffffff', marginRight: 14 * s } }),
              t.jsxs(View, {
                style: { flex: 1 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 19 * s, letterSpacing: 0.7 }, children: `${n1}${n2 ? `\n${n2}` : ''}`.toUpperCase() }),
                  pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 9.2 * s, letterSpacing: 1.1, marginTop: 2 }, children: pi.headline.toUpperCase() }),
                  resume.summary?.trim() && t.jsx(Text, { style: { fontSize: 8 * s, lineHeight: 1.36, marginTop: 4.5, opacity: 0.9 }, children: resume.summary })
                ]
              })
            ]
          }, 'hdr'),
          t.jsxs(View, {
            style: { flexDirection: 'row', padding: Math.round(18 * s), flex: 1 },
            children: [
              t.jsxs(View, {
                style: { width: '37%', borderRightWidth: isCentered ? 0 : 1, borderRightColor: '#94a3b8', paddingRight: Math.round(12 * s) },
                children: [
                  contacts.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 11 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, color: isCentered ? colors.accent : '#111827', marginBottom: 4 * s }, children: 'CONTACT' }),
                      contacts.map((c, i) => t.jsx(Text, { style: { fontSize: 7.9 * s, marginBottom: 2.5 * s }, children: c }, i))
                    ]
                  }),
                  visibleEdu.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 11 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, color: isCentered ? colors.accent : '#111827', marginBottom: 4 * s }, children: 'EDUCATION' }),
                      visibleEdu.map(edu => t.jsxs(View, {
                        wrap: false,
                        style: { marginBottom: 5 * s },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.3 * s }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                          edu.school && t.jsx(Text, { style: { fontSize: 7.9 * s, color: '#4b5563' }, children: edu.school }),
                          t.jsx(Text, { style: { fontSize: 7.7 * s, color: '#6b7280' }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' - ') })
                        ]
                      }, edu.id))
                    ]
                  }),
                  isCentered && skillChips.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 10 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, color: colors.accent, marginBottom: 4 * s }, children: 'SKILLS' }),
                      skillChips.map(sk => t.jsx(Text, { style: { fontSize: 8 * s, marginBottom: 2 * s }, children: `• ${sk.name}` }, sk.id))
                    ]
                  }),
                  !isCentered && visibleCerts.length > 0 && t.jsxs(View, {
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, marginBottom: 4 * s }, children: 'CERTIFICATION' }),
                      visibleCerts.map(c => t.jsx(Text, { style: { fontSize: 7.9 * s, marginBottom: 2 * s }, children: `• ${c.name}` }, c.id))
                    ]
                  })
                ]
              }),
              t.jsxs(View, {
                style: { flex: 1, paddingLeft: Math.round(14 * s) },
                children: [
                  isCentered && resume.summary?.trim() && t.jsxs(View, {
                    style: { marginBottom: 9 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, color: colors.accent, marginBottom: 3.5 * s }, children: 'PROFILE INFO' }),
                      t.jsx(Text, { style: { fontSize: 8.2 * s, lineHeight: 1.4 }, children: resume.summary })
                    ]
                  }),
                  visibleExp.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 9 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, color: isCentered ? colors.accent : '#111827', marginBottom: 5 * s }, children: 'EXPERIENCE' }),
                      visibleExp.map(exp => t.jsxs(View, {
                        wrap: false,
                        style: {
                          marginBottom: 6 * s,
                          paddingLeft: isCentered ? 10 : 0,
                          borderLeftWidth: isCentered ? 1.5 : 0,
                          borderLeftColor: colors.accent
                        },
                        children: [
                          t.jsxs(View, {
                            style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                            children: [
                              t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.6 * s, flex: 1, paddingRight: 6 }, children: (exp.role || '').toUpperCase() }),
                              t.jsx(Text, { style: { fontSize: 7.8 * s, color: '#6b7280' }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' - ') })
                            ]
                          }),
                          exp.company && t.jsx(Text, { style: { fontSize: 8 * s, color: '#4b5563', marginTop: 1 }, children: exp.company }),
                          renderBulletsPdf(exp.bullets)
                        ]
                      }, exp.id))
                    ]
                  }),
                  visibleProj.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 8 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, color: isCentered ? colors.accent : '#111827', marginBottom: 4 * s }, children: 'PROJECTS' }),
                      visibleProj.slice(0, 3).map(pr => t.jsxs(View, {
                        wrap: false,
                        style: { marginBottom: 4.5 * s },
                        children: [
                          t.jsxs(View, {
                            style: { flexDirection: 'row', justifyContent: 'space-between' },
                            children: [
                              t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.4 * s, flex: 1, paddingRight: 6 }, children: pr.name }),
                              pr.dateRange && t.jsx(Text, { style: { fontSize: 7.8 * s, color: '#6b7280' }, children: pr.dateRange })
                            ]
                          }),
                          renderBulletsPdf(pr.bullets)
                        ]
                      }, pr.id))
                    ]
                  }),
                  !isCentered && skillChips.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 6 * s },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10 * s, marginBottom: 4 * s }, children: 'SKILLS' }),
                      skillChips.slice(0, 6).map(sk => {
                        const dots = Math.round((sk.level / 100) * 5);
                        return t.jsxs(View, {
                          style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3.5 * s },
                          children: [
                            t.jsx(Text, { style: { fontSize: 8.2 * s }, children: sk.name }),
                            t.jsx(View, {
                              style: { flexDirection: 'row' },
                              children: [1, 2, 3, 4, 5].map(idx => t.jsx(View, {
                                style: { width: 9, height: 9, borderRadius: 5, marginLeft: 2.5, backgroundColor: idx <= dots ? colors.accent : '#cbd5e1' }
                              }, idx))
                            })
                          ]
                        }, sk.id);
                      })
                    ]
                  }),
                  renderCustomPdf(isCentered ? colors.accent : '#111827')
                ]
              })
            ]
          }, 'body')
        ]
      })
    });
  }

  // =========================================================
  // 6: CV 6: ARCH LAVENDER CREATIVE
  // =========================================================
  const [n1, n2] = splitNameLines(pi.fullName);
  return t.jsx(Document, {
    title: `${pi.fullName || 'Candidate'} — Curriculum Vitae`,
    author: pi.fullName || 'ResumeCraft',
    creator: 'ResumeCraft Studio',
    children: t.jsx(Page, {
      size: pageSize,
      style: { fontFamily: fontBody, fontSize: 8.4 * s, backgroundColor: colors.bg, color: '#2d2d2d', paddingTop: 18 * s, paddingHorizontal: 18 * s, flexDirection: 'row' },
      children: [
        t.jsxs(View, {
          style: {
            width: '35%',
            minHeight: '100%',
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            borderTopLeftRadius: 96,
            borderTopRightRadius: 96,
            padding: Math.round(14 * s),
            marginRight: Math.round(16 * s),
            flexDirection: 'column'
          },
          children: [
            showPhoto && t.jsx(View, {
              style: { alignItems: 'center', marginBottom: 11 * s },
              children: t.jsx(Image, { src: photoUrl, style: { width: Math.round(104 * s), height: Math.round(104 * s), borderRadius: imgRadius(true, 104) } })
            }),
            contacts.length > 0 && t.jsx(View, {
              style: { marginBottom: 11 * s },
              children: contacts.map((c, i) => t.jsx(Text, { style: { fontSize: 7.9 * s, marginBottom: 3 * s, color: colors.primaryInk }, children: c }, i))
            }),
            skillChips.length > 0 && t.jsxs(View, {
              style: { marginBottom: 11 * s },
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.2 * s, letterSpacing: 1.3, marginBottom: 4 * s, color: colors.primaryInk }, children: 'SKILLS' }),
                skillChips.map(sk => t.jsx(Text, { style: { fontSize: 8 * s, marginBottom: 2, color: colors.primaryInk }, children: `• ${sk.name}` }, sk.id))
              ]
            }),
            visibleEdu.length > 0 && t.jsxs(View, {
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.2 * s, letterSpacing: 1.3, marginBottom: 4 * s, color: colors.primaryInk }, children: 'EDUCATION' }),
                visibleEdu.map(edu => t.jsxs(View, {
                  wrap: false,
                  style: { marginBottom: 5 * s },
                  children: [
                    t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.1 * s, color: colors.primaryInk }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                    edu.school && t.jsx(Text, { style: { fontSize: 7.8 * s, color: colors.primaryInk }, children: edu.school }),
                    t.jsx(Text, { style: { fontSize: 7.8 * s, color: colors.primaryInk }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' - ') })
                  ]
                }, edu.id))
              ]
            })
          ]
        }, 'arch'),
        t.jsxs(View, {
          style: { flex: 1, paddingTop: 10 * s },
          children: [
            t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 22 * s, letterSpacing: 1.2, color: colors.accent }, children: `${n1}${n2 ? `\n${n2}` : ''}`.toUpperCase() }),
            pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 9 * s, letterSpacing: 1.7, color: '#3f3f46', marginTop: 3, marginBottom: 9 * s }, children: pi.headline.toUpperCase() }),
            resume.summary?.trim() && t.jsx(View, {
              style: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#d1d5db', paddingVertical: 7 * s, marginBottom: 10 * s },
              children: t.jsx(Text, { style: { fontSize: 8.2 * s, lineHeight: 1.38, color: '#374151' }, children: resume.summary })
            }),
            visibleExp.length > 0 && t.jsxs(View, {
              style: { marginBottom: 8 * s },
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.6 * s, letterSpacing: 1.7, color: colors.accent, marginBottom: 6 * s }, children: 'EXPERIENCE' }),
                visibleExp.map(exp => t.jsxs(View, {
                  wrap: false,
                  style: { marginBottom: 7 * s },
                  children: [
                    t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.6 * s }, children: (exp.role || '').toUpperCase() }),
                    exp.company && t.jsx(Text, { style: { fontSize: 8 * s, color: '#4b5563' }, children: exp.company }),
                    t.jsx(Text, { style: { fontSize: 7.8 * s, color: '#4b5563' }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' - ') }),
                    renderBulletsPdf(exp.bullets)
                  ]
                }, exp.id))
              ]
            }),
            visibleProj.length > 0 && t.jsxs(View, {
              style: { marginBottom: 6 * s },
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.6 * s, letterSpacing: 1.7, color: colors.accent, marginBottom: 5 * s }, children: 'PROJECTS' }),
                visibleProj.map(pr => t.jsxs(View, {
                  wrap: false,
                  style: { marginBottom: 5 * s },
                  children: [
                    t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.4 * s }, children: pr.name }),
                    renderBulletsPdf(pr.bullets)
                  ]
                }, pr.id))
              ]
            }),
            renderCustomPdf(colors.accent)
          ]
        }, 'main')
      ]
    })
  });
}
