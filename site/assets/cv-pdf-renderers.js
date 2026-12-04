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
  const visibleCustom = (resume.customItems || []).filter(x => x.visible !== false && (x.heading?.trim() || x.subheading?.trim() || getVisibleBullets(x.bullets).length > 0));
  const renderCustomPdf = (titleColor) => visibleCustom.length > 0 && t.jsxs(View, {
    style: { marginTop: 8 },
    children: [
      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1, color: titleColor, marginBottom: 4 }, children: (resume.sectionTitles?.custom || "ADDITIONAL INFORMATION & REFERENCES").toUpperCase() }),
      visibleCustom.map(ci => t.jsxs(View, {
        style: { marginBottom: 5 },
        children: [
          t.jsxs(View, {
            style: { flexDirection: "row", justifyContent: "space-between" },
            children: [
              t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.9 }, children: ci.heading || "" }),
              ci.dateRange && t.jsx(Text, { style: { fontSize: 8.2, color: "#475563" }, children: ci.dateRange })
            ]
          }),
          ci.subheading && t.jsx(Text, { style: { fontSize: 8.4, color: "#475563" }, children: ci.subheading }),
          renderBulletsPdf(ci.bullets)
        ]
      }, ci.id))
    ]
  });
  const skillChips = extractSkillChips(resume);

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

  const renderBulletsPdf = (bullets, textColor = '#1f2937', fontSize = 8.6) => {
    const list = getVisibleBullets(bullets);
    if (!list.length) return null;
    return t.jsx(View, {
      style: { marginTop: 3 },
      children: list.map(b => t.jsxs(View, {
        style: { flexDirection: 'row', marginBottom: 2, paddingLeft: 4 },
        children: [
          t.jsx(Text, { style: { width: 8, fontFamily: fontBold, fontSize, color: textColor }, children: '•' }),
          t.jsx(Text, { style: { flex: 1, fontSize, lineHeight: 1.38, color: textColor }, children: b.text })
        ]
      }, b.id))
    });
  };

  // 1 & 3: SIDEBAR LEFT TEMPLATES (cv-navy-gold, cv-classic-teal, cv-minimal-blush)
  if (resume.templateId === 'cv-navy-gold' || resume.templateId === 'cv-classic-teal' || resume.templateId === 'cv-minimal-blush') {
    const isBlush = resume.templateId === 'cv-minimal-blush';
    const isTeal = resume.templateId === 'cv-classic-teal';
    const sidebarW = isBlush ? '39%' : '33%';
    const mainW = isBlush ? '61%' : '67%';
    const photoPt = isBlush ? 130 : 88;
    const headingColor = isBlush ? '#1e1c1c' : isTeal ? colors.primary : colors.primary;
    const ruleColor = isBlush ? colors.accent : isTeal ? colors.primary : colors.accent;

    return t.jsx(Document, {
      title: `${pi.fullName || 'Candidate'} — Curriculum Vitae`,
      author: pi.fullName || 'ResumeCraft',
      creator: 'ResumeCraft Studio',
      children: t.jsx(Page, {
        size: pageSize,
        style: { fontFamily: fontBody, fontSize: 9, backgroundColor: colors.bg, color: '#1f2937', flexDirection: 'row' },
        children: [
          t.jsxs(View, {
            style: {
              width: sidebarW,
              backgroundColor: colors.primary,
              color: colors.primaryInk,
              padding: 18,
              flexDirection: 'column'
            },
            children: [
              showPhoto && t.jsx(View, {
                style: { alignItems: 'center', marginBottom: 14 },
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
                style: { marginBottom: 14 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.5, letterSpacing: 1.4, marginBottom: 5, color: colors.primaryInk }, children: 'PROFILE' }),
                  t.jsx(Text, { style: { fontSize: 8.6, lineHeight: 1.45, color: colors.primaryInk }, children: resume.summary })
                ]
              }),
              contacts.length > 0 && t.jsxs(View, {
                style: { marginBottom: 14 },
                children: [
                  t.jsx(Text, {
                    style: {
                      fontFamily: fontBold,
                      fontSize: 9.5,
                      letterSpacing: 1.2,
                      color: isBlush ? colors.primaryInk : isTeal ? '#ffffff' : colors.accent,
                      borderBottomWidth: isBlush ? 0 : 1,
                      borderBottomColor: 'rgba(255,255,255,0.28)',
                      paddingBottom: 3,
                      marginBottom: 6
                    },
                    children: isBlush ? 'CONTACT ME' : 'CONTACT'
                  }),
                  contacts.map((c, i) => t.jsx(Text, { style: { fontSize: 8.3, lineHeight: 1.4, marginBottom: 3, color: colors.primaryInk }, children: c }, i))
                ]
              }),
              !isBlush && skillChips.length > 0 && t.jsxs(View, {
                style: { marginBottom: 14 },
                children: [
                  t.jsx(Text, {
                    style: {
                      fontFamily: fontBold,
                      fontSize: 9.5,
                      letterSpacing: 1.2,
                      color: isTeal ? '#ffffff' : colors.accent,
                      borderBottomWidth: 1,
                      borderBottomColor: 'rgba(255,255,255,0.28)',
                      paddingBottom: 3,
                      marginBottom: 6
                    },
                    children: 'SKILLS'
                  }),
                  skillChips.map(sk => t.jsxs(View, {
                    style: { marginBottom: 6 },
                    children: [
                      t.jsx(Text, { style: { fontSize: 8.3, marginBottom: 2, color: colors.primaryInk }, children: sk.name }),
                      t.jsx(View, {
                        style: { width: '100%', height: 5, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 3 },
                        children: t.jsx(View, { style: { width: `${sk.level}%`, height: 5, backgroundColor: colors.accent, borderRadius: 3 } })
                      })
                    ]
                  }, sk.id))
                ]
              }),
              !isBlush && visibleCerts.length > 0 && t.jsxs(View, {
                children: [
                  t.jsx(Text, {
                    style: {
                      fontFamily: fontBold,
                      fontSize: 9.5,
                      letterSpacing: 1.2,
                      color: isTeal ? '#ffffff' : colors.accent,
                      borderBottomWidth: 1,
                      borderBottomColor: 'rgba(255,255,255,0.28)',
                      paddingBottom: 3,
                      marginBottom: 6
                    },
                    children: 'CERTIFICATIONS'
                  }),
                  visibleCerts.map(c => t.jsx(Text, { style: { fontSize: 8.2, marginBottom: 3, color: colors.primaryInk }, children: c.name }, c.id))
                ]
              })
            ]
          }, 'side'),
          t.jsxs(View, {
            style: { width: mainW, padding: 24, flexDirection: 'column' },
            children: [
              isTeal ? t.jsxs(View, {
                style: { backgroundColor: '#f3f4f6', padding: 14, alignItems: 'center', marginBottom: 14 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 18, letterSpacing: 1.2, color: '#111827' }, children: (pi.fullName || 'Your Full Name').toUpperCase() }),
                  t.jsx(View, { style: { width: 110, height: 1, backgroundColor: '#4b5563', marginVertical: 5 } }),
                  pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 9.2, letterSpacing: 1.4, color: '#4b5563' }, children: pi.headline.toUpperCase() })
                ]
              }) : t.jsxs(View, {
                style: { marginBottom: 14 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 21, letterSpacing: 1, color: headingColor }, children: (pi.fullName || 'Your Full Name').toUpperCase() }),
                  pi.headline?.trim() && t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.5, letterSpacing: 1.5, color: colors.accent, marginTop: 3 }, children: pi.headline.toUpperCase() })
                ]
              }),
              !isBlush && resume.summary?.trim() && t.jsxs(View, {
                style: { marginBottom: 12 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1, color: headingColor, borderBottomWidth: 1.2, borderBottomColor: ruleColor, paddingBottom: 3, marginBottom: 5 }, children: 'PROFILE' }),
                  t.jsx(Text, { style: { fontSize: 8.8, lineHeight: 1.45 }, children: resume.summary })
                ]
              }),
              visibleExp.length > 0 && t.jsxs(View, {
                style: { marginBottom: 12 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1, color: headingColor, borderBottomWidth: 1.2, borderBottomColor: ruleColor, paddingBottom: 3, marginBottom: 6 }, children: 'WORK EXPERIENCE' }),
                  visibleExp.map(exp => t.jsxs(View, {
                    style: { marginBottom: 8 },
                    children: [
                      t.jsxs(View, {
                        style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.2 }, children: [exp.role, exp.company].filter(Boolean).join(', ') }),
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.4, color: ruleColor }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' – ') })
                        ]
                      }),
                      renderBulletsPdf(exp.bullets)
                    ]
                  }, exp.id))
                ]
              }),
              visibleEdu.length > 0 && t.jsxs(View, {
                style: { marginBottom: 12 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1, color: headingColor, borderBottomWidth: 1.2, borderBottomColor: ruleColor, paddingBottom: 3, marginBottom: 6 }, children: 'EDUCATION' }),
                  visibleEdu.map(edu => t.jsxs(View, {
                    style: { marginBottom: 6 },
                    children: [
                      t.jsxs(View, {
                        style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.1 }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.4, color: ruleColor }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' – ') })
                        ]
                      }),
                      edu.school && t.jsx(Text, { style: { fontSize: 8.5, color: '#475563' }, children: edu.school })
                    ]
                  }, edu.id))
                ]
              }),
              isBlush && skillChips.length > 0 && t.jsxs(View, {
                style: { marginBottom: 10 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1, color: headingColor, marginBottom: 4 }, children: 'SKILLS' }),
                  skillChips.slice(0, 6).map(sk => t.jsx(Text, { style: { fontSize: 8.8, marginBottom: 2 }, children: sk.name }, sk.id))
                ]
              }),
              visibleProj.length > 0 && t.jsxs(View, {
                children: [
                  t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1, color: headingColor, borderBottomWidth: 1.2, borderBottomColor: ruleColor, paddingBottom: 3, marginBottom: 6 }, children: 'PROJECTS' }),
                  visibleProj.map(pr => t.jsxs(View, {
                    style: { marginBottom: 5 },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.9 }, children: `${pr.name}${pr.dateRange ? ` (${pr.dateRange})` : ''}` }),
                      renderBulletsPdf(pr.bullets)
                    ]
                  }, pr.id))
                ]
              })
            ]
          }, 'main')
        ]
      })
    });
  }

  // 2 & 5: TOP BANNER TEMPLATES (cv-modern-tech, cv-centered-timeline)
  if (resume.templateId === 'cv-modern-tech' || resume.templateId === 'cv-centered-timeline') {
    const isCentered = resume.templateId === 'cv-centered-timeline';
    const [n1, n2] = splitNameLines(pi.fullName);

    return t.jsx(Document, {
      title: `${pi.fullName || 'Candidate'} — Curriculum Vitae`,
      author: pi.fullName || 'ResumeCraft',
      creator: 'ResumeCraft Studio',
      children: t.jsx(Page, {
        size: pageSize,
        style: { fontFamily: fontBody, fontSize: 9, backgroundColor: colors.bg, color: '#1f2937', flexDirection: 'column' },
        children: [
          isCentered ? t.jsxs(View, {
            style: { backgroundColor: colors.primary, color: colors.primaryInk, padding: 20, alignItems: 'center' },
            children: [
              showPhoto && t.jsx(Image, { src: photoUrl, style: { width: 88, height: 88, borderRadius: imgRadius(true, 88), borderWidth: 3, borderColor: '#ffffff', marginBottom: 8 } }),
              t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 19, letterSpacing: 1.4 }, children: (pi.fullName || 'Your Full Name').toUpperCase() }),
              pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 9.8, letterSpacing: 1.2, marginTop: 3 }, children: pi.headline })
            ]
          }, 'hdr') : t.jsxs(View, {
            style: { backgroundColor: colors.primary, color: colors.primaryInk, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 18 },
            children: [
              showPhoto && t.jsx(Image, { src: photoUrl, style: { width: 96, height: 96, borderRadius: imgRadius(true, 96), borderWidth: 3, borderColor: '#ffffff' } }),
              t.jsxs(View, {
                style: { flex: 1 },
                children: [
                  t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 22, letterSpacing: 0.8 }, children: `${n1}${n2 ? `\n${n2}` : ''}`.toUpperCase() }),
                  pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 10, letterSpacing: 1.2, marginTop: 3 }, children: pi.headline.toUpperCase() }),
                  resume.summary?.trim() && t.jsx(Text, { style: { fontSize: 8.6, lineHeight: 1.4, marginTop: 6, opacity: 0.9 }, children: resume.summary })
                ]
              })
            ]
          }, 'hdr'),
          t.jsxs(View, {
            style: { flexDirection: 'row', padding: 24, gap: 18, flex: 1 },
            children: [
              t.jsxs(View, {
                style: { width: '38%', borderRightWidth: isCentered ? 0 : 1, borderRightColor: '#94a3b8', paddingRight: isCentered ? 0 : 14 },
                children: [
                  contacts.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 14 },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, color: isCentered ? colors.accent : '#111827', marginBottom: 6 }, children: 'CONTACT' }),
                      contacts.map((c, i) => t.jsx(Text, { style: { fontSize: 8.4, marginBottom: 3 }, children: c }, i))
                    ]
                  }),
                  visibleEdu.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 14 },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, color: isCentered ? colors.accent : '#111827', marginBottom: 6 }, children: 'EDUCATION' }),
                      visibleEdu.map(edu => t.jsxs(View, {
                        style: { marginBottom: 6 },
                        children: [
                          t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.8 }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                          edu.school && t.jsx(Text, { style: { fontSize: 8.4, color: '#4b5563' }, children: edu.school }),
                          t.jsx(Text, { style: { fontSize: 8.2, color: '#6b7280' }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' - ') })
                        ]
                      }, edu.id))
                    ]
                  }),
                  isCentered && skillChips.length > 0 && t.jsxs(View, {
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, color: colors.accent, marginBottom: 6 }, children: 'SKILLS' }),
                      skillChips.map(sk => t.jsx(Text, { style: { fontSize: 8.5, marginBottom: 3 }, children: `• ${sk.name}` }, sk.id))
                    ]
                  }),
                  !isCentered && visibleCerts.length > 0 && t.jsxs(View, {
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, marginBottom: 6 }, children: 'CERTIFICATION' }),
                      visibleCerts.map(c => t.jsx(Text, { style: { fontSize: 8.4, marginBottom: 3 }, children: `• ${c.name}` }, c.id))
                    ]
                  })
                ]
              }),
              t.jsxs(View, {
                style: { flex: 1 },
                children: [
                  isCentered && resume.summary?.trim() && t.jsxs(View, {
                    style: { marginBottom: 12 },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, color: colors.accent, marginBottom: 4 }, children: 'PROFILE INFO' }),
                      t.jsx(Text, { style: { fontSize: 8.7, lineHeight: 1.45 }, children: resume.summary })
                    ]
                  }),
                  visibleExp.length > 0 && t.jsxs(View, {
                    style: { marginBottom: 12 },
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, color: isCentered ? colors.accent : '#111827', marginBottom: 7 }, children: 'EXPERIENCE' }),
                      visibleExp.map(exp => t.jsxs(View, {
                        style: {
                          marginBottom: 8,
                          paddingLeft: isCentered ? 12 : 0,
                          borderLeftWidth: isCentered ? 1.5 : 0,
                          borderLeftColor: colors.accent
                        },
                        children: [
                          t.jsxs(View, {
                            style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
                            children: [
                              t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.2 }, children: (exp.role || '').toUpperCase() }),
                              t.jsx(Text, { style: { fontSize: 8.3, color: '#6b7280' }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' - ') })
                            ]
                          }),
                          exp.company && t.jsx(Text, { style: { fontSize: 8.5, color: '#4b5563', marginTop: 1 }, children: exp.company }),
                          renderBulletsPdf(exp.bullets)
                        ]
                      }, exp.id))
                    ]
                  }),
                  !isCentered && skillChips.length > 0 && t.jsxs(View, {
                    children: [
                      t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 11, marginBottom: 6 }, children: 'SKILLS' }),
                      skillChips.slice(0, 6).map(sk => {
                        const dots = Math.round((sk.level / 100) * 5);
                        return t.jsxs(View, {
                          style: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 },
                          children: [
                            t.jsx(Text, { style: { fontSize: 8.7 }, children: sk.name }),
                            t.jsx(View, {
                              style: { flexDirection: 'row', gap: 3 },
                              children: [1, 2, 3, 4, 5].map(idx => t.jsx(View, {
                                style: { width: 11, height: 11, borderRadius: 6, backgroundColor: idx <= dots ? colors.accent : '#cbd5e1' }
                              }, idx))
                            })
                          ]
                        }, sk.id);
                      })
                    ]
                  })
                ]
              }),
              renderCustomPdf(isCentered ? colors.accent : '#111827')
            ]
          }, 'body')
        ]
      })
    });
  }

  // 6: CV 6: ARCH LAVENDER CREATIVE
  const [n1, n2] = splitNameLines(pi.fullName);
  return t.jsx(Document, {
    title: `${pi.fullName || 'Candidate'} — Curriculum Vitae`,
    author: pi.fullName || 'ResumeCraft',
    creator: 'ResumeCraft Studio',
    children: t.jsx(Page, {
      size: pageSize,
      style: { fontFamily: fontBody, fontSize: 9, backgroundColor: colors.bg, color: '#2d2d2d', paddingTop: 20, paddingHorizontal: 22, flexDirection: 'row', gap: 18 },
      children: [
        t.jsxs(View, {
          style: {
            width: '35%',
            backgroundColor: colors.primary,
            color: colors.primaryInk,
            borderTopLeftRadius: 110,
            borderTopRightRadius: 110,
            padding: 16,
            flexDirection: 'column'
          },
          children: [
            showPhoto && t.jsx(View, {
              style: { alignItems: 'center', marginBottom: 14 },
              children: t.jsx(Image, { src: photoUrl, style: { width: 116, height: 116, borderRadius: imgRadius(true, 116) } })
            }),
            contacts.length > 0 && t.jsxs(View, {
              style: { marginBottom: 14 },
              children: contacts.map((c, i) => t.jsx(Text, { style: { fontSize: 8.3, marginBottom: 4, color: colors.primaryInk }, children: c }, i))
            }),
            skillChips.length > 0 && t.jsxs(View, {
              style: { marginBottom: 14 },
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1.5, marginBottom: 5, color: colors.primaryInk }, children: 'SKILLS' }),
                skillChips.map(sk => t.jsx(Text, { style: { fontSize: 8.4, marginBottom: 2, color: colors.primaryInk }, children: `• ${sk.name}` }, sk.id))
              ]
            }),
            visibleEdu.length > 0 && t.jsxs(View, {
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10, letterSpacing: 1.5, marginBottom: 5, color: colors.primaryInk }, children: 'EDUCATION' }),
                visibleEdu.map(edu => t.jsxs(View, {
                  style: { marginBottom: 6 },
                  children: [
                    t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 8.6, color: colors.primaryInk }, children: [edu.degree, edu.fieldOfStudy].filter(Boolean).join(' in ') || edu.school }),
                    edu.school && t.jsx(Text, { style: { fontSize: 8.2, color: colors.primaryInk }, children: edu.school }),
                    t.jsx(Text, { style: { fontSize: 8.2, color: colors.primaryInk }, children: [edu.startDate, edu.endDate].filter(Boolean).join(' - ') })
                  ]
                }, edu.id))
              ]
            })
          ]
        }, 'arch'),
        t.jsxs(View, {
          style: { flex: 1, paddingTop: 14 },
          children: [
            t.jsx(Text, { style: { fontFamily: fontHeading, fontSize: 26, letterSpacing: 1.4, color: colors.accent }, children: `${n1}${n2 ? `\n${n2}` : ''}`.toUpperCase() }),
            pi.headline?.trim() && t.jsx(Text, { style: { fontSize: 9.8, letterSpacing: 2, color: '#3f3f46', marginTop: 4, marginBottom: 12 }, children: pi.headline.toUpperCase() }),
            resume.summary?.trim() && t.jsx(View, {
              style: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#d1d5db', paddingVertical: 10, marginBottom: 14 },
              children: t.jsx(Text, { style: { fontSize: 8.7, lineHeight: 1.45, color: '#374151' }, children: resume.summary })
            }),
            visibleExp.length > 0 && t.jsxs(View, {
              children: [
                t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 10.5, letterSpacing: 2, color: colors.accent, marginBottom: 8 }, children: 'EXPERIENCE' }),
                visibleExp.map(exp => t.jsxs(View, {
                  style: { marginBottom: 10 },
                  children: [
                    t.jsx(Text, { style: { fontFamily: fontBold, fontSize: 9.2 }, children: (exp.role || '').toUpperCase() }),
                    exp.company && t.jsx(Text, { style: { fontSize: 8.5, color: '#4b5563' }, children: exp.company }),
                    t.jsx(Text, { style: { fontSize: 8.3, color: '#4b5563' }, children: [exp.startDate, exp.endDate].filter(Boolean).join(' - ') }),
                    renderBulletsPdf(exp.bullets)
                  ]
                }, exp.id))
              ]
            })
          ]
        }, 'main')
      ]
    })
  });
}
