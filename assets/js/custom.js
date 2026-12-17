// ============================================================
// Progressive JS Enhancements
// ============================================================

(function () {
  'use strict';

  function copyText(text, onSuccess) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand('copy')) {
          onSuccess();
        }
      } catch (e) {}
      document.body.removeChild(ta);
    }

    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onSuccess, fallback);
      return;
    }
    fallback();
  }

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

  function enhanceThemeToggle() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) {
      return;
    }

    var root = document.documentElement;
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function getCurrentTheme() {
      var explicit = root.getAttribute('data-theme');
      if (explicit === 'dark' || explicit === 'light') {
        return explicit;
      }
      return mq && mq.matches ? 'dark' : 'light';
    }

    function syncButton() {
      var isDark = getCurrentTheme() === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    }

    syncButton();

    btn.addEventListener('click', function () {
      var next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {}
      syncButton();
    });

    if (mq && typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', syncButton);
    }
  }

  function enhanceCopyEmail() {
    var btns = document.querySelectorAll('[data-copy-email]');
    btns.forEach(function (btn) {
      var timer = null;
      function triggerCopy(e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        var email = btn.getAttribute('data-copy-email');
        if (!email) {
          return;
        }
        copyText(email, function () {
          var icon = btn.querySelector('i');
          btn.classList.add('is-copied');
          btn.setAttribute('aria-label', 'Email copied');
          btn.setAttribute('title', 'Copied!');
          if (icon) {
            icon.className = 'fas fa-check';
          }
          if (timer) {
            window.clearTimeout(timer);
          }
          timer = window.setTimeout(function () {
            btn.classList.remove('is-copied');
            btn.setAttribute('aria-label', 'Copy email address');
            btn.setAttribute('title', 'Copy email address');
            if (icon) {
              icon.className = 'fas fa-copy';
            }
          }, 1800);
        });
      }

      btn.addEventListener('click', triggerCopy);
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          triggerCopy(e);
        }
      });
    });
  }

  function enhanceBibtex() {
    document.querySelectorAll('[data-bib-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-bib-toggle');
        var box = targetId ? document.getElementById(targetId) : null;
        if (!box) {
          return;
        }
        var willOpen = box.hasAttribute('hidden');
        if (willOpen) {
          box.removeAttribute('hidden');
          btn.setAttribute('aria-expanded', 'true');
        } else {
          box.setAttribute('hidden', '');
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.querySelectorAll('[data-copy-bib]').forEach(function (btn) {
      var timer = null;
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-copy-bib');
        var box = targetId ? document.getElementById(targetId) : null;
        var code = box ? box.querySelector('code') : null;
        if (!code) {
          return;
        }
        copyText(code.textContent || '', function () {
          btn.textContent = 'Copied';
          if (timer) {
            window.clearTimeout(timer);
          }
          timer = window.setTimeout(function () {
            btn.textContent = 'Copy';
          }, 1800);
        });
      });
    });
  }

  function enhanceTopicFilters() {
    document.querySelectorAll('.topic-filter').forEach(function (bar) {
      var targetSel = bar.getAttribute('data-filter-target');
      var container = targetSel ? document.querySelector(targetSel) : null;
      if (!container) {
        return;
      }

      var buttons = bar.querySelectorAll('.filter-pill');
      var items = container.querySelectorAll('.list__item[data-topics]');
      var yearGroups = container.querySelectorAll('.year-group');

      buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var topic = btn.getAttribute('data-filter');

          buttons.forEach(function (b) {
            var active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', active ? 'true' : 'false');
          });

          items.forEach(function (item) {
            if (topic === 'all') {
              item.hidden = false;
            } else {
              var list = (item.getAttribute('data-topics') || '').split('|');
              item.hidden = list.indexOf(topic) === -1;
            }
          });

          yearGroups.forEach(function (group) {
            var visible = group.querySelector('.list__item:not([hidden])');
            group.hidden = !visible;
          });
        });
      });
    });
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  }

  function enhanceBlogTocAndProgress() {
    var tocNav = document.getElementById('post-toc');
    var content = document.querySelector('.page__content');

    if (tocNav && content) {
      var headings = Array.prototype.slice.call(content.querySelectorAll('h2, h3'));
      if (headings.length >= 3) {
        var usedIds = {};
        var details = document.createElement('details');
        details.className = 'post-toc__details';

        var summary = document.createElement('summary');
        summary.textContent = 'On this page (' + headings.length + ' sections)';
        details.appendChild(summary);

        var ul = document.createElement('ul');
        ul.className = 'post-toc__list';

        headings.forEach(function (h) {
          var text = (h.textContent || '').trim();
          if (!text) {
            return;
          }
          if (!h.id) {
            var base = slugify(text) || 'section';
            var candidate = base;
            var idx = 2;
            while (document.getElementById(candidate) || usedIds[candidate]) {
              candidate = base + '-' + idx;
              idx += 1;
            }
            h.id = candidate;
          }
          usedIds[h.id] = true;

          var li = document.createElement('li');
          if (h.tagName === 'H3') {
            li.className = 'post-toc__item--sub';
          }
          var a = document.createElement('a');
          a.href = '#' + h.id;
          a.textContent = text;
          li.appendChild(a);
          ul.appendChild(li);
        });

        if (ul.children.length >= 3) {
          details.appendChild(ul);
          tocNav.appendChild(details);
          tocNav.removeAttribute('hidden');
        }
      }
    }

    var progress = document.querySelector('.reading-progress');
    if (progress) {
      var ticking = false;
      var updateProgress = function () {
        ticking = false;
        var doc = document.documentElement;
        var scrollTop = window.pageYOffset || doc.scrollTop || 0;
        var scrollHeight = doc.scrollHeight - doc.clientHeight;
        var pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
        progress.style.width = pct.toFixed(1) + '%';
      };

      window.addEventListener('scroll', function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      }, { passive: true });
      updateProgress();
    }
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

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        window.dispatchEvent(new Event('resize'));
      });
    }
  }

  function enhanceCodeBlocks() {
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
        copyText(text, function () {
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
    enhanceThemeToggle();
    enhanceCopyEmail();
    enhanceBibtex();
    enhanceTopicFilters();
    enhanceBlogTocAndProgress();
    enhanceMenus();
    enhanceCodeBlocks();
  });
})();
