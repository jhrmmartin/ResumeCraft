# ResumeCraft Studio

An interactive **Curriculum Vitae (CV) Builder & Template Studio** featuring **6 distinct CV templates**, live inline and form-based editing, profile photo upload & framing, customizable color themes, selectable paper sizes (**A4**, **US Letter**, **US Legal**), exact print formatting, offline PDF export, and cross-device **Phone Sync**.

## Included Curriculum Vitae Templates (6 Designs)

1. **Executive Navy & Gold** (`executive-navy`) — Dark navy sidebar, circular portrait, gold skill progress bars with percentage labels, serif heading, and gold section underlines.
2. **Modern Tech Banner** (`modern-tech`) — Full-width dark obsidian header banner with wireframe globe decoration, two-column divider body, decorative wave footer, and 5-circle skill meters.
3. **Classic Teal Sidebar** (`classic-teal`) — Deep teal sidebar with cyan skill bars, 5-dot language proficiency meters, and light gray centered header card.
4. **Minimal Blush Editorial** (`minimal-blush`) — Soft blush-sand sidebar, rectangular editorial portrait, geometric uppercase headings, and italic education/experience labels.
5. **Centered Timeline Studio** (`centered-timeline`) — Cool-gray top header banner with centered circular portrait and a vertical timeline with circular nodes for work history.
6. **Arch Lavender Creative** (`arch-lavender`) — Pill-arch rounded-top lavender sidebar, plum display typography, and bordered summary band.

## Features

- **Live Editing**: Edit directly on the CV preview (`Direct Edit` / `contenteditable`) or through the 5-tab editor sidebar (`Templates & Colors`, `Personal & Photo`, `Experience`, `Education`, `Skills & More`).
- **Photo Upload & Framing**: Upload any PNG/JPG image (or pick from 6 built-in vector portrait avatars), toggle photo visibility, switch frame shape (`Circle`, `Rounded Square`, `Editorial Rectangle`), and adjust zoom & X/Y pan.
- **Color & Typography Customization**: Customize Primary/Sidebar, Accent, Background, and Body Text colors with automatic contrast adjustment, 8 curated palette presets, 5 font pairings, and content scaling (`85%–110%`).
- **Paper Sizes, Print Formatting & PDF Export**:
  - Switch between **A4 (210 × 297 mm)**, **US Letter (8.5 × 11 in)**, and **US Legal (8.5 × 14 in)**.
  - Choose **Full Bleed (0mm)** or **Standard Margin (8mm)** print formatting (`@page` + `@media print`).
  - Export directly to a print-ready `.pdf` matching the selected paper size.
- **Phone & Cross-Device Sync**:
  - Generate a **QR code** and shareable **`#sync=` URL** (encodes CV content, active template, colors, and paper size directly in the URL hash with zero servers).
  - Export/Import portable **`.resumecraft.json` backups** (including custom uploaded photos).
- **100% API-Key-Free Privacy**: Includes a local **+ XYZ Bullet** helper with zero external AI/BYOK API keys requested or stored in `localStorage`.

## Local Development

```bash
npm run dev
# Serves ResumeCraft Studio at http://localhost:5173
```