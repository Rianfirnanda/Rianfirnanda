// Generates the profile graphics and README.md. Edit the content below, then run: node assets/build.js
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'ui');
const RAW = 'https://raw.githubusercontent.com/Rianfirnanda/Rianfirnanda/main/assets/ui';

// ---------- content ----------
const NAME = 'Rian Firnanda Irsyadani';
const ROLE = 'Information technology and public sector governance';
const HEADLINE = 'Information Technology professional focused on digital operations, system management, and public sector governance.';
const TAGLINE = 'I enjoy turning tangled administrative processes into something simple that people actually use.';
const PILLARS = ['Digital operations', 'System management', 'Public sector governance'];
const LINKS = [
  ['portfolio', 'Portfolio', 'https://rianfirnanda.vercel.app/'],
  ['cv', 'CV', 'https://rianfirnanda.vercel.app/cetak/cv/'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/rian-firnanda-irsyadani/'],
  ['instagram', 'Instagram', 'https://www.instagram.com/rianfirnanda_id/'],
  ['scholar', 'Scholar', 'https://scholar.google.com/citations?user=PW0IcAsAAAAJ&amp;hl=en'],
  ['email', 'Email', 'mailto:rianfirnanda1@gmail.com'],
];
const SKILLS = [
  ['gov', 'Public sector', ['Public administration', 'Public policy', 'Governance', 'Quality assurance', 'Office administration', 'Data analysis', 'Project management']],
  ['code', 'Web and software', ['PHP', 'Laravel', 'CodeIgniter', 'JavaScript', 'HTML/CSS', 'Databases', 'Git and GitHub']],
  ['chip', 'AI and cloud', ['Generative AI', 'Prompt engineering', 'Google AI Studio', 'AWS', 'ML foundations', 'AI enablement', 'AI product strategy']],
  ['shield', 'Security and systems', ['Cyber security analysis', 'Operating systems', 'Hardware', 'Networking', 'Technical support']],
  ['pen', 'Design and productivity', ['Graphic design', 'Advanced Microsoft Office', 'Documentation', 'Information management']],
];
const CERTS = [
  ['2026', ['Generative AI Leader · Google Cloud', 'AI Fluency · Anthropic', 'AI Fundamentals · Google', 'Prompts like a Pro · Google', 'Design Prompts · Google', 'Data Analysis with AI · Google', 'UKBI 601 · Badan Bahasa', 'TOEFL 483 · UPA Bahasa UNIB']],
  ['2024', ['Junior Graphic Designer · BNSP']],
  ['2023', ['Cyber Security Analyst (C3SA) · CyberWarFare Labs', 'Foundations of Cybersecurity · Google', 'ML Foundations · AWS Educate']],
  ['2022', ['Software Development · BNSP']],
];
const LANGUAGES = [['Indonesian', 'Native', 5], ['English', 'Limited working proficiency', 2]];
const SERVICES = [['monitor', 'Web design'], ['chat', 'IT consulting'], ['clipboard', 'Administrative support'], ['database', 'Information management'], ['wrench', 'Technical support'], ['network', 'Computer networking']];

// ---------- helpers ----------
const THEMES = {
  dark: { bg: '#0A0E1A', ink: '#FFFFFF', soft: '#C9D1E3', eyebrow: '#A5F3E4', glass: '#FFFFFF', ga: 0.06, line: '#FFFFFF', la: 0.14, orb: 0.5, chip: 0.08, colors: ['#5EEAD4', '#60A5FA', '#A78BFA', '#F4C987', '#34D399'] },
  light: { bg: '#EDF0F8', ink: '#0F172A', soft: '#334155', eyebrow: '#0F766E', glass: '#FFFFFF', ga: 0.62, line: '#64748B', la: 0.22, orb: 0.55, chip: 0.85, colors: ['#0F766E', '#1D4ED8', '#6D28D9', '#B45309', '#047857'] },
};
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r1 = (n) => Math.round(n * 10) / 10;

// Approximate advance widths, so textLength keeps every label inside its shape on any system font.
const width = (s, size, bold) => [...s].reduce((w, c) => w + (/[il.,:'|!I]/.test(c) ? 0.27 : /[fjrt()\-/ ·]/.test(c) ? 0.34 : /[MW]/.test(c) ? 0.9 : /[mw]/.test(c) ? 0.83 : /[A-Z]/.test(c) ? 0.66 : 0.55), 0) * size * (bold ? 1.05 : 1);
const text = (x, y, s, size, fill, { bold, anchor, spacing, cls, delay } = {}) =>
  `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" fill="${fill}"${bold ? ' font-weight="600"' : ''}${anchor ? ` text-anchor="${anchor}"` : ''}${spacing ? ` letter-spacing="${spacing}"` : ` textLength="${r1(width(s, size, bold))}" lengthAdjust="spacingAndGlyphs"`}${cls ? ` class="${cls}"` : ''}${delay !== undefined ? ` style="animation-delay:${delay}s"` : ''}>${esc(s)}</text>`;
const wrap = (s, size, max, bold) => s.split(' ').reduce((lines, word) => {
  const next = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
  if (lines.length && width(next, size, bold) <= max) lines[lines.length - 1] = next;
  else lines.push(word);
  return lines;
}, []);

const ICONS = {
  portfolio: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"/>',
  cv: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 11v6M8 7.5v.1M12 17v-6M12 13.5c0-3.5 5-3.5 5 0V17"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7v.1"/>',
  scholar: '<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c3 3 9 3 12 0v-4.5M22 9v6"/>',
  email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  gov: '<path d="M3 9l9-5 9 5zM5 11v7M10 11v7M14 11v7M19 11v7M3 20h18"/>',
  code: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
  chip: '<rect x="7" y="7" width="10" height="10" rx="2"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5"/>',
  pen: '<path d="M4 20l4-1L20 7l-3-3L5 16zM14 7l3 3"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
  chat: '<path d="M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5"/>',
  clipboard: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 5V3h6v2M9 12l2 2 4-4"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0"/>',
  wrench: '<path d="M14.5 4a5 5 0 00-4.7 6.7L3.5 17a2.1 2.1 0 003 3l6.3-6.3A5 5 0 0019.6 7l-3.2 3.2-3-3L16.6 4a5 5 0 00-2.1 0z"/>',
  network: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M11 7.5L6.5 16M13 7.5l4.5 8.5M7.5 18h9"/>',
};
const icon = (name, x, y, size, color, cls = '', delay = 0) =>
  `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r1(size / 24)})"><g${cls ? ` class="${cls}" style="animation-delay:${delay}s"` : ''} fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</g></g>`;

const BASE_CSS = `
.o1{animation:d1 13s ease-in-out infinite alternate}.o2{animation:d2 17s ease-in-out infinite alternate}.o3{animation:d3 11s ease-in-out infinite alternate}
.shine{animation:sweep 9s ease-in-out infinite}
.rise{animation:rise .8s cubic-bezier(.2,.7,.2,1) both}
.float{animation:float 5s ease-in-out infinite alternate}
.run{stroke-dasharray:14 86;animation:run 7s linear infinite}
.ping{transform-box:fill-box;transform-origin:center;animation:ping 3.2s ease-out infinite}
.glow{animation:glow 6s ease-in-out infinite both}
@keyframes d1{to{transform:translate(120px,60px)}}@keyframes d2{to{transform:translate(-150px,-60px)}}@keyframes d3{to{transform:translate(-90px,50px)}}
@keyframes sweep{0%{transform:translateX(-400px)}55%,100%{transform:translateX(1600px)}}
@keyframes rise{from{opacity:.45;transform:translateY(14px)}}
@keyframes float{to{transform:translateY(-2px)}}
@keyframes run{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
@keyframes ping{from{opacity:.8;transform:scale(1)}70%,to{opacity:0;transform:scale(2.6)}}
@keyframes glow{0%,30%,100%{opacity:0}12%{opacity:1}}`;
const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}.shine,.ping,.glow,.run{display:none}}';

function svg(w, h, title, t, body, extraCss = '') {
  const orb = (id, c) => `<radialGradient id="${id}"><stop offset="0" stop-color="${c}" stop-opacity="${t.orb}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`;
  const R = Math.min(w * 0.28, 260);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t">
<title id="t">${esc(title)}</title>
<defs>${orb('o1', '#2DD4BF')}${orb('o2', '#7C3AED')}${orb('o3', '#D9A35B')}
<linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.line}" stop-opacity="${t.la * 3}"/><stop offset=".5" stop-color="${t.line}" stop-opacity="${t.la * 0.5}"/><stop offset="1" stop-color="${t.line}" stop-opacity="${t.la * 1.8}"/></linearGradient>
<linearGradient id="shine" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF" stop-opacity="0"/><stop offset=".5" stop-color="#FFF" stop-opacity="${t === THEMES.dark ? 0.07 : 0.55}"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></linearGradient>
<linearGradient id="hue" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2DD4BF"/><stop offset=".5" stop-color="#60A5FA"/><stop offset="1" stop-color="#A78BFA"/></linearGradient>
<clipPath id="frame"><rect width="${w}" height="${h}" rx="22"/></clipPath></defs>
<style>${BASE_CSS}${extraCss}${STILL}</style>
<g clip-path="url(#frame)" font-family="${FONT}">
<rect width="${w}" height="${h}" fill="${t.bg}"/>
<circle class="o1" cx="${w * 0.08}" cy="${h * 0.15}" r="${R}" fill="url(#o1)"/>
<circle class="o2" cx="${w * 0.92}" cy="${h * 0.85}" r="${R * 1.15}" fill="url(#o2)"/>
<circle class="o3" cx="${w * 0.78}" cy="${h * 0.08}" r="${R * 0.6}" fill="url(#o3)"/>
${body}
<g class="shine"><rect x="0" y="-20" width="180" height="${h + 40}" fill="url(#shine)" transform="skewX(-18)"/></g>
</g>
</svg>
`;
}
const card = (t, x, y, w, h, rx = 18) =>
  `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" fill="${t.glass}" fill-opacity="${t.ga}" stroke="url(#edge)" stroke-width="1.5"/>`;
const tracer = (x, y, w, h, color, delay, rx = 18) =>
  `<rect class="run" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${rx}" pathLength="100" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" style="animation-delay:-${delay}s"/>`;
const eyebrow = (t, x, y, s, size) => text(x, y, s.toUpperCase(), size, t.eyebrow, { bold: true, spacing: 4 });

// ---------- sections (m = phone layout) ----------
const SECTIONS = {
  banner(t, m) {
    const w = m ? 600 : 1200, h = m ? 340 : 360, x = m ? 56 : 136;
    const role = m ? wrap(ROLE, 24, 480) : [ROLE];
    const pill = (px, py) => `<rect x="${px}" y="${py}" width="170" height="40" rx="20" fill="${t.glass}" fill-opacity="${t.chip}" stroke="url(#edge)"/><circle class="ping" cx="${px + 24}" cy="${py + 20}" r="5" fill="#34D399"/><circle cx="${px + 24}" cy="${py + 20}" r="5" fill="#10B981"/>${text(px + 40, py + 26, 'Open to work', 18, t.ink)}`;
    let body = card(t, m ? 24 : 80, m ? 24 : 56, w - (m ? 48 : 160), h - (m ? 48 : 112), 26) + tracer(m ? 24 : 80, m ? 24 : 56, w - (m ? 48 : 160), h - (m ? 48 : 112), 'url(#hue)', 0, 26);
    body += eyebrow(t, x, m ? 76 : 122, 'Bengkulu, Indonesia', 17);
    if (m) body += `<g class="rise">${text(x - 2, 134, 'Rian Firnanda', 50, t.ink, { bold: true })}${text(x - 2, 190, 'Irsyadani', 50, t.ink, { bold: true })}</g>` + role.map((l, i) => text(x, 232 + i * 30, l, 24, t.soft)).join('') + pill(398, 50);
    else body += `<g class="rise">${text(x - 3, 204, NAME, 70, t.ink, { bold: true })}</g><g class="rise" style="animation-delay:.25s">${text(x, 260, ROLE, 28, t.soft)}</g>` + pill(904, 94);
    return { w, h, title: `${NAME}. ${ROLE}. Bengkulu, Indonesia. Open to work.`, body };
  },

  about(t, m) {
    const w = m ? 600 : 1200, pad = m ? 40 : 64, size = m ? 25 : 30;
    const quote = wrap(TAGLINE, size, w - pad * 2, true);
    const head = wrap(HEADLINE, m ? 20 : 21, w - pad * 2);
    let y = m ? 66 : 76;
    let body = eyebrow(t, pad, y, 'About', m ? 18 : 17);
    y += m ? 46 : 52;
    body += quote.map((l, i) => text(pad, y + i * (size + 12), l, size, t.ink, { bold: true, cls: 'rise', delay: i * 0.15 })).join('');
    y += quote.length * (size + 12) + 8;
    body += head.map((l, i) => text(pad, y + i * 30, l, m ? 20 : 21, t.soft, { cls: 'rise', delay: 0.4 + i * 0.1 })).join('');
    y += head.length * 30 + 44;
    // a tangled line that straightens out, with a light travelling along it
    const k = (w - pad * 2) / 1000;
    const p = (px, py) => `${r1(pad + px * k)} ${r1(y + py)}`;
    const d = `M${p(0, 8)} C${p(45, -55)} ${p(130, 55)} ${p(118, 2)} S${p(100, -38)} ${p(200, 30)} S${p(300, -60)} ${p(250, -16)} S${p(260, 60)} ${p(360, 10)} S${p(430, -30)} ${p(500, 0)} S${p(580, 0)} ${p(640, 0)} L${p(1000, 0)}`;
    body += `<path d="${d}" fill="none" stroke="${t.line}" stroke-opacity="${t.la * 2}" stroke-width="2.5"/><path class="run" d="${d}" pathLength="100" fill="none" stroke="url(#hue)" stroke-width="4.5" stroke-linecap="round"/>`;
    body += `<circle class="ping" cx="${r1(pad + 1000 * k - 4)}" cy="${y}" r="7" fill="#A78BFA"/><circle cx="${r1(pad + 1000 * k - 4)}" cy="${y}" r="7" fill="#A78BFA"/>`;
    y += m ? 56 : 58;
    const cw = m ? w - pad * 2 : (w - pad * 2 - 40) / 3;
    PILLARS.forEach((label, i) => {
      const cx = m ? pad : pad + i * (cw + 20), cy = m ? y + i * 68 : y;
      body += `<g class="rise" style="animation-delay:${0.6 + i * 0.2}s">${card(t, cx, cy, cw, 56, 14)}<rect class="glow" x="${r1(cx)}" y="${cy}" width="${r1(cw)}" height="56" rx="14" fill="none" stroke="${t.colors[i]}" stroke-width="2.5" style="animation-delay:${i * 2}s"/><circle cx="${r1(cx + 28)}" cy="${cy + 28}" r="7" fill="${t.colors[i]}"/>${text(cx + 48, cy + 35, label, 21, t.ink, { bold: true })}</g>`;
    });
    const h = y + (m ? PILLARS.length * 68 - 12 : 56) + pad - 8;
    return { w, h, title: `About. ${HEADLINE} ${TAGLINE}`, body };
  },

  skills(t, m) {
    const w = m ? 600 : 1200, pad = m ? 24 : 40, gap = m ? 16 : 20, size = m ? 21 : 19, chipH = m ? 42 : 38;
    const half = (w - pad * 2 - gap) / 2;
    const layout = (chips, cw) => {
      let x = 0, y = 0;
      const out = chips.map((label) => {
        const chip = width(label, size) + 30;
        if (x && x + chip > cw) { x = 0; y += chipH + 10; }
        const pos = { label, x, y, w: chip };
        x += chip + 10;
        return pos;
      });
      return { out, h: y + chipH };
    };
    const boxes = SKILLS.map(([ic, title, chips], i) => {
      const cw = m || i === SKILLS.length - 1 ? w - pad * 2 : half;
      const inner = layout(chips, cw - 40);
      return { ic, title, i, cw, inner, h: 76 + inner.h + 20 };
    });
    let y = m ? 90 : 92;
    let body = eyebrow(t, pad + 4, m ? 56 : 58, 'Skills', m ? 18 : 17);
    for (let i = 0; i < boxes.length;) {
      const row = m || boxes[i].cw > half ? [boxes[i]] : boxes.slice(i, i + 2);
      const h = Math.max(...row.map((b) => b.h));
      row.forEach((b, col) => {
        const x = pad + col * (half + gap);
        let g = card(t, x, y, b.cw, h) + tracer(x, y, b.cw, h, t.colors[b.i], b.i * 1.3);
        g += icon(b.ic, x + 20, y + 22, 34, t.colors[b.i], 'float', -b.i) + text(x + 66, y + 47, b.title, m ? 25 : 23, t.ink, { bold: true });
        b.inner.out.forEach((c, n) => {
          g += `<g class="rise" style="animation-delay:${r1(0.2 + b.i * 0.15 + n * 0.07)}s"><rect x="${r1(x + 20 + c.x)}" y="${y + 72 + c.y}" width="${r1(c.w)}" height="${chipH}" rx="${chipH / 2}" fill="${t.glass}" fill-opacity="${t.chip}" stroke="${t.colors[b.i]}" stroke-opacity=".45"/>${text(x + 35 + c.x, y + 72 + c.y + chipH / 2 + size * 0.34, c.label, size, t.ink)}</g>`;
        });
        body += g;
      });
      y += h + gap;
      i += row.length;
    }
    return { w, h: y - gap + pad, title: `Skills. ${SKILLS.map(([, n, c]) => `${n}: ${c.join(', ')}`).join('. ')}.`, body };
  },

  certifications(t, m) {
    const w = m ? 600 : 1200, size = m ? 19 : 18, rowH = m ? 46 : 44;
    const axis = m ? 40 : 132, left = m ? 68 : 172, right = w - (m ? 24 : 40);
    const cols = m ? 1 : 2, colW = (right - left - 40 - (cols - 1) * 12) / cols;
    let y = m ? 92 : 96;
    let body = '';
    const nodes = [];
    CERTS.forEach(([year, items], i) => {
      const head = m ? 40 : 0;
      const h = head + Math.ceil(items.length / cols) * (rowH + 10) + 30;
      const color = t.colors[i];
      body += card(t, left, y, right - left, h);
      const ny = y + 20 + (m ? 12 : rowH / 2);
      nodes.push(ny);
      body += m ? text(left + 20, y + 40, year, 26, color, { bold: true }) : text(axis - 24, ny + 9, year, 28, color, { bold: true, anchor: 'end' });
      items.forEach((label, n) => {
        const x = left + 20 + (n % cols) * (colW + 12), iy = y + 20 + head + Math.floor(n / cols) * (rowH + 10);
        const fs_ = Math.min(size, (size * (colW - 46)) / width(label, size));
        body += `<g class="rise" style="animation-delay:${r1(0.2 + i * 0.25 + n * 0.08)}s"><rect x="${r1(x)}" y="${iy}" width="${r1(colW)}" height="${rowH}" rx="12" fill="${t.glass}" fill-opacity="${t.chip}" stroke="${color}" stroke-opacity=".35"/><circle cx="${r1(x + 18)}" cy="${iy + rowH / 2}" r="4.5" fill="${color}"/>${text(x + 32, iy + rowH / 2 + fs_ * 0.34, label, r1(fs_), t.ink)}</g>`;
      });
      y += h + 16;
    });
    const line = `M${axis} ${nodes[0]} V${nodes[nodes.length - 1]}`;
    body = eyebrow(t, m ? 28 : 44, m ? 56 : 60, 'Certifications', m ? 18 : 17) +
      `<path d="${line}" stroke="${t.line}" stroke-opacity="${t.la * 2}" stroke-width="3"/><path class="run" d="${line}" pathLength="100" stroke="${t.eyebrow}" stroke-width="4" stroke-linecap="round"/>` +
      nodes.map((ny, i) => `<circle class="ping" cx="${axis}" cy="${ny}" r="9" fill="${t.colors[i]}" style="animation-delay:${i * 0.8}s"/><circle cx="${axis}" cy="${ny}" r="9" fill="${t.colors[i]}"/>`).join('') + body;
    return { w, h: y + (m ? 8 : 24), title: `Certifications. ${CERTS.map(([yr, items]) => `${yr}: ${items.join(', ')}`).join('. ')}.`, body };
  },

  languages(t, m) {
    const w = m ? 600 : 1200, pad = m ? 24 : 40, cw = m ? w - pad * 2 : (w - pad * 2 - 20) / 2;
    let body = eyebrow(t, pad + 4, m ? 56 : 58, 'Languages', m ? 18 : 17);
    LANGUAGES.forEach(([name, level, score], i) => {
      const x = m ? pad : pad + i * (cw + 20), y = 84 + (m ? i * 150 : 0);
      body += card(t, x, y, cw, 134) + text(x + 24, y + 44, name, 27, t.ink, { bold: true }) + text(x + 24, y + 76, level, 20, t.soft);
      const seg = (cw - 48 - 4 * 8) / 5;
      for (let n = 0; n < 5; n++) {
        const sx = x + 24 + n * (seg + 8);
        body += `<rect x="${r1(sx)}" y="${y + 98}" width="${r1(seg)}" height="12" rx="6" fill="${t.line}" fill-opacity="${t.la}"/>`;
        if (n < score) body += `<rect class="fill" x="${r1(sx)}" y="${y + 98}" width="${r1(seg)}" height="12" rx="6" fill="${t.colors[i * 2]}" style="animation-delay:${r1(0.3 + i * 0.4 + n * 0.18)}s"/>`;
      }
    });
    const h = 84 + (m ? LANGUAGES.length * 150 - 16 : 134) + pad;
    return { w, h, title: `Languages. ${LANGUAGES.map(([n, l]) => `${n}: ${l}`).join('. ')}.`, body, css: '.fill{transform-box:fill-box;transform-origin:left;animation:grow .5s ease-out both}@keyframes grow{from{transform:scaleX(.35)}}' };
  },

  services(t, m) {
    const w = m ? 600 : 1200, pad = m ? 24 : 40, cols = m ? 2 : 3, gap = 16;
    const cw = (w - pad * 2 - (cols - 1) * gap) / cols, ch = m ? 148 : 132;
    let body = eyebrow(t, pad + 4, m ? 56 : 58, 'Services', m ? 18 : 17);
    SERVICES.forEach(([ic, label], i) => {
      const x = pad + (i % cols) * (cw + gap), y = 84 + Math.floor(i / cols) * (ch + gap), color = t.colors[i % t.colors.length];
      body += `<g class="rise" style="animation-delay:${r1(i * 0.12)}s">${card(t, x, y, cw, ch)}<rect class="glow" x="${r1(x)}" y="${y}" width="${r1(cw)}" height="${ch}" rx="18" fill="${color}" fill-opacity=".10" stroke="${color}" stroke-width="2" style="animation-delay:${i}s"/>${icon(ic, x + cw / 2 - 23, y + 24, 46, color, 'float', -i * 0.8)}${text(x + cw / 2, y + ch - 28, label, m ? 22 : 22, t.ink, { bold: true, anchor: 'middle' })}</g>`;
    });
    const rows = Math.ceil(SERVICES.length / cols);
    return { w, h: 84 + rows * (ch + gap) - gap + pad, title: `Services: ${SERVICES.map((s) => s[1]).join(', ')}.`, body };
  },

  contact(t, m) {
    const w = m ? 600 : 1200, h = m ? 330 : 290, c = w / 2;
    const lines = wrap('Open to work, collaboration, or a chat about digital transformation in the public sector.', m ? 24 : 27, w - (m ? 90 : 220), true);
    let body = card(t, 24, 24, w - 48, h - 48, 24) + tracer(24, 24, w - 48, h - 48, 'url(#hue)', 2, 24);
    body += lines.map((l, i) => text(c, 84 + i * 36, l, m ? 24 : 27, t.ink, { bold: true, anchor: 'middle', cls: 'rise', delay: i * 0.15 })).join('');
    const py = 84 + lines.length * 36 - 4, pw = 340;
    body += `<rect x="${c - pw / 2}" y="${py}" width="${pw}" height="56" rx="28" fill="url(#hue)"/>${icon('email', c - pw / 2 + 28, py + 14, 28, '#08111F')}${text(c + 22, py + 36, 'rianfirnanda1@gmail.com', 21, '#08111F', { bold: true, anchor: 'middle' })}`;
    body += text(c, h - 48, 'Rooted in God. Unshaken by the World.', m ? 19 : 18, t.soft, { anchor: 'middle' });
    return { w, h, title: 'Open to work and collaboration. Email rianfirnanda1@gmail.com. Rooted in God. Unshaken by the World.', body };
  },
};

function button(t, id, label, i) {
  const w = 180, h = 60, tw = width(label, 22, true), x = (w - (28 + 10 + tw)) / 2;
  const body = `${card(t, 4, 6, w - 8, h - 12, 24)}${tracer(4, 6, w - 8, h - 12, t.colors[i % t.colors.length], i * 1.1, 24)}${icon(id, x, 17, 26, t.colors[i % t.colors.length], 'float', -i)}${text(x + 38, 38, label, 22, t.ink, { bold: true })}`;
  return svg(w, h, label, t, body);
}

// ---------- write files and README ----------
fs.mkdirSync(OUT, { recursive: true });
const titles = {};
for (const [name, build] of Object.entries(SECTIONS)) {
  for (const [theme, t] of Object.entries(THEMES)) {
    for (const m of [false, true]) {
      const s = build(t, m);
      titles[name] = s.title;
      fs.writeFileSync(path.join(OUT, `${name}-${theme}${m ? '-m' : ''}.svg`), svg(s.w, Math.round(s.h), s.title, t, s.body, s.css));
    }
  }
}
LINKS.forEach(([id, label], i) => {
  for (const [theme, t] of Object.entries(THEMES)) fs.writeFileSync(path.join(OUT, `btn-${id}-${theme}.svg`), button(t, id, label, i));
});

const picture = (name) => `<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="${RAW}/${name}-dark-m.svg" />
  <source media="(max-width: 600px)" srcset="${RAW}/${name}-light-m.svg" />
  <source media="(prefers-color-scheme: dark)" srcset="${RAW}/${name}-dark.svg" />
  <img src="${RAW}/${name}-light.svg" width="100%" alt="${esc(titles[name])}" />
</picture>`;
const buttons = LINKS.map(([id, label, url]) => `<a href="${url}"><picture><source media="(prefers-color-scheme: dark)" srcset="${RAW}/btn-${id}-dark.svg" /><img src="${RAW}/btn-${id}-light.svg" width="108" alt="${label}" /></picture></a>`).join('\n  ');

const readme = `<!-- Generated by assets/build.js. Edit the content there, then run: node assets/build.js -->
<p align="center">
${picture('banner')}
</p>

<p align="center">
  ${buttons}
</p>

${['about', 'skills', 'certifications', 'languages', 'services'].map((n) => `<p align="center">\n${picture(n)}\n</p>`).join('\n\n')}

<p align="center">
<a href="mailto:rianfirnanda1@gmail.com">
${picture('contact')}
</a>
</p>
`;
fs.writeFileSync(path.join(__dirname, '..', 'README.md'), readme);
console.log(`${fs.readdirSync(OUT).length} graphics written`);
