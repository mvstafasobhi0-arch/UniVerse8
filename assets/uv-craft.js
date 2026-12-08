/* ==========================================================================
   uv-craft.js — kb13 detail layer runtime (loaded last, deferred)
   Three jobs only:
     1. the desktop nav dropdowns open from the keyboard (they were hover-only)
     2. the current page is marked in the mobile drawer, which site.js builds
        from the nav text and drops the classes from
     3. the breadcrumb's last item carries aria-current="page"
   Revert: delete this one <script> line. Nothing else depends on it.
   ========================================================================== */
(function () {
  'use strict';
  var here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  var ar = document.documentElement.lang === 'ar';

  /* ---- 1. keyboard-operable dropdowns ---------------------------------- */
  function navKeys() {
    var groups = document.querySelectorAll('.mnav > div');
    Array.prototype.forEach.call(groups, function (g) {
      var trigger = g.querySelector(':scope > .nl');
      var panel = g.querySelector(':scope > .dd');
      if (!trigger || !panel) return;
      if (trigger.tagName !== 'A') {
        trigger.setAttribute('tabindex', '0');
        trigger.setAttribute('role', 'button');
      }
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      var open = function (on) {
        g.classList.toggle('open', on);
        trigger.setAttribute('aria-expanded', on ? 'true' : 'false');
      };
      trigger.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
          e.preventDefault();
          open(true);
          var first = panel.querySelector('a');
          if (first) first.focus();
        } else if (e.key === 'Escape') {
          open(false);
          trigger.focus();
        }
      });
      g.addEventListener('focusout', function (e) {
        if (!g.contains(e.relatedTarget)) open(false);
      });
      g.addEventListener('mouseleave', function () { open(false); });
    });
  }

  /* ---- 2. current page in the mobile drawer ---------------------------- */
  function drawerCurrent() {
    var links = document.querySelectorAll('.md-b a, .md-util a, .mdrawer a');
    Array.prototype.forEach.call(links, function (a) {
      var href = (a.getAttribute('href') || '').split('#')[0].split('/').pop().toLowerCase();
      if (href && href === here) {
        a.setAttribute('aria-current', 'page');
        a.classList.add('on');
      }
    });
  }

  /* ---- 3. breadcrumb --------------------------------------------------- */
  function crumb() {
    var c = document.querySelector('.crumb');
    if (!c) return;
    var last = c.querySelector('b, strong, [aria-current]');
    if (last && !last.hasAttribute('aria-current')) last.setAttribute('aria-current', 'page');
    if (!c.hasAttribute('aria-label')) c.setAttribute('aria-label', ar ? 'مسار التنقل' : 'Breadcrumb');
  }

  function run() {
    try { navKeys(); } catch (e) {}
    try { crumb(); } catch (e) {}
    // site.js builds the drawer on DOMContentLoaded; give it a beat, then mark it
    setTimeout(function () { try { drawerCurrent(); } catch (e) {} }, 60);
    setTimeout(function () { try { drawerCurrent(); } catch (e) {} }, 600);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
})();
