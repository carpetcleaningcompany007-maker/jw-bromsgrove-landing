/* JW Bromsgrove: load advertising measurement only after the visitor agrees. */
(() => {
  const storageKey = 'jw_bromsgrove_ad_measurement';
  const conversionId = 'AW-10996284384';
  const conversionLabel = 'aC_pCPz6kdcdEOD3t_so';
  let choice = null;
  let initialized = false;
  try { choice = localStorage.getItem(storageKey); } catch (_) {}

  function initialize() {
    if (initialized) return;
    initialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', conversionId, { send_page_view: false, allow_enhanced_conversions: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(conversionId);
    document.head.appendChild(script);
  }

  function setChoice(value) {
    choice = value;
    try { localStorage.setItem(storageKey, value); } catch (_) {}
    document.getElementById('jw-cookie-choice').hidden = true;
    if (value === 'yes') initialize();
    // Reload after withdrawing permission to stop a tag already loaded on this page.
    else if (initialized) window.location.reload();
  }

  window.jwRecordEnquiry = function () {
    if (choice === 'yes') {
      try {
        initialize();
        window.gtag('event', 'conversion', { send_to: conversionId + '/' + conversionLabel });
      } catch (_) { /* Tracking must never interfere with a customer's enquiry. */ }
    }
  };

  function ready() {
    const panel = document.getElementById('jw-cookie-choice');
    if (!panel) return;
    panel.hidden = choice === 'yes' || choice === 'no';
    document.getElementById('jw-cookie-yes').addEventListener('click', () => setChoice('yes'));
    document.getElementById('jw-cookie-no').addEventListener('click', () => setChoice('no'));
    document.getElementById('jw-cookie-settings').addEventListener('click', () => { panel.hidden = false; });
    if (choice === 'yes') initialize();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
