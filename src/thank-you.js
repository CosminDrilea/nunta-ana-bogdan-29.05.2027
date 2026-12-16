const danceInviteText = config => {
  const time = config.gift.danceTime?.trim();
  return `Vă rugăm să fiți alături de noi la dansul mirilor${time ? ` – ora ${time}` : ''}, un moment special pe care dorim să îl trăim împreună cu voi.`;
};

export function showThankYou(config, response = null) {
  const layout = document.querySelector('.rsvp__layout');
  const panel = document.querySelector('[data-thank-you]');
  if (!layout || !panel) return;
  if (typeof response === 'boolean') response = { emailSent: response };
  response ||= {};
  layout.hidden = true;
  panel.hidden = false;
  const sent = document.querySelector('[data-thank-sent]');
  if (sent) sent.textContent = response.emailSent === false
    ? 'Răspunsul a fost înregistrat, dar notificarea prin e-mail nu a putut fi trimisă.'
    : config.rsvp.thankYouMessage;

  const signoff = document.querySelector('[data-thank-signoff]');
  if (signoff) {
    signoff.textContent = config.rsvp.thankYouSignoff || '';
    signoff.hidden = !signoff.textContent;
  }

  const accommodation = document.querySelector('[data-thank-accommodation]');
  if (accommodation && response.accommodation) {
    accommodation.textContent = response.accommodation === 'yes'
      ? 'Am notat că aveți nevoie de cazare. Revenim cu detaliile mai aproape de nuntă. 🤍'
      : 'Am notat că nu aveți nevoie de cazare. 🤍';
    accommodation.hidden = false;
  }

  const deadline = document.querySelector('[data-thank-deadline]');
  const deadlineText = config.event.rsvpDeadline?.trim();
  if (deadline && deadlineText && !/^(data stabilită|nespecificată|—)$/i.test(deadlineText)) {
    deadline.textContent = `Confirmare până pe data de ${deadlineText}`;
    deadline.hidden = false;
  }

  const dance = document.querySelector('[data-thank-dance]');
  if (dance) {
    dance.textContent = danceInviteText(config);
    dance.hidden = !config.features.gift;
  }
}

export function revealThankYou(config, response) {
  showThankYou(config, response);
  const panel = document.querySelector('[data-thank-you]');
  if (!panel) return;
  panel.setAttribute('tabindex', '-1');
  requestAnimationFrame(() => {
    panel.focus({ preventScroll: true });
    panel.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  });
}
