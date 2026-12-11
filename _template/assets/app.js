/* Generic page behaviour: sticky header, burger nav, price toggle, footer year.
   Add page-specific code (search boxes, filters) below the marked line — and render
   any typed value with textContent / createElement, never innerHTML. */

(function () {
  'use strict';

  /* ---- sticky header ---- */
  var hdr = document.getElementById('hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-stuck', window.scrollY > 4); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- burger nav ---- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
  }

  /* ---- footer year ---- */
  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* ---- pricing toggle: values live in data-year / data-month ---- */
  var cycleBtns = Array.prototype.slice.call(document.querySelectorAll('.toggle__btn'));
  function applyCycle(cycle) {
    cycleBtns.forEach(function (b) {
      var on = b.dataset.cycle === cycle;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.amt, .plan__note'), function (el) {
      el.textContent = el.dataset[cycle] || el.dataset.year;
    });
  }
  cycleBtns.forEach(function (b) {
    b.addEventListener('click', function () { applyCycle(b.dataset.cycle); });
  });

  /* ---- page-specific code goes here ---- */
})();
