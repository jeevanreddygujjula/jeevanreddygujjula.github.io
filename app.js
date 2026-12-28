/* Jeevan Reddy Gujjula — profile site. No dependencies. */
(() => {
  "use strict";

  // ---------- data (every number is from the resume) ----------
  const NODES = [
    { id: "demand",   idx: "01", lbl: "Demand",       sub: "dealers · stores · programs", x: 66 },
    { id: "plan",     idx: "02", lbl: "Forecast",     sub: "S&OP · commodity roadmap",    x: 216 },
    { id: "mrp",      idx: "03", lbl: "MRP",          sub: "buffers · exceptions",        x: 366 },
    { id: "supply",   idx: "04", lbl: "Suppliers",    sub: "Tier-1 · PPAP · scorecards",  x: 516 },
    { id: "plant",    idx: "05", lbl: "Plant",        sub: "NPI → mass production",       x: 666 },
    { id: "deliver",  idx: "06", lbl: "Distribution", sub: "warehouse · Kanban",          x: 816 },
  ];

  const CHAPTERS = [
    {
      num: "01", title: "Flow", range: "2017",
      sub: "Kanban pull replenishment · plant-to-warehouse material flow",
      role: "Supply Chain Intern · Mahindra & Mahindra · 2017.06 — 2017.10",
      kicker: "01 · Distribution · Mahindra · 2017",
      heading: "Started where the material <em>moves.</em>",
      lede: "Started on Mahindra's plant floor, mapping how parts moved from plant to warehouse, then replaced push with a Kanban pull loop. Benchmarked global RFQs for engine castings on the side.",
      scale: "Mahindra & Mahindra · the world's largest tractor maker by volume.",
      nodes: ["deliver"], edges: [4],
      span: [2017.45, 2017.8],
      facts: [
        { v: "950+ sq ft", l: "warehouse space freed", hi: true },
        { v: "Kanban", l: "pull replenishment, plant → warehouse" },
        { v: "$250K / yr", l: "engine-casting savings identified" },
        { v: "Global", l: "RFQ benchmark on critical castings" },
        { v: "Intern", l: "first role in supply chain" },
      ],
      figure: figKanban,
    },
    {
      num: "02", title: "Materials", range: "2019–2020",
      sub: "MRP exceptions · inventory buffers · −22% shortages at peak",
      role: "Associate Supply Chain Manager / Planner · Mahindra & Mahindra · 2019.06 — 2020.12",
      kicker: "02 · MRP · Mahindra · 2019 — 2020",
      heading: "Owned material availability through the <em>peaks.</em>",
      lede: "Monitored MRP exceptions in SAP, sized inventory buffers from SQL, and put 25 core suppliers on a quarterly scorecard with SLA enforcement. Shortages fell 22% in seasonal production peaks; $1.1M in overcharges came back.",
      scale: "Mahindra & Mahindra · tractors and SUVs at national scale · Hyderabad, India.",
      nodes: ["mrp", "supply"], edges: [1, 2, 3],
      span: [2019.45, 2020.95],
      facts: [
        { v: "−22%", l: "part shortages during seasonal peaks", hi: true },
        { v: "$1.1M", l: "overcharges recovered via scorecards" },
        { v: "25", l: "core suppliers on quarterly reviews" },
        { v: "−40%", l: "sourcing cycle time, should-cost templates" },
        { v: "60+", l: "ECOs, production start dates held" },
      ],
      figure: figBuffers,
    },
    {
      num: "03", title: "Demand", range: "2021–2023",
      sub: "steel demand forecast · 3-year commodity roadmap · 3 supplier plants",
      role: "Supply Chain Manager / Analyst · Mahindra & Mahindra · 2021.01 — 2023.01",
      kicker: "03 · Forecast · Mahindra · 2021 — 2023",
      heading: "Forecast the steel. Wrote the <em>roadmap.</em>",
      lede: "Forecast steel demand from raw-material consumption and turned it into a three-year commodity roadmap for the EV strategy. Managed Tier-1 suppliers across three plants: defects 180 → 25 PPM in six months, component costs −11%.",
      scale: "Mahindra & Mahindra · EV program ramp · three supplier plants.",
      nodes: ["plan", "supply"], edges: [0, 1, 2, 3],
      span: [2021.0, 2023.05],
      facts: [
        { v: "180 → 25", l: "supplier PPM in six months", hi: true },
        { v: "3-year", l: "commodity roadmap, EV-aligned" },
        { v: "−11%", l: "component cost, lightweight materials" },
        { v: "−9.4 s", l: "seat-frame cycle time per unit" },
        { v: "$3.8M", l: "CapEx unlocked for tooling" },
      ],
      figure: figRoadmap,
    },
    {
      num: "04", title: "Signal", range: "2024",
      sub: "promotion demand tracker · 500+ SKUs · +8% replenishment accuracy",
      role: "Supply Chain Intern · Dollar General · 2024.05 — 2024.08 · during the MS at Saint Louis University",
      kicker: "04 · Demand · Dollar General · 2024",
      heading: "Read the promo signal across <em>500 SKUs.</em>",
      lede: "At Dollar General, during the master's at Saint Louis University, built the SQL + Excel promotion demand tracker for 500+ SKUs that lifted replenishment planning accuracy 8%. Should-cost models on private-label packaging took $25K out of quarterly spend.",
      scale: "Dollar General · 20,500+ stores across 48 states.",
      nodes: ["demand", "plan"], edges: [0],
      span: [2024.35, 2024.62],
      facts: [
        { v: "+8%", l: "replenishment planning accuracy", hi: true },
        { v: "500+", l: "SKUs on the promotion tracker" },
        { v: "$25K / qtr", l: "packaging spend reduced" },
        { v: "SQL + Excel", l: "tracker stack" },
        { v: "MS, SLU", l: "Supply Chain Mgmt & Operations, 2024" },
      ],
      figure: figPromo,
    },
    {
      num: "05", title: "Launch", range: "2025–now",
      sub: "NPI through mass production · dual-sourced through a 12% commodity spike",
      role: "Supply Chain Manager · Caterpillar · 2025.02 — present",
      kicker: "05 · Plant · Caterpillar · 2025 — present",
      heading: "Protect the launch. Hold the <em>dates.</em>",
      lede: "At Caterpillar, models steel, freight and energy total-cost trends for a tractor launch and locks dual-source contracts, so the program held its dates through a 12% commodity spike. Sourcing costs −8%, first-pass PPAP on every key component, issue response −40%.",
      scale: "Caterpillar · world's leading maker of construction and mining equipment · $64.8B in 2024 sales.",
      nodes: ["plant", "supply"], edges: [2, 3, 4],
      span: [2025.1, 2026.0],
      facts: [
        { v: "12%", l: "commodity spike absorbed, zero launch delay", hi: true },
        { v: "−8%", l: "sourcing cost, chassis & hydraulics" },
        { v: "First-pass", l: "PPAP on all key components" },
        { v: "−40%", l: "issue response time, SAP → Power BI" },
        { v: "210+", l: "kicks resolved in weekly program reviews" },
      ],
      figure: figLaunch,
    },
  ];

  const TIMELINE = {
    start: 2017, end: 2026.3,
    segs: [
      { a: 2017.45, b: 2017.8, cls: "" },
      { a: 2019.45, b: 2020.95, cls: "" },
      { a: 2021.0, b: 2023.05, cls: "" },
      { a: 2023.6, b: 2024.95, cls: "study", lbl: "SLU · MS" },
      { a: 2024.35, b: 2024.62, cls: "" },
      { a: 2025.1, b: 2026.0, cls: "" },
    ],
  };

  // ---------- helpers ----------
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (n, d = 1) => Number(n).toFixed(d);

  // ---------- network ----------
  function buildNetwork() {
    const svg = $("#network");
    const y = 78, w = 112, h = 54;
    let out = "";
    for (let i = 0; i < NODES.length - 1; i++) {
      const a = NODES[i], b = NODES[i + 1];
      const x1 = a.x + w / 2, x2 = b.x - w / 2;
      const d = `M${x1},${y} C${x1 + 22},${y} ${x2 - 22},${y} ${x2},${y}`;
      out += `<path class="net-edge" data-edge="${i}" d="${d}"/><path class="net-flow" data-flow="${i}" d="${d}"/>`;
    }
    NODES.forEach((n, i) => {
      out += `<g class="net-node" data-node="${n.id}" transform="translate(${n.x},${y})">
        <rect class="ring" x="${-w / 2 - 6}" y="${-h / 2 - 6}" width="${w + 12}" height="${h + 12}" rx="14"/>
        <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="10"/>
        ${glyph(n.id)}
        <text class="idx" x="${-w / 2 + 10}" y="${-h / 2 + 14}">${n.idx}</text>
        <text class="lbl" x="0" y="${h / 2 + 20}" text-anchor="middle">${n.lbl}</text>
        <text class="sub" x="0" y="${h / 2 + 34}" text-anchor="middle">${n.sub}</text>
      </g>`;
    });
    svg.innerHTML = out;
  }

  function glyph(id) {
    switch (id) {
      case "demand":  return `<path class="glyph" d="M-22,8 L-14,8 L-10,-8 L-4,14 L2,-4 L6,6 L22,6"/>`;
      case "plan":    return `<path class="glyph" d="M-22,12 L-22,-12 M-22,12 L22,12 M-16,4 L-8,-2 L0,2 L8,-8 L18,-4"/><circle class="glyph" cx="18" cy="-4" r="2"/>`;
      case "mrp":     return `<g class="glyph"><rect x="-21" y="-12" width="12" height="10"/><rect x="-6" y="-12" width="12" height="10"/><rect x="9" y="-12" width="12" height="10"/><rect x="-21" y="2" width="12" height="10"/><rect x="-6" y="2" width="12" height="10"/><path d="M12,7 L18,7 M15,4 L15,10"/></g>`;
      case "supply":  return `<g class="glyph"><circle cx="-14" cy="-6" r="5"/><circle cx="14" cy="-6" r="5"/><circle cx="0" cy="8" r="5"/><path d="M-10,-3 L-4,5 M10,-3 L4,5 M-9,-6 L9,-6"/></g>`;
      case "plant":   return `<path class="glyph" d="M-22,12 L-22,-2 L-12,4 L-12,-2 L-2,4 L-2,-2 L8,4 L8,-12 L16,-12 L16,12 Z M-16,12 L-16,7 M-6,12 L-6,7"/>`;
      case "deliver": return `<g class="glyph"><rect x="-22" y="-8" width="24" height="16"/><path d="M2,-3 L12,-3 L20,4 L20,8 L2,8 Z"/><circle cx="-14" cy="11" r="3"/><circle cx="14" cy="11" r="3"/></g>`;
    }
    return "";
  }

  function setNetwork(ch) {
    document.querySelectorAll(".net-node").forEach((g) => g.classList.toggle("active", ch.nodes.includes(g.dataset.node)));
    document.querySelectorAll(".net-edge").forEach((p) => p.classList.toggle("net-edge-hi", ch.edges.includes(+p.dataset.edge)));
    document.querySelectorAll(".net-flow").forEach((p) => { p.style.opacity = ch.edges.includes(+p.dataset.flow) ? ".9" : ".25"; });
  }

  // ---------- timeline ----------
  function buildTimeline(ch) {
    const svg = $("#timeline");
    const { start, end, segs } = TIMELINE;
    const L = 30, R = 870, Y = 30;
    const X = (t) => L + ((t - start) / (end - start)) * (R - L);
    let out = `<line class="tl-axis" x1="${L}" y1="${Y}" x2="${R}" y2="${Y}"/>`;
    for (let yr = 2017; yr <= 2026; yr++) {
      out += `<line class="tl-axis" x1="${X(yr)}" y1="${Y - 3}" x2="${X(yr)}" y2="${Y + 3}"/><text class="tl-tick" x="${X(yr)}" y="${Y + 18}" text-anchor="middle">${yr}</text>`;
    }
    segs.forEach((s) => {
      const hi = ch && s.a === ch.span[0] && s.b === ch.span[1];
      const yy = s.cls === "study" ? Y - 11 : Y - 4;
      out += `<rect class="tl-seg ${s.cls} ${hi ? "hi" : ""}" x="${X(s.a)}" y="${yy}" width="${Math.max(3, X(s.b) - X(s.a))}" height="${s.cls === "study" ? 4 : 8}" rx="2"/>`;
      if (s.lbl) out += `<text class="tl-tick" x="${X((s.a + s.b) / 2)}" y="${Y + 31}" text-anchor="middle">${s.lbl}</text>`;
    });
    if (ch) {
      const [a, b] = ch.span;
      out += `<text class="tl-lbl" x="${X((a + b) / 2)}" y="${Y - 16}" text-anchor="middle">${esc(ch.range.replace("–", " — ").replace("now", "present"))}</text>`;
      out += `<circle class="tl-dot" cx="${X(a)}" cy="${Y}" r="3.5"/>`;
    }
    svg.innerHTML = out;
  }

  // ---------- figures (520 x 230) ----------
  function axes(x0, y0, x1, y1) {
    return `<line class="fig-axis" x1="${x0}" y1="${y1}" x2="${x1}" y2="${y1}"/><line class="fig-axis" x1="${x0}" y1="${y0}" x2="${x0}" y2="${y1}"/>`;
  }
  function polyline(pts) { return pts.map((p, i) => (i ? "L" : "M") + fmt(p[0]) + "," + fmt(p[1])).join(" "); }
  function bars(items, x, yBase, bw, gap, scale, cls = "") {
    let out = "";
    items.forEach((it, i) => {
      const h = it.v * scale, bx = x + i * (bw + gap);
      out += `<rect class="fig-bar ${it.cls || cls} fig-grow" style="animation-delay:${0.2 + i * 0.15}s" x="${bx}" y="${yBase - h}" width="${bw}" height="${h}" rx="3"/>`;
      out += `<text class="fig-val ${it.cls === "hi" ? "hi" : ""} fig-fade" style="animation-delay:${0.6 + i * 0.15}s" x="${bx + bw / 2}" y="${yBase - h - 6}" text-anchor="middle">${it.t}</text>`;
      out += `<text class="fig-lbl" x="${bx + bw / 2}" y="${yBase + 14}" text-anchor="middle">${it.l}</text>`;
    });
    return out;
  }

  // 01 · Kanban loop: plant → supermarket → line, a card circulating; space freed.
  function figKanban() {
    const loop = "M90,70 L250,70 L250,160 L90,160 Z";
    return `
      <text class="fig-title" x="16" y="22">Kanban pull loop · plant → warehouse → line</text>
      <path d="${loop}" class="fig-line dim"/>
      <path d="${loop}" class="fig-line fig-draw"/>
      <g>
        <rect class="fig-box" x="54" y="52" width="72" height="36" rx="6"/><text class="fig-lbl" x="90" y="74" text-anchor="middle">Plant</text>
        <rect class="fig-box" x="214" y="52" width="72" height="36" rx="6"/><text class="fig-lbl" x="250" y="74" text-anchor="middle">Warehouse</text>
        <rect class="fig-box" x="214" y="142" width="72" height="36" rx="6"/><text class="fig-lbl" x="250" y="164" text-anchor="middle">Line</text>
        <rect class="fig-box" x="54" y="142" width="72" height="36" rx="6"/><text class="fig-lbl" x="90" y="164" text-anchor="middle">Signal</text>
      </g>
      <rect class="fig-card" width="14" height="9" rx="2" x="-7" y="-4.5"><animateMotion dur="4s" repeatCount="indefinite" path="${loop}"/></rect>
      <text class="fig-lbl" x="170" y="60" text-anchor="middle">material ↓</text>
      <text class="fig-lbl" x="170" y="174" text-anchor="middle">↑ kanban card</text>
      <text class="fig-title" x="330" y="22">Warehouse floor</text>
      <g class="fig-fade" style="animation-delay:.3s">
        <rect class="fig-box" x="340" y="40" width="160" height="130" rx="4"/>
        <path class="fig-grid" d="M380,40 V170 M420,40 V170 M460,40 V170 M340,80 H500 M340,120 H500"/>
      </g>
      <rect class="fig-grow" style="animation-delay:.8s" x="342" y="132" width="156" height="36" rx="3" fill="var(--accent)" opacity=".85"/>
      <text class="fig-val hi fig-fade" style="animation-delay:1.2s" x="420" y="124" text-anchor="middle">950+ sq ft freed</text>
            <text class="fig-lbl" x="420" y="190" text-anchor="middle">plant-to-warehouse flow analysis</text>
    `;
  }

  // 02 · Seasonal demand with a buffer band; shortages index 100 → 78.
  function figBuffers() {
    const x0 = 40, x1 = 330, y0 = 40, y1 = 180;
    const pts = [], band = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const season = 0.5 + 0.42 * Math.sin(t * Math.PI * 2 - 1.2) + 0.08 * Math.sin(t * 19);
      const x = x0 + t * (x1 - x0), y = y1 - season * (y1 - y0) * 0.92;
      pts.push([x, y]); band.push([x, y - 14]);
    }
    const area = polyline(pts) + ` L${x1},${y1} L${x0},${y1} Z`;
    const bandPath = polyline(band) + " " + polyline(pts.slice().reverse()).replace("M", "L") + " Z";
    return `
      <text class="fig-title" x="16" y="22">Seasonal demand vs. inventory buffer</text>
      ${axes(x0, y0, x1, y1)}
      <path class="fig-area" d="${area}"/>
      <path class="fig-band fig-fade" style="animation-delay:.9s" d="${bandPath}"/>
      <path class="fig-line fig-draw" d="${polyline(pts)}"/>
      <text class="fig-lbl" x="${x0}" y="${y1 + 14}">Q1</text>
      <text class="fig-lbl" x="${x1}" y="${y1 + 14}" text-anchor="end">Q4 peak</text>
      <text class="fig-lbl fig-fade" style="animation-delay:1.2s" x="${x1 - 60}" y="52" text-anchor="end">buffer sized in SQL</text>
      <text class="fig-title" x="360" y="22">Part shortages at peak</text>
      ${axes(360, 40, 505, 170)}
      ${bars([
        { v: 100, t: "100", l: "before", cls: "" },
        { v: 78, t: "78", l: "after", cls: "hi" },
      ], 380, 170, 44, 36, 1.2)}
      <text class="fig-val hi fig-fade" style="animation-delay:1.1s" x="432" y="200" text-anchor="middle">100 − 22 = 78 · −22%</text>
    `;
  }

  // 03 · Three-year steel demand roadmap + PPM 180 → 25.
  function figRoadmap() {
    const x0 = 40, x1 = 300, y0 = 40, y1 = 170;
    const yrs = ["FY21", "FY22", "FY23"];
    const base = [[0, 0.35], [0.5, 0.42], [1, 0.52], [1.5, 0.6], [2, 0.74], [2.5, 0.85], [3, 0.92]];
    const pts = base.map(([t, v]) => [x0 + (t / 3) * (x1 - x0), y1 - v * (y1 - y0)]);
    const cap = base.map(([t, v]) => [x0 + (t / 3) * (x1 - x0), y1 - Math.min(0.96, v + 0.1) * (y1 - y0)]);
    let grid = "";
    yrs.forEach((l, i) => {
      const x = x0 + ((i + 0.5) / 3) * (x1 - x0);
      grid += `<line class="fig-grid" x1="${x0 + ((i + 1) / 3) * (x1 - x0)}" y1="${y0}" x2="${x0 + ((i + 1) / 3) * (x1 - x0)}" y2="${y1}"/><text class="fig-lbl" x="${x}" y="${y1 + 14}" text-anchor="middle">${l}</text>`;
    });
    return `
      <text class="fig-title" x="16" y="22">Steel demand → 3-year commodity roadmap</text>
      ${axes(x0, y0, x1, y1)}${grid}
      <path class="fig-line-3 dim fig-draw" style="animation-delay:.5s" d="${polyline(cap)}"/>
      <path class="fig-line fig-draw" d="${polyline(pts)}"/>
      <text class="fig-lbl fig-fade" style="animation-delay:1.2s" x="${x1 - 4}" y="${cap[6][1] - 6}" text-anchor="end">secured capacity</text>
      <text class="fig-lbl fig-fade" style="animation-delay:1.2s" x="${x0 + 8}" y="${pts[0][1] - 10}">EV steel demand</text>
      <text class="fig-lbl" x="${x0}" y="${y1 + 28}">consumption from SAP · ESG-compliant sources</text>
      <text class="fig-title" x="330" y="22">Supplier defects · 3 plants</text>
      ${axes(330, 40, 505, 170)}
      ${bars([
        { v: 180, t: "180 PPM", l: "month 0", cls: "warn" },
        { v: 25, t: "25 PPM", l: "month 6", cls: "ok" },
      ], 352, 170, 50, 40, 0.66)}
      <text class="fig-val fig-fade" style="animation-delay:1.1s" x="420" y="200" text-anchor="middle">APQP + Run-at-Rate · −86%</text>
    `;
  }

  // 04 · Promo demand: baseline + promotion uplift; accuracy 100 → 108.
  function figPromo() {
    const x0 = 40, x1 = 320, y0 = 40, y1 = 170;
    const n = 26, pts = [], basePts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = x0 + t * (x1 - x0);
      const base = 0.34 + 0.03 * Math.sin(i * 1.7);
      const promo = (i >= 6 && i <= 8) ? 0.45 : (i >= 16 && i <= 19) ? 0.52 : 0;
      pts.push([x, y1 - (base + promo) * (y1 - y0)]);
      basePts.push([x, y1 - base * (y1 - y0)]);
    }
    return `
      <text class="fig-title" x="16" y="22">Promotion demand tracker · baseline + promo uplift</text>
      ${axes(x0, y0, x1, y1)}
      <path class="fig-line dim" d="${polyline(basePts)}"/>
      <path class="fig-line fig-draw" d="${polyline(pts)}"/>
      <rect class="fig-band fig-fade" style="animation-delay:1s" x="${x0 + (6 / n) * (x1 - x0)}" y="${y0}" width="${(2 / n) * (x1 - x0)}" height="${y1 - y0}"/>
      <rect class="fig-band fig-fade" style="animation-delay:1.1s" x="${x0 + (16 / n) * (x1 - x0)}" y="${y0}" width="${(3 / n) * (x1 - x0)}" height="${y1 - y0}"/>
      <text class="fig-lbl fig-fade" style="animation-delay:1.2s" x="${x0 + (7 / n) * (x1 - x0)}" y="${y1 - 6}" text-anchor="middle">promo</text>
      <text class="fig-lbl fig-fade" style="animation-delay:1.2s" x="${x0 + (17.5 / n) * (x1 - x0)}" y="${y1 - 6}" text-anchor="middle">promo</text>
      <text class="fig-lbl" x="${x0}" y="${y1 + 14}">week 1</text>
      <text class="fig-lbl" x="${x1}" y="${y1 + 14}" text-anchor="end">week 26</text>
      <text class="fig-lbl" x="${x0}" y="${y1 + 28}">SQL extract · Excel model · replenishment plan</text>
      <text class="fig-title" x="350" y="22">Replenishment accuracy</text>
      ${axes(350, 40, 505, 170)}
      ${bars([
        { v: 100, t: "100", l: "before", cls: "" },
        { v: 108, t: "108", l: "tracker", cls: "hi" },
      ], 372, 170, 44, 36, 1.1)}
      <text class="fig-val hi fig-fade" style="animation-delay:1.1s" x="428" y="200" text-anchor="middle">100 × 1.08 = 108 · +8%</text>
    `;
  }

  // 05 · Commodity index +12% vs dual-source locked cost; sourcing −8%, response −40%.
  function figLaunch() {
    const x0 = 40, x1 = 300, y0 = 40, y1 = 170;
    const idx = [[0, 100], [0.15, 101], [0.3, 103], [0.45, 106], [0.6, 109], [0.75, 111], [0.9, 112], [1, 112]];
    const Y = (v) => y1 - ((v - 94) / 24) * (y1 - y0);
    const spot = idx.map(([t, v]) => [x0 + t * (x1 - x0), Y(v)]);
    const locked = [[x0, Y(100)], [x1, Y(100)]];
    const phases = ["NPI", "pilot", "ramp", "mass production"];
    let ph = "";
    phases.forEach((p, i) => {
      const x = x0 + ((i + 0.5) / 4) * (x1 - x0);
      ph += `<text class="fig-lbl" x="${x}" y="${y1 + 14}" text-anchor="middle">${p}</text>`;
      if (i) ph += `<line class="fig-grid" x1="${x0 + (i / 4) * (x1 - x0)}" y1="${y0}" x2="${x0 + (i / 4) * (x1 - x0)}" y2="${y1}"/>`;
    });
    return `
      <text class="fig-title" x="16" y="22">Commodity index vs. locked dual-source contract</text>
      ${axes(x0, y0, x1, y1)}${ph}
      <path class="fig-line-2 fig-draw" d="${polyline(spot)}"/>
      <path class="fig-line fig-draw" style="animation-delay:.4s" d="${polyline(locked)}"/>
      <text class="fig-val fig-fade" style="animation-delay:1.2s" x="${x1 - 4}" y="${Y(112) - 8}" text-anchor="end" fill="var(--accent-2)">steel · freight · energy  +12%</text>
      <text class="fig-val hi fig-fade" style="animation-delay:1.3s" x="${x1 - 4}" y="${Y(100) + 16}" text-anchor="end">dual-source, locked  100</text>
      <text class="fig-lbl" x="${x0}" y="${y1 + 28}">launch dates held · no delay</text>
      <text class="fig-title" x="330" y="22">Program effects</text>
      ${axes(330, 40, 505, 170)}
      ${bars([
        { v: 100, t: "100", l: "cost", cls: "" },
        { v: 92, t: "92", l: "−8%", cls: "hi" },
        { v: 100, t: "100", l: "response", cls: "" },
        { v: 60, t: "60", l: "−40%", cls: "hi" },
      ], 342, 170, 32, 10, 1.1)}
      <text class="fig-val fig-fade" style="animation-delay:1.2s" x="418" y="200" text-anchor="middle">sourcing cost · issue response time</text>
    `;
  }

  // ---------- chapters UI ----------
  let current = -1;
  const chaptersEl = $("#chapters");
  const progressEl = $("#progress");

  function buildChapters() {
    chaptersEl.innerHTML = CHAPTERS.map((c, i) => `
      <li class="chapter" data-i="${i}" role="button" tabindex="0" aria-label="Chapter ${c.num}: ${esc(c.title)}">
        <span class="num">${c.num}</span>
        <span class="ttl">${esc(c.title)}</span>
        <span class="rng">${esc(c.range)}</span>
        <span class="sub">${esc(c.sub)}</span>
        <span class="role-line">${esc(c.role)}</span>
        <span class="lede">${esc(c.lede.split(". ")[0])}.</span>
      </li>`).join("");
    progressEl.innerHTML = CHAPTERS.map(() => "<i></i>").join("");
    chaptersEl.addEventListener("click", (e) => {
      const li = e.target.closest(".chapter");
      if (li) { stopPlay(); goTo(+li.dataset.i, true); }
    });
    chaptersEl.addEventListener("keydown", (e) => {
      const li = e.target.closest(".chapter");
      if (li && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); stopPlay(); goTo(+li.dataset.i, true); }
    });
  }

  function render(i) {
    if (i === current) return;
    current = i;
    const ch = CHAPTERS[i];
    chaptersEl.querySelectorAll(".chapter").forEach((li, k) => li.classList.toggle("active", k === i));
    const active = chaptersEl.children[i];
    if (active) {
      const r = active.getBoundingClientRect(), c = chaptersEl.getBoundingClientRect();
      if (r.top < c.top) chaptersEl.scrollTop += r.top - c.top;
      else if (r.bottom > c.bottom) chaptersEl.scrollTop += r.bottom - c.bottom;
      if (r.left < c.left) chaptersEl.scrollLeft += r.left - c.left;
      else if (r.right > c.right) chaptersEl.scrollLeft += r.right - c.right;
    }
    $("#chapterKicker").textContent = ch.kicker;
    $("#chapterTitle").innerHTML = ch.heading;
    $("#chapterLede").textContent = ch.lede;
    $("#chapterScale").textContent = ch.scale;
    $("#facts").innerHTML = ch.facts.map((f) => `<li class="${f.hi ? "hi" : ""}"><b>${esc(f.v)}</b><span>${esc(f.l)}</span></li>`).join("");
    $("#figure").innerHTML = ch.figure();
    $("#figure").setAttribute("aria-label", ch.title + " figure");
    $("#counter").textContent = `${ch.num} / 0${CHAPTERS.length}`;
    progressEl.querySelectorAll("i").forEach((el, k) => {
      el.classList.toggle("done", k < i);
      el.classList.remove("live");
    });
    setNetwork(ch);
    buildTimeline(ch);
  }

  // ---------- scroll-driven storytelling ----------
  const story = $(".story");
  const sentinelsEl = $("#sentinels");
  const isStacked = () => window.matchMedia("(max-width: 900px)").matches;

  function buildSentinels() {
    sentinelsEl.innerHTML = CHAPTERS.map((_, i) => `<div class="sentinel" data-i="${i}"></div>`).join("");
    sentinelsEl.style.height = `${CHAPTERS.length * 100}vh`;
    story.style.height = `${CHAPTERS.length * 100}vh`;
  }

  function observe() {
    const io = new IntersectionObserver((entries) => {
      if (isStacked()) return;
      entries.forEach((en) => { if (en.isIntersecting) render(+en.target.dataset.i); });
    }, { rootMargin: "-50% 0px -50% 0px", threshold: 0 });
    sentinelsEl.querySelectorAll(".sentinel").forEach((s) => io.observe(s));
  }

  function goTo(i, smooth) {
    i = Math.max(0, Math.min(CHAPTERS.length - 1, i));
    if (isStacked()) { render(i); return; }
    const top = story.getBoundingClientRect().top + window.scrollY + i * window.innerHeight + 2;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
    render(i);
  }

  // ---------- play ----------
  const PLAY_MS = 6500;
  let timer = null;
  const playBtn = $("#playBtn");
  document.documentElement.style.setProperty("--play-ms", PLAY_MS + "ms");

  function startPlay() {
    if (timer) return;
    playBtn.setAttribute("aria-pressed", "true");
    $("#playLabel").textContent = "Pause";
    const tick = () => {
      const next = current + 1;
      if (next >= CHAPTERS.length) { stopPlay(); return; }
      goTo(next, true);
      armLive();
    };
    if (current >= CHAPTERS.length - 1) goTo(0, true);
    armLive();
    timer = setInterval(tick, PLAY_MS);
  }
  function armLive() {
    requestAnimationFrame(() => {
      const bars = progressEl.querySelectorAll("i");
      if (bars[current]) bars[current].classList.add("live");
    });
  }
  function stopPlay() {
    if (!timer) return;
    clearInterval(timer); timer = null;
    playBtn.setAttribute("aria-pressed", "false");
    $("#playLabel").textContent = "Play";
    progressEl.querySelectorAll("i").forEach((el) => el.classList.remove("live"));
  }
  playBtn.addEventListener("click", () => (timer ? stopPlay() : startPlay()));
  ["wheel", "touchstart"].forEach((ev) => window.addEventListener(ev, stopPlay, { passive: true }));

  window.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown" && e.altKey) { stopPlay(); goTo(current + 1, true); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp" && e.altKey) { stopPlay(); goTo(current - 1, true); }
  });

  // ---------- top nav active state ----------
  function navSpy() {
    const links = [...document.querySelectorAll(".topnav a")];
    const targets = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach((t) => io.observe(t));
  }

  // ---------- theme ----------
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved) root.dataset.theme = saved;
  else if (window.matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("theme", root.dataset.theme);
  });

  // ---------- init ----------
  $("#year").textContent = new Date().getFullYear();
  buildNetwork();
  buildChapters();
  buildSentinels();
  render(0);
  observe();
  navSpy();
  window.addEventListener("resize", () => {
    if (isStacked()) { story.style.height = ""; } else { story.style.height = `${CHAPTERS.length * 100}vh`; }
  });
  if (isStacked()) story.style.height = "";
})();
