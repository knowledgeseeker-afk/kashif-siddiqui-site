const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menuButton && navigation) {
  const menuLabel = menuButton.querySelector('.sr-only');
  const setMenu = (open, returnFocus = false) => {
    menuButton.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
    if (menuLabel) menuLabel.textContent = open ? 'Close menu' : 'Open menu';
    if (!open && returnFocus) menuButton.focus();
  };

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  // Escape closes the menu and puts focus back on the button; so does tapping outside it.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) setMenu(false, true);
  });
  document.addEventListener('click', (event) => {
    if (navigation.classList.contains('is-open') && !event.target.closest('.header-inner')) setMenu(false);
  });
  // If the window grows to desktop width while the menu is open, reset it.
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  const formStatus = document.querySelector('#form-status');
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.innerHTML || '';

  // Let visitors type "example.com": add https:// for them as soon as they leave the field,
  // because the browser checks the field before any submit code can run.
  const websiteField = contactForm.querySelector('input[name="website"]');
  if (websiteField) {
    websiteField.addEventListener('change', () => {
      const value = websiteField.value.trim();
      if (value && !/^https?:\/\//i.test(value)) websiteField.value = `https://${value}`;
    });
  }

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (formStatus) {
      formStatus.hidden = false;
      formStatus.textContent = 'Sending your message…';
      formStatus.dataset.state = 'sending';
    }
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = 'Sending…';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/contact.kashifsiddiqui@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(Object.fromEntries(new FormData(contactForm).entries())),
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('The form service returned an unexpected response. Please try again or use email or WhatsApp instead.');
      }
      const providerRejected = result?.success === false || result?.success === 'false';
      const activationPending = /needs activation|activation required/i.test(result?.message || '');

      if (!response.ok || providerRejected || activationPending) {
        const detail = activationPending
          ? ' FormSubmit needs one-time email activation before it can deliver messages. Kashif must activate the form from the email sent to the inbox.'
          : typeof result?.message === 'string' ? ` ${result.message.slice(0, 240)}` : '';
        throw new Error(`Your message could not be sent.${detail} Please try again or use email or WhatsApp instead.`);
      }

      if (formStatus) {
        formStatus.textContent = 'Thanks, your message has been sent. Kashif will get back to you soon.';
        formStatus.dataset.state = 'success';
      }
      contactForm.reset();
    } catch (error) {
      if (formStatus) {
        formStatus.textContent = error instanceof TypeError
          ? 'We could not reach the form service. Please try again or use email or WhatsApp instead.'
          : error.message || 'Your message could not be sent. Please try again or use email or WhatsApp instead.';
        formStatus.dataset.state = 'error';
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = submitLabel;
      }
    }
  });
}

const revealTargets = document.querySelectorAll(
  '.hero-copy, .page-hero > *, .section-heading, .service-card, .feature-case > *, .about-teaser > *, .cta-inner, .split-label, .split-content, .principles-grid article, .case-list-card, .process-steps article, .service-row, .contact-details, .contact-form, .detail-metric-row > div'
);
if (revealTargets.length) {
  document.documentElement.classList.add('js-ready');
  const groups = ['.service-card', '.process-steps article', '.principles-grid article', '.detail-metric-row > div'];
  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index * 75, 300)}ms`);
    });
  });

  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const element = entry.target;
          element.classList.add('is-visible');
          // Once the reveal has played, hand the element back to its normal hover styles.
          element.addEventListener('transitionend', function done(event) {
            if (event.target !== element || event.propertyName !== 'opacity') return;
            element.removeEventListener('transitionend', done);
            element.removeAttribute('data-reveal');
            element.classList.remove('is-visible');
            element.style.removeProperty('--reveal-delay');
          });
          activeObserver.unobserve(element);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((element) => {
      element.setAttribute('data-reveal', '');
      observer.observe(element);
    });
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }
}


const metricNumberSelector = '.proof-stat strong:not([data-splitflap-number]), .case-metrics strong, .case-list-stats strong, .detail-metric-row strong, .audit-facts strong, .results-table tbody td';
const metricNumbers = Array.from(document.querySelectorAll(metricNumberSelector)).filter((element) => /\d/.test(element.textContent));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (metricNumbers.length && !reducedMotion && 'IntersectionObserver' in window) {
  const flapObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      if (element.dataset.flapReady) {
        observer.unobserve(element);
        return;
      }
      element.dataset.flapReady = 'true';
      const value = element.textContent.trim();
      const accessible = document.createElement('span');
      accessible.className = 'sr-only';
      accessible.textContent = value;
      const display = document.createElement('span');
      display.className = 'number-flap-display';
      display.setAttribute('aria-hidden', 'true');
      Array.from(value).forEach((character, index) => {
        if (!/\d/.test(character)) {
          display.append(document.createTextNode(character));
          return;
        }
        const tile = document.createElement('span');
        tile.className = 'number-flap-digit';
        tile.textContent = '0';
        display.append(tile);
        const target = character;
        const flips = 6;
        for (let turn = 0; turn <= flips; turn += 1) {
          const delay = index * 55 + turn * 105;
          window.setTimeout(() => {
            tile.textContent = turn === flips ? target : String(Math.floor(Math.random() * 10));
            tile.classList.remove('is-flipping');
            void tile.offsetWidth;
            tile.classList.add('is-flipping');
            if (turn === flips) window.setTimeout(() => tile.classList.remove('is-flipping'), 140);
          }, delay);
        }
      });
      element.replaceChildren(accessible, display);
      observer.unobserve(element);
    });
  }, { threshold: 0.45 });
  metricNumbers.forEach((element) => flapObserver.observe(element));
}

const blurHeadline = document.querySelector('[data-blur-text]');
if (blurHeadline && !reducedMotion && 'IntersectionObserver' in window) {
  const textNodes = [];
  const walker = document.createTreeWalker(blurHeadline, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  let wordIndex = 0;
  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    (textNode.textContent.match(/\s+|[^\s]+/g) || []).forEach((piece) => {
      if (/^\s+$/.test(piece)) {
        fragment.append(document.createTextNode(piece));
        return;
      }
      const word = document.createElement('span');
      word.className = 'blur-text-word';
      word.style.setProperty('--blur-delay', `${wordIndex * 70}ms`);
      word.textContent = piece;
      fragment.append(word);
      wordIndex += 1;
    });
    textNode.replaceWith(fragment);
  });
  blurHeadline.classList.add('blur-text-target');
  const blurObserver = new IntersectionObserver((entries, observer) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    blurHeadline.classList.add('blur-text-started');
    requestAnimationFrame(() => blurHeadline.classList.add('blur-text-in'));
    observer.disconnect();
  }, { threshold: 0.1 });
  blurObserver.observe(blurHeadline);
}
