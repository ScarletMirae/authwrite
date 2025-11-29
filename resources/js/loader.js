// resources/js/loader.js
// Show a full-screen loading overlay with the Raiden chibi when user clicks elements with .needs-loading
(function () {
  const RAIDE_PATH = '/images/loader-raiden.png'; // local path (will be transformed to url)
  // create overlay DOM and append to body
  function makeOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'loading-overlay';
    overlay.id = 'appLoadingOverlay';
    overlay.innerHTML = `
      <div class="loading-box" role="status" aria-live="polite" aria-label="Loading">
        <img src="${RAIDE_PATH}" alt="loading" />
        <div class="loading-meta">
          <div class="txt">Memuat…</div>
          <div class="loading-bar"><div class="loading-progress"></div></div>
        </div>
        <div style="width:14px"></div>
        <div class="loading-spinner" aria-hidden="true"></div>
      </div>
    `;
    document.body.appendChild(overlay);
    return overlay;
  }

  const overlay = document.getElementById('appLoadingOverlay') || makeOverlay();

  function showOverlay() {
    overlay.classList.add('active');
  }
  function hideOverlay() {
    overlay.classList.remove('active');
  }

  // attach listeners to clickable items that should show loading
  // Use .needs-loading class to mark elements (links/buttons)
  function attachListeners() {
    // selective selectors: links in nav, side links, package buttons, and any element with data-needs-loading attr
    const selectors = [
      'a.needs-loading',
      'button.needs-loading',
      '[data-needs-loading]',
      '.side-link.needs-loading',
      '.nav-actions a.needs-loading',
      '.btn.needs-loading'
    ];
    const nodes = document.querySelectorAll(selectors.join(','));
    nodes.forEach(node => {
      // only add once
      if (node.dataset.loaderBound) return;
      node.dataset.loaderBound = '1';

      node.addEventListener('click', (ev) => {
        // if it's a link to same-page anchor or JS-only, just show briefly
        const href = node.getAttribute('href');
        const isLink = node.tagName.toLowerCase() === 'a' && href && href !== '#' && !href.startsWith('javascript:');

        // show overlay
        showOverlay();

        // if link: delay navigation slightly to allow overlay to show
        if (isLink) {
          ev.preventDefault();
          // small delay to show overlay (feel like buffering), then navigate
          const delay = 600; // ms, tweakable
          setTimeout(() => {
            // follow the link
            window.location.href = href;
          }, delay);
        } else {
          // if button/form: let default action proceed, hide after some time (or until developer hides)
          // keep overlay; developer can hide programmatically by calling hideOverlay()
          // we'll auto-hide after 6s to avoid stuck overlay
          setTimeout(hideOverlay, 6000);
        }
      });
    });
  }

  // expose show/hide for manual control
  window.authWriteLoader = {
    show: showOverlay,
    hide: hideOverlay
  };

  // init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attachListeners);
  } else {
    attachListeners();
  }

  // support hot reload (Vite)
  if (import.meta && import.meta.hot) {
    import.meta.hot.accept();
  }
})();
document.querySelector('#themeToggle').style.zIndex = 99999
// resources/js/loader.js
export default function initLoader() {
  const overlay = document.getElementById('appLoading');
  function showOverlay(){ overlay?.classList?.add('active'); clearTimeout(window.__authwrite_hide_loader); window.__authwrite_hide_loader=setTimeout(()=>overlay?.classList?.remove('active'),10000);}
  function hideOverlay(){ overlay?.classList?.remove('active'); clearTimeout(window.__authwrite_hide_loader); }

  document.addEventListener('click', e => {
    const el = e.target.closest && e.target.closest('.needs-loading');
    if (!el) return;
    showOverlay();
    const href = el.getAttribute('href');
    const isBlank = el.target === '_blank' || (href && href.startsWith('http') && !href.includes(location.host));
    if (isBlank) setTimeout(hideOverlay, 600);
  });

  window.addEventListener('load', hideOverlay);
  window.addEventListener('pageshow', hideOverlay);
}
