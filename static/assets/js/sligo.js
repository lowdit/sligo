/* Sligo Alpha runtime: Reveal reste le moteur, Sligo ne fait que traduire quelques intentions. */
(function () {
  function addListFragments(root) {
    // Un tableau reste un bloc : pas de fragment sur ses lignes.
    root.querySelectorAll('.sligo-auto-fragments > ul > li, .sligo-auto-fragments > ol > li').forEach(function (item) {
      item.classList.add('fragment');
    });
  }

  function parseNumeric(value) {
    var match = String(value).match(/^(-?\d+(?:[.,]\d+)?)(.*)$/);
    if (!match) return null;
    var suffix = (match[2] || '').trim();
    if (suffix && !/^[×x%€$kK]?$/.test(suffix)) return null;
    return { number: Number(match[1].replace(',', '.')), suffix: match[2] || '' };
  }

  function animateStat(element) {
    if (element.dataset.sligoStatAnimated === 'true') return;
    var raw = element.dataset.statValue || '';
    var value = parseNumeric(raw);
    var strong = element.querySelector('strong');
    if (!strong) return;

    // Mouvement réduit : afficher la valeur finale, sans compteur.
    if (!value || !isFinite(value.number) || REDUCED_MOTION) {
      strong.textContent = raw;
      element.dataset.sligoStatAnimated = 'true';
      return;
    }

    element.dataset.sligoStatAnimated = 'true';

    var start = 0;
    var end = value.number;
    var duration = Math.min(2200, Math.max(1100, Math.abs(end) * 120));
    var started = performance.now();
    var decimals = Math.abs(end % 1) > 0 ? 1 : 0;

    strong.textContent = (decimals ? start.toFixed(1) : '0') + value.suffix;

    function frame(now) {
      var progress = Math.min((now - started) / duration, 1);
      var eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      var current = start + (end - start) * eased;
      var formatted = decimals
        ? current.toFixed(1).replace('.', ',')
        : String(Math.round(current));
      strong.textContent = formatted + value.suffix;
      if (progress < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function animateStatsInSlide(slide) {
    if (!slide) return;
    slide.querySelectorAll('.sligo-stat').forEach(function (stat) {
      if (stat.classList.contains('fragment') && !stat.classList.contains('visible')) return;
      animateStat(stat);
    });
  }

  function initQuiz(root) {
    root.querySelectorAll('.sligo-quiz').forEach(function (quiz) {
      if (quiz.dataset.sligoQuizReady === 'true') return;
      quiz.dataset.sligoQuizReady = 'true';
      var choices = Array.prototype.slice.call(quiz.querySelectorAll('.sligo-quiz__choice'));
      var feedback = quiz.querySelector('.sligo-quiz__feedback');

      choices.forEach(function (button) {
        button.addEventListener('click', function () {
          if (choices.some(function (item) { return item.disabled; })) return;
          var correct = button.dataset.correct === 'true';
          button.classList.add(correct ? 'is-correct' : 'is-wrong');
          button.setAttribute('aria-pressed', 'true');
          var explanation = button.dataset.explanation;
          choices.forEach(function (item) { item.disabled = true; });
          if (feedback) {
            feedback.hidden = false;
            feedback.textContent = correct ? 'Bonne réponse.' : 'Pas cette fois.';
            if (explanation) feedback.textContent += ' ' + explanation;
          }
        });
      });
    });
  }

  var READER_QUERY = '(max-width: 900px)';
  var REDUCED_MOTION = window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function bootReader(root) {
    document.body.classList.add('sligo-reader');
    root.querySelectorAll('.slides section[data-background-color]').forEach(function (slide) {
      slide.style.backgroundColor = slide.dataset.backgroundColor;
    });
    initQuiz(root);
    root.querySelectorAll('.sligo-stat').forEach(animateStat);
  }

  /* Régie : la durée par slide (data-timing) sert de cadence moyenne
     à la vue présentateur de Reveal (S). */
  function defaultTiming(root) {
    var declared = Number(root.dataset.sligoDefaultTiming);
    if (declared > 0) return declared;
    var values = [];
    root.querySelectorAll('.slides > section').forEach(function (section) {
      var timing = Number(section.dataset.timing);
      if (timing > 0) values.push(timing);
    });
    if (!values.length) return null;
    var total = values.reduce(function (sum, value) { return sum + value; }, 0);
    return Math.round(total / values.length);
  }

  /* Shift + flèches : sauter les fragments, slide par slide. */
  function enableSkipFragments(deck) {
    document.addEventListener('keydown', function (event) {
      if (!event.shiftKey || (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft')) return;
      var target = event.target;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;

      var horizontal = (deck.getHorizontalSlides && deck.getHorizontalSlides()) || [];
      var total = horizontal.length || deck.getTotalSlides();
      var next = deck.getIndices().h + (event.key === 'ArrowRight' ? 1 : -1);
      if (next < 0 || next >= total) return;

      event.preventDefault();
      event.stopPropagation();
      deck.slide(next, 0, 0);
    }, true);
  }

  var CHECK_SELECTOR = 'h1,h2,h3,h4,p,li,td,th,blockquote,pre,img,svg,'
    + '.sligo-text,.sligo-card,.sligo-step,.sligo-stat,.sligo-statement__text,'
    + '.sligo-compare__column,.sligo-aside__content,.sligo-media,.sligo-quiz,.sligo-focus';

  function describeElement(el) {
    var classes = typeof el.className === 'string'
      ? el.className.split(/\s+/).filter(Boolean).slice(0, 2).map(function (name) { return '.' + name; }).join('')
      : '';
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 36);
    return el.tagName.toLowerCase() + classes + (text ? ' — ' + text : '');
  }

  function wantsCheck() {
    return /(^|[?&])check(=|&|$)/.test(window.location.search);
  }

  function afterAssets(root) {
    var pending = [];
    root.querySelectorAll('img').forEach(function (img) {
      if (img.complete) return;
      pending.push(new Promise(function (resolve) {
        img.addEventListener('load', resolve, { once: true });
        img.addEventListener('error', resolve, { once: true });
      }));
    });
    var fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    return Promise.all([fonts].concat(pending));
  }

  /* Audit visuel : débordements de la slide et textes trop petits.
     Mesures ramenées à une slide de référence de 900 px de haut. */
  function auditDeck(root, deck) {
    var sections = Array.prototype.slice.call(root.querySelectorAll('.slides > section'));
    if (!sections.length) return;

    var original = deck.getIndices();
    var originalURL = window.location.href;
    var rows = [];
    var track = root.querySelector('.slides') || root;
    track.classList.add('no-transition');

    sections.forEach(function (section, index) {
      deck.slide(index, 0, 0);
      var box = section.getBoundingClientRect();
      if (!box.height) return;
      var scale = 900 / box.height;
      var bottom = 0;
      var right = 0;
      var bottomCulprit = '';
      var rightCulprit = '';
      var small = 0;

      section.querySelectorAll(CHECK_SELECTOR).forEach(function (el) {
        if (el.closest('aside.notes')) return;
        var rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var overBottom = rect.bottom - box.bottom;
        var overRight = rect.right - box.right;
        if (overBottom > bottom) { bottom = overBottom; bottomCulprit = describeElement(el); }
        if (overRight > right) { right = overRight; rightCulprit = describeElement(el); }
      });

      section.querySelectorAll('p,li,td,th,blockquote').forEach(function (el) {
        if (el.closest('aside.notes') || !(el.textContent || '').trim()) return;
        var size = parseFloat(window.getComputedStyle(el).fontSize) * scale;
        if (size && size < 18) small += 1;
      });

      var titleEl = section.querySelector('h1, h2, .sligo-eyebrow');
      rows.push({
        index: index + 1,
        title: titleEl ? titleEl.textContent.replace(/\s+/g, ' ').trim().slice(0, 38) : '',
        bottom: Math.round(bottom),
        right: Math.round(right),
        small: small,
        culprit: bottom > 2 ? bottomCulprit : (right > 2 ? rightCulprit : '')
      });
    });

    track.classList.remove('no-transition');
    deck.slide(original.h || 0, original.v || 0, original.f || 0);
    try { window.history.replaceState(null, '', originalURL); } catch (e) { /* file:// */ }

    var flagged = rows.filter(function (row) {
      return row.bottom > 2 || row.right > 2 || row.small > 0;
    });
    console.table(rows);
    console.info('[Sligo] audit : ' + flagged.length + '/' + rows.length
      + ' slide(s) à revoir (débordement > 2 px, texte < 18 px à 900 px de haut).');

    var previous = document.getElementById('sligo-checkout');
    if (previous) previous.remove();

    var panel = document.createElement('pre');
    panel.id = 'sligo-checkout';
    panel.style.cssText = 'position:fixed;left:0;right:0;bottom:0;max-height:42vh;overflow:auto;'
      + 'margin:0;padding:12px 16px;z-index:9999;background:rgba(10,12,20,.94);color:#f4f5f8;'
      + 'font:12px/1.5 ui-monospace,SFMono-Regular,Menlo,monospace;white-space:pre-wrap';
    var lines = [
      'Sligo · audit des slides (' + rows.length + ') — clic ou Échap pour fermer',
      'n°\tbas\tdroite\tpetits\tcoupable'
    ];
    rows.forEach(function (row) {
      lines.push([row.index, row.bottom, row.right, row.small, row.culprit].join('\t'));
    });
    panel.textContent = lines.join('\n');
    panel.addEventListener('click', function () { panel.remove(); });
    document.addEventListener('keydown', function close(event) {
      if (event.key !== 'Escape') return;
      panel.remove();
      document.removeEventListener('keydown', close);
    });
    document.body.appendChild(panel);
  }

  function boot() {
    var root = document.querySelector('.deck1');
    if (!root) return;

    addListFragments(root);

    // L'export PDF (?print-pdf) passe toujours par Reveal, même sur écran étroit.
    var printPdf = /[?&]print-pdf/.test(window.location.search);
    if (!printPdf && window.matchMedia && window.matchMedia(READER_QUERY).matches) {
      bootReader(root);
      return;
    }

    if (typeof Reveal === 'undefined') return;

    var deck = new Reveal(root, {
      controls: true,
      hash: true,
      progress: true,
      backgroundTransition: 'fade',
      // Mise en page : le CSS (sligo.css) occupe tout le viewport ; Reveal
      // n'écrit plus de width/height/transform en ligne ni de display (sauf pour
      // l'export PDF, ?print-pdf, qui dimensionne ses pages lui-même).
      disableLayout: !/[?&]print-pdf/.test(window.location.search),
      // PDF : une page par slide, tous les fragments visibles. Par défaut,
      // Reveal imprime une page par étape de fragment, dont une première vide.
      pdfSeparateFragments: false,
      display: '',
      defaultTiming: defaultTiming(root),
      plugins: [RevealMarkdown, RevealHighlight, RevealNotes]
    });

    deck.on('fragmentshown', function (event) {
      var stat = event.fragment && event.fragment.closest('.sligo-stat');
      if (stat) animateStat(stat);
    });

    // Export PDF (?print-pdf) : Reveal pose left/top/width en ligne sur chaque
    // slide pour la centrer dans sa page ; Sligo la veut pleine page (inset: 0).
    deck.on('pdf-ready', function () {
      root.querySelectorAll('.pdf-page > section.sligo-slide, .pdf-page > section.sligo-cover').forEach(function (slide) {
        ['left', 'top', 'width'].forEach(function (property) { slide.style.removeProperty(property); });
      });
    });

    // Impression (Ctrl+P) : la feuille d'impression de Reveal n'a plus de
    // !important, que les styles en ligne posés par Reveal l'emportent sur elle.
    // On les écarte le temps d'imprimer : slides éloignées (display: none)
    // remontrées, commandes, barre de progression et numéro masqués.
    var printed = [];
    window.addEventListener('beforeprint', function () {
      root.querySelectorAll('.slides section').forEach(function (slide) {
        if (slide.style.display === 'none') {
          printed.push([slide, 'display', 'none']);
          slide.style.removeProperty('display');
        }
      });
      root.querySelectorAll('.controls, .progress, .slide-number').forEach(function (element) {
        printed.push([element, 'display', element.style.display]);
        element.style.display = 'none';
      });
    });
    window.addEventListener('afterprint', function () {
      printed.forEach(function (entry) { entry[0].style[entry[1]] = entry[2]; });
      printed = [];
    });

    deck.on('slidechanged', function (event) {
      animateStatsInSlide(event.currentSlide);
    });

    deck.initialize({
      slideNumber: true,
      mouseWheel: true,
      touch: true,
      embedded: false
    }).then(function () {
      initQuiz(root);
      enableSkipFragments(deck);
      // QA : permet de relancer l'audit à la main (console, tests).
      window.SligoAudit = function () { auditDeck(root, deck); };
      window.SligoDeck = deck;
      var current = root.querySelector('.slides section.present');
      animateStatsInSlide(current);
      if (wantsCheck()) {
        afterAssets(root).then(function () {
          window.setTimeout(function () { auditDeck(root, deck); }, 250);
        });
      }
    });
  }

  // Impression (Ctrl+P) : l'aperçu change la largeur de la page. Sans ce
  // drapeau, le passage sous 900 px rechargeait la page en plein aperçu.
  var printing = false;
  window.addEventListener('beforeprint', function () { printing = true; });
  window.addEventListener('afterprint', function () {
    window.setTimeout(function () { printing = false; }, 500);
  });

  if (window.matchMedia && !/[?&]print-pdf/.test(window.location.search)) {
    var readerMedia = window.matchMedia(READER_QUERY);
    var onReaderChange = function (event) {
      if (printing || window.matchMedia('print').matches) return;
      var reader = document.body.classList.contains('sligo-reader');
      if (event.matches !== reader) window.location.reload();
    };
    if (readerMedia.addEventListener) {
      readerMedia.addEventListener('change', onReaderChange);
    } else if (readerMedia.addListener) {
      readerMedia.addListener(onReaderChange);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
}());
