/* Infinity Corporation interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- icon library (24x24 stroke glyphs) ---------- */
  var ICON = {
    Turning: '<rect x="2" y="8" width="13" height="8" rx="1"/><path d="M15 12h5M18 9l3 3-3 3M5 8v8M9 8v8"/>',
    Milling: '<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/>',
    Grooving: '<path d="M2 8h7v8h6V8h7"/><path d="M2 18h20" stroke-dasharray="2 3"/>',
    Drilling: '<path d="M12 2v11M8 5l8 2M8 9l8 2"/><path d="M9 13l3 8 3-8z"/>',
    Threading: '<path d="M7 3h10M7 7l10 2M7 11l10 2M7 15l10 2M12 19v3"/>',
    Boring: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5"/>',
    Tooling: '<path d="M8 2h8v5l2 3v7l-3 5H9l-3-5v-7l2-3z"/><path d="M9 12h6"/>',
    Steel: '<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z"/><path d="M12 8v5"/>',
    Stainless: '<path d="M12 2c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11z"/>',
    Cast: '<path d="M3 8l9-5 9 5v9l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v9"/>',
    Aluminium: '<path d="M12 3l9 16H3z"/><path d="M12 10v4"/>',
    Titanium: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>'
  };
  function svg(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICON[k] || ICON.Tooling) + '</svg>'; }

  var CATIMG = {Turning: 'inserts', Milling: 'cutters', Grooving: 'grooving.svg', Drilling: 'drill.svg', Tooling: 'holders', Threading: 'tap', Boring: 'boring', Indexable: 'facemill', Solid: 'endmills', Oil: 'coolant', Washing: 'washing.svg', Wheels: 'grinding', Brush: 'brush'};
  var BRANDS = {Turning: 'Sumitomo', Milling: 'Ceratizit, Palbit', Drilling: 'Komet, ICRT', Tooling: 'KTA, Schunk', Threading: 'Karmax', Indexable: 'Infinity Corporation', Solid: 'Infinity Corporation', Oil: 'Oemeta, ITW', Washing: 'ITW', Wheels: 'Norton'};
  function photo(n, alt) {
    return n ? '<img src="' + (n.indexOf('.svg') > 0 ? 'assets/art/' + n : 'assets/img/' + n + '.jpg') + '" alt="' + alt + '" loading="lazy">' : '<span class="noimg">Photo needed</span>';
  }

  /* ---------- data ---------- */
  var CATS = [
    { k: 'Turning', d: 'Inserts and holders for external and internal turning.' },
    { k: 'Milling', d: 'End mills, face mills and shoulder cutters.' },
    { k: 'Grooving', d: 'Grooving and parting-off tools.' },
    { k: 'Drilling', n: 'Hole Making', d: 'Drills, U-drills and reamers. Drilling: 1 mm to 150 mm.' },
    { k: 'Tooling', n: 'Tooling System', d: 'Holders, collets and arbors.' },
    { k: 'Threading', d: 'Thread mills, inserts and taps.' },
    { k: 'Boring', d: 'Boring bars, heads and inserts.' },
    { k: 'Indexable', n: 'Indexable Tooling', d: 'Indexable tools from Infinity Corporation.' },
    { k: 'Solid', n: 'Solid Carbide', d: 'Solid carbide round tools from Infinity Corporation.' },
    { k: 'Oil', n: 'Cutting Oil', d: 'Cutting oils and coolants.' },
    { k: 'Washing', n: 'Washing Agent', d: 'Component washing agents.' },
    { k: 'Wheels', n: 'Grinding Wheels', d: 'Wheels for grinding operations.' },
    { k: 'Brush', n: 'Brush & Deburring', d: 'Brushes and deburring tools.' }
  ];
  var OPS = {
    Turning: { d: 'Outside / inside diameters', tools: [['Indexable Turning Insert + Holder', 'General roughing and finishing of diameters and faces.'], ['Profiling / Finishing Insert', 'For contours and surface-finish-critical features.'], ['Quick-change Tooling System', 'Faster tool changes and repeatable set-ups.']] },
    Milling: { d: 'Faces, slots, pockets', tools: [['Solid Carbide End Mill', 'Slotting, profiling and finishing in a wide range of sizes.'], ['Indexable Face Mill', 'Efficient facing and surface machining.'], ['Shoulder / Slot Mill', 'Square shoulders, steps and deep slots.']] },
    Grooving: { d: 'Grooves, parting-off', tools: [['Grooving Insert + Blade', 'External and internal groove forms.'], ['Parting-off Blade + Insert', 'Cutting off bar and tube stock.'], ['Face Grooving Tool', 'Grooves cut into the face of a component.']] },
    Drilling: { d: '1 mm to 150 mm, reaming', tools: [['Indexable U-Drill', 'Larger-diameter holes with replaceable inserts.'], ['Solid Carbide Drill', 'Precise, repeatable holes in smaller diameters.'], ['Reamer', 'Final size and finish for close-tolerance holes.']] },
    Threading: { d: 'Internal / external threads', tools: [['Thread Mill', 'Threads cut by milling — one tool, many pitches.'], ['Threading Insert + Holder', 'Turned external and internal threads.'], ['Tap', 'Fast internal threads in drilled holes.']] },
    Boring: { d: 'Enlarging, finishing bores', tools: [['Boring Bar', 'Internal turning and boring of existing holes.'], ['Fine Boring Head', 'Fine adjustment for tight bore tolerances.'], ['Boring Insert', 'Replaceable cutting edges for bars and heads.']] }
  };
  var MATS = {
    Steel: ['Carbon & alloy steels', 'General-purpose coated carbide grades are the usual starting point; ask us about the specific steel.'],
    Stainless: ['Stainless steels', 'Sticky, work-hardening material — sharp, tough edges and good heat resistance matter.'],
    Cast: ['Cast iron', 'Abrasive but usually machined dry — wear-resistant grades are typically preferred.'],
    Aluminium: ['Aluminium alloys', 'Sharp, polished edges with open chip space help avoid built-up edge.'],
    Titanium: ['Titanium / Superalloys', 'Heat builds fast — rigid set-ups, heat-resistant grades and good coolant delivery are key.']
  };
  var PRODUCTS = [
    ['Indexable Turning Insert', 'Turning', 'Replaceable cutting edges for external and internal turning.'],
    ['Turning Tool Holder', 'Turning', 'Clamps inserts securely for turning operations.'],
    ['Profiling Insert', 'Turning', 'Contour and finishing passes on turned parts.'],
    ['Solid Carbide End Mill', 'Milling', 'Slotting, profiling and finishing in a range of diameters.'],
    ['Indexable Face Mill', 'Milling', 'Efficient facing with replaceable inserts.'],
    ['Shoulder Mill', 'Milling', 'Square shoulders and stepped features.'],
    ['Grooving Insert', 'Grooving', 'External, internal and face groove forms.'],
    ['Parting-off Blade', 'Grooving', 'Cutting off bar stock cleanly and repeatably.'],
    ['Indexable U-Drill', 'Drilling', 'Larger holes with replaceable drill inserts.'],
    ['Solid Carbide Drill', 'Drilling', 'Precise holes in smaller diameters.'],
    ['Reamer', 'Drilling', 'Close-tolerance finishing of drilled holes.'],
    ['ER Collet Chuck', 'Tooling', 'Versatile tool holding for round-shank tools.'],
    ['Tool Holder / Arbor', 'Tooling', 'Machine-to-tool interface for milling and drilling.'],
    ['Thread Mill', 'Threading', 'Internal and external threads by milling.'],
    ['Threading Insert', 'Threading', 'Turned thread forms with replaceable inserts.'],
    ['Tap', 'Threading', 'Cutting or forming internal threads.'],
    ['Boring Bar', 'Boring', 'Internal turning and boring of existing holes.'],
    ['Fine Boring Head', 'Boring', 'Fine-adjust boring for tight tolerances.']
  ];
  PRODUCTS.push(
    ['Infinity Indexable Tool', 'Indexable', 'Indexable tooling under the Infinity Corporation name.'],
    ['Solid Carbide Round Tool', 'Solid', 'Round tools under the Infinity Corporation name.'],
    ['Cutting Oil', 'Oil', 'Cutting oils and coolants for machining.'],
    ['Washing Agent', 'Washing', 'Cleaning machined components.'],
    ['Grinding Wheel', 'Wheels', 'Wheels matched to the job and material.'],
    ['Brush & Deburring Tool', 'Brush', 'Removing burrs and finishing edges.']
  );
  var PIMG = {'Indexable Turning Insert': 'inserts', 'Solid Carbide End Mill': 'endmills', 'Indexable Face Mill': 'facemill', 'Shoulder Mill': 'cutters', 'Reamer': 'reamer', 'Tool Holder / Arbor': 'holders', 'Tap': 'tap', 'Boring Bar': 'boring', 'Turning Tool Holder': 'turnholder', 'Profiling Insert': 'profile', 'Grooving Insert': 'grooving.svg', 'Parting-off Blade': 'parting.svg', 'Indexable U-Drill': 'udrill.svg', 'Solid Carbide Drill': 'drill.svg', 'ER Collet Chuck': 'collet', 'Thread Mill': 'threadmill.svg', 'Threading Insert': 'threadinsert.svg', 'Fine Boring Head': 'borehead', 'Infinity Indexable Tool': 'facemill', 'Solid Carbide Round Tool': 'endmills', 'Cutting Oil': 'coolant', 'Grinding Wheel': 'grinding', 'Washing Agent': 'washing.svg', 'Brush & Deburring Tool': 'brush'};
  var SERVICES = [
    ['Productivity Improvement', 'Enhancing efficiency for optimal performance', 'We look at cycle times, tool choices and set-ups together and show where time is being lost on the shop floor.'],
    ['Tool Management System', 'Streamlining efficiency and maximizing productivity', 'A structured way to organise, issue, track and re-order tooling so the right tool is ready when the machine needs it, reviewed on a cost-per-component (CPC) basis.'],
    ['Turnkey Project Solutions', 'Your one-stop solution for seamless project execution', 'From tooling selection to proving out the process, we help take a component project from drawing to stable production.'],
    ['Programming Support', 'Streamlining CNC machining with programming support', 'Help with CNC programs and tool paths so the tooling you choose is used the way it was designed to be.'],
    ['Application Support', 'Optimizing tool-industry operations', 'On-the-job guidance on how a tool should be applied to your material, machine and component.'],
    ['Technical Support', 'Elevating tool-industry performance', 'Answers when a tool wears early, chatters or leaves a poor finish — troubleshooting alongside your operators.'],
    ['Tool Regrinding & Reforming', 'Regrind and reform services', 'Worn tools can often be given a second life through regrinding or reforming, lowering your cost per component.'],
    ['Process Enhancement', 'Streamlined manufacturing', 'Reviewing the machining process step by step to remove avoidable cost and variation.'],
    ['Cost-Cutting Tactics', 'Analysis for profit maximization', 'A cost-per-component view of tooling that shows where savings are real.'],
    ['Technical Consultancy', 'Expert guidance for sustainable business growth', 'Independent engineering advice when planning new components, machines or product lines.']
  ];

  /* ---------- header, nav, page transitions ---------- */
  var header = $('.site-header');
  var burger = $('.burger'), links = $('.nav-links');
  if (burger) burger.addEventListener('click', function () {
    burger.classList.toggle('open'); links.classList.toggle('open');
    burger.setAttribute('aria-expanded', links.classList.contains('open'));
    document.body.style.overflow = links.classList.contains('open') ? 'hidden' : '';
  });
  var sticky = $('.sticky-cta'), lastY = 0;
  function onScroll() {
    if (header) header.classList.toggle('scrolled', window.scrollY > 30);
    if (sticky) sticky.classList.toggle('show', window.scrollY > 420);
    /* on small screens keep the button out of the way while reading downwards */
    if (sticky) sticky.classList.toggle('away', window.innerWidth <= 860 && window.scrollY > lastY);
    lastY = window.scrollY;
    processTick();
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    var h = a.getAttribute('href');
    if (!h || h.charAt(0) === '#' || /^(mailto|tel|http)/.test(h)) return;
    var u = new URL(a.href);
    if (u.hash && u.pathname === location.pathname && u.search === location.search) {
      /* jump within this page: no reload follows, so never fade out */
      if (burger) { burger.classList.remove('open'); links.classList.remove('open'); document.body.style.overflow = ''; burger.setAttribute('aria-expanded', 'false'); }
      return;
    }
    if (reduce) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(function () { location.href = a.href; }, 240);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });

  /* ---------- hero: word reveal + parallax ---------- */
  function wrapWords(node, idx) {
    if (node.nodeType === 3) {
      var f = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(function (t) {
        if (!t) return;
        if (/^\s+$/.test(t)) { f.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span'); w.className = 'w';
        var s = document.createElement('span'); s.textContent = t; s.style.setProperty('--i', idx.n++);
        w.appendChild(s); f.appendChild(w);
      });
      return f;
    }
    var c = node.cloneNode(false);
    Array.prototype.forEach.call(node.childNodes, function (ch) { c.appendChild(wrapWords(ch, idx)); });
    return c;
  }
  $$('.split-words').forEach(function (el) {
    var idx = { n: 0 }, frag = document.createDocumentFragment();
    Array.prototype.slice.call(el.childNodes).forEach(function (n) { frag.appendChild(wrapWords(n, idx)); });
    el.innerHTML = ''; el.appendChild(frag);
  });
  var heroArt = $('.hero-art');
  if (heroArt && !reduce) {
    var hero = $('.hero');
    hero.addEventListener('mousemove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$('.layer', heroArt).forEach(function (l) {
        var d = parseFloat(l.getAttribute('data-depth') || 0);
        l.style.transform = 'translate(' + (x * d * -40).toFixed(1) + 'px,' + (y * d * -40).toFixed(1) + 'px)';
      });
    });
    hero.addEventListener('mouseleave', function () { $$('.layer', heroArt).forEach(function (l) { l.style.transform = ''; }); });
  }

  /* ---------- scroll reveal ---------- */
  var rv = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { var t = e.target; t.classList.add('in'); io.unobserve(t); setTimeout(function () { t.classList.add('done'); }, 1200); } });
    }, { threshold: .12, rootMargin: '0px 0px -6% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* ---------- count-up ---------- */
  var cu = $$('[data-count]');
  function runCount(el) {
    var end = parseInt(el.getAttribute('data-count'), 10), suf = el.getAttribute('data-suffix') || '', t0 = null;
    if (reduce) { el.textContent = end + suf; return; }
    function step(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1600, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v + suf; if (p < 1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); io2.unobserve(e.target); } }); }, { threshold: .5 });
    cu.forEach(function (el) { io2.observe(el); });
  } else cu.forEach(function (el) { el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || ''); });

  /* ---------- cursor glow on cards ---------- */
  document.addEventListener('mousemove', function (e) {
    var c = e.target.closest && e.target.closest('.card');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });

  /* ---------- home: categories, services flip ---------- */
  var catGrid = $('#catGrid');
  if (catGrid) catGrid.innerHTML = CATS.map(function (c, i) {
    return '<a href="products.html?cat=' + c.k + '" class="card cat reveal zoom" style="--d:' + i + '"><div class="ico">' + photo(CATIMG[c.k], '') + '</div><div><h3>' + (c.n || c.k) + '</h3><p>' + c.d + '</p>' + (BRANDS[c.k] ? '<p class="brands">' + BRANDS[c.k] + '</p>' : '') + '<div class="go">Browse →</div></div></a>';
  }).join('');
  var svcGrid = $('#svcGrid');
  if (svcGrid) {
    svcGrid.innerHTML = SERVICES.map(function (s, i) {
      return '<div class="flip reveal" style="--d:' + (i % 5) + '" tabindex="0"><div class="flip-in"><div class="f"><span class="num">' + (i < 9 ? '0' : '') + (i + 1) + '</span><h3>' + s[0] + '</h3></div><div class="b"><span>' + s[1] + '</span><a href="contact.html?service=' + encodeURIComponent(s[0]) + '#rfq">Ask about this →</a></div></div></div>';
    }).join('');
    $$('.flip', svcGrid).forEach(function (f) {
      f.addEventListener('click', function (e) { if (e.target.tagName !== 'A') f.classList.toggle('open'); });
    });
    $$('.flip', svcGrid).forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
  }
  if (catGrid) $$('.reveal', catGrid).forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });

  /* ---------- tool finder ---------- */
  var finder = $('#finder');
  if (finder) {
    var state = { step: 1, op: null, mat: null };
    var panels = { 1: $('#p1'), 2: $('#p2'), 3: $('#p3') };
    var dots = $$('.dots i', finder), label = $('#stepLabel');
    var labels = ['Step 1 of 3 — the operation', 'Step 2 of 3 — the work material', 'Your shortlist'];
    $('#opts1').innerHTML = Object.keys(OPS).map(function (k, i) {
      return '<button class="opt" style="--i:' + i + '" data-op="' + k + '">' + photo(CATIMG[k], '') + k + '<small>' + OPS[k].d + '</small></button>';
    }).join('');
    $('#opts2').innerHTML = Object.keys(MATS).map(function (k, i) {
      return '<button class="opt" style="--i:' + i + '" data-mat="' + k + '">' + svg(k) + MATS[k][0] + '</button>';
    }).join('');
    function go(n) {
      var cur = panels[state.step];
      cur.classList.add('out');
      setTimeout(function () {
        cur.classList.remove('out', 'show');
        state.step = n; panels[n].classList.add('show');
        dots.forEach(function (d, i) { d.className = i + 1 === n ? 'on' : (i + 1 < n ? 'done' : ''); });
        label.textContent = labels[n - 1];
        if (n === 3) renderResult();
      }, reduce ? 0 : 240);
    }
    function renderResult() {
      var o = OPS[state.op], m = MATS[state.mat];
      $('#resSummary').innerHTML = '<span class="pill o">' + state.op + '</span><span class="pill">' + m[0] + '</span>';
      $('#results').innerHTML = o.tools.map(function (t, i) {
        var q = 'contact.html?op=' + encodeURIComponent(state.op) + '&mat=' + encodeURIComponent(m[0]) + '&tool=' + encodeURIComponent(t[0]) + '#rfq';
        return '<div class="result" style="--i:' + i + '"><span class="n">' + (i + 1) + '</span><div><b>' + t[0] + '</b><span>' + t[1] + '</span></div><a href="' + q + '">Request quote →</a></div>';
      }).join('');
      $('#tip').textContent = m[1] + ' Indicative guidance only — our engineer confirms the right grade and geometry for your part.';
    }
    finder.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.dataset.op) { state.op = b.dataset.op; $$('#opts1 .opt').forEach(function (x) { x.classList.toggle('sel', x === b); }); setTimeout(function () { go(2); }, 260); }
      else if (b.dataset.mat) { state.mat = b.dataset.mat; $$('#opts2 .opt').forEach(function (x) { x.classList.toggle('sel', x === b); }); setTimeout(function () { go(3); }, 260); }
      else if (b.dataset.back) go(state.step - 1);
      else if (b.dataset.restart) { state.op = state.mat = null; $$('.opt.sel', finder).forEach(function (x) { x.classList.remove('sel'); }); go(1); }
    });
  }

  /* ---------- process path draw ---------- */
  var track = $('.track-wrap'), fg = $('.track-svg .fg');
  function processTick() {
    if (!track || !fg) return;
    var r = track.getBoundingClientRect(), mid = window.innerHeight * .55;
    var p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
    fg.style.strokeDashoffset = (1 - p).toFixed(4);
    $$('.pstep', track).forEach(function (s) {
      var sr = s.getBoundingClientRect(); s.classList.toggle('lit', sr.top + sr.height / 2 < mid);
    });
  }
  processTick();

  /* ---------- products page ---------- */
  var pg = $('#prodGrid');
  if (pg) {
    pg.innerHTML = PRODUCTS.map(function (p, i) {
      var q = 'contact.html?op=' + encodeURIComponent(p[1] === 'Tooling' ? '' : p[1]) + '&tool=' + encodeURIComponent(p[0]) + '#rfq';
      return '<article class="card prod" data-cat="' + p[1] + '" style="--i:' + i + '"><div class="top"><div class="gl">' + photo(PIMG[p[0]], p[0]) + '</div><span class="tag">' + (CATS.filter(function (c) { return c.k === p[1]; })[0].n || p[1]) + '</span></div><h3>' + p[0] + '</h3><p>' + p[2] + '</p>' + (BRANDS[p[1]] ? '<p class="brands">Brands: ' + BRANDS[p[1]] + '</p>' : '') + '<a class="q" href="' + q + '">Request quote →</a></article>';
    }).join('');
    var fl = $('#filters');
    var cats = ['All'].concat(CATS.map(function (c) { return c.k; }));
    fl.innerHTML = cats.map(function (c) { var c2 = CATS.filter(function (x) { return x.k === c; })[0]; return '<button data-f="' + c + '">' + (c2 && c2.n ? c2.n : c) + '</button>'; }).join('');
    function applyFilter(f) {
      $$('button', fl).forEach(function (b) { b.classList.toggle('on', b.dataset.f === f); });
      var n = 0;
      $$('.prod', pg).forEach(function (el) {
        var show = f === 'All' || el.dataset.cat === f;
        el.classList.toggle('hide', !show);
        if (show) { el.style.setProperty('--i', n++); el.style.animation = 'none'; void el.offsetHeight; el.style.animation = ''; }
      });
    }
    fl.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) applyFilter(b.dataset.f); });
    var qc = new URLSearchParams(location.search).get('cat');
    applyFilter(qc && cats.indexOf(qc) > -1 ? qc : 'All');
  }

  /* ---------- services accordion ---------- */
  var acc = $('#acc');
  if (acc) {
    acc.innerHTML = SERVICES.map(function (s, i) {
      return '<div class="acc-item reveal" style="--d:' + (i % 4) + '"><button class="acc-head" aria-expanded="false"><span class="num">' + (i < 9 ? '0' : '') + (i + 1) + '</span><h3>' + s[0] + '</h3><span class="pm"></span></button><div class="acc-body"><div class="in"><strong>' + s[1] + '</strong>' + s[2] + '<br><a href="contact.html?service=' + encodeURIComponent(s[0]) + '#rfq">Ask about this service →</a></div></div></div>';
    }).join('');
    acc.addEventListener('click', function (e) {
      var h = e.target.closest('.acc-head'); if (!h) return;
      var item = h.parentNode, open = !item.classList.contains('open');
      $$('.acc-item', acc).forEach(function (it) { it.classList.remove('open'); $('.acc-body', it).style.maxHeight = 0; $('.acc-head', it).setAttribute('aria-expanded', 'false'); });
      if (open) { item.classList.add('open'); var b = $('.acc-body', item); b.style.maxHeight = b.scrollHeight + 'px'; h.setAttribute('aria-expanded', 'true'); }
    });
    $$('.reveal', acc).forEach(function (el) { if (io) io.observe(el); else el.classList.add('in'); });
    var first = $('.acc-head', acc); if (first) first.click();
  }

  /* ---------- contact: query prefill + demo submit ---------- */
  var form = $('#rfqForm');
  if (form) {
    var qs = new URLSearchParams(location.search), bits = [];
    function setSel(id, val) {
      var el = document.getElementById(id); if (!el || !val) return false;
      var ok = false; Array.prototype.forEach.call(el.options, function (o) { if (o.value === val) ok = true; });
      if (!ok) return false; el.value = val; el.parentNode.classList.add('pre'); bits.push(val); return true;
    }
    setSel('f-op', qs.get('op')); setSel('f-mat', qs.get('mat'));
    var tool = qs.get('tool'), svc = qs.get('service');
    if (tool) { $('#f-tool').value = tool.slice(0, 80); $('#f-tool').parentNode.classList.add('pre'); bits.push(tool.slice(0, 80)); }
    if (svc) { $('#f-msg').value = 'I would like to know more about: ' + svc.slice(0, 80); bits.push(svc.slice(0, 80)); }
    if (bits.length) { var pf = $('#prefill'); pf.textContent = 'We pre-filled your enquiry: ' + bits.join(' · '); pf.classList.add('show'); }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [];
      $$('input, select, textarea', form).forEach(function (el) {
        if (el.value.trim()) lines.push($('label[for="' + el.id + '"]', form).textContent + ': ' + el.value.trim());
      });
      location.href = 'mailto:info@infinity-corp.in?subject=' + encodeURIComponent('Website enquiry from ' + $('#f-name').value.trim()) +
        '&body=' + encodeURIComponent(lines.join('\r\n'));
      $('#ok').classList.add('show');
    });
  }

  /* ---------- photo slider ---------- */
  var slider = $('#slider');
  if (slider) {
    var held = false;
    var slide = function (dir) {
      var step = slider.firstElementChild.getBoundingClientRect().width + 16;
      var max = slider.scrollWidth - slider.clientWidth;
      var to = slider.scrollLeft + dir * step;
      if (to > max + step / 2) to = 0; else if (to < -step / 2) to = max;
      slider.scrollTo({ left: to, behavior: reduce ? 'auto' : 'smooth' });
    };
    var box = slider.parentNode;
    $$('[data-slide]', box).forEach(function (b) { b.addEventListener('click', function () { slide(+b.dataset.slide); }); });
    ['mouseenter', 'focusin', 'touchstart'].forEach(function (ev) { box.addEventListener(ev, function () { held = true; }, { passive: true }); });
    ['mouseleave', 'focusout'].forEach(function (ev) { box.addEventListener(ev, function () { held = false; }); });
    if (!reduce) setInterval(function () { if (!held && !document.hidden) slide(1); }, 4000);
  }

  /* ---------- hero tool slideshow ---------- */
  var show = $('.hero-art .show');
  if (show && !reduce) {
    var shots = $$('figure', show), at = 0, stop = false;
    show.addEventListener('mouseenter', function () { stop = true; });
    show.addEventListener('mouseleave', function () { stop = false; });
    setInterval(function () {
      if (stop || document.hidden) return;
      shots[at].classList.remove('on');
      at = (at + 1) % shots.length;
      shots[at].classList.add('on');
    }, 3000);
  }

  onScroll();
})();
