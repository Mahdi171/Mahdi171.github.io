// ============================================================
// Progressive JS Enhancements
// ============================================================

(function () {
  'use strict';

  function mergeRelTokens(link, tokens) {
    var existing = (link.getAttribute('rel') || '').trim().split(/\s+/).filter(Boolean);
    tokens.forEach(function (token) {
      if (existing.indexOf(token) === -1) {
        existing.push(token);
      }
    });
    link.setAttribute('rel', existing.join(' '));
  }

  function enhanceExternalLinks() {
    var links = document.querySelectorAll('a[href^="http://"], a[href^="https://"]');
    links.forEach(function (link) {
      if (link.hostname && link.hostname !== window.location.hostname) {
        link.setAttribute('target', '_blank');
        mergeRelTokens(link, ['noopener', 'noreferrer']);
      }
    });
  }

  function enhanceMenus() {
    var navBtn = document.querySelector('#site-nav > button');
    var navHidden = document.querySelector('#site-nav .hidden-links');

    if (navBtn && navHidden) {
      navBtn.addEventListener('click', function () {
        window.requestAnimationFrame(function () {
          var expanded = !navHidden.classList.contains('hidden');
          navBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        });
      });

      document.addEventListener('click', function (e) {
        if (!navHidden.classList.contains('hidden') && !navBtn.contains(e.target) && !navHidden.contains(e.target)) {
          navHidden.classList.add('hidden');
          navBtn.classList.remove('close');
          navBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    var followBtn = document.querySelector('.author__urls-wrapper > button');
    var authorUrls = document.querySelector('.author__urls-wrapper .author__urls');

    if (followBtn && authorUrls) {
      followBtn.addEventListener('click', function () {
        window.requestAnimationFrame(function () {
          var expanded = followBtn.classList.contains('open');
          followBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        });
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') {
        return;
      }

      if (navBtn && navHidden && !navHidden.classList.contains('hidden')) {
        navHidden.classList.add('hidden');
        navBtn.classList.remove('close');
        navBtn.setAttribute('aria-expanded', 'false');
        navBtn.focus();
      }

      if (followBtn && authorUrls && followBtn.classList.contains('open')) {
        followBtn.click();
        followBtn.focus();
      }
    });

    // Recalculate greedy-navigation once web fonts finish loading so narrow viewports never clip
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }

  function enhanceCodeBlocks() {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
      return;
    }

    var blocks = document.querySelectorAll('div.highlighter-rouge, figure.highlight');
    blocks.forEach(function (block) {
      var codeEl = block.querySelector('pre code') || block.querySelector('pre');
      if (!codeEl) {
        return;
      }

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'code-copy-btn';
      btn.textContent = 'Copy';
      btn.setAttribute('aria-label', 'Copy code to clipboard');

      var timer = null;
      btn.addEventListener('click', function () {
        var text = codeEl.innerText || codeEl.textContent || '';
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = 'Copied';
          if (timer) {
            window.clearTimeout(timer);
          }
          timer = window.setTimeout(function () {
            btn.textContent = 'Copy';
          }, 1800);
        });
      });

      block.appendChild(btn);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    enhanceExternalLinks();
    enhanceMenus();
    enhanceCodeBlocks();
  });
})();
