const caseResults = {
  'dutch-catering': {
    comparison: 'Previous 3-month period vs comparison period',
    note: 'Click and impression percentages are reported lifts; absolute totals were not supplied. The remaining cards show audit findings, not before-and-after changes.',
    highlight: 1,
    highlightLabel: 'Largest reported lift · +151%',
    metrics: [
      {
        label: 'Organic clicks',
        before: 0,
        after: 144,
        beforeText: '0%',
        afterText: '+144%',
        value: '+144%',
        unit: 'reported increase',
        change: '+144% reported',
        from: 'baseline',
        multiplier: 'period lift',
        beforeLabel: 'No-change baseline',
        afterLabel: 'Reported lift',
        source: 'Case study comparison',
      },
      {
        label: 'Search impressions',
        before: 0,
        after: 151,
        beforeText: '0%',
        afterText: '+151%',
        value: '+151%',
        unit: 'reported increase',
        change: '+151% reported',
        from: 'baseline',
        multiplier: 'period lift',
        beforeLabel: 'No-change baseline',
        afterLabel: 'Reported lift',
        source: 'Case study comparison',
      },
      {
        label: 'Average search position',
        before: 25.4,
        after: 19.4,
        beforeText: '25.4',
        afterText: '19.4',
        value: '19.4',
        unit: 'average position',
        change: '6.0 places better',
        from: '25.4',
        multiplier: 'improved',
        beforeLabel: 'Previous period',
        afterLabel: 'Comparison period',
        source: 'Case study comparison',
      },
      {
        label: 'Pages in optimization work',
        single: true,
        after: 271,
        afterText: '271',
        afterLabel: 'Project notes',
        value: '271',
        unit: 'pages cited in project notes',
        change: 'Audit finding',
        from: 'audit record',
        source: 'Initial site review',
      },
      {
        label: 'Missing image alt texts',
        single: true,
        after: 183,
        afterText: '183',
        afterLabel: 'Audit finding',
        value: '183',
        unit: 'cited in the audit',
        change: 'Audit finding',
        from: 'audit record',
        source: 'Initial site review',
      },
      {
        label: 'Nofollow links',
        single: true,
        after: 49,
        afterText: '49',
        afterLabel: 'Audit finding',
        value: '49',
        unit: 'cited in the audit',
        change: 'Audit finding',
        from: 'audit record',
        source: 'Initial site review',
      },
    ],
  },
  'full-seo-netherlands': {
    comparison: 'Before project vs after 6 months',
    note: 'Charts compare reported endpoints only; monthly values between them were not supplied.',
    highlight: 2,
    metrics: [
      { label: 'Organic visits', before: 450, after: 3800, beforeText: '450', afterText: '3,800', value: '3,800', unit: 'visits per month', change: '+744%', from: '450 / month', multiplier: '8.4x', source: 'Reported results' },
      { label: 'Organic orders', before: 4, after: 38, beforeText: '4', afterText: '38', value: '38', unit: 'orders per month', change: '+34 / month', from: '4 / month', multiplier: '9.5x', source: 'Reported results' },
      { label: 'Ranking keywords', before: 12, after: 310, beforeText: '12', afterText: '310', value: '310', unit: 'ranking keywords', change: '+298 keywords', from: '12', multiplier: '25.8x', source: 'Reported results' },
      { label: 'Top-10 keywords', before: 0, after: 46, beforeText: '0', afterText: '46', value: '46', unit: 'top-10 keywords', change: '+46 keywords', from: '0', multiplier: 'new', source: 'Reported results' },
      { label: 'Mobile PageSpeed', before: 38, after: 88, beforeText: '38', afterText: '88', value: '88', unit: 'PageSpeed score', change: '+50 points', from: '38', multiplier: '2.3x', source: 'Reported results' },
      { label: 'Conversion rate', before: 0.8, after: 1.9, beforeText: '0.8%', afterText: '1.9%', value: '1.9%', unit: 'conversion rate', change: '+1.1 points', from: '0.8%', multiplier: '2.4x', source: 'Reported results' },
    ],
  },
  'local-seo-canada': {
    comparison: 'Before project vs after 4 months',
    note: 'Charts compare reported endpoints only; monthly values between them were not supplied.',
    highlight: 3,
    metrics: [
      { label: 'New patients', before: 8, after: 35, beforeText: '8', afterText: '35', value: '35', unit: 'patients per month', change: '+27 / month', from: '8 / month', multiplier: '4.4x', source: 'Reported results' },
      { label: 'Google Business Profile views', before: 600, after: 3400, beforeText: '600', afterText: '3,400', value: '3,400', unit: 'views per month', change: '+2,800 / month', from: '600 / month', multiplier: '5.7x', source: 'Reported results' },
      { label: 'Phone calls', before: 12, after: 65, beforeText: '12', afterText: '65', value: '65', unit: 'calls per month', change: '+53 / month', from: '12 / month', multiplier: '5.4x', source: 'Reported results' },
      { label: 'Google reviews', before: 8, after: 74, beforeText: '8', afterText: '74', value: '74', unit: 'reviews', change: '+66 reviews', from: '8', multiplier: '9.3x', source: 'Reported results' },
      { label: 'Average rating', before: 3.9, after: 4.7, beforeText: '3.9', afterText: '4.7', value: '4.7', unit: 'out of 5 stars', change: '+0.8 stars', from: '3.9', multiplier: '1.2x', source: 'Reported results' },
      { label: 'Direction requests', before: 20, after: 140, beforeText: '20', afterText: '140', value: '140', unit: 'requests per month', change: '+120 / month', from: '20 / month', multiplier: '7x', source: 'Reported results' },
    ],
  },
  'off-page-seo-geo-belgium': {
    comparison: 'Before project vs after 5 months',
    note: 'Charts compare reported endpoints only; monthly values between them were not supplied.',
    highlight: 0,
    metrics: [
      { label: 'AI answer mentions', before: 1, after: 11, beforeText: '1 / 30', afterText: '11 / 30', value: '11 / 30', unit: 'tracked prompts', change: '+10 prompts', from: '1 / 30', multiplier: '11x', source: 'Reported results' },
      { label: 'Domain Rating', before: 8, after: 31, beforeText: '8', afterText: '31', value: '31', unit: 'Domain Rating', change: '+23 points', from: '8', multiplier: '3.9x', source: 'Reported results' },
      { label: 'Referring domains', before: 14, after: 96, beforeText: '14', afterText: '96', value: '96', unit: 'referring domains', change: '+82 domains', from: '14', multiplier: '6.9x', source: 'Reported results' },
      { label: 'Google AI Overview appearances', before: 0, after: 7, beforeText: '0', afterText: '7', value: '7', unit: 'queries', change: '+7 queries', from: '0', multiplier: 'new', source: 'Reported results' },
      { label: 'Branded searches', before: 90, after: 420, beforeText: '90', afterText: '420', value: '420', unit: 'searches per month', change: '+330 / month', from: '90 / month', multiplier: '4.7x', source: 'Reported results' },
      { label: 'Inbound leads', before: 6, after: 24, beforeText: '6', afterText: '24', value: '24', unit: 'leads per month', change: '+18 / month', from: '6 / month', multiplier: '4x', source: 'Reported results' },
    ],
  },
};

const svgNamespace = 'http://www.w3.org/2000/svg';
const iconShapes = [
  [['path', 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z'], ['path', 'M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z']],
  [['circle', 'cx=11 cy=11 r=6'], ['path', 'M20 20l-4.2-4.2'], ['path', 'M9 11h4M11 9v4']],
  [['path', 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1'], ['path', 'M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1']],
  [['path', 'M4 6h16M4 12h8M4 18h5'], ['circle', 'cx=17 cy=16 r=3'], ['path', 'M19.2 18.2L21 20']],
  [['path', 'M7 17L17 7M9 7h8v8']],
  [['circle', 'cx=9 cy=8 r=3.5'], ['path', 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6'], ['path', 'M18 8v6M15 11h6']],
];

const createSvgElement = (name, attributes) => {
  const element = document.createElementNS(svgNamespace, name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, String(value)));
  return element;
};

const appendText = (parent, tag, className, text) => {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
};

const animateMetricNumber = (element, value) => {
  const numericMatch = value.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);
  if (!numericMatch || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const [, prefix, rawNumber, suffix] = numericMatch;
  const target = Number(rawNumber.replace(/,/g, ''));
  const decimals = (rawNumber.split('.')[1] || '').length;
  const format = (number) => {
    const parts = number.toFixed(decimals).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return `${prefix}${parts.join('.')}${suffix}`;
  };
  let startTime;
  const tick = (time) => {
    if (startTime === undefined) startTime = time;
    const progress = Math.min((time - startTime) / 1200, 1);
    element.textContent = format(target * (1 - Math.pow(1 - progress, 3)));
    if (progress < 1) window.requestAnimationFrame(tick);
  };
  element.textContent = format(0);
  window.requestAnimationFrame(tick);
};

const createIcon = (index) => {
  const icon = createSvgElement('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' });
  iconShapes[index % iconShapes.length].forEach(([type, shape]) => {
    if (type === 'circle') {
      const attributes = Object.fromEntries(shape.split(' ').map((part) => part.split('=')));
      icon.append(createSvgElement(type, attributes));
    } else {
      icon.append(createSvgElement(type, { d: shape, pathLength: 1 }));
    }
  });
  return icon;
};

const createChart = (metric, index) => {
  const svg = createSvgElement('svg', {
    class: 'spark',
    viewBox: '0 0 320 88',
    role: 'img',
    'aria-label': metric.single
      ? `${metric.label}: ${metric.afterText}, as cited in the audit.`
      : `${metric.label}: ${metric.beforeText} before and ${metric.afterText} after.`,
    focusable: 'false',
  });
  const defs = createSvgElement('defs', {});
  const lineGradient = createSvgElement('linearGradient', {
    id: `case-result-line-${index}`,
    x1: '0',
    y1: '0',
    x2: '1',
    y2: '0',
  });
  lineGradient.append(
    createSvgElement('stop', { offset: '0', 'stop-color': 'var(--result-accent)' }),
    createSvgElement('stop', { offset: '1', 'stop-color': 'var(--result-gold)' }),
  );
  const areaGradient = createSvgElement('linearGradient', {
    id: `case-result-area-${index}`,
    x1: '0',
    y1: '0',
    x2: '0',
    y2: '1',
  });
  areaGradient.append(
    createSvgElement('stop', { offset: '0', 'stop-color': 'var(--result-accent)', 'stop-opacity': '.28' }),
    createSvgElement('stop', { offset: '1', 'stop-color': 'var(--result-accent)', 'stop-opacity': '0' }),
  );
  defs.append(lineGradient, areaGradient);
  svg.append(defs);
  [22, 44, 66].forEach((y) => svg.append(createSvgElement('line', { class: 'gl', x1: 0, y1: y, x2: 320, y2: y })));

  if (metric.single) {
    svg.append(createSvgElement('line', { class: 'base', x1: 12, y1: 44, x2: 308, y2: 44 }));
    return svg;
  }

  const low = Math.min(metric.before, metric.after);
  const span = Math.max(Math.abs(metric.after - metric.before), 1);
  const beforeY = 78 - ((metric.before - low) / span) * 70;
  const afterY = 78 - ((metric.after - low) / span) * 70;
  const linePath = `M12 ${beforeY} C62.32 ${beforeY} 257.68 ${afterY} 308 ${afterY}`;
  svg.append(createSvgElement('line', { class: 'base', x1: 12, y1: beforeY, x2: 308, y2: beforeY }));
  svg.append(createSvgElement('path', {
    class: 'area',
    d: `${linePath} L308 88 L12 88 Z`,
    fill: `url(#case-result-area-${index})`,
  }));
  svg.append(createSvgElement('path', {
    class: 'ln',
    d: linePath,
    stroke: `url(#case-result-line-${index})`,
    pathLength: 1,
  }));
  return svg;
};

const createMetricCard = (metric, index, results) => {
  const card = document.createElement('article');
  card.className = `card${index === results.highlight ? ' star' : ''}`;
  card.tabIndex = 0;
  card.dataset.resultIndex = String(index);
  card.style.setProperty('--d', `${index * 90}ms`);
  card.style.setProperty('--result-index', String(index));

  const header = document.createElement('div');
  header.className = 'hd';
  const headerMark = document.createElement('div');
  headerMark.className = 'case-result-header-mark';
  appendText(headerMark, 'span', 'gold', '');
  if (index === results.highlight) appendText(headerMark, 'span', 'rb', results.highlightLabel || `Biggest gain · ${metric.multiplier}`);
  const icon = document.createElement('div');
  icon.className = 'ic';
  icon.append(createIcon(index));
  header.append(headerMark, icon);
  card.append(header);

  const label = appendText(card, 'h3', 'lab', metric.label);
  label.id = `case-result-label-${index}`;
  card.setAttribute('aria-labelledby', label.id);

  const number = document.createElement('div');
  number.className = 'num';
  appendText(number, 'span', 'nn', metric.value);
  appendText(number, 'span', 'unit', metric.unit);
  card.append(number);

  const row = document.createElement('div');
  row.className = 'row';
  const pill = document.createElement('span');
  pill.className = `pill${metric.single ? ' pill-neutral' : ''}`;
  if (!metric.single) {
    const arrow = createSvgElement('svg', { viewBox: '0 0 10 10', 'aria-hidden': 'true', focusable: 'false' });
    arrow.append(createSvgElement('path', { d: 'M5 9V1M1.5 4.5L5 1l3.5 3.5' }));
    const arrowWrap = document.createElement('span');
    arrowWrap.className = 'ar';
    arrowWrap.append(arrow);
    pill.append(arrowWrap);
  }
  appendText(pill, 'span', '', metric.change);
  row.append(pill);
  appendText(row, 'span', 'from', metric.from);
  if (metric.multiplier) appendText(row, 'span', 'mx', metric.multiplier);
  card.append(row);

  const figure = document.createElement('figure');
  figure.className = 'chart';
  figure.tabIndex = 0;
  figure.setAttribute('role', 'group');
  figure.setAttribute('aria-label', `${metric.label} chart. Use the left and right arrow keys to inspect the values.`);
  const points = metric.single
    ? [{ label: metric.afterLabel || 'Audit finding', value: metric.afterText }]
    : [
      { label: metric.beforeLabel || 'Before', value: metric.beforeText },
      { label: metric.afterLabel || 'After', value: metric.afterText },
    ];
  figure.append(createChart(metric, index));

  const tooltip = document.createElement('span');
  tooltip.className = 'tip';
  tooltip.setAttribute('aria-hidden', 'true');
  figure.append(tooltip);

  const guide = document.createElement('i');
  guide.className = 'gd';
  const dot = document.createElement('i');
  dot.className = 'dot';
  figure.append(guide, dot);

  const monthLabels = document.createElement('div');
  monthLabels.className = 'mo';
  points.forEach((point) => {
    const labelItem = document.createElement('span');
    labelItem.textContent = point.label;
    monthLabels.append(labelItem);
  });
  card.append(figure, monthLabels);

  const showPoint = (index) => {
    const point = points[index];
    const position = points.length === 1 ? 50 : index === 0 ? 3.75 : 96.25;
    const low = Math.min(metric.before || 0, metric.after);
    const span = Math.max(Math.abs(metric.after - (metric.before || 0)), 1);
    const value = metric.single ? metric.after : index === 0 ? metric.before : metric.after;
    const y = metric.single ? 44 : 78 - ((value - low) / span) * 70;
    dot.style.left = `${position}%`;
    dot.style.top = `${y}px`;
    guide.style.left = `${position}%`;
    tooltip.style.left = `${Math.max(14, Math.min(86, position))}%`;
    tooltip.textContent = `${point.label} · ${point.value}`;
    figure.classList.add('on');
  };
  const initialPosition = points.length === 1 ? 50 : 96.25;
  const initialValue = metric.after;
  const initialLow = Math.min(metric.before || 0, metric.after);
  const initialSpan = Math.max(Math.abs(metric.after - (metric.before || 0)), 1);
  const initialY = metric.single ? 44 : 78 - ((initialValue - initialLow) / initialSpan) * 70;
  dot.style.left = `${initialPosition}%`;
  dot.style.top = `${initialY}px`;
  guide.style.left = `${initialPosition}%`;
  monthLabels.lastElementChild.classList.add('on');
  const hideTooltip = () => figure.classList.remove('on');
  figure.addEventListener('pointermove', (event) => {
    const bounds = figure.getBoundingClientRect();
    const endpoint = points.length === 1 || event.clientX < bounds.left + bounds.width / 2 ? 0 : 1;
    showPoint(endpoint);
  });
  figure.addEventListener('pointerleave', hideTooltip);
  figure.addEventListener('focus', () => showPoint(points.length - 1));
  figure.addEventListener('blur', hideTooltip);
  figure.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      showPoint(0);
      event.preventDefault();
    } else if (event.key === 'ArrowRight') {
      showPoint(points.length - 1);
      event.preventDefault();
    }
  });

  const source = appendText(card, 'div', 'src', `Source: ${metric.source}`);
  source.setAttribute('aria-label', `Source: ${metric.source}`);

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType === 'touch') return;
      const bounds = card.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      card.style.setProperty('--ry', `${(((x / bounds.width) - 0.5) * 5).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-((y / bounds.height) - 0.5) * 5).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  }

  return card;
};

const main = document.querySelector('main[data-case-results]');
if (main) {
  const caseId = main.dataset.caseResults;
  const results = caseResults[caseId];
  if (!results) throw new Error(`No results are configured for case study "${caseId}".`);

  const section = document.createElement('section');
  section.className = 'case-results';
  section.setAttribute('aria-labelledby', 'case-results-title');

  const ambient = document.createElement('div');
  ambient.className = 'amb';
  ambient.setAttribute('aria-hidden', 'true');
  ambient.append(document.createElement('i'), document.createElement('i'));
  section.append(ambient);

  const inner = document.createElement('div');
  inner.className = 'section-wrap wrap';
  const heading = document.createElement('div');
  heading.className = 'case-results-heading top';
  const headingCopy = document.createElement('div');
  const kicker = document.createElement('div');
  kicker.className = 'eb case-results-kicker';
  const liveDot = document.createElement('i');
  liveDot.setAttribute('aria-hidden', 'true');
  kicker.append(liveDot, document.createTextNode('Case study results'));
  headingCopy.append(kicker);
  const title = document.createElement('h2');
  title.className = 'case-results-title';
  title.append(document.createTextNode('Visibility results, '));
  const titleAccent = document.createElement('em');
  titleAccent.textContent = 'at a glance';
  title.append(titleAccent);
  title.id = 'case-results-title';
  headingCopy.append(title);
  appendText(headingCopy, 'p', 'sub', results.comparison);
  const themeToggle = document.createElement('div');
  themeToggle.className = 'tog';
  themeToggle.setAttribute('role', 'group');
  themeToggle.setAttribute('aria-label', 'Theme');
  const lightButton = document.createElement('button');
  lightButton.type = 'button';
  lightButton.textContent = 'Light';
  const darkButton = document.createElement('button');
  darkButton.type = 'button';
  darkButton.textContent = 'Dark';
  themeToggle.append(lightButton, darkButton);
  heading.append(headingCopy, themeToggle);
  inner.append(heading);

  const ticker = document.createElement('div');
  ticker.className = 'mq';
  ticker.setAttribute('aria-label', 'AI engines tracked');
  const tickerTrack = document.createElement('div');
  tickerTrack.setAttribute('aria-hidden', 'true');
  const engines = ['ChatGPT', 'Perplexity', 'Gemini', 'Google AI Overviews', 'Copilot', 'Claude', 'Bing', 'Google Search'];
  for (let repeat = 0; repeat < 2; repeat += 1) {
    engines.forEach((engine) => appendText(tickerTrack, 'span', '', engine));
  }
  ticker.append(tickerTrack);
  inner.append(ticker);

  const grid = document.createElement('div');
  grid.className = 'case-results-grid grid';
  grid.setAttribute('aria-label', 'Case study result cards');
  results.metrics.forEach((metric, index) => grid.append(createMetricCard(metric, index, results)));
  inner.append(grid);
  appendText(inner, 'p', 'note case-results-note', results.note);
  section.append(inner);

  const hero = main.querySelector('.case-detail-hero');
  if (!hero) throw new Error(`Case study "${caseId}" is missing its results insertion point.`);
  hero.after(section);
  const setTheme = (theme) => {
    section.dataset.theme = theme;
    lightButton.setAttribute('aria-pressed', String(theme === 'light'));
    darkButton.setAttribute('aria-pressed', String(theme === 'dark'));
  };
  lightButton.addEventListener('click', () => setTheme('light'));
  darkButton.addEventListener('click', () => setTheme('dark'));
  setTheme(window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

  const cards = section.querySelectorAll('.card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          const index = Number(entry.target.dataset.resultIndex);
          animateMetricNumber(entry.target.querySelector('.nn'), results.metrics[index].value);
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    cards.forEach((card) => observer.observe(card));
  } else {
    cards.forEach((card) => {
      card.classList.add('in');
      const index = Number(card.dataset.resultIndex);
      animateMetricNumber(card.querySelector('.nn'), results.metrics[index].value);
    });
  }
}
