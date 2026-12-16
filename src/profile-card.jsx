/*
 * Interactive profile card for the home page hero.
 * Source file: compiled to /assets/profile-card.js by `npm run build:js`.
 * React is loaded as a global (see index.html).
 */
const { useEffect, useRef } = React;

const PHOTO = '/assets/kashif-portrait.webp';
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function ProfileCard({
  avatarUrl = PHOTO,
  miniAvatarUrl,
  name = 'Kashif Siddiqui',
  title = 'SEO Consultant',
  handle = 'kashifsiddiqui',
  status = 'Online',
  statusColor = '#36c783',
  contactText = 'Contact',
  showUserInfo = true,
  onContactClick,
  theme = 'auto',
  radius = 16,
  holo = 0,
  glare = 0.5,
  enableTilt = true,
  tiltStrength = 12,
  parallax = 8,
  enableMobileTilt = false,
  intro = true,
  className = '',
}) {
  const cardRef = useRef(null);
  const target = useRef({ x: 0, y: 0, active: 0 });
  const current = useRef({ x: 0, y: 0, active: 0 });
  const last = useRef(0);
  const orientationRef = useRef(null);
  const image = avatarUrl || PHOTO;
  const mini = miniAvatarUrl || image;

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    // Reduced motion: leave the card as a calm, static image (CSS also disables the tilt).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const introStart = performance.now();
    let raf = 0;
    let running = false;
    let visible = true;

    const tick = (now) => {
      const dt = Math.min((now - last.current || 16) / 1000, 0.04);
      last.current = now;
      const c = current.current;
      const t = target.current;
      const k = 175;
      const d = 24;
      c.xVel = (c.xVel || 0) + (t.x - c.x) * k * dt;
      c.yVel = (c.yVel || 0) + (t.y - c.y) * k * dt;
      c.aVel = (c.aVel || 0) + (t.active - c.active) * k * dt;
      c.xVel *= Math.exp(-d * dt);
      c.yVel *= Math.exp(-d * dt);
      c.aVel *= Math.exp(-d * dt);
      c.x += c.xVel * dt;
      c.y += c.yVel * dt;
      c.active += c.aVel * dt;

      let lx = (c.x + 1) * 50;
      let ly = (c.y + 1) * 50;
      let active = clamp(c.active, 0, 1);
      if (intro) {
        const p = Math.min(1, (now - introStart) / 1250);
        if (p < 1) {
          const e = p * p * (3 - 2 * p);
          lx = -30 + 155 * e;
          ly = 34 + 34 * e;
          active = Math.max(active, 0.66 * (1 - p));
        }
      }

      const nx = c.x;
      const ny = c.y;
      el.style.setProperty('--pc-rotate-x', `${enableTilt ? -ny * tiltStrength : 0}deg`);
      el.style.setProperty('--pc-rotate-y', `${enableTilt ? nx * tiltStrength : 0}deg`);
      el.style.setProperty('--pc-shift-x', `${-nx * parallax}px`);
      el.style.setProperty('--pc-shift-y', `${-ny * parallax}px`);
      el.style.setProperty('--pc-active', String(active));
      el.style.setProperty('--pc-light-x', `${lx}%`);
      el.style.setProperty('--pc-light-y', `${ly}%`);
      el.style.setProperty('--pc-holo', String(holo));
      el.style.setProperty('--pc-glare', String(glare));

      // Only keep drawing frames while the card is on screen and the tab is in front.
      if (visible && !document.hidden) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const start = () => {
      if (running) return;
      running = true;
      last.current = 0;
      raf = requestAnimationFrame(tick);
    };

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          if (visible) start();
        })
      : null;
    if (observer) observer.observe(el);

    const onVisibility = () => {
      if (!document.hidden && visible) start();
    };
    document.addEventListener('visibilitychange', onVisibility);
    start();

    return () => {
      cancelAnimationFrame(raf);
      if (observer) observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [enableTilt, tiltStrength, parallax, holo, glare, intro]);

  const aim = (e) => {
    const el = cardRef.current;
    const r = el.getBoundingClientRect();
    const nx = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    const ny = clamp(((e.clientY - r.top) / r.height) * 2 - 1, -1, 1);
    target.current = { ...target.current, x: nx, y: ny, active: 1 };
    el.style.setProperty('--pc-mask-x', `${e.clientX - r.left + nx * parallax}px`);
    el.style.setProperty('--pc-mask-y', `${e.clientY - r.top + ny * parallax}px`);
    el.style.setProperty('--pc-light-x', `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty('--pc-light-y', `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const settle = () => {
    target.current = { ...target.current, x: 0, y: 0, active: 0 };
  };

  const requestOrientation = async () => {
    if (!enableMobileTilt || orientationRef.current) return;
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const result = await DeviceOrientationEvent.requestPermission();
        if (result !== 'granted') return;
      }
      const onTilt = (e) => {
        if (e.beta == null || e.gamma == null) return;
        target.current = {
          ...target.current,
          x: clamp(e.gamma / 35, -1, 1),
          y: clamp(e.beta / 45, -1, 1),
          active: 1,
        };
      };
      window.addEventListener('deviceorientation', onTilt);
      orientationRef.current = onTilt;
    } catch (err) {
      // Permission refused or unsupported: the card simply stays still.
    }
  };

  const contact = (e) => {
    if (onContactClick) {
      onContactClick(e);
      return;
    }
    window.location.href = '/contact/';
  };

  return (
    <article
      ref={cardRef}
      className={`profile-card ${className}`.trim()}
      data-theme={theme}
      aria-label={`${name}, ${title}`}
      style={{ '--pc-radius': `${radius}px`, '--pc-status-color': statusColor }}
      onPointerMove={aim}
      onPointerEnter={aim}
      onPointerLeave={settle}
      onPointerDown={(e) => {
        aim(e);
        requestOrientation();
      }}
      onPointerUp={(e) => {
        if (e.pointerType === 'touch') settle();
      }}
    >
      <div className="pc-media">
        <img className="pc-photo" src={image} alt={`${name}, ${title}`} width="680" height="923" draggable="false" decoding="async" fetchpriority="high" />
        <img className="pc-color-photo" src={image} alt="" aria-hidden="true" width="680" height="923" draggable="false" decoding="async" />
        <div className="pc-scrim"></div>
        {showUserInfo && (
          <div className="pc-user">
            <p className="pc-name">{name}</p>
            <p className="pc-title">{title}</p>
          </div>
        )}
      </div>
      <div className="pc-footer">
        <img className="pc-mini" src={mini} alt="" aria-hidden="true" width="32" height="32" decoding="async" />
        <span className="pc-handle">@{handle.replace(/^@/, '')}</span>
        <span className="pc-status"><i className="pc-dot" aria-hidden="true"></i>{status}</span>
        <button className="pc-contact" type="button" onClick={contact}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
          {contactText}
        </button>
      </div>
      <div className="pc-foil" aria-hidden="true"></div>
      <div className="pc-glare" aria-hidden="true"></div>
      <div className="pc-edge" aria-hidden="true"></div>
    </article>
  );
}

const mount = document.getElementById('profile-card-root');
if (mount) {
  ReactDOM.createRoot(mount).render(
    <ProfileCard name="Kashif Siddiqui" title="SEO Consultant" handle="kashifsiddiqui" />
  );
}
