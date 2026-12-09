/* ==========================================================================
   Fokus Rental Camera — Logika Aplikasi Web (SPA)
   ========================================================================== */

// ---------- Helper & Utilitas ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const parse = s => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const addD = (s, n) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
const diff = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const MON = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];
const fd = s => {
  const d = parse(s);
  return d.getDate() + ' ' + MON[d.getMonth()].slice(0, 3) + ' ' + d.getFullYear();
};
const TODAY = iso(new Date());
const KEY = 'fokus-rental-v1';

// ---------- Konstanta Bisnis ----------
const CATS = ['Kamera', 'Lensa', 'Drone', 'Tripod', 'Lighting', 'Aksesori'];
const DMG = { baik: 0, ringan: 0.15, sedang: 0.4, berat: 1 };
const DMGL = {
  baik: 'Baik, tidak ada kerusakan',
  ringan: 'Rusak ringan (15% nilai alat)',
  sedang: 'Rusak sedang (40% nilai alat)',
  berat: 'Rusak berat (100% nilai alat)'
};
const LATE = 1.5;
const PAYM = {
  bca: 'BCA Virtual Account',
  mandiri: 'Mandiri Virtual Account',
  bni: 'BNI Virtual Account',
  gopay: 'GoPay',
  ovo: 'OVO',
  dana: 'DANA',
  shopeepay: 'ShopeePay'
};
const ISVA = k => ['bca', 'mandiri', 'bni'].includes(k);
const ST = {
  'menunggu-bayar': ['Menunggu pembayaran', 'warn'],
  'menunggu-verifikasi': ['Menunggu verifikasi', 'info'],
  'siap-diambil': ['Siap diambil', 'ok'],
  'disewa': ['Sedang disewa', 'info'],
  'selesai': ['Selesai', 'mute'],
  'dibatalkan': ['Dibatalkan', 'bad']
};
const ACTIVE = ['menunggu-bayar', 'menunggu-verifikasi', 'siap-diambil', 'disewa'];

// ---------- Ikon & Ilustrasi Produk ----------
const ICO = {
  Kamera: '<rect x="8" y="22" width="48" height="30" rx="4"/><path d="M22 22l3-7h14l3 7"/><circle cx="32" cy="37" r="9"/><circle cx="32" cy="37" r="3.5"/><circle cx="49" cy="28" r="1.5"/>',
  Lensa: '<path d="M14 24h8v16h-8zM22 20h22v24H22zM44 24h6v16h-6z"/><path d="M28 20v24M34 20v24"/>',
  Drone: '<rect x="26" y="28" width="12" height="8" rx="3"/><path d="M26 30L15 21M38 30l11-9M26 34l-11 9M38 34l11 9"/><circle cx="12" cy="18" r="5"/><circle cx="52" cy="18" r="5"/><circle cx="12" cy="46" r="5"/><circle cx="52" cy="46" r="5"/>',
  Tripod: '<rect x="24" y="8" width="16" height="8" rx="2"/><path d="M32 16v8M32 24L16 56M32 24v32M32 24l16 32"/>',
  Lighting: '<rect x="14" y="10" width="36" height="24" rx="3"/><path d="M32 34v22M20 56h24M20 18h24M20 26h24"/>',
  Aksesori: '<rect x="22" y="10" width="20" height="28" rx="4"/><path d="M26 18h12M26 24h12M32 38v16M24 54h16"/>'
};

const TRY_PHOTOS = true;
const BR = {
  Sony: '#f28c00', Canon: '#c8102e', Nikon: '#f5c400', Fujifilm: '#2e8b57',
  Sigma: '#9aa0a6', DJI: '#8a8f98', Godox: '#d4380d', Aputure: '#e63946',
  Manfrotto: '#1b9aaa', Rode: '#e8262c'
};

function artSvg(i) {
  const c = BR[i.brand] || '#888';
  const SH = '<ellipse cx="100" cy="132" rx="62" ry="7" fill="url(#gShadow)"/>';
  if (i.cat === 'Kamera') {
    const b = i.brand === 'Fujifilm' ? 'url(#gBodyL)' : 'url(#gBody)';
    return `${SH}<path d="M34 64q0-14 14-14h104q14 0 14 14v42q0 12-12 12H46q-12 0-12-12z" fill="${b}"/>
      <path d="M148 50h4q14 0 14 14v42q0 12-12 12h-6q8-4 8-14V64q0-10-8-14z" fill="#000" opacity=".16"/>
      <path d="M72 50l7-15h28l9 15z" fill="${b}" stroke="#000" stroke-opacity=".3"/><rect x="84" y="39" width="14" height="6" rx="2" fill="#0d0f12" opacity=".7"/>
      <rect x="124" y="41" width="20" height="10" rx="3" fill="#2b2f35"/><rect x="148" y="43" width="12" height="8" rx="2" fill="#d9dde2"/><circle cx="154" cy="42" r="3" fill="${c}"/>
      <rect x="36" y="80" width="13" height="26" rx="4" fill="${c}"/>
      <circle cx="96" cy="87" r="35" fill="url(#gRing)"/><circle cx="96" cy="87" r="29" fill="#0b0c0e"/><circle cx="96" cy="87" r="22" fill="url(#gGlass)"/><circle cx="96" cy="87" r="11" fill="#06070a"/>
      <ellipse cx="88" cy="78" rx="8" ry="4" fill="#fff" opacity=".4" transform="rotate(-35 88 78)"/><circle cx="132" cy="64" r="3" fill="#e5484d"/>`;
  }
  if (i.cat === 'Lensa') {
    let r = '';
    for (let x = 68; x < 114; x += 4) r += `M${x} 44v74`;
    return `${SH}<rect x="20" y="58" width="10" height="46" rx="2" fill="url(#gSil)"/><rect x="30" y="52" width="34" height="58" rx="4" fill="url(#gBody)"/>
      <rect x="64" y="42" width="52" height="78" rx="5" fill="url(#gRing)"/><path d="${r}" stroke="#fff" stroke-opacity=".13" stroke-width="1.4"/>
      <rect x="116" y="50" width="24" height="62" rx="3" fill="url(#gBody)"/><rect x="112" y="42" width="4" height="78" fill="${c}"/>
      <path d="M140 50l24-14v90l-24-14z" fill="#16181c"/><ellipse cx="164" cy="81" rx="6" ry="45" fill="#0a0b0d"/><ellipse cx="141" cy="81" rx="5" ry="29" fill="url(#gGlass)"/>
      <path d="M34 56h26" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`;
  }
  if (i.cat === 'Drone') {
    const P = [[42, 50], [158, 50], [50, 108], [150, 108]];
    return `<ellipse cx="100" cy="134" rx="52" ry="6" fill="url(#gShadow)"/><path d="M100 76L42 50M100 76L158 50M100 76L50 108M100 76L150 108" stroke="#c4c9cf" stroke-width="7" stroke-linecap="round"/>
      ${P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#30343a"/><ellipse cx="${x}" cy="${y}" rx="27" ry="5" fill="#46505c" fill-opacity=".28" stroke="#46505c" stroke-opacity=".5"/>`).join('')}
      <rect x="76" y="56" width="48" height="38" rx="15" fill="url(#gSil)"/><rect x="84" y="61" width="32" height="14" rx="7" fill="#1d2025" opacity=".88"/>
      <path d="M91 94h18v10a9 9 0 01-18 0z" fill="url(#gRing)"/><circle cx="100" cy="103" r="5" fill="url(#gGlass)"/><circle cx="83" cy="86" r="2" fill="#4ade80"/><circle cx="117" cy="86" r="2" fill="#e5484d"/>`;
  }
  if (i.cat === 'Tripod') {
    return `${SH}<g stroke-linecap="round"><path d="M100 52L56 133M100 52L144 133M100 52V134" stroke="#1b1e23" stroke-width="9"/><path d="M98 52L54 133M102 52L146 133M98 52V134" stroke="#7b838d" stroke-width="2" opacity=".6"/></g>
      <rect x="74" y="86" width="10" height="5" rx="2" fill="${c}" transform="rotate(-28 79 88)"/><rect x="116" y="86" width="10" height="5" rx="2" fill="${c}" transform="rotate(28 121 88)"/><rect x="102" y="96" width="9" height="5" rx="2" fill="${c}"/>
      <circle cx="55" cy="134" r="4.5" fill="#0b0c0e"/><circle cx="145" cy="134" r="4.5" fill="#0b0c0e"/><circle cx="100" cy="136" r="4.5" fill="#0b0c0e"/>
      <rect x="94" y="40" width="12" height="18" rx="3" fill="url(#gSil)"/><circle cx="100" cy="34" r="10" fill="url(#gSil)"/><rect x="104" y="30" width="26" height="6" rx="3" fill="url(#gBody)" transform="rotate(24 104 33)"/>
      <rect x="80" y="14" width="40" height="9" rx="3" fill="url(#gBody)"/><rect x="92" y="22" width="16" height="6" fill="#2a2e34"/>`;
  }
  if (i.cat === 'Lighting') {
    const stand = `<path d="M100 104V126M100 126L70 140M100 126L130 140M100 126V142" stroke="#1b1e23" stroke-width="4" stroke-linecap="round"/>`;
    if (/SL60/.test(i.name)) {
      return `${stand}<path d="M46 56a54 52 0 0 0 108 0" fill="none" stroke="#2b2f35" stroke-width="5"/><ellipse cx="100" cy="56" rx="50" ry="48" fill="url(#gSil)"/><ellipse cx="100" cy="56" rx="42" ry="40" fill="#e9ebee"/><ellipse cx="100" cy="56" rx="27" ry="26" fill="url(#gLed)"/><ellipse cx="100" cy="56" rx="14" ry="13" fill="#fff8e1"/><circle cx="46" cy="56" r="6" fill="${c}"/>`;
    }
    return `${stand}<rect x="36" y="16" width="128" height="76" rx="9" fill="url(#gBody)"/><rect x="45" y="25" width="110" height="56" rx="4" fill="url(#gLed)"/><path d="M45 43h110M45 62h110" stroke="#000" stroke-opacity=".08"/><rect x="36" y="88" width="128" height="4" fill="${c}"/>`;
  }
  if (/Gimbal/.test(i.name)) {
    return `${SH}<rect x="88" y="84" width="24" height="48" rx="10" fill="url(#gBody)"/><path d="M93 98h14M93 104h14M93 110h14M93 116h14" stroke="#fff" stroke-opacity=".12"/><circle cx="100" cy="94" r="4" fill="${c}"/>
      <circle cx="100" cy="72" r="11" fill="url(#gRing)"/><path d="M52 72V40q0-8 8-8h80q8 0 8 8v32" fill="none" stroke="#2a2e34" stroke-width="8" stroke-linecap="round"/><circle cx="52" cy="56" r="8" fill="url(#gRing)"/><circle cx="148" cy="56" r="8" fill="url(#gRing)"/>
      <rect x="74" y="42" width="52" height="28" rx="6" fill="url(#gSil)"/><circle cx="100" cy="56" r="10" fill="url(#gRing)"/><circle cx="100" cy="56" r="6" fill="url(#gGlass)"/>`;
  }
  return `${SH}<rect x="40" y="52" width="40" height="56" rx="10" fill="url(#gBody)"/><rect x="48" y="60" width="24" height="18" rx="3" fill="#0b0c0e"/><circle cx="60" cy="92" r="3" fill="${c}"/><circle cx="60" cy="40" r="13" fill="#3b3e44"/><circle cx="60" cy="40" r="9" fill="#55595f"/>
    <rect x="86" y="52" width="40" height="56" rx="10" fill="url(#gBody)"/><rect x="94" y="60" width="24" height="18" rx="3" fill="#0b0c0e"/><circle cx="106" cy="92" r="3" fill="#4ade80"/><circle cx="106" cy="40" r="13" fill="#3b3e44"/><circle cx="106" cy="40" r="9" fill="#55595f"/>
    <rect x="136" y="62" width="40" height="46" rx="8" fill="url(#gBodyL)"/><rect x="143" y="69" width="26" height="14" rx="3" fill="#15171a"/><rect x="143" y="90" width="26" height="4" rx="2" fill="${c}"/>`;
}

function art(i) {
  const v = `<svg class="art" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${esc(i.name)}">${artSvg(i)}</svg>`;
  return TRY_PHOTOS ? v + `<img class="ph" src="assets/img/${i.id}.jpg" alt="" loading="lazy" onerror="this.remove()">` : v;
}
const ico = c => `<svg viewBox="0 0 64 64" aria-hidden="true">${ICO[c] || ICO.Aksesori}</svg>`;

// ---------- Data Awal & Penyimpanan Lokal ----------
function seed() {
  const items = [
    [1, 'Sony A7 III Body', 'Kamera', 'Sony', 350000, 1500000, 17000000, 2, ['Full-frame 24,2 MP', 'Video 4K 30p', 'Stabilisasi sensor 5 sumbu', 'Slot SD ganda'], ['Body', '2 baterai NP-FZ100', 'Charger', 'Strap', 'Kartu SD 64 GB']],
    [2, 'Canon EOS R6 Mark II', 'Kamera', 'Canon', 400000, 2000000, 31000000, 1, ['Full-frame 24,2 MP', 'Video 4K 60p', 'Stabilisasi hingga 8 stop', 'Burst hingga 40 fps'], ['Body', 'Baterai LP-E6NH', 'Charger', 'Strap', 'Kartu SD 64 GB']],
    [3, 'Fujifilm X-T5', 'Kamera', 'Fujifilm', 300000, 1500000, 24000000, 1, ['APS-C 40,2 MP', 'Video 6,2K', 'Stabilisasi sensor', 'Simulasi film bawaan'], ['Body', 'Baterai NP-W235', 'Charger', 'Strap']],
    [4, 'Nikon Z6 II', 'Kamera', 'Nikon', 320000, 1500000, 20000000, 1, ['Full-frame 24,5 MP', 'Video 4K 30p', 'Stabilisasi sensor', 'Slot kartu ganda'], ['Body', 'Baterai EN-EL15c', 'Charger', 'Strap']],
    [5, 'Sony FE 24-70mm f/2.8 GM II', 'Lensa', 'Sony', 200000, 1500000, 30000000, 2, ['Bukaan f/2.8 konstan', 'Mount Sony E', 'Bobot 695 g', 'Zoom standar'], ['Lensa', 'Hood', 'Tutup depan dan belakang', 'Pouch']],
    [6, 'Canon RF 70-200mm f/2.8L IS', 'Lensa', 'Canon', 220000, 1500000, 38000000, 1, ['Bukaan f/2.8 konstan', 'Mount Canon RF', 'Stabilisasi optik', 'Telefoto zoom'], ['Lensa', 'Hood', 'Collar tripod', 'Pouch']],
    [7, 'Sigma 35mm f/1.4 DG DN Art', 'Lensa', 'Sigma', 100000, 800000, 10000000, 2, ['Bukaan f/1.4', 'Mount Sony E / L', 'Bobot 645 g', 'Lensa prime'], ['Lensa', 'Hood', 'Tutup depan dan belakang']],
    [8, 'DJI Mini 4 Pro Fly More', 'Drone', 'DJI', 300000, 1500000, 14000000, 2, ['Bobot di bawah 249 g', 'Video 4K 60p HDR', 'Terbang hingga 34 menit', 'Sensor rintangan 360°'], ['Drone', 'Remote RC 2', '3 baterai', 'Charger hub', 'Tas']],
    [9, 'DJI Air 3', 'Drone', 'DJI', 350000, 2000000, 16000000, 1, ['Kamera ganda lebar dan tele 3x', 'Terbang hingga 46 menit', 'Sensor rintangan 360°'], ['Drone', 'Remote RC 2', '2 baterai', 'Charger hub', 'Tas']],
    [10, 'Manfrotto Befree Advanced', 'Tripod', 'Manfrotto', 60000, 300000, 3500000, 3, ['Beban maksimal 8 kg', 'Lipat ringkas untuk travel', 'Kepala bola'], ['Tripod', 'Kepala bola', 'Tas']],
    [11, 'Godox SL60W LED', 'Lighting', 'Godox', 90000, 400000, 3000000, 2, ['LED 60 W 5600K', 'Mount Bowens', 'Pendingin kipas'], ['Lampu', 'Kabel daya', 'Reflektor', 'Stand']],
    [12, 'Aputure Amaran 200x', 'Lighting', 'Aputure', 120000, 600000, 6000000, 1, ['LED 200 W bi-color 2700-6500K', 'Kontrol aplikasi', 'Mount Bowens'], ['Lampu', 'Kontroler', 'Kabel daya', 'Reflektor']],
    [13, 'DJI RS 3 Gimbal', 'Aksesori', 'DJI', 150000, 800000, 8500000, 2, ['Beban hingga 3 kg', 'Gimbal 3 sumbu', 'Layar sentuh'], ['Gimbal', 'Baterai', 'Plat quick-release', 'Case']],
    [14, 'Rode Wireless GO II', 'Aksesori', 'Rode', 80000, 400000, 4500000, 3, ['Dua kanal wireless', 'Jangkauan hingga 200 m', 'Perekaman internal'], ['2 transmitter', '1 receiver', 'Kabel', 'Windscreen']]
  ].map(([id, name, cat, brand, price, deposit, value, stock, specs, pkg]) => ({
    id, name, cat, brand, price, deposit, value, stock, specs, pkg
  }));

  const S = {
    users: [
      { email: 'admin@fokus.id', name: 'Admin Fokus', phone: '081200000000', pass: 'admin123', role: 'admin', active: true },
      { email: 'rina@mail.com', name: 'Rina Pratama', phone: '081311112222', pass: 'rina123', role: 'member', active: true },
      { email: 'dimas@mail.com', name: 'Dimas Aditya', phone: '081355556666', pass: 'dimas123', role: 'member', active: true }
    ],
    items,
    orders: [],
    cart: [],
    session: null,
    seq: 0
  };

  const it = id => items.find(i => i.id === id);
  const mk = (email, status, lines, extra = {}) => {
    const o = {
      id: newId(S),
      userEmail: email,
      status,
      lines,
      pickupDate: lines[0].start,
      pickupTime: '10:00',
      method: 'bca',
      payRef: '39358' + rnd(11),
      createdAt: addD(TODAY, -14),
      ...extra
    };
    const t = totals(lines);
    o.sewaTotal = t.sewa;
    o.depositTotal = t.dep;
    S.orders.push(o);
    return o;
  };

  mk('rina@mail.com', 'disewa', [mkLine(it(1), addD(TODAY, -2), addD(TODAY, -1))], {
    guarantee: { type: 'KTP asli', detail: 'NIK 6272••••••••0001', deposit: 1500000 }
  });
  mk('rina@mail.com', 'siap-diambil', [mkLine(it(8), addD(TODAY, 3), addD(TODAY, 5))]);
  const o3 = mk('rina@mail.com', 'selesai', [mkLine(it(5), addD(TODAY, -12), addD(TODAY, -10))], {
    guarantee: { type: 'Motor', detail: 'KH 1234 AB (STNK dan kunci)', deposit: 1500000 }
  });
  o3.returned = computeReturn(o3, addD(TODAY, -9), ['ringan'], 'Ada goresan kecil pada hood.');
  mk('dimas@mail.com', 'menunggu-verifikasi', [mkLine(it(2), addD(TODAY, 1), addD(TODAY, 4))]);

  return S;
}

const rnd = n => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');
function newId(S) {
  S.seq++;
  const d = new Date();
  return 'FR-' + String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + '-' + String(S.seq).padStart(3, '0');
}
function mkLine(it, start, end) {
  return {
    itemId: it.id,
    name: it.name,
    price: it.price,
    deposit: it.deposit,
    value: it.value,
    start,
    end,
    days: diff(start, end) + 1
  };
}
function totals(lines) {
  return {
    sewa: lines.reduce((a, l) => a + l.price * l.days, 0),
    dep: lines.reduce((a, l) => a + l.deposit, 0)
  };
}
function computeReturn(o, date, conds, notes) {
  const rows = o.lines.map((l, i) => {
    const late = Math.max(0, diff(l.end, date));
    const lateFine = Math.round(l.price * LATE * late);
    const c = conds[i] || 'baik';
    const dmg = Math.round(l.value * DMG[c]);
    return { name: l.name, cond: c, lateDays: late, lateFine, dmgFine: dmg };
  });
  const lateFine = rows.reduce((a, r) => a + r.lateFine, 0);
  const dmgFine = rows.reduce((a, r) => a + r.dmgFine, 0);
  const total = lateFine + dmgFine;
  const deposit = o.guarantee ? o.guarantee.deposit : 0;
  return { date, rows, lateFine, dmgFine, total, deposit, balance: deposit - total, notes: notes || '' };
}

let S;
function load() {
  try {
    const r = localStorage.getItem(KEY);
    if (r) return JSON.parse(r);
  } catch (e) {}
  return null;
}
function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
}
S = load() || seed();

// ---------- Ketersediaan Real-Time (Anti Double Booking) ----------
function used(itemId, d, extra = []) {
  let n = 0;
  for (const o of S.orders) {
    if (!ACTIVE.includes(o.status)) continue;
    for (const l of o.lines) {
      if (l.itemId !== itemId) continue;
      const end = o.status === 'disewa' && l.end < TODAY ? TODAY : l.end;
      if (l.start <= d && d <= end) n++;
    }
  }
  for (const l of extra) {
    if (l.itemId === itemId && l.start <= d && d <= l.end) n++;
  }
  return n;
}
const left = (it, d, extra) => it.stock - used(it.id, d, extra);
function firstFull(it, a, b, extra) {
  for (let d = a; d <= b; d = addD(d, 1)) {
    if (left(it, d, extra) <= 0) return d;
  }
  return null;
}
const me = () => S.users.find(u => u.email === S.session);

// ---------- State UI & Navigasi ----------
const ui = {
  slide: 0,
  tr: 'Semua',
  scroll: false,
  f: { q: '', cat: 'Semua', brand: 'Semua', max: 0, sort: 'nama' },
  cal: null,
  sel: { start: null, end: null },
  calMsg: '',
  tab: 'pesanan',
  after: null,
  pickDate: '',
  pickTime: '10:00',
  method: 'bca'
};

let tt;
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.hidden = false;
  clearTimeout(tt);
  tt = setTimeout(() => t.hidden = true, 3000);
}
function go(h) {
  if (location.hash.slice(1) === h) render();
  else location.hash = h;
}

// ---------- Header & Router ----------
function hdr(r) {
  const u = me();
  const n = S.cart.length;
  const nav = [['katalog', 'Beranda'], ['pesanan', 'Pesanan saya']];
  if (u && u.role === 'admin') nav.push(['admin', 'Admin']);
  const cur = r.split('-')[0];
  const tot = totals(S.cart).sewa;

  $('#top').innerHTML = `
    <div class="ut">
      <div class="wrap">
        <span>Ambil di toko · Bayar online · Layanan pelanggan 24 jam</span>
        <span>Mata uang IDR · Bahasa Indonesia</span>
      </div>
    </div>
    <div class="mh">
      <div class="wrap">
        <a class="brand" href="#katalog">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="14" fill="var(--ink)"/>
            <circle cx="16" cy="16" r="7" fill="none" stroke="var(--bg)" stroke-width="2"/>
            <circle cx="16" cy="16" r="2.6" fill="var(--accent)"/>
          </svg>
          Fokus Rental Camera
        </a>
        <nav class="nav" aria-label="Menu utama">
          ${nav.map(([h, t]) => `<a href="#${h}" class="${(cur === h || (h === 'katalog' && cur === 'produk')) ? 'on' : ''}">${t}</a>`).join('')}
        </nav>
        <div class="acts">
          <a class="btn sm" href="#keranjang">
            Keranjang${n ? `<span class="badge">${n}</span>` : ''}${n ? `<span class="mono small" style="margin-left:8px">${rp(tot)}</span>` : ''}
          </a>
          ${u ? `<span class="small muted">${esc(u.name.split(' ')[0])}</span><button class="btn sm" data-act="logout">Keluar</button>` : `<a class="btn sm" href="#masuk">Masuk</a><a class="btn sm pri" href="#daftar">Daftar</a>`}
        </div>
      </div>
    </div>
    <div class="bs">
      <div class="wrap">
        <button class="catbtn" data-act="allcat">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <path d="M4 7h16M4 12h16M4 17h16"/>
          </svg>
          Semua alat
        </button>
        <form class="search" data-form="hsearch">
          <select id="hc" aria-label="Kategori">
            ${['Semua', ...CATS].map(c => `<option ${c === ui.f.cat ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <input id="hq" type="search" placeholder="Cari kamera, lensa, drone" value="${esc(ui.f.q)}" aria-label="Cari alat">
          <button aria-label="Cari">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">
              <circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>
            </svg>
          </button>
        </form>
        <div class="links">
          <a href="#pesanan">Status pesanan</a>
          <a href="#keranjang">Keranjang</a>
        </div>
      </div>
    </div>`;
}

function render() {
  const r = location.hash.slice(1) || 'katalog';
  hdr(r);
  $('#herobox').innerHTML = r === 'katalog' ? vHero() : '';
  const a = $('#app');

  if (r === 'katalog') a.innerHTML = vCatalog();
  else if (r.startsWith('produk-')) a.innerHTML = vProduct(+r.slice(7));
  else if (r === 'keranjang') a.innerHTML = vCart();
  else if (r === 'pesanan') a.innerHTML = vOrders();
  else if (r === 'masuk') a.innerHTML = vAuth('masuk');
  else if (r === 'daftar') a.innerHTML = vAuth('daftar');
  else if (r === 'admin') a.innerHTML = vAdmin();
  else a.innerHTML = vCatalog();

  if (r === 'katalog') {
    renderGrid();
    renderTr();
    if (ui.scroll) {
      ui.scroll = false;
      document.getElementById('daftar-alat')?.scrollIntoView({ behavior: 'smooth' });
    }
  }
  if (r.startsWith('produk-')) renderBooking();
  document.querySelectorAll('form[data-calc]').forEach(f => calcReturn(f.dataset.calc));
}

window.addEventListener('hashchange', () => {
  ui.sel = { start: null, end: null };
  ui.cal = null;
  ui.calMsg = '';
  window.scrollTo(0, 0);
  render();
});

// ---------- Tampilan Katalog & Beranda ----------
const svg = p => `<svg viewBox="0 0 64 64" aria-hidden="true">${p}</svg>`;
const ALLI = '<rect x="10" y="10" width="18" height="18" rx="3"/><rect x="36" y="10" width="18" height="18" rx="3"/><rect x="10" y="36" width="18" height="18" rx="3"/><rect x="36" y="36" width="18" height="18" rx="3"/>';
const I_CAL = '<rect x="10" y="14" width="44" height="40" rx="4"/><path d="M10 26h44M22 8v10M42 8v10M20 36h6M30 36h6M40 36h4M20 44h6M30 44h6"/>';
const I_PAY = '<rect x="8" y="16" width="48" height="32" rx="4"/><path d="M8 26h48M16 38h12"/>';
const I_SHOP = '<path d="M10 22h44l-4 30H14zM22 22v-4a10 10 0 0120 0v4"/>';

const SLIDES = [
  { item: 1, cat: 'Kamera', eb: 'KAMERA MIRRORLESS', a: 'Abadikan Momen', b: 'Dengan Kamera Terbaik' },
  { item: 8, cat: 'Drone', eb: 'DRONE', a: 'Sudut Pandang', b: 'Dari Atas Langit' },
  { item: 5, cat: 'Lensa', eb: 'LENSA', a: 'Detail Tajam', b: 'Di Setiap Bidikan' }
];
const minP = c => {
  const l = S.items.filter(i => i.cat === c).map(i => i.price);
  return l.length ? Math.min(...l) : 0;
};

function cdParts() {
  const e = new Date();
  e.setHours(19, 0, 0, 0);
  const s = Math.max(0, Math.floor((e - new Date()) / 1000));
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(pad);
}
function cdHTML() {
  const p = cdParts();
  return `<span class="cdb">${p[0]}</span>:<span class="cdb">${p[1]}</span>:<span class="cdb">${p[2]}</span>`;
}

function vHero() {
  const s = SLIDES[ui.slide];
  return `
    <section class="hero2">
      <div class="hs-in wrap">
        <button class="arr l" data-act="slide" data-v="-1" aria-label="Slide sebelumnya">‹</button>
        <div>
          <span class="eyebrow">${s.eb}</span>
          <h1>${s.a}<br><span class="lt">${s.b}</span></h1>
          <div class="hs-from">Mulai dari</div>
          <div class="yel mono">${rp(minP(s.cat))}<span style="font-size:.9rem"> /hari</span></div>
          <button class="btn wh" style="margin-top:16px" data-act="cat" data-v="${s.cat}" data-scroll="1">Sewa sekarang ›</button>
        </div>
        <div class="hs-art">${art(S.items.find(x => x.id === s.item) || S.items[0])}</div>
        <button class="arr r" data-act="slide" data-v="1" aria-label="Slide berikutnya">›</button>
        <div class="dots">
          ${SLIDES.map((_, i) => `<button class="${i === ui.slide ? 'on' : ''}" data-act="dot" data-v="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}
        </div>
      </div>
    </section>`;
}

function vDeals() {
  const l = S.items.filter(i => left(i, TODAY) > 0);
  return `
    <section id="deals">
      <div class="sec-h">
        <h2>Tersedia hari ini</h2>
        <div class="cd">Jam ambil tutup dalam <span id="cd">${cdHTML()}</span></div>
        <span style="margin-left:auto;display:flex;gap:6px">
          <button class="rb" data-act="dscroll" data-v="-1" aria-label="Geser kiri">‹</button>
          <button class="rb" data-act="dscroll" data-v="1" aria-label="Geser kanan">›</button>
        </span>
      </div>
      <div class="dbox">
        <div class="dsc" id="dsc">
          ${l.length ? l.map(i => {
            const u = used(i.id, TODAY);
            return `
              <a class="dc" href="#produk-${i.id}">
                ${left(i, TODAY) === 1 ? '<span class="bdg">Sisa 1 unit</span>' : '<span class="bdg" style="background:var(--ok)">Tersedia</span>'}
                <span class="label">${i.cat}</span>
                <h3>${esc(i.name)}</h3>
                <div class="media">${art(i)}</div>
                <span class="pr">${rp(i.price)}<span class="muted small"> /hari</span></span>
                <div class="bar"><i style="width:${Math.round((u / i.stock) * 100)}%"></i></div>
                <span class="small muted">Terpakai hari ini <b>${u}/${i.stock}</b></span>
              </a>`;
          }).join('') : '<div class="empty" style="flex:1;border:0">Semua alat sedang disewa hari ini. Cek tanggal lain di kalender.</div>'}
        </div>
      </div>
    </section>`;
}

const trSet = () => S.items.filter(i => ui.tr === 'Semua' || (ui.tr === 'Lainnya' ? ['Tripod', 'Lighting', 'Aksesori'].includes(i.cat) : i.cat === ui.tr));
function vTr() {
  const l = trSet();
  const f = l[0];
  const rest = l.slice(1, 9);
  return `
    <div class="sec-h">
      <h2>Alat pilihan</h2>
      <div class="ttabs">
        ${['Semua', 'Kamera', 'Lensa', 'Drone', 'Lainnya'].map(t => `<button class="ttab ${t === ui.tr ? 'on' : ''}" data-act="trtab" data-v="${t}">${t}</button>`).join('')}
        <button class="ttab" data-act="allcat">Lihat semua</button>
      </div>
    </div>
    ${f ? `<div class="tr">
      <a class="tf ${rest.length >= 4 ? 'mid' : ''}" href="#produk-${f.id}">
        <span class="label">${f.cat} · ${esc(f.brand)}</span>
        <div class="media">${art(f)}</div>
        <h3>${esc(f.name)}</h3>
        <span class="small muted">${esc(f.specs.slice(0, 2).join(' · '))}</span>
        <span class="pr" style="font-size:1.2rem">${rp(f.price)}<span class="muted small"> /hari</span></span>
        <span class="btn pri sm">Lihat detail</span>
      </a>
      ${rest.map(i => `
        <a class="tc" href="#produk-${i.id}">
          <span class="label">${i.cat}</span>
          <h3>${esc(i.name)}</h3>
          <div class="media">${art(i)}</div>
          <span class="pr">${rp(i.price)}<span class="muted small"> /hari</span></span>
        </a>`).join('')}
    </div>` : '<div class="empty">Belum ada alat di kategori ini.</div>'}`;
}
function renderTr() {
  const b = $('#trbox');
  if (b) b.innerHTML = vTr();
}

function vCatalog() {
  const brands = ['Semua', ...new Set(S.items.map(i => i.brand))].sort((a, b) => a === 'Semua' ? -1 : b === 'Semua' ? 1 : a.localeCompare(b));
  return `
    <div class="catp">
      ${['Semua', ...CATS].map(c => `<button class="ci ${c === ui.f.cat ? 'on' : ''}" data-act="cat" data-v="${c}" data-scroll="1"><span>${c === 'Semua' ? svg(ALLI) : ico(c)}</span>${c}</button>`).join('')}
    </div>
    <div class="promos">
      <div class="promo">
        <div>
          <span class="eb">REAL-TIME</span>
          <h3>Jadwal alat selalu terbaru</h3>
          <p class="small muted" style="margin-bottom:10px">Kalender menandai tanggal yang penuh, jadi tidak ada pesanan ganda.</p>
          <button class="btn pri sm" data-act="scrollto" data-v="deals">Cek ketersediaan</button>
        </div>
        ${svg(I_CAL)}
      </div>
      <div class="promo">
        <div>
          <span class="eb">PEMBAYARAN</span>
          <h3>Bayar online, VA atau e-wallet</h3>
          <p class="small muted" style="margin-bottom:10px">Biaya sewa dihitung otomatis dari durasi dan alat.</p>
          <button class="btn pri sm" data-act="scrollto" data-v="daftar-alat">Lihat semua alat</button>
        </div>
        ${svg(I_PAY)}
      </div>
      <div class="promo">
        <div>
          <span class="eb">PENGAMBILAN</span>
          <h3>Ambil di toko, jaminan jelas</h3>
          <p class="small muted" style="margin-bottom:10px">KTP asli, paspor, atau motor, dikembalikan saat alat kembali.</p>
          <button class="btn pri sm" data-act="scrollto" data-v="ketentuan">Lihat ketentuan</button>
        </div>
        ${svg(I_SHOP)}
      </div>
    </div>
    ${vDeals()}
    <div class="promos w">
      <div class="promo">
        <div>
          <span class="eb">TRIPOD</span>
          <h3>Gambar stabil, hasil lebih rapi</h3>
          <p class="small muted" style="margin-bottom:10px">Tripod mulai ${rp(minP('Tripod'))} per hari.</p>
          <button class="btn pri sm" data-act="cat" data-v="Tripod" data-scroll="1">Lihat tripod</button>
        </div>
        ${svg(ICO.Tripod)}
      </div>
      <div class="promo">
        <div>
          <span class="eb">LIGHTING</span>
          <h3>Lampu studio</h3>
          <p class="small muted" style="margin-bottom:10px">Mulai ${rp(minP('Lighting'))}</p>
          <button class="btn pri sm" data-act="cat" data-v="Lighting" data-scroll="1">Lihat</button>
        </div>
      </div>
      <div class="promo">
        <div>
          <span class="eb">AKSESORI</span>
          <h3>Mic dan gimbal</h3>
          <p class="small muted" style="margin-bottom:10px">Mulai ${rp(minP('Aksesori'))}</p>
          <button class="btn pri sm" data-act="cat" data-v="Aksesori" data-scroll="1">Lihat</button>
        </div>
      </div>
    </div>
    <section id="trbox"></section>
    <section class="bb" id="ketentuan">
      <div>
        <span class="label">Ketentuan sewa</span>
        <h2 style="margin:6px 0 10px">Kembalikan tepat waktu, <span class="red">deposit kembali</span></h2>
        <p class="muted small" style="max-width:56ch">Keterlambatan dikenakan denda ${LATE * 100}% harga sewa per hari. Kondisi alat diperiksa saat pengembalian, dan kerusakan dikenakan denda 15%, 40%, atau 100% dari nilai alat. Denda dipotong dari deposit, sisanya dikembalikan.</p>
      </div>
      <div class="art">${svg(ICO.Kamera)}${svg(ICO.Lensa)}${svg(ICO.Drone)}</div>
    </section>
    <section id="daftar-alat">
      <div class="sec-h"><h2>Semua alat</h2></div>
      <div class="filters">
        <label class="f q">Cari alat<input id="q" type="search" placeholder="Nama, merek, atau spesifikasi" value="${esc(ui.f.q)}"></label>
        <label class="f">Merek<select id="fb">${brands.map(b => `<option ${b === ui.f.brand ? 'selected' : ''}>${b}</option>`).join('')}</select></label>
        <label class="f">Harga sewa per hari
          <select id="fm">
            ${[[0, 'Semua harga'], [100000, 'Sampai Rp 100.000'], [200000, 'Sampai Rp 200.000'], [350000, 'Sampai Rp 350.000']].map(([v, t]) => `<option value="${v}" ${v === ui.f.max ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </label>
        <label class="f">Urutkan
          <select id="fs">
            ${[['nama', 'Nama A-Z'], ['murah', 'Termurah'], ['mahal', 'Termahal']].map(([v, t]) => `<option value="${v}" ${v === ui.f.sort ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </label>
      </div>
      <div class="chips" id="chips">
        ${['Semua', ...CATS].map(c => `<button class="chip ${c === ui.f.cat ? 'on' : ''}" data-act="cat" data-v="${c}">${c}</button>`).join('')}
      </div>
      <div class="small muted" id="count" style="margin-bottom:10px"></div>
      <div class="grid" id="grid"></div>
    </section>`;
}

function renderGrid() {
  const f = ui.f;
  const q = f.q.trim().toLowerCase();
  let l = S.items.filter(i =>
    (f.cat === 'Semua' || i.cat === f.cat) &&
    (f.brand === 'Semua' || i.brand === f.brand) &&
    (!f.max || i.price <= f.max) &&
    (!q || (i.name + ' ' + i.brand + ' ' + i.cat + ' ' + i.specs.join(' ')).toLowerCase().includes(q))
  );
  l.sort((a, b) => f.sort === 'murah' ? a.price - b.price : f.sort === 'mahal' ? b.price - a.price : a.name.localeCompare(b.name));
  $('#count').textContent = l.length + ' alat ditemukan';
  $('#grid').innerHTML = l.length ? l.map(i => {
    const av = left(i, TODAY);
    return `
      <a class="card" href="#produk-${i.id}">
        <div class="media">${art(i)}</div>
        <div class="body">
          <span class="label">${i.cat} · ${esc(i.brand)}</span>
          <h3>${esc(i.name)}</h3>
          <span class="small muted">${esc(i.specs.slice(0, 2).join(' · '))}</span>
          <div class="row">
            <span class="price">${rp(i.price)}<span class="muted small"> /hari</span></span>
            <span class="pill ${av > 0 ? 'ok' : 'warn'}">${av > 0 ? 'Tersedia hari ini' : 'Sedang disewa'}</span>
          </div>
        </div>
      </a>`;
  }).join('') : `<div class="empty" style="grid-column:1/-1">Alat dengan kata kunci atau filter tersebut belum tersedia. Coba kata kunci lain atau pilih Semua.</div>`;
}

// ---------- Detail Produk & Kalender Booking ----------
function vProduct(id) {
  const it = S.items.find(i => i.id === id);
  if (!it) return `<div class="empty">Alat tidak ditemukan. <a href="#katalog">Kembali ke katalog</a></div>`;
  const av = left(it, TODAY);
  return `
    <div class="crumb"><a href="#katalog">Katalog</a> / ${it.cat} / ${esc(it.name)}</div>
    <div class="detail">
      <div class="stack">
        <div class="card"><div class="media">${art(it)}</div></div>
        <div class="panel stack">
          <div>
            <span class="label">${it.cat} · ${esc(it.brand)}</span>
            <h1 style="font-size:1.8rem;margin-top:4px">${esc(it.name)}</h1>
          </div>
          <div class="price" style="font-size:1.3rem">${rp(it.price)}<span class="muted small"> /hari</span></div>
          <div>
            <span class="pill ${av > 0 ? 'ok' : 'warn'}">${av > 0 ? `Tersedia hari ini (${av} dari ${it.stock} unit)` : 'Semua unit sedang disewa hari ini'}</span>
          </div>
          <div>
            <div class="label" style="margin-bottom:6px">Spesifikasi</div>
            <ul class="plain">${it.specs.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>
          <div>
            <div class="label" style="margin-bottom:6px">Kelengkapan paket</div>
            <ul class="plain">${it.pkg.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>
          <dl class="spec">
            <dt>Deposit</dt><dd class="mono">${rp(it.deposit)} (dibayar di toko)</dd>
            <dt>Nilai alat</dt><dd class="mono">${rp(it.value)}</dd>
          </dl>
        </div>
      </div>
      <div class="panel" id="booking"></div>
    </div>`;
}

function renderBooking() {
  const el = $('#booking');
  if (!el) return;
  const id = +location.hash.slice(8);
  const it = S.items.find(i => i.id === id);
  if (!it) return;

  if (!ui.cal) {
    const d = new Date();
    ui.cal = { y: d.getFullYear(), m: d.getMonth() };
  }
  const { y, m } = ui.cal;
  const first = new Date(y, m, 1);
  const off = (first.getDay() + 6) % 7;
  const dim = new Date(y, m + 1, 0).getDate();
  const { start, end } = ui.sel;
  const extra = S.cart;

  let cells = '';
  for (let i = 0; i < off; i++) cells += '<span></span>';
  for (let d = 1; d <= dim; d++) {
    const s = y + '-' + pad(m + 1) + '-' + pad(d);
    const rem = left(it, s, extra);
    let c = 'day';
    let dis = false;
    if (s < TODAY) { c += ' off'; dis = true; }
    else if (rem <= 0) { c += ' full'; dis = true; }
    if (s === TODAY) c += ' today';
    if (start && (s === start || s === end)) c += ' sel';
    else if (start && end && s > start && s < end) c += ' in';
    cells += `<button class="${c}" ${dis ? 'disabled' : ''} data-act="day" data-d="${s}" aria-label="${fd(s)}${rem <= 0 ? ', penuh' : ''}">${d}${!dis && it.stock > 1 ? `<small>${rem}</small>` : ''}</button>`;
  }

  let sum = '';
  if (start && end) {
    const days = diff(start, end) + 1;
    const sewa = days * it.price;
    sum = `
      <div class="sum">
        <div><span>Mulai</span><b>${fd(start)}</b></div>
        <div><span>Selesai (kembali)</span><b>${fd(end)}</b></div>
        <div><span>Durasi</span><b>${days} hari</b></div>
        <div><span>${rp(it.price)} × ${days} hari</span><span class="mono">${rp(sewa)}</span></div>
        <div class="tot"><span>Biaya sewa (dibayar online)</span><span class="mono">${rp(sewa)}</span></div>
        <div class="small muted"><span>Deposit, dibayar di toko saat ambil</span><span class="mono">${rp(it.deposit)}</span></div>
      </div>
      <button class="btn pri" style="width:100%;margin-top:14px" data-act="addcart" data-id="${it.id}">Tambah ke keranjang</button>`;
  } else {
    sum = `<div class="msg info">${start ? 'Pilih tanggal selesai sewa.' : 'Pilih tanggal mulai, lalu tanggal selesai sewa.'}</div>`;
  }

  el.innerHTML = `
    <h2>Kalender ketersediaan</h2>
    <p class="small muted" style="margin:4px 0 12px">Angka kecil di tanggal menunjukkan sisa unit. Tanggal penuh tidak bisa dipilih.</p>
    <div class="cal">
      <div class="cal-h">
        <button class="btn sm" data-act="calp" aria-label="Bulan sebelumnya">‹</button>
        <b>${MON[m]} ${y}</b>
        <button class="btn sm" data-act="caln" aria-label="Bulan berikutnya">›</button>
      </div>
      <div class="cal-g">
        ${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map(d => `<span class="dn">${d}</span>`).join('')}${cells}
      </div>
    </div>
    <div class="legend">
      <span><i></i>Tersedia</span><span><i class="f"></i>Penuh</span><span><i class="s"></i>Dipilih</span>
    </div>
    ${ui.calMsg ? `<div class="msg bad">${ui.calMsg}</div>` : ''}${sum}
    <div class="small muted" style="margin-top:14px">Keterlambatan dikenakan denda ${LATE * 100}% harga sewa per hari. Kerusakan dikenakan denda sesuai tingkat kerusakan dari nilai alat.</div>`;
}

function pickDay(d) {
  const id = +location.hash.slice(8);
  const it = S.items.find(i => i.id === id);
  const s = ui.sel;
  ui.calMsg = '';
  if (!s.start || s.end) {
    s.start = d;
    s.end = null;
  } else if (d < s.start) {
    s.start = d;
  } else {
    const bad = firstFull(it, s.start, d, S.cart);
    if (bad) {
      ui.calMsg = 'Rentang tanggal memuat ' + fd(bad) + ' yang sudah penuh. Pilih rentang lain.';
      s.start = d;
      s.end = null;
    } else {
      s.end = d;
    }
  }
  renderBooking();
}

// ---------- Keranjang & Checkout ----------
function vCart() {
  const c = S.cart;
  if (!c.length) return `<h1 style="font-size:1.8rem;margin-bottom:16px">Keranjang</h1><div class="empty">Keranjang masih kosong. <a href="#katalog">Cari alat di katalog</a></div>`;
  const t = totals(c);
  const minStart = c.map(l => l.start).sort()[0];
  if (!ui.pickDate || ui.pickDate > minStart || ui.pickDate < TODAY) ui.pickDate = minStart;
  const times = [];
  for (let h = 9; h <= 19; h++) times.push(pad(h) + ':00');
  const u = me();

  return `
    <h1 style="font-size:1.8rem;margin-bottom:16px">Keranjang</h1>
    <div class="detail" style="grid-template-columns:1.3fr 1fr">
      <div class="stack">
        <div class="tw">
          <table>
            <thead>
              <tr><th>Alat</th><th>Tanggal sewa</th><th class="n">Hari</th><th class="n">Biaya sewa</th><th></th></tr>
            </thead>
            <tbody>
              ${c.map((l, i) => `
                <tr>
                  <td><b>${esc(l.name)}</b><div class="small muted mono">${rp(l.price)}/hari</div></td>
                  <td class="small">${fd(l.start)} – ${fd(l.end)}</td>
                  <td class="n mono">${l.days}</td>
                  <td class="n mono">${rp(l.price * l.days)}</td>
                  <td><button class="btn sm bad" data-act="rmcart" data-i="${i}">Hapus</button></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="panel stack">
          <h3>Pengambilan di toko</h3>
          <div class="two">
            <label class="f">Tanggal ambil<input type="date" id="pd" min="${TODAY}" max="${minStart}" value="${ui.pickDate}"></label>
            <label class="f">Jam ambil<select id="pt">${times.map(x => `<option ${x === ui.pickTime ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
          </div>
          <p class="small muted">Siapkan salah satu jaminan fisik asli: KTP, paspor, atau sepeda motor (beserta STNK). Jaminan dikembalikan saat alat dikembalikan.</p>
        </div>
        <div class="panel stack">
          <h3>Metode pembayaran</h3>
          <div class="pay">
            ${Object.entries(PAYM).map(([k, v]) => `<label><input type="radio" name="pm" value="${k}" ${k === ui.method ? 'checked' : ''}>${v}</label>`).join('')}
          </div>
        </div>
      </div>
      <div class="panel" style="position:sticky;top:90px">
        <h3>Ringkasan</h3>
        <div class="sum">
          <div><span>Biaya sewa</span><span class="mono">${rp(t.sewa)}</span></div>
          <div class="tot"><span>Bayar online sekarang</span><span class="mono">${rp(t.sewa)}</span></div>
          <div class="small muted"><span>Deposit, dibayar di toko</span><span class="mono">${rp(t.dep)}</span></div>
        </div>
        ${u ? `<button class="btn pri" style="width:100%;margin-top:14px" data-act="checkout">Buat pesanan</button>` : `<div class="msg info">Masuk atau daftar dulu untuk membuat pesanan.</div><a class="btn pri" style="width:100%;margin-top:10px" href="#masuk" data-act="needlogin">Masuk untuk memesan</a>`}
        <div class="msg" id="cartmsg" hidden></div>
      </div>
    </div>`;
}

function checkout() {
  const u = me();
  if (!u) return;
  const lines = S.cart.slice();
  const box = $('#cartmsg');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    const it = S.items.find(x => x.id === l.itemId);
    const others = lines.filter((_, j) => j !== i);
    const bad = firstFull(it, l.start, l.end, others);
    if (bad) {
      box.className = 'msg bad';
      box.hidden = false;
      box.textContent = l.name + ' sudah tidak tersedia pada ' + fd(bad) + '. Hapus dari keranjang lalu pilih tanggal lain.';
      return;
    }
  }
  const t = totals(lines);
  const o = {
    id: newId(S),
    userEmail: u.email,
    status: 'menunggu-bayar',
    lines,
    pickupDate: ui.pickDate,
    pickupTime: ui.pickTime,
    method: ui.method,
    payRef: (ISVA(ui.method) ? '39358' : 'FR') + rnd(11),
    createdAt: TODAY,
    sewaTotal: t.sewa,
    depositTotal: t.dep
  };
  S.orders.unshift(o);
  S.cart = [];
  save();
  toast('Pesanan ' + o.id + ' dibuat. Lanjutkan pembayaran.');
  go('pesanan');
}

// ---------- Autentikasi ----------
function vAuth(mode) {
  if (mode === 'masuk') {
    return `
      <div class="auth panel">
        <h1 style="font-size:1.6rem;margin-bottom:14px">Masuk</h1>
        <form class="form" data-form="login">
          <label class="f">Email<input id="em" type="email" required autocomplete="username"></label>
          <label class="f">Kata sandi<input id="pw" type="password" required autocomplete="current-password"></label>
          <div class="msg bad" id="am" hidden></div>
          <button class="btn pri">Masuk</button>
        </form>
        <p class="small muted" style="margin-top:14px">Belum punya akun? <a href="#daftar">Daftar</a></p>
        <div class="msg info small">Akun contoh. Penyewa: rina@mail.com / rina123. Admin: admin@fokus.id / admin123</div>
      </div>`;
  }
  return `
    <div class="auth panel">
      <h1 style="font-size:1.6rem;margin-bottom:14px">Daftar akun</h1>
      <form class="form" data-form="register">
        <label class="f">Nama lengkap<input id="rn" required></label>
        <label class="f">Email (dipakai sebagai nama pengguna)<input id="em" type="email" required autocomplete="username"></label>
        <label class="f">Nomor HP<input id="ph" type="tel" required></label>
        <label class="f">Kata sandi<input id="pw" type="password" required autocomplete="new-password"><span class="small muted">Minimal 6 karakter, kombinasi huruf dan angka.</span></label>
        <div class="msg bad" id="am" hidden></div>
        <button class="btn pri">Daftar</button>
      </form>
      <p class="small muted" style="margin-top:14px">Sudah punya akun? <a href="#masuk">Masuk</a></p>
    </div>`;
}
function authErr(t) {
  const b = $('#am');
  b.textContent = t;
  b.hidden = false;
}
function afterLogin() {
  const a = ui.after || 'katalog';
  ui.after = null;
  go(a);
}

// ---------- Pesanan Penyewa ----------
function stepper(o) {
  const labels = ['Pesanan dibuat', 'Pembayaran', 'Verifikasi', 'Pengambilan', 'Disewa', 'Selesai'];
  const idx = { 'menunggu-bayar': 1, 'menunggu-verifikasi': 2, 'siap-diambil': 3, 'disewa': 4, 'selesai': 5 }[o.status];
  if (idx === undefined) return '';
  return `<ol class="steps">${labels.map((l, i) => `<li class="${i < idx ? 'done' : i === idx ? 'cur' : ''}">${l}</li>`).join('')}</ol>`;
}
function fineTable(r) {
  return `
    <div class="tw">
      <table>
        <thead>
          <tr><th>Alat</th><th>Kondisi</th><th class="n">Telat</th><th class="n">Denda telat</th><th class="n">Denda rusak</th></tr>
        </thead>
        <tbody>
          ${r.rows.map(x => `
            <tr>
              <td>${esc(x.name)}</td>
              <td class="small">${DMGL[x.cond].split(' (')[0]}</td>
              <td class="n mono">${x.lateDays} hari</td>
              <td class="n mono">${rp(x.lateFine)}</td>
              <td class="n mono">${rp(x.dmgFine)}</td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div class="sum">
      <div><span>Total denda</span><b class="mono">${rp(r.total)}</b></div>
      <div><span>Deposit ditahan</span><span class="mono">${rp(r.deposit)}</span></div>
      <div class="tot"><span>${r.balance >= 0 ? 'Deposit dikembalikan' : 'Kekurangan yang harus dibayar'}</span><span class="mono">${rp(Math.abs(r.balance))}</span></div>
    </div>
    ${r.notes ? `<p class="small muted" style="margin-top:8px">Catatan inspeksi: ${esc(r.notes)}</p>` : ''}`;
}
function vOrders() {
  const u = me();
  if (!u) return `<div class="auth panel"><h2>Masuk untuk melihat pesanan</h2><p class="muted" style="margin:8px 0 14px">Pesanan, status pembayaran, dan rincian denda tampil setelah Anda masuk.</p><a class="btn pri" href="#masuk" data-act="needlogin">Masuk</a></div>`;
  const list = S.orders.filter(o => o.userEmail === u.email);
  if (!list.length) return `<h1 style="font-size:1.8rem;margin-bottom:16px">Pesanan saya</h1><div class="empty">Belum ada pesanan. <a href="#katalog">Mulai sewa</a></div>`;

  return `
    <h1 style="font-size:1.8rem;margin-bottom:16px">Pesanan saya</h1>
    <div class="stack">
      ${list.map(o => {
        const [sl, sc] = ST[o.status];
        let extra = '';
        if (o.status === 'menunggu-bayar') {
          extra = `
            <div class="msg warn"><b>Selesaikan pembayaran ${rp(o.sewaTotal)}</b> lewat ${PAYM[o.method]}.<br>${ISVA(o.method) ? 'Nomor Virtual Account' : 'Nomor tagihan'}: <b class="mono">${o.payRef}</b></div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
              <button class="btn pri" data-act="paid" data-id="${o.id}">Saya sudah bayar</button>
              <button class="btn" data-act="copy" data-v="${o.payRef}">Salin nomor</button>
              <button class="btn bad" data-act="cancel" data-id="${o.id}">Batalkan pesanan</button>
            </div>
            <p class="small muted" style="margin-top:6px">Simulasi: pada sistem sebenarnya status berubah otomatis dari penyedia pembayaran.</p>`;
        } else if (o.status === 'menunggu-verifikasi') {
          extra = `<div class="msg info">Pembayaran Anda sedang diverifikasi admin.</div>`;
        } else if (o.status === 'siap-diambil') {
          extra = `<div class="msg ok">Ambil alat pada <b>${fd(o.pickupDate)}, ${o.pickupTime}</b>. Bawa jaminan fisik asli (KTP, paspor, atau motor dengan STNK) dan deposit <b class="mono">${rp(o.depositTotal)}</b>.</div>`;
        } else if (o.status === 'disewa') {
          const late = Math.max(0, ...o.lines.map(l => diff(l.end, TODAY)));
          const est = o.lines.reduce((a, l) => a + Math.round(l.price * LATE * Math.max(0, diff(l.end, TODAY))), 0);
          extra = late ? `<div class="msg bad"><b>Terlambat ${late} hari.</b> Denda berjalan saat ini <b class="mono">${rp(est)}</b> dan terus bertambah. Segera kembalikan alat ke toko.</div>` : `<div class="msg info">Kembalikan alat paling lambat pada ${fd(o.lines.map(l => l.end).sort().pop())}.</div>`;
          if (o.guarantee) extra += `<p class="small muted" style="margin-top:8px">Jaminan tercatat: ${esc(o.guarantee.type)} (${esc(o.guarantee.detail)}), deposit ${rp(o.guarantee.deposit)}.</p>`;
        } else if (o.status === 'selesai' && o.returned) {
          extra = `<h3 style="margin:4px 0 8px">Rincian denda</h3>${fineTable(o.returned)}`;
        }
        return `
          <div class="panel stack">
            <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;align-items:center">
              <div><b class="mono">${o.id}</b><div class="small muted">Dibuat ${fd(o.createdAt)} · ${PAYM[o.method]}</div></div>
              <span class="pill ${sc}">${sl}</span>
            </div>
            ${stepper(o)}
            <div class="tw">
              <table>
                <tbody>
                  ${o.lines.map(l => `<tr><td>${esc(l.name)}</td><td class="small">${fd(l.start)} – ${fd(l.end)} (${l.days} hari)</td><td class="n mono">${rp(l.price * l.days)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
            <div class="sum" style="margin:0"><div><span>Biaya sewa</span><b class="mono">${rp(o.sewaTotal)}</b></div></div>
            ${extra}
          </div>`;
      }).join('')}
    </div>`;
}

// ---------- Panel Admin ----------
function userOf(e) {
  return S.users.find(u => u.email === e) || { name: e };
}
function vAdmin() {
  const u = me();
  if (!u || u.role !== 'admin') return `<div class="auth panel"><h2>Halaman admin</h2><p class="muted" style="margin:8px 0 14px">Hanya admin yang dapat membuka halaman ini.</p><a class="btn pri" href="#masuk" data-act="needlogin">Masuk sebagai admin</a></div>`;
  const cnt = s => S.orders.filter(o => o.status === s).length;
  const late = S.orders.filter(o => o.status === 'disewa' && o.lines.some(l => l.end < TODAY)).length;
  const tabs = [
    ['pesanan', 'Pesanan dan jadwal'],
    ['verifikasi', 'Pembayaran dan jaminan'],
    ['kembali', 'Pengembalian'],
    ['inventaris', 'Katalog dan inventaris'],
    ['penyewa', 'Penyewa']
  ];

  return `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:16px">
      <h1 style="font-size:1.8rem;margin:0">Panel admin</h1>
      <button class="btn sm bad" data-act="resetdemo">Reset data demo</button>
    </div>
    <div class="kpis">
      <div><span class="label">Menunggu verifikasi</span><b>${cnt('menunggu-verifikasi')}</b></div>
      <div><span class="label">Siap diambil</span><b>${cnt('siap-diambil')}</b></div>
      <div><span class="label">Sedang disewa</span><b>${cnt('disewa')}</b></div>
      <div><span class="label">Terlambat</span><b style="color:${late ? 'var(--bad)' : 'inherit'}">${late}</b></div>
    </div>
    <div class="tabs" role="tablist">
      ${tabs.map(([k, t]) => `<button class="tab ${ui.tab === k ? 'on' : ''}" data-act="tab" data-v="${k}">${t}</button>`).join('')}
    </div>
    ${ui.tab === 'pesanan' ? aOrders() : ui.tab === 'verifikasi' ? aVerify() : ui.tab === 'kembali' ? aReturn() : ui.tab === 'inventaris' ? aInv() : aUsers()}`;
}

function aOrders() {
  const days = Array.from({ length: 14 }, (_, i) => addD(TODAY, i));
  const sched = `
    <h2 style="margin-bottom:10px">Jadwal 14 hari ke depan</h2>
    <p class="small muted" style="margin-bottom:10px">Angka menunjukkan unit yang terpakai pada tanggal itu. Warna biru berarti semua unit terpakai.</p>
    <div class="tw">
      <table class="sched">
        <thead><tr><th>Alat</th>${days.map(d => `<th>${parse(d).getDate()}</th>`).join('')}</tr></thead>
        <tbody>
          ${S.items.map(i => `
            <tr>
              <td>${esc(i.name)}</td>
              ${days.map(d => {
                const n = used(i.id, d);
                return `<td><span class="cell ${n === 0 ? 'z' : n >= i.stock ? 'f' : 'p'}">${n}</span></td>`;
              }).join('')}
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  const orders = `
    <h2 style="margin:26px 0 10px">Semua pesanan</h2>
    <div class="tw">
      <table>
        <thead><tr><th>ID</th><th>Penyewa</th><th>Alat dan tanggal</th><th class="n">Sewa</th><th>Status</th></tr></thead>
        <tbody>
          ${S.orders.map(o => `
            <tr>
              <td class="mono">${o.id}</td>
              <td>${esc(userOf(o.userEmail).name)}</td>
              <td class="small">${o.lines.map(l => `${esc(l.name)}<br><span class="muted">${fd(l.start)} – ${fd(l.end)}</span>`).join('<br>')}</td>
              <td class="n mono">${rp(o.sewaTotal)}</td>
              <td><span class="pill ${ST[o.status][1]}">${ST[o.status][0]}</span></td>
            </tr>`).join('') || '<tr><td colspan=5 class="muted">Belum ada pesanan.</td></tr>'}
        </tbody>
      </table>
    </div>`;
  return sched + orders;
}

function aVerify() {
  const w = S.orders.filter(o => o.status === 'menunggu-verifikasi');
  const r = S.orders.filter(o => o.status === 'siap-diambil');
  return `
    <h2 style="margin-bottom:10px">Verifikasi pembayaran</h2>
    ${w.length ? `<div class="stack">${w.map(o => `
      <div class="panel" style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
        <div><b class="mono">${o.id}</b> · ${esc(userOf(o.userEmail).name)}<div class="small muted">${PAYM[o.method]} · ${o.payRef} · <span class="mono">${rp(o.sewaTotal)}</span></div></div>
        <div style="display:flex;gap:8px">
          <button class="btn pri sm" data-act="verify" data-id="${o.id}">Verifikasi lunas</button>
          <button class="btn bad sm" data-act="reject" data-id="${o.id}">Tolak</button>
        </div>
      </div>`).join('')}</div>` : '<div class="empty">Tidak ada pembayaran yang menunggu verifikasi.</div>'}
    <h2 style="margin:26px 0 10px">Pengambilan dan jaminan fisik</h2>
    ${r.length ? `<div class="stack">${r.map(o => `
      <form class="panel form" data-form="handover" data-id="${o.id}">
        <div><b class="mono">${o.id}</b> · ${esc(userOf(o.userEmail).name)}<div class="small muted">Ambil ${fd(o.pickupDate)}, ${o.pickupTime} · ${o.lines.map(l => esc(l.name)).join(', ')}</div></div>
        <div class="two">
          <label class="f">Jenis jaminan<select name="gt"><option>KTP asli</option><option>Paspor</option><option>Motor (STNK dan kunci)</option></select></label>
          <label class="f">Nomor identitas atau plat<input name="gd" required placeholder="NIK, nomor paspor, atau plat"></label>
        </div>
        <label class="f">Deposit diterima (Rp)<input name="dep" type="number" min="0" value="${o.depositTotal}" required></label>
        <button class="btn pri">Catat jaminan dan serahkan alat</button>
      </form>`).join('')}</div>` : '<div class="empty">Tidak ada pesanan yang siap diambil.</div>'}`;
}

function aReturn() {
  const l = S.orders.filter(o => o.status === 'disewa');
  if (!l.length) return '<div class="empty">Tidak ada alat yang sedang disewa.</div>';
  return `
    <div class="stack">
      ${l.map(o => `
        <form class="panel form" data-form="return" data-id="${o.id}" data-calc="${o.id}">
          <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div><b class="mono">${o.id}</b> · ${esc(userOf(o.userEmail).name)}</div>
            <span class="small muted">Jaminan: ${esc(o.guarantee?.type || '-')} (${esc(o.guarantee?.detail || '-')}) · Deposit ${rp(o.guarantee?.deposit || 0)}</span>
          </div>
          <label class="f">Tanggal kembali<input type="date" name="rd" value="${TODAY}" max="${TODAY}" required></label>
          ${o.lines.map((ln, i) => `
            <label class="f">${esc(ln.name)} <span class="muted">(jatuh tempo ${fd(ln.end)})</span>
              <select name="c${i}">${Object.entries(DMGL).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
            </label>`).join('')}
          <label class="f">Catatan inspeksi<input name="nt" placeholder="Opsional"></label>
          <div id="rs-${o.id}"></div>
          <button class="btn pri">Selesaikan pengembalian</button>
        </form>`).join('')}
    </div>`;
}

function calcReturn(id) {
  const o = S.orders.find(x => x.id === id);
  const f = document.querySelector(`form[data-calc="${id}"]`);
  if (!o || !f) return null;
  const conds = o.lines.map((_, i) => f.elements['c' + i].value);
  const r = computeReturn(o, f.elements.rd.value || TODAY, conds, f.elements.nt.value);
  $('#rs-' + id).innerHTML = `
    <div class="sum">
      <div><span>Denda keterlambatan</span><span class="mono">${rp(r.lateFine)}</span></div>
      <div><span>Denda kerusakan</span><span class="mono">${rp(r.dmgFine)}</span></div>
      <div class="tot"><span>${r.balance >= 0 ? 'Deposit dikembalikan' : 'Kekurangan ditagih'}</span><span class="mono">${rp(Math.abs(r.balance))}</span></div>
    </div>`;
  return r;
}

function aInv() {
  return `
    <div class="tw">
      <table>
        <thead><tr><th>Alat</th><th>Kategori</th><th>Harga/hari</th><th>Deposit</th><th>Stok</th><th></th></tr></thead>
        <tbody>
          ${S.items.map(i => `
            <tr data-row="${i.id}">
              <td>${esc(i.name)}<div class="small muted">${esc(i.brand)}</div></td>
              <td>${i.cat}</td>
              <td><input type="number" min="0" data-f="price" value="${i.price}" style="width:110px"></td>
              <td><input type="number" min="0" data-f="deposit" value="${i.deposit}" style="width:110px"></td>
              <td><input type="number" min="0" data-f="stock" value="${i.stock}" style="width:70px"></td>
              <td style="white-space:nowrap">
                <button class="btn sm" data-act="saveitem" data-id="${i.id}">Simpan</button>
                <button class="btn sm bad" data-act="delitem" data-id="${i.id}">Hapus</button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <h2 style="margin:26px 0 10px">Tambah alat</h2>
    <form class="panel form" data-form="newitem">
      <div class="two">
        <label class="f">Nama alat<input name="n" required></label>
        <label class="f">Merek<input name="b" required></label>
      </div>
      <div class="two">
        <label class="f">Kategori<select name="c">${CATS.map(c => `<option>${c}</option>`).join('')}</select></label>
        <label class="f">Stok unit<input name="s" type="number" min="1" value="1" required></label>
      </div>
      <div class="two">
        <label class="f">Harga sewa per hari (Rp)<input name="p" type="number" min="0" required></label>
        <label class="f">Deposit (Rp)<input name="d" type="number" min="0" required></label>
      </div>
      <label class="f">Nilai alat untuk denda kerusakan (Rp)<input name="v" type="number" min="0" required></label>
      <label class="f">Spesifikasi (pisahkan dengan koma)<input name="sp"></label>
      <button class="btn pri">Tambah ke katalog</button>
    </form>`;
}

function aUsers() {
  const us = S.users.filter(u => u.role !== 'admin');
  return `
    <div class="tw">
      <table>
        <thead><tr><th>Nama</th><th>Email</th><th>HP</th><th class="n">Pesanan</th><th>Status</th><th></th></tr></thead>
        <tbody>
          ${us.map(u => `
            <tr>
              <td>${esc(u.name)}</td>
              <td class="small">${esc(u.email)}</td>
              <td class="small mono">${esc(u.phone)}</td>
              <td class="n mono">${S.orders.filter(o => o.userEmail === u.email).length}</td>
              <td><span class="pill ${u.active ? 'ok' : 'bad'}">${u.active ? 'Aktif' : 'Nonaktif'}</span></td>
              <td style="white-space:nowrap">
                <button class="btn sm" data-act="toggleuser" data-id="${esc(u.email)}">${u.active ? 'Nonaktifkan' : 'Aktifkan'}</button>
                <button class="btn sm" data-act="resetpw" data-id="${esc(u.email)}">Reset sandi</button>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <p class="small muted" style="margin-top:10px">Reset sandi mengatur kata sandi penyewa menjadi rental123.</p>`;
}

// ---------- Event Listeners ----------
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const a = b.dataset.act;
  const id = b.dataset.id;

  if (a === 'cat') {
    ui.f.cat = b.dataset.v;
    document.querySelectorAll('#chips .chip,.catp .ci').forEach(c => c.classList.toggle('on', c.dataset.v === ui.f.cat));
    renderGrid();
    if (b.dataset.scroll) document.getElementById('daftar-alat')?.scrollIntoView({ behavior: 'smooth' });
  } else if (a === 'slide') {
    ui.slide = (ui.slide + +b.dataset.v + SLIDES.length) % SLIDES.length;
    $('#herobox').innerHTML = vHero();
  } else if (a === 'dot') {
    ui.slide = +b.dataset.v;
    $('#herobox').innerHTML = vHero();
  } else if (a === 'scrollto') {
    document.getElementById(b.dataset.v)?.scrollIntoView({ behavior: 'smooth' });
  } else if (a === 'dscroll') {
    $('#dsc').scrollBy({ left: +b.dataset.v * 300, behavior: 'smooth' });
  } else if (a === 'trtab') {
    ui.tr = b.dataset.v;
    renderTr();
  } else if (a === 'allcat') {
    ui.f = { q: '', cat: 'Semua', brand: 'Semua', max: 0, sort: 'nama' };
    ui.scroll = true;
    go('katalog');
  } else if (a === 'day') {
    pickDay(b.dataset.d);
  } else if (a === 'calp' || a === 'caln') {
    const d = new Date(ui.cal.y, ui.cal.m + (a === 'caln' ? 1 : -1), 1);
    ui.cal = { y: d.getFullYear(), m: d.getMonth() };
    renderBooking();
  } else if (a === 'addcart') {
    const it = S.items.find(i => i.id === +id);
    const { start, end } = ui.sel;
    if (!it || !start || !end) return;
    const bad = firstFull(it, start, end, S.cart);
    if (bad) {
      ui.calMsg = 'Tanggal ' + fd(bad) + ' sudah penuh.';
      renderBooking();
      return;
    }
    S.cart.push(mkLine(it, start, end));
    save();
    ui.sel = { start: null, end: null };
    toast(it.name + ' masuk keranjang');
    render();
    window.scrollTo(0, 0);
  } else if (a === 'rmcart') {
    S.cart.splice(+b.dataset.i, 1);
    save();
    render();
  } else if (a === 'needlogin') {
    ui.after = location.hash.slice(1) || 'katalog';
  } else if (a === 'checkout') {
    checkout();
  } else if (a === 'logout') {
    S.session = null;
    save();
    toast('Anda sudah keluar');
    go('katalog');
  } else if (a === 'paid') {
    const o = S.orders.find(x => x.id === id);
    o.status = 'menunggu-verifikasi';
    save();
    toast('Pembayaran dikirim untuk diverifikasi');
    render();
  } else if (a === 'cancel') {
    const o = S.orders.find(x => x.id === id);
    o.status = 'dibatalkan';
    save();
    toast('Pesanan dibatalkan');
    render();
  } else if (a === 'copy') {
    const v = b.dataset.v;
    try {
      navigator.clipboard.writeText(v).then(() => toast('Nomor disalin'), () => toast('Salin manual: ' + v));
    } catch (x) {
      toast('Salin manual: ' + v);
    }
  } else if (a === 'tab') {
    ui.tab = b.dataset.v;
    render();
  } else if (a === 'verify') {
    S.orders.find(x => x.id === id).status = 'siap-diambil';
    save();
    toast('Pembayaran diverifikasi');
    render();
  } else if (a === 'reject') {
    S.orders.find(x => x.id === id).status = 'menunggu-bayar';
    save();
    toast('Pembayaran ditolak, penyewa diminta membayar ulang');
    render();
  } else if (a === 'saveitem') {
    const row = document.querySelector(`[data-row="${id}"]`);
    const it = S.items.find(i => i.id === +id);
    it.price = +row.querySelector('[data-f=price]').value;
    it.deposit = +row.querySelector('[data-f=deposit]').value;
    it.stock = +row.querySelector('[data-f=stock]').value;
    save();
    toast('Perubahan disimpan');
  } else if (a === 'delitem') {
    const n = +id;
    if (S.orders.some(o => ACTIVE.includes(o.status) && o.lines.some(l => l.itemId === n))) {
      toast('Tidak bisa dihapus, masih ada pesanan aktif untuk alat ini');
      return;
    }
    S.items = S.items.filter(i => i.id !== n);
    S.cart = S.cart.filter(l => l.itemId !== n);
    save();
    toast('Alat dihapus');
    render();
  } else if (a === 'toggleuser') {
    const u = S.users.find(x => x.email === id);
    u.active = !u.active;
    save();
    render();
  } else if (a === 'resetpw') {
    S.users.find(x => x.email === id).pass = 'rental123';
    save();
    toast('Kata sandi direset menjadi rental123');
  } else if (a === 'resetdemo') {
    if (!confirm('Kembalikan seluruh data pesanan, stok, dan akun ke kondisi awal demo?')) return;
    localStorage.removeItem(KEY);
    S = seed();
    save();
    toast('Data demo berhasil dikembalikan ke awal');
    go('katalog');
  }
});

document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q') {
    ui.f.q = t.value;
    renderGrid();
  } else if (t.closest('[data-calc]')) {
    calcReturn(t.closest('[data-calc]').dataset.calc);
  }
});

document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'fb') { ui.f.brand = t.value; renderGrid(); }
  else if (t.id === 'fm') { ui.f.max = +t.value; renderGrid(); }
  else if (t.id === 'fs') { ui.f.sort = t.value; renderGrid(); }
  else if (t.id === 'pd') ui.pickDate = t.value;
  else if (t.id === 'pt') ui.pickTime = t.value;
  else if (t.name === 'pm') ui.method = t.value;
  else if (t.closest('[data-calc]')) calcReturn(t.closest('[data-calc]').dataset.calc);
});

document.addEventListener('submit', e => {
  const f = e.target.closest('[data-form]');
  if (!f) return;
  e.preventDefault();
  const k = f.dataset.form;
  const v = n => f.elements[n].value.trim();

  if (k === 'hsearch') {
    ui.f.q = $('#hq').value;
    ui.f.cat = $('#hc').value;
    ui.scroll = true;
    go('katalog');
    return;
  }

  if (k === 'login') {
    const u = S.users.find(x => x.email === $('#em').value.trim().toLowerCase() && x.pass === $('#pw').value);
    if (!u) return authErr('Email atau kata sandi salah.');
    if (!u.active) return authErr('Akun Anda dinonaktifkan. Hubungi admin.');
    S.session = u.email;
    save();
    toast('Selamat datang, ' + u.name.split(' ')[0]);
    if (u.role === 'admin' && !ui.after) ui.after = 'admin';
    afterLogin();
  } else if (k === 'register') {
    const em = $('#em').value.trim().toLowerCase();
    const pw = $('#pw').value;
    if (S.users.some(x => x.email === em)) return authErr('Email ini sudah terdaftar. Satu email hanya untuk satu akun.');
    if (!/^(?=.*[A-Za-z])(?=.*\d).{6,}$/.test(pw)) return authErr('Kata sandi minimal 6 karakter dengan kombinasi huruf dan angka.');
    S.users.push({ email: em, name: $('#rn').value.trim(), phone: $('#ph').value.trim(), pass: pw, role: 'member', active: true });
    S.session = em;
    save();
    toast('Akun berhasil dibuat');
    afterLogin();
  } else if (k === 'handover') {
    const o = S.orders.find(x => x.id === f.dataset.id);
    o.guarantee = { type: v('gt'), detail: v('gd'), deposit: +v('dep') };
    o.status = 'disewa';
    save();
    toast('Alat diserahkan, jaminan tercatat');
    render();
  } else if (k === 'return') {
    const o = S.orders.find(x => x.id === f.dataset.id);
    const r = calcReturn(o.id);
    o.returned = r;
    o.status = 'selesai';
    save();
    toast(r.balance >= 0 ? 'Selesai. Jaminan dikembalikan, deposit kembali ' + rp(r.balance) : 'Selesai. Kekurangan ' + rp(-r.balance) + ' ditagih ke penyewa');
    render();
  } else if (k === 'newitem') {
    const id = Math.max(0, ...S.items.map(i => i.id)) + 1;
    S.items.push({
      id,
      name: v('n'),
      brand: v('b'),
      cat: v('c'),
      stock: +v('s'),
      price: +v('p'),
      deposit: +v('d'),
      value: +v('v'),
      specs: v('sp') ? v('sp').split(',').map(s => s.trim()).filter(Boolean) : ['Spesifikasi belum diisi'],
      pkg: ['Unit utama']
    });
    save();
    toast('Alat ditambahkan ke katalog');
    render();
  }
});

// ---------- Inisialisasi ----------
setInterval(() => {
  const c = $('#cd');
  if (c) c.innerHTML = cdHTML();
}, 1000);
render();
