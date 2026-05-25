const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const svgDir = path.join(root, 'figma-svg');
const prototypeDir = path.join(root, 'prototype');

for (const dir of [root, svgDir, prototypeDir]) {
  fs.mkdirSync(dir, { recursive: true });
}

const groups = [
  {
    id: 'public',
    name: 'Public',
    screens: [
      {
        title: 'Home',
        subtitle: 'Landing page with browse call-to-action and website rating',
        blocks: [
          ['hero', 'Hyrox Rental hero', 'Tagline, primary Browse vehicles CTA, secondary auth links'],
          ['cards', 'Feature cards', 'Easy booking, verified companies, flexible options'],
          ['panel', 'Website rating', 'Average customer feedback summary']
        ]
      },
      {
        title: 'Available Vehicles',
        subtitle: 'Search, filters, result count, vehicle card grid',
        blocks: [
          ['filters', 'Search filters', 'Keyword, dates, category, type, min/max price'],
          ['cards', 'Vehicle results', 'Image, rating, company/location, prices, View CTA'],
          ['empty', 'No results state', 'Shown when filters return no matching vehicles']
        ]
      },
      {
        title: 'Vehicle Detail',
        subtitle: 'Vehicle overview, booking request, availability and reviews',
        blocks: [
          ['media', 'Vehicle image/details', 'Status, name, ratings, prices, company, location'],
          ['form', 'Book this vehicle', 'Dates, with-driver toggle, documents, terms, availability'],
          ['panel', 'Maintenance blackout', 'Blocked date ranges for the vehicle'],
          ['cards', 'Customer reviews', 'Published reviews and ratings']
        ]
      }
    ]
  },
  {
    id: 'auth',
    name: 'Authentication',
    screens: [
      {
        title: 'Login',
        subtitle: 'Email or phone login',
        blocks: [['form', 'Login form', 'Logo, login field, password, forgot password, register link']]
      },
      {
        title: 'Create Account',
        subtitle: 'Role-aware registration',
        blocks: [['form', 'Register form', 'Name, email, phone, role, company name when role is company, passwords']]
      },
      {
        title: 'Verify OTP',
        subtitle: 'Email verification step',
        blocks: [['form', 'OTP form', 'OTP input, Verify CTA, Resend OTP CTA']]
      },
      {
        title: 'Forgot Password',
        subtitle: 'Start password reset',
        blocks: [['form', 'Reset request', 'Email or phone input, Send reset OTP CTA']]
      },
      {
        title: 'Reset Password',
        subtitle: 'Complete password reset',
        blocks: [['form', 'New password form', 'OTP, new password, confirm password']]
      }
    ]
  },
  {
    id: 'customer',
    name: 'Customer Dashboard',
    screens: [
      {
        title: 'Customer Overview',
        subtitle: 'Metrics and latest rental requests',
        blocks: [
          ['tabs', 'Dashboard tabs', 'Overview, My bookings, Reviews, Notifications'],
          ['metrics', 'Metric cards', 'Bookings, active trips, pending requests, unread notices'],
          ['cards', 'Booking overview', 'Recent booking summary cards and Manage bookings CTA']
        ]
      },
      {
        title: 'My Bookings',
        subtitle: 'Manage active and historical bookings',
        blocks: [
          ['list', 'Booking rows', 'Vehicle, dates, status, payment status, driver mode'],
          ['actions', 'Booking actions', 'Continue Stripe, Khalti, payment status, extend, change, cancel']
        ]
      },
      {
        title: 'Reviews',
        subtitle: 'Trip reviews and website rating',
        blocks: [
          ['cards', 'Eligible trip reviews', 'Rating and comment form after paid completed trips'],
          ['cards', 'Submitted reviews', 'Vehicle reviews already posted'],
          ['form', 'Rate Hyrox Rental', 'One website/service rating per user']
        ]
      },
      {
        title: 'Notifications',
        subtitle: 'Booking, payment and reminder updates',
        blocks: [
          ['actions', 'Bulk action', 'Mark all read'],
          ['list', 'Notification cards', 'Unread/read badge, timestamp, type, individual mark read']
        ]
      },
      {
        title: 'Payment History',
        subtitle: 'Customer payments table',
        blocks: [['table', 'Payments table', 'Transaction, booking, amount, provider, status, View CTA']]
      },
      {
        title: 'Payment Status',
        subtitle: 'Provider status summary and next actions',
        blocks: [['panel', 'Status panel', 'Provider, amount, booking details, retry/continue actions']]
      }
    ]
  },
  {
    id: 'admin',
    name: 'Admin Dashboard',
    screens: [
      {
        title: 'Admin Analytics',
        subtitle: 'Platform-wide metrics and ratings',
        blocks: [
          ['tabs', 'Admin tabs', 'Analytics, All bookings, Revenue, Companies'],
          ['metrics', 'Platform metrics', 'Users, companies, bookings, paid revenue'],
          ['chart', 'Analytics chart', 'Bookings and revenue bars'],
          ['cards', 'Website ratings', 'Recent site reviews']
        ]
      },
      {
        title: 'All Bookings',
        subtitle: 'Search, filter, modify or cancel bookings',
        blocks: [
          ['filters', 'Admin booking filter', 'Keyword, status, payment status, dates'],
          ['table', 'Editable bookings', 'User, vehicle, dates, status, payment, save/cancel controls']
        ]
      },
      {
        title: 'Monthly Revenue',
        subtitle: 'Paid booking revenue by month',
        blocks: [['filters', 'Month filter', 'Month picker and Apply CTA'], ['chart', 'Revenue bars', 'Paid bookings only']]
      },
      {
        title: 'Company Approval Requests',
        subtitle: 'Approve or reject company create/update/delete requests',
        blocks: [['table', 'Approval table', 'Company, request type, submitted data, status, Approve/Reject']]
      },
      {
        title: 'Companies',
        subtitle: 'Company account management',
        blocks: [['table', 'Company table', 'Name, contact, status, Delete/deactivate action']]
      }
    ]
  },
  {
    id: 'company',
    name: 'Company Dashboard',
    screens: [
      {
        title: 'Company Overview',
        subtitle: 'Fleet, agents, bookings and revenue snapshot',
        blocks: [
          ['tabs', 'Company tabs', 'Overview, Bookings, Revenue, Maintenance'],
          ['metrics', 'Company metrics', 'Vehicles, agents, bookings, monthly paid revenue'],
          ['form', 'Company profile', 'Send update request'],
          ['form', 'Add agent', 'Create agent account']
        ]
      },
      {
        title: 'Manage Agents',
        subtitle: 'Company agent list',
        blocks: [['table', 'Agents table', 'Name, email, phone, save edits, delete']]
      },
      {
        title: 'Company Vehicles',
        subtitle: 'Fleet summary for the company',
        blocks: [['table', 'Vehicle summary', 'Vehicle, category, type, location, status, prices']]
      },
      {
        title: 'Company Bookings',
        subtitle: 'Company-level customer bookings',
        blocks: [['table', 'Bookings table', 'Customer, vehicle, dates, status, payment status']]
      },
      {
        title: 'Company Revenue',
        subtitle: 'Paid bookings for the company',
        blocks: [['filters', 'Month filter', 'Month picker and Apply CTA'], ['chart', 'Revenue bars', 'Paid company bookings']]
      },
      {
        title: 'Company Maintenance',
        subtitle: 'Maintenance blackouts across the fleet',
        blocks: [['table', 'Maintenance table', 'Vehicle, title, dates, status']]
      }
    ]
  },
  {
    id: 'agent',
    name: 'Agent Dashboard',
    screens: [
      {
        title: 'Agent Overview',
        subtitle: 'Fleet work and booking requests',
        blocks: [
          ['tabs', 'Agent tabs', 'Overview, Add vehicle, Maintenance, Vehicles, Booking requests'],
          ['metrics', 'Agent metrics', 'Vehicles, available, pending bookings, maintenance'],
          ['cards', 'Recent requests', 'Booking summary cards and Add vehicle CTA']
        ]
      },
      {
        title: 'Add Or Edit Vehicle',
        subtitle: 'Fleet entry form',
        blocks: [['form', 'Vehicle form', 'Name, category, type, location, prices, status, image upload']]
      },
      {
        title: 'Maintenance Blackout',
        subtitle: 'Block unavailable dates',
        blocks: [
          ['form', 'Add maintenance', 'Vehicle, title, start/end datetime, status'],
          ['table', 'Maintenance history', 'Vehicle, title, dates, status']
        ]
      },
      {
        title: 'Vehicles',
        subtitle: 'Edit or delete fleet records',
        blocks: [['table', 'Vehicle table', 'Image/name, category, type, location, prices, status, edit/delete']]
      },
      {
        title: 'Booking Requests',
        subtitle: 'Review documents and approve/reject customer requests',
        blocks: [['table', 'Booking request table', 'Customer, vehicle, dates, documents, status, approve/reject']]
      }
    ]
  },
  {
    id: 'payments',
    name: 'Payments',
    screens: [
      {
        title: 'Mock Khalti Checkout',
        subtitle: 'Assessment-only payment simulator',
        blocks: [['panel', 'Khalti card', 'Amount, booking, status, simulate success/failure actions']]
      },
      {
        title: 'Stripe Status',
        subtitle: 'Stripe checkout payment status',
        blocks: [['panel', 'Stripe status card', 'Status badge, booking details, retry/continue, history and dashboard links']]
      },
      {
        title: 'Khalti Status',
        subtitle: 'Mock gateway payment status',
        blocks: [['panel', 'Khalti status card', 'Provider, transaction, amount, retry, history and dashboard links']]
      }
    ]
  }
];

const mobileScreens = [
  ['Mobile Home', 'Hero, browse CTA, stacked feature cards, rating panel'],
  ['Mobile Vehicle Listing', 'Filter stack, result count, single-column vehicle cards'],
  ['Mobile Vehicle Detail', 'Image, price summary, booking form, blackout, reviews'],
  ['Mobile Login/Register', 'Centered auth card with stacked inputs'],
  ['Mobile Customer Dashboard', 'Scrollable tabs, metrics, booking cards']
];

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[ch]));
}

function wrapText(text, max = 42) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    if ((line + ' ' + word).trim().length > max) {
      if (line) lines.push(line);
      line = word;
    } else {
      line = (line + ' ' + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function svgText(x, y, text, size = 18, weight = 400, color = '#111827', max = 72) {
  const lines = wrapText(text, max);
  return lines.map((line, i) => `<text x="${x}" y="${y + i * (size + 6)}" font-size="${size}" font-weight="${weight}" fill="${color}">${esc(line)}</text>`).join('\n');
}

function blockSvg(x, y, w, h, type, title, detail) {
  const label = type.toUpperCase();
  const badgeW = Math.max(74, label.length * 8 + 20);
  return `
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#ffffff" stroke="#c9ced6" stroke-width="2"/>
    <rect x="${x + 18}" y="${y + 18}" width="${badgeW}" height="26" rx="13" fill="#eef0f3" stroke="#c9ced6"/>
    <text x="${x + 30}" y="${y + 37}" font-size="12" font-weight="700" fill="#4b5563">${label}</text>
    ${svgText(x + 18, y + 72, title, 20, 700, '#111827', 44)}
    ${svgText(x + 18, y + 108, detail, 15, 400, '#667085', 52)}
    <line x1="${x + 18}" y1="${y + h - 38}" x2="${x + w - 18}" y2="${y + h - 38}" stroke="#e5e7eb"/>
    <rect x="${x + 18}" y="${y + h - 26}" width="${Math.min(170, w - 36)}" height="10" rx="5" fill="#d9dee6"/>
  `;
}

function dashboardChrome(width, title, groupName) {
  return `
    <rect x="0" y="0" width="${width}" height="86" fill="#ffffff" stroke="#d7dce3"/>
    <rect x="48" y="24" width="92" height="36" rx="4" fill="#d9dee6"/>
    <text x="158" y="47" font-size="22" font-weight="800" fill="#111827">Hyrox Rental</text>
    <text x="${width - 520}" y="48" font-size="16" fill="#4b5563">Vehicles</text>
    <text x="${width - 430}" y="48" font-size="16" fill="#4b5563">Dashboard</text>
    <text x="${width - 320}" y="48" font-size="16" fill="#4b5563">Notifications</text>
    <text x="${width - 185}" y="48" font-size="16" fill="#4b5563">Payments</text>
    <text x="${width - 90}" y="48" font-size="16" fill="#4b5563">Logout</text>
    <text x="48" y="132" font-size="14" font-weight="700" fill="#667085">${esc(groupName)}</text>
    ${svgText(48, 168, title, 34, 800, '#101828', 50)}
  `;
}

function screenSvg(screen, groupName, index, x, y) {
  const frameW = 640;
  const frameH = 920;
  let out = `
    <g transform="translate(${x} ${y})">
      <rect x="0" y="0" width="${frameW}" height="${frameH}" rx="10" fill="#f6f8fb" stroke="#aeb6c2" stroke-width="2"/>
      ${dashboardChrome(frameW, screen.title, groupName)}
      ${svgText(48, 206, screen.subtitle, 16, 400, '#667085', 58)}
  `;
  const blocks = screen.blocks;
  let blockY = 250;
  const blockH = blocks.length <= 3 ? 160 : 124;
  for (const [type, title, detail] of blocks) {
    out += blockSvg(48, blockY, frameW - 96, blockH, type, title, detail);
    blockY += blockH + 22;
  }
  out += `
      <text x="48" y="${frameH - 42}" font-size="13" fill="#667085">Desktop frame ${index + 1} of ${groupName}</text>
    </g>`;
  return out;
}

function groupSvg(group) {
  const frameW = 640;
  const gap = 56;
  const cols = 2;
  const rows = Math.ceil(group.screens.length / cols);
  const width = cols * frameW + gap * (cols + 1);
  const height = rows * 920 + gap * (rows + 1) + 90;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="#eef1f5"/>
  ${svgText(gap, 58, `${group.name} wireframes`, 30, 800, '#111827', 60)}
  ${svgText(gap, 88, 'Import this SVG into Figma, then ungroup frames as needed.', 15, 400, '#667085', 80)}
  `;
  group.screens.forEach((screen, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    out += screenSvg(screen, group.name, i, gap + col * (frameW + gap), 122 + row * (920 + gap));
  });
  out += '\n</svg>\n';
  return out;
}

function mobileSvg() {
  const frameW = 390;
  const frameH = 780;
  const gap = 42;
  const width = mobileScreens.length * (frameW + gap) + gap;
  const height = frameH + 150;
  let out = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="#eef1f5"/>
  ${svgText(gap, 58, 'Mobile reference wireframes', 30, 800, '#111827', 60)}
  `;
  mobileScreens.forEach(([title, subtitle], i) => {
    const x = gap + i * (frameW + gap);
    out += `
    <g transform="translate(${x} 108)">
      <rect x="0" y="0" width="${frameW}" height="${frameH}" rx="28" fill="#f6f8fb" stroke="#aeb6c2" stroke-width="2"/>
      <rect x="24" y="24" width="342" height="58" rx="8" fill="#ffffff" stroke="#d7dce3"/>
      <rect x="42" y="43" width="68" height="20" rx="4" fill="#d9dee6"/>
      <text x="124" y="58" font-size="15" font-weight="800" fill="#111827">Hyrox</text>
      ${svgText(24, 130, title, 25, 800, '#101828', 24)}
      ${svgText(24, 166, subtitle, 14, 400, '#667085', 36)}
      ${blockSvg(24, 220, 342, 130, 'main', 'Primary content', 'Key content is stacked for narrow screens.')}
      ${blockSvg(24, 372, 342, 130, 'form', 'Controls', 'Inputs, filters, or actions use full width.')}
      ${blockSvg(24, 524, 342, 130, 'list', 'Cards / rows', 'Repeated content becomes a single column list.')}
    </g>`;
  });
  out += '\n</svg>\n';
  return out;
}

function htmlPrototype() {
  const nav = groups.map((g) => `<a href="#${g.id}">${esc(g.name)}</a>`).join('');
  const sections = groups.map((group) => `
    <section id="${group.id}" class="group">
      <div class="section-head">
        <p>${esc(group.name)}</p>
        <h2>${esc(group.name)} Wireframes</h2>
      </div>
      <div class="screen-grid">
        ${group.screens.map((screen) => `
          <article class="screen-card">
            <div class="browser-bar"><span></span><span></span><span></span></div>
            <h3>${esc(screen.title)}</h3>
            <p>${esc(screen.subtitle)}</p>
            <div class="blocks">
              ${screen.blocks.map(([type, title, detail]) => `
                <div class="block">
                  <b>${esc(type)}</b>
                  <strong>${esc(title)}</strong>
                  <span>${esc(detail)}</span>
                </div>
              `).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `).join('');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hyrox Rental Wireframe Prototype</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <header>
    <div class="brand">Hyrox Rental</div>
    <nav>${nav}<a href="#mobile">Mobile</a></nav>
  </header>
  <main>
    <section class="intro">
      <p>Clickable low-fidelity prototype</p>
      <h1>Hyrox Rental Wireframes</h1>
      <span>Public browsing, authentication, customer, admin, company, agent, and payment flows.</span>
    </section>
    ${sections}
    <section id="mobile" class="group">
      <div class="section-head"><p>Responsive</p><h2>Mobile Reference Frames</h2></div>
      <div class="mobile-row">
        ${mobileScreens.map(([title, subtitle]) => `<article class="phone"><h3>${esc(title)}</h3><p>${esc(subtitle)}</p><div></div><div></div><div></div></article>`).join('')}
      </div>
    </section>
  </main>
</body>
</html>
`;
}

function cssPrototype() {
  return `*{box-sizing:border-box}body{margin:0;font-family:Segoe UI,Arial,sans-serif;background:#eef1f5;color:#111827}header{position:sticky;top:0;z-index:3;display:flex;gap:28px;align-items:center;padding:18px 42px;background:#fff;border-bottom:1px solid #d7dce3}.brand{font-weight:800;font-size:22px;min-width:180px}nav{display:flex;gap:14px;flex-wrap:wrap}nav a{color:#4b5563;text-decoration:none;font-weight:600}main{width:min(1240px,calc(100% - 40px));margin:32px auto}.intro{background:#fff;border:1px solid #d7dce3;border-radius:8px;padding:38px;margin-bottom:30px}.intro p,.section-head p{margin:0 0 8px;color:#667085;font-weight:700;text-transform:uppercase;font-size:12px;letter-spacing:.08em}.intro h1,.section-head h2{margin:0 0 8px}.intro h1{font-size:42px}.group{margin:40px 0}.screen-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(330px,1fr));gap:18px}.screen-card{background:#f8fafc;border:1px solid #b8c0cc;border-radius:8px;padding:18px;min-height:430px}.browser-bar{height:34px;background:#fff;border:1px solid #d7dce3;border-radius:7px;margin-bottom:18px;display:flex;align-items:center;gap:7px;padding:0 12px}.browser-bar span{width:9px;height:9px;border-radius:50%;background:#c9ced6}.screen-card h3{font-size:25px;margin:0 0 6px}.screen-card p{color:#667085;margin:0 0 18px}.blocks{display:grid;gap:12px}.block{background:#fff;border:1px solid #d7dce3;border-radius:8px;padding:14px;display:grid;gap:5px}.block b{width:max-content;text-transform:uppercase;font-size:11px;color:#4b5563;background:#eef0f3;border:1px solid #d7dce3;border-radius:999px;padding:4px 9px}.block span{color:#667085}.mobile-row{display:flex;gap:18px;overflow:auto;padding-bottom:12px}.phone{flex:0 0 260px;min-height:500px;border:2px solid #aeb6c2;border-radius:24px;background:#f8fafc;padding:24px}.phone h3{margin-top:18px}.phone p{color:#667085}.phone div{height:88px;background:#fff;border:1px solid #d7dce3;border-radius:8px;margin-top:14px}@media(max-width:720px){header{align-items:flex-start;flex-direction:column;padding:16px 22px}.intro h1{font-size:32px}main{width:min(100% - 24px,1240px)}}`;
}

function pdfEscape(text) {
  return String(text).replace(/[\\()]/g, '\\$&').replace(/\r?\n/g, ' ');
}

function pdfText(x, y, text, size = 14) {
  return `BT /F1 ${size} Tf ${x} ${y} Td (${pdfEscape(text)}) Tj ET\n`;
}

function pdfRect(x, y, w, h) {
  return `${x} ${y} ${w} ${h} re S\n`;
}

function makePdf() {
  const pages = [];
  for (const group of groups) {
    for (const screen of group.screens) {
      let stream = '0.95 g 0 0 612 792 re f 0 G\n';
      stream += pdfText(42, 744, `${group.name}: ${screen.title}`, 22);
      stream += pdfText(42, 718, screen.subtitle, 11);
      let y = 660;
      for (const [type, title, detail] of screen.blocks) {
        stream += pdfRect(42, y - 74, 528, 88);
        stream += pdfText(58, y - 8, type.toUpperCase(), 8);
        stream += pdfText(58, y - 30, title, 15);
        for (const line of wrapText(detail, 72).slice(0, 2)) {
          stream += pdfText(58, y - 50, line, 10);
          y -= 14;
        }
        y -= 92;
      }
      pages.push(stream);
    }
  }
  let mobileStream = '0.95 g 0 0 612 792 re f 0 G\n';
  mobileStream += pdfText(42, 744, 'Mobile Reference Frames', 22);
  let y = 700;
  for (const [title, subtitle] of mobileScreens) {
    mobileStream += pdfRect(42, y - 48, 528, 62);
    mobileStream += pdfText(58, y - 8, title, 15);
    mobileStream += pdfText(58, y - 28, subtitle, 10);
    y -= 86;
  }
  pages.push(mobileStream);

  const objects = [];
  const add = (body) => {
    objects.push(body);
    return objects.length;
  };
  const catalogId = add('<< /Type /Catalog /Pages 2 0 R >>');
  objects.push('');
  const fontId = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const pageIds = [];
  const contentIds = [];
  for (const stream of pages) {
    const contentId = add(`<< /Length ${Buffer.byteLength(stream, 'utf8')} >>\nstream\n${stream}endstream`);
    contentIds.push(contentId);
    const pageId = add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${contentId} 0 R >>`);
    pageIds.push(pageId);
  }
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return pdf;
}

for (const group of groups) {
  fs.writeFileSync(path.join(svgDir, `${group.id}.svg`), groupSvg(group), 'utf8');
}
fs.writeFileSync(path.join(svgDir, 'mobile-reference.svg'), mobileSvg(), 'utf8');
fs.writeFileSync(path.join(prototypeDir, 'index.html'), htmlPrototype(), 'utf8');
fs.writeFileSync(path.join(prototypeDir, 'styles.css'), cssPrototype(), 'utf8');
fs.writeFileSync(path.join(root, 'hyrox-rental-wireframes.pdf'), makePdf(), 'binary');

const readme = `# Hyrox Rental Wireframes

This folder contains a complete low-fidelity wireframe package for the Vehicle Rental System.

## Start Here

- Open \`prototype/index.html\` in a browser for the clickable review prototype.
- Import files from \`figma-svg/\` into Figma for editable wireframe frames.
- Use \`hyrox-rental-wireframes.pdf\` for submission or quick review.

## Figma Import

1. Open Figma.
2. Drag any SVG from \`figma-svg/\` onto the canvas.
3. Ungroup frames if you want to edit individual blocks.

## Coverage

The package covers public browsing, authentication, customer booking/payment flows, admin approvals and analytics, company management, agent fleet operations, maintenance blackout dates, and payment status screens.

## Source

The wireframes were generated from \`scripts/generate-wireframes.js\` so labels and screen groups can be updated consistently.
`;

fs.writeFileSync(path.join(root, 'README.md'), readme, 'utf8');

console.log(`Generated ${groups.length + 1} SVG files, prototype HTML/CSS, PDF, and README in ${root}`);
