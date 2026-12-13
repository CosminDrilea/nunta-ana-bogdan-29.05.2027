export function initEnvelope(config) {
  const opening = document.querySelector('[data-envelope-opening]');
  const envelope = opening?.querySelector('[data-envelope-open]');
  if (!opening || !envelope) return;

  const names = `${config.couple.firstNameA} și ${config.couple.firstNameB}`;
  envelope.setAttribute('aria-label', `Deschide invitația pentru ${names}`);
  const isLocalPreview = ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname);
  if (!isLocalPreview) {
    try { if (localStorage.getItem(`invitation-rsvp:${config.clientId}`)) return; }
    catch { /* The envelope can still open when storage is unavailable. */ }
  }

  window.scrollTo(0, 0);
  opening.hidden = false;
  document.body.classList.add('envelope-is-closed');
  const backgroundContent = [...document.querySelectorAll('body > header, body > main, body > footer')];
  backgroundContent.forEach(node => { node.inert = true; });
  envelope.addEventListener('click', () => {
    envelope.disabled = true;
    opening.classList.add('is-opening');
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 5550;
    window.setTimeout(() => {
      opening.hidden = true;
      document.body.classList.remove('envelope-is-closed');
      backgroundContent.forEach(node => { node.inert = false; });
      envelope.blur();
      window.scrollTo(0, 0);
    }, delay);
  }, { once: true });
}
