/* =====================================================================
   APP: reads config.js and fills the page. No libraries, no need to edit.
   Config values are written with textContent (never as raw HTML).
   ===================================================================== */
(function () {
  'use strict';

  var CFG = window.INVITE_CONFIG || {};
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function $(id) { return document.getElementById(id); }

  function setText(el, value, fallback) {
    el.textContent = (value && String(value).trim()) || fallback || '';
  }

  // Lock scrolling until the cover is opened (JS only; without JS the page just scrolls)
  document.body.classList.add('locked');

  // ---------- Colours: derive light and dark shades from accentColor ----------
  function hexToRgb(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return null;
    var n = parseInt(m[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function mixRgb(a, b, t) {
    return [0, 1, 2].map(function (i) { return Math.round(a[i] + (b[i] - a[i]) * t); });
  }

  function toHex(rgb) {
    return '#' + rgb.map(function (v) {
      return ('0' + v.toString(16)).slice(-2);
    }).join('');
  }

  function applyAccent(hex) {
    var base = hexToRgb(hex) || hexToRgb('#8c1f2e');
    var light = mixRgb(base, [255, 255, 255], 0.4);
    var dark = mixRgb(base, [0, 0, 0], 0.35);
    var root = document.documentElement.style;
    root.setProperty('--accent', toHex(base));
    root.setProperty('--accent-rgb', base.join(', '));
    root.setProperty('--accent-light', toHex(light));
    root.setProperty('--accent-dark', toHex(dark));
  }

  // ---------- Names: "Aarav & Diya" with a styled ampersand ----------
  function renderNames(el, names) {
    var value = (names && String(names).trim()) || 'Your Names';
    el.textContent = '';
    var parts = value.split('&');
    parts.forEach(function (part, i) {
      if (i > 0) {
        el.appendChild(document.createTextNode(' '));
        var amp = document.createElement('span');
        amp.className = 'amp';
        amp.textContent = '&';
        el.appendChild(amp);
        el.appendChild(document.createTextNode(' '));
      }
      el.appendChild(document.createTextNode(part.trim()));
    });
  }

  // ---------- Date: parse YYYY-MM-DD without timezone surprises ----------
  function parseDate(str) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str || '').trim());
    if (!m) return null;
    var y = +m[1];
    var mo = +m[2] - 1;
    var d = +m[3];
    var dt = new Date(y, mo, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo || dt.getDate() !== d) return null;
    return { y: y, m: mo, d: d, weekday: dt.getDay() };
  }

  function longDate(p) {
    return WEEKDAYS[p.weekday] + ', ' + p.d + ' ' + MONTHS[p.m] + ' ' + p.y;
  }

  // ---------- Calendar grid for the wedding month ----------
  function svgHeart() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'cal-heart');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    var use = document.createElementNS(SVG_NS, 'use');
    use.setAttribute('href', '#heart');
    svg.appendChild(use);
    return svg;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderCalendar(target, p) {
    target.textContent = '';
    target.appendChild(el('div', 'cal-title', MONTHS[p.m] + ' ' + p.y));

    var grid = el('div', 'cal-grid');
    SHORT_WEEKDAYS.forEach(function (name) {
      grid.appendChild(el('span', 'cal-dow', name));
    });

    var firstDay = new Date(p.y, p.m, 1).getDay();
    var total = new Date(p.y, p.m + 1, 0).getDate();
    var i;
    for (i = 0; i < firstDay; i++) {
      grid.appendChild(el('span', 'cal-cell'));
    }
    for (var day = 1; day <= total; day++) {
      var cell = el('span', 'cal-cell');
      if (day === p.d) {
        cell.classList.add('wedding');
        cell.appendChild(svgHeart());
        cell.appendChild(el('span', 'visually-hidden', 'Wedding day, '));
      }
      cell.appendChild(el('span', 'cal-num', String(day)));
      grid.appendChild(cell);
    }
    target.appendChild(grid);
  }

  // ---------- Fill the page from config ----------
  var names = CFG.coupleNames;
  var parsed = parseDate(CFG.weddingDate);

  applyAccent(CFG.accentColor);
  renderNames($('names'), names);
  renderNames($('save-names'), names);
  renderNames($('foot-names'), names);
  document.title = ((names && String(names).trim()) || 'Wedding') + ' | Wedding Invitation';

  // Date line (falls back to text if the date is missing or not in YYYY-MM-DD form)
  if (parsed) {
    setText($('date-line'), longDate(parsed));
    setText($('when-line'), longDate(parsed));
    renderCalendar($('calendar'), parsed);
  } else {
    setText($('date-line'), '', 'Date to be announced');
    setText($('when-line'), '', 'To be announced');
    var saveSection = $('save-the-date');
    saveSection.hidden = true;
  }

  setText($('venue-line'), CFG.venue, 'Venue to be announced');
  setText($('time-line'), CFG.time, 'To be announced');
  var where = [CFG.venue, CFG.venueAddress].filter(function (x) { return x && String(x).trim(); });
  setText($('where-line'), where.join(', '), 'To be announced');
  setText($('invitation-text'), CFG.invitationText, '');
  setText($('rsvp-line'), CFG.rsvpLine, '');

  // Optional couple photo: hide the slot again if the file is missing
  var photo = $('cover-photo');
  if (CFG.coverPhoto && String(CFG.coverPhoto).trim()) {
    photo.alt = (names ? 'Photo of ' + String(names).replace(/&/g, 'and') : 'Couple photo');
    photo.addEventListener('error', function () { photo.hidden = true; });
    photo.src = String(CFG.coverPhoto).trim();
    photo.hidden = false;
  }

  // ---------- Nikah card: names, date and the real couple photo ----------
  // Names "Sahil & Naziya" are shown as "Sahil [heart] Naziya"
  function renderNikahNames(target, value) {
    target.textContent = '';
    var parts = String(value || '').split('&').map(function (p) { return p.trim(); }).filter(Boolean);
    parts.forEach(function (part, i) {
      if (i > 0) {
        var heart = svgHeart();
        heart.setAttribute('class', 'nk-heart');
        target.appendChild(document.createTextNode(' '));
        target.appendChild(heart);
        target.appendChild(document.createTextNode(' '));
      }
      target.appendChild(document.createTextNode(part));
    });
  }
  renderNikahNames($('nk-names'), names);

  // Date as "10 · 01 · 2027" (day · month · year)
  if (parsed) {
    setText($('nk-date'), ('0' + parsed.d).slice(-2) + ' · ' + ('0' + (parsed.m + 1)).slice(-2) + ' · ' + parsed.y);
  } else {
    $('nk-date').hidden = true;
  }

  // The photo is shown as it is (no filter); the frame hides if the file is missing
  var nkPhotoWrap = $('nk-photo-wrap');
  var nkPhoto = $('nk-photo');
  if (CFG.coverPhoto && String(CFG.coverPhoto).trim()) {
    nkPhoto.alt = 'Couple photo';
    nkPhoto.addEventListener('error', function () { nkPhotoWrap.hidden = true; });
    nkPhoto.src = String(CFG.coverPhoto).trim();
  } else {
    nkPhotoWrap.hidden = true;
  }

  // ---------- Details card and Our Memories: same data as the rest of the page ----------
  setText($('dt-when'), parsed ? longDate(parsed) : '', 'To be announced');
  setText($('dt-time'), CFG.time, 'To be announced');
  setText($('dt-where'), where.join(', '), 'To be announced');
  setText($('dt-rsvp'), CFG.rsvpLine, '');

  renderNames($('mem-names'), names);

  // The real couple photo, shown as it is; the frame hides if the file is missing
  var memWrap = $('mem-photo-wrap');
  var memPhoto = $('mem-photo');
  if (CFG.coverPhoto && String(CFG.coverPhoto).trim()) {
    memPhoto.alt = (names ? 'Photo of ' + String(names).replace(/&/g, 'and') : 'Couple photo');
    memPhoto.addEventListener('error', function () { memWrap.hidden = true; });
    memPhoto.src = String(CFG.coverPhoto).trim();
  } else {
    memWrap.hidden = true;
  }

  // ---------- Screen 1: cover opens on tap, click, Enter, or scroll ----------
  var cover = $('cover');
  var reveal = $('reveal');
  var opened = false;

  // ---------- Opening: the reference door design, shown first on load ----------
  var intro = $('doors-intro');
  var scene = $('scene');
  var tap = $('tap');
  var introDone = false;
  var introTimer = null;

  // Monogram from the names: "Sahil & Naziya" becomes "SN"
  var monogram = String(names || '').split('&').map(function (part) {
    return part.trim().charAt(0).toUpperCase();
  }).filter(Boolean).join('');
  Array.prototype.forEach.call(document.querySelectorAll('[data-monogram]'), function (node) {
    setText(node, monogram, 'SN');
  });

  // Date as "10 · 01 · 27" (day · month · year), from weddingDate in config.js
  var shortDate = parsed
    ? ('0' + parsed.d).slice(-2) + ' · ' + ('0' + (parsed.m + 1)).slice(-2) + ' · ' + String(parsed.y).slice(-2)
    : '';
  Array.prototype.forEach.call(document.querySelectorAll('[data-intro-date]'), function (node) {
    node.textContent = shortDate;
  });

  // The cover underneath cannot be reached until the opening is done
  cover.setAttribute('inert', '');

  function finishIntro() {
    if (introDone) return;
    introDone = true;
    clearTimeout(introTimer);
    intro.classList.add('done');
    setTimeout(function () {
      intro.hidden = true;
      cover.removeAttribute('inert');
    }, 850);
  }

  // Doors swing open and the card shows; after a short hold the cover is ready
  function openIntro() {
    if (introDone || scene.classList.contains('open')) return;
    scene.classList.add('open');
    tap.style.display = 'none';
    introTimer = setTimeout(finishIntro, 4000);
  }

  function advanceIntro() {
    if (scene.classList.contains('open')) finishIntro();
    else openIntro();
  }

  scene.addEventListener('click', advanceIntro);
  scene.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      advanceIntro();
    }
  });
  // Opens by itself shortly after load, as in the reference design
  setTimeout(openIntro, 1800);

  // ---------- Curtain: red velvet panels part to reveal the invitation ----------
  var curtain = $('curtain');
  var curtainParted = false;

  function partCurtain() {
    if (curtainParted) return;
    curtainParted = true;
    curtain.classList.add('parting');
    setTimeout(function () { curtain.classList.add('gone'); }, 1800);
  }

  // Shown once the ribbon cover has lifted; tap, Enter, scroll or ArrowDown parts it
  function showCurtain() {
    curtain.hidden = false;
    curtain.addEventListener('click', partCurtain);
    curtain.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        partCurtain();
      }
    });
    window.addEventListener('wheel', partCurtain, { passive: true });
    window.addEventListener('touchmove', partCurtain, { passive: true });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') partCurtain();
    });
  }

  function openCover() {
    if (opened || !introDone) return;
    opened = true;
    cover.classList.add('opening');
    setTimeout(function () {
      document.body.classList.remove('locked');
      cover.classList.add('lift');
      reveal.classList.add('in');
      showCurtain();
    }, 850);
    setTimeout(function () {
      cover.classList.add('gone');
    }, 1800);
  }

  cover.addEventListener('click', openCover);
  cover.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openCover();
    }
  });
  window.addEventListener('wheel', openCover, { passive: true });
  window.addEventListener('touchmove', openCover, { passive: true });
  window.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'PageDown') openCover();
  });

  // ---------- Screens 3-5: fade in as they come into view ----------
  var screens = Array.prototype.slice.call(document.querySelectorAll('.screen'))
    .filter(function (s) { return s !== reveal && !s.hidden; });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    screens.forEach(function (s) { io.observe(s); });
  } else {
    screens.forEach(function (s) { s.classList.add('in'); });
  }

  // ---------- Screen 4: unlock the invitation text ----------
  var seal = $('seal');
  var body = $('invite-body');

  var sealUnlocked = false;

  seal.addEventListener('click', function () {
    if (sealUnlocked) return;
    sealUnlocked = true;
    seal.setAttribute('aria-expanded', 'true');
    // Wax cracks first (short shake), then the seal fades and the text opens
    seal.classList.add('breaking');
    setTimeout(function () {
      seal.classList.remove('breaking');
      seal.classList.add('is-open');
      setTimeout(function () { seal.parentNode.hidden = true; }, 500);
      body.hidden = false;
      body.setAttribute('tabindex', '-1');
      body.focus({ preventScroll: true });
    }, 420);
  });
})();
