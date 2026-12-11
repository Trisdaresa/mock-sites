/* Northhost demo JS
   Security note: any user-typed string (the domain search box) is inserted with
   textContent / createElement only — never innerHTML — so it can't execute.
   The search is a local simulation; there is no backend. */

(function () {
  'use strict';

  /* ---------- sticky header ---------- */
  var hdr = document.getElementById('hdr');
  var onScroll = function () {
    hdr.classList.toggle('is-stuck', window.scrollY > 4);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') setNav(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNav(false);
    });
  }

  /* ---------- footer year ---------- */
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* ---------- pricing toggle ---------- */
  var btns = Array.prototype.slice.call(document.querySelectorAll('.toggle__btn'));
  function applyCycle(cycle) {
    btns.forEach(function (b) {
      var on = b.dataset.cycle === cycle;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.amt'), function (el) {
      el.textContent = el.dataset[cycle] || el.dataset.year;
    });
    Array.prototype.forEach.call(document.querySelectorAll('.plan__note'), function (el) {
      el.textContent = el.dataset[cycle] || el.dataset.year;
    });
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () { applyCycle(b.dataset.cycle); });
  });

  /* ---------- domain search (simulated) ---------- */
  var form = document.getElementById('domain-form');
  var input = document.getElementById('domain-input');

  // Keep only characters legal in a hostname label; cap length.
  function clean(raw) {
    return String(raw || '')
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .replace(/\/.*$/, '')
      .replace(/[^a-z0-9.-]/g, '')
      .replace(/\.{2,}/g, '.')
      .replace(/^[.-]+|[.-]+$/g, '')
      .slice(0, 63);
  }

  // Deterministic "availability" so the demo is stable per name, with one
  // clearly-taken example to show the alternative state.
  function looksTaken(label, tld) {
    if (label === 'google' || label === 'facebook' || label === 'one') return true;
    var h = 0;
    var s = label + tld;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 1000;
    return h % 5 === 0;
  }

  var PRICES = { com: '9.90', net: '11.90', co: '13.90', id: '14.90', store: '6.90' };
  var TLDS = ['com', 'net', 'co', 'id', 'store'];

  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }

  var resultsHost = null;
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = clean(input.value);
      if (!value) { input.focus(); return; }

      var label = value.split('.')[0] || value;
      if (!label) { input.focus(); return; }
      input.value = value; // show what was actually searched, not raw input

      if (!resultsHost) {
        resultsHost = el('div', 'results');
        form.parentNode.insertBefore(resultsHost, form.nextSibling);
      }
      resultsHost.textContent = '';

      var box = el('div', 'results__box');
      var head = el('div', 'results__head');
      var headL = el('span');
      headL.appendChild(el('span', 'spin'));
      headL.appendChild(document.createTextNode('Checking availability for ' + label + '…'));
      head.appendChild(headL);
      box.appendChild(head);
      resultsHost.appendChild(box);

      window.setTimeout(function () {
        var body = el('div', 'results__body');
        var h2 = el('div', 'results__head', 'Simulated results — no registrar was queried');
        // replace spinner header text in place
        headL.textContent = 'Prices for "' + label + '" (demo pricing)';

        TLDS.forEach(function (tld) {
          var full = label + '.' + tld;
          var row = el('div', 'results__row');
          var left = el('div');
          var name = el('span', 'results__name', full);
          left.appendChild(name);
          if (!looksTaken(label, tld)) {
            left.appendChild(el('span', 'results__tag', 'available'));
          } else {
            left.appendChild(el('span', 'results__tag', 'taken'));
          }

          var right = el('div', 'results__side');
          var price = el('div', 'results__price', '$' + (PRICES[tld] || '12.90'));
          price.appendChild(el('small', null, 'first year'));
          right.appendChild(price);

          var cta = el('a', 'btn btn--primary btn--sm', looksTaken(label, tld) ? 'Make offer' : 'Add to cart');
          cta.href = '#pricing';
          right.appendChild(cta);

          row.appendChild(left);
          row.appendChild(right);
          body.appendChild(row);
        });

        box.replaceChild(body, box.lastChild);
        box.appendChild(h2.cloneNode(true));
        box.lastChild.textContent = 'Demo only · connect a registrar API (e.g. Namecheap, OpenSRS, ResellerClub) to make this real.';
      }, 700);
    });
  }
})();
