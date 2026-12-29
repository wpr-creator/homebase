// Loaded only when the local preview editor is requested.
(() => {
  'use strict';
  const SCHOOL_YEAR_START = '2026-08-04';
  const SCHOOL_YEAR_END = '2027-05-27';
  const CONTENT_STORAGE_KEY = 'homebase-site-content-v1';
  const defaultContent = {
    hbWorkOpen: false,
    hbWork: {
      title: 'HB WORK',
      intro: 'Homebase assignments and activities will appear here when this page opens.'
    },
    agendaOverrides: {}
  };
  let siteContent = structuredClone(defaultContent);
  let liveContentFingerprint = '';
  let renderedAgendaDate;

  // Calendar-specific changes and student-facing notices for the opening weeks.
  const calendar = {
    '2026-08-03': { kind: 'NO SCHOOL', summary: 'Teacher professional development day.', items: ['Students begin school tomorrow.'] },
    '2026-08-04': { kind: 'SPECIAL', label: 'First Day · Special Schedule', summary: 'First day of school with extended Homebase and all six periods on a minimum-day schedule.', items: ['Bring your charged Chromebook and school supplies.', 'Use Homebase to review the week and get organized.'] },
    '2026-08-05': { kind: 'SPECIAL', label: 'Six-Period Day', summary: 'Regular six-period schedule today.', items: ['Be ready to visit every class.'] },
    '2026-08-07': { kind: 'SPECIAL', label: 'Luau · Special Schedule', summary: 'Welcome Back Luau special schedule.', items: ['Listen for the adjusted bell schedule and Homebase directions.'] },
    '2026-08-10': { items: ['Initial ELPAC testing begins for participating students.'] },
    '2026-08-11': { items: ['Initial ELPAC testing continues.'] },
    '2026-08-12': { kind: 'B', items: ['Initial ELPAC testing continues.', 'MAP Reading testing is scheduled.'] },
    '2026-08-13': { items: ['Picture Day is today.', 'Initial ELPAC testing continues.'] },
    '2026-08-14': { items: ['Last day to request a class change.', 'Initial ELPAC testing continues.'] },
    '2026-08-17': { items: ['9th Grade Retreat Town Hall.', 'Initial ELPAC testing continues.'] },
    '2026-08-18': { items: ['Initial ELPAC testing continues.'] },
    '2026-08-19': { kind: 'A', items: ['MAP Math testing is scheduled.', 'High School Meeting today.'] },
    '2026-08-20': { items: ['Back to School Night is 5:00–6:30 p.m.', 'Initial ELPAC testing continues.'] },
    '2026-08-21': { items: ['9th Grade Retreat Town Hall.', 'Initial ELPAC testing continues.'] },
    '2026-08-24': { items: ['CCAP classes begin.'] },
    '2026-08-25': { items: ['Lockdown drill today. Follow staff directions.'] },
    '2026-08-26': { kind: 'B', items: ['Freshmen Retreat.', 'MAP Language testing is scheduled.'] },
    '2026-08-27': { items: ['Freshmen Retreat continues.'] },
    '2026-08-28': { items: ['Freshmen Retreat continues.'] },
    '2026-09-02': { kind: 'A', items: ['High School Meeting today.'] },
    '2026-09-04': { items: ['Senior Sunrise.', 'Coffee with the Principal at 8:45 a.m. in the Nest.'] },
    '2026-09-07': { kind: 'NO SCHOOL', summary: 'No school — Labor Day.', items: [] },
    '2026-09-09': { kind: 'A', label: 'Modified A Day', summary: 'Modified A Day after the Labor Day closure.', items: [] },
    '2026-09-15': { items: ['Club Rush today.'] },
    '2026-09-16': { kind: 'B', items: ['High School Meeting today.'] },
    '2026-09-18': { items: ['Period 1 ends today.', 'Fire drill today. Follow staff directions.'] },
    '2026-09-21': { items: ['PAL Conferences begin this week.'] },
    '2026-09-22': { items: ['PAL Conferences continue.', 'Period 1 grades are due at 7:00 a.m.'] },
    '2026-09-23': { kind: 'A', items: ['PAL Conferences continue.'] },
    '2026-09-24': { items: ['PAL Conferences continue.'] },
    '2026-09-25': { items: ['PAL Conferences continue.'] },
    '2026-09-28': { kind: 'NO SCHOOL', summary: 'No school — Fall Break.', items: [] },
    '2026-09-29': { kind: 'NO SCHOOL', summary: 'No school — Fall Break.', items: [] },
    '2026-09-30': { kind: 'NO SCHOOL', summary: 'No school — Fall Break.', items: [] },
    '2026-10-01': { kind: 'NO SCHOOL', summary: 'No school — Fall Break.', items: [] },
    '2026-10-02': { kind: 'NO SCHOOL', summary: 'No school — Fall Break.', items: [] },
    '2026-10-05': { kind: 'NO SCHOOL', summary: 'No school — Teacher professional development day.', items: [] },
    '2026-10-07': { kind: 'A', label: 'Modified A Day', summary: 'Modified A Day.', items: ['Air Band preparation day.'] },
    '2026-10-13': { kind: 'SPECIAL', label: 'Homebase Day · No Classes', summary: 'Air Band Homebase Day — no regular classes.', items: [] },
    '2026-10-14': { kind: 'B', items: ['Air Band activities continue.'] },
    '2026-11-11': { kind: 'NO SCHOOL', summary: 'No school — Veterans Day.', items: [] },
    '2026-11-18': { kind: 'B', items: ['Turkey Trot during afternoon Homebase.'] },
    '2026-11-23': { kind: 'NO SCHOOL', summary: 'No school — Thanksgiving Break.', items: [] },
    '2026-11-24': { kind: 'NO SCHOOL', summary: 'No school — Thanksgiving Break.', items: [] },
    '2026-11-25': { kind: 'NO SCHOOL', summary: 'No school — Thanksgiving Break.', items: [] },
    '2026-11-26': { kind: 'NO SCHOOL', summary: 'No school — Thanksgiving Break.', items: [] },
    '2026-11-27': { kind: 'NO SCHOOL', summary: 'No school — Thanksgiving Break.', items: [] },
    '2026-12-14': { kind: 'SPECIAL', label: 'Finals Schedule', summary: 'Finals week schedule.', items: [] },
    '2026-12-15': { kind: 'SPECIAL', label: 'Finals Schedule', summary: 'Finals week schedule.', items: [] },
    '2026-12-16': { kind: 'SPECIAL', label: 'Finals Schedule', summary: 'Finals and holiday celebration.', items: [] },
    '2026-12-17': { kind: 'SPECIAL', label: 'Finals Schedule', summary: 'Finals schedule.', items: [] },
    '2026-12-18': { kind: 'SPECIAL', label: 'Finals Schedule', summary: 'Finals schedule.', items: [] }
  };

  const wednesdayDays = {
    '2026-08-12':'B','2026-08-19':'A','2026-08-26':'B','2026-09-02':'A','2026-09-09':'A','2026-09-16':'B','2026-09-23':'A',
    '2026-10-07':'A','2026-10-14':'B','2026-10-21':'SPECIAL','2026-10-28':'A','2026-11-04':'B','2026-11-18':'B','2026-12-02':'B','2026-12-09':'A',
    '2027-01-06':'A','2027-01-13':'B','2027-01-20':'A','2027-01-27':'B','2027-02-03':'A','2027-02-10':'B','2027-02-17':'A',
    '2027-02-24':'B','2027-03-03':'A','2027-03-10':'B','2027-03-17':'A','2027-03-24':'B','2027-04-07':'A',
    '2027-04-14':'B','2027-04-21':'A','2027-04-28':'B','2027-05-05':'A','2027-05-12':'B','2027-05-19':'SPECIAL','2027-05-26':'SPECIAL'
  };

  const iso = date => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  function scheduleFor(date) {
    const key = iso(date);
    const publishedOverride = siteContent.agendaOverrides?.[key] || {};
    const override = { ...(calendar[key] || {}), ...publishedOverride };
    if (publishedOverride.kind === 'AUTO') delete override.kind;
    if (override.kind) return { ...override, key };
    const day = date.getDay();
    if (key < SCHOOL_YEAR_START || key > SCHOOL_YEAR_END) return { key, kind: 'NO SCHOOL', summary: 'School is not in session.', ...override };
    if (day === 0 || day === 6) return { key, kind: 'NO SCHOOL', summary: 'No school today.', ...override };
    if (day === 1 || day === 4) return { key, kind: 'A', summary: 'Today follows the A Day schedule.', ...override };
    if (day === 2 || day === 5) return { key, kind: 'B', summary: 'Today follows the B Day schedule.', ...override };
    const kind = wednesdayDays[key] || 'SPECIAL';
    return { key, kind, summary: kind === 'A' || kind === 'B' ? `Today follows the ${kind} Day schedule.` : 'Check the school’s posted Wednesday schedule.', ...override };
  }

  function labelFor(day) {
    if (day.label) return day.label;
    if (day.kind === 'A' || day.kind === 'B') return `${day.kind} Day`;
    return day.kind === 'NO SCHOOL' ? 'No School' : 'Special Schedule';
  }

  function addFormattedText(container, text) {
    container.replaceChildren();
    const value = String(text || '');
    const tokenPattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<]+)/gi;
    let cursor = 0;
    for (const match of value.matchAll(tokenPattern)) {
      const start = match.index;
      if (start > cursor) container.append(document.createTextNode(value.slice(cursor, start)));
      if (match[1]) {
        const strong = document.createElement('strong');
        strong.textContent = match[1];
        container.append(strong);
      } else {
        const rawUrl = match[3] || match[4];
        const url = match[3] || rawUrl.replace(/[.,!?;:)}\]]+$/, '');
        const link = document.createElement('a');
        link.href = url;
        link.textContent = match[2] || url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        container.append(link);
        const trailing = rawUrl.slice(url.length);
        if (trailing) container.append(document.createTextNode(trailing));
      }
      cursor = start + match[0].length;
    }
    if (cursor < value.length) container.append(document.createTextNode(value.slice(cursor)));
  }

  function renderAgenda(date = new Date()) {
    renderedAgendaDate = date;
    const day = scheduleFor(date);
    const editableAgenda = siteContent.agendaOverrides?.[day.key] || {};
    const weekday = date.toLocaleDateString('en-US', { weekday: 'long' });
    const displayDate = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    const time = document.getElementById('agenda-date');
    document.getElementById('agenda-weekday').textContent = weekday;
    time.textContent = displayDate;
    time.dateTime = day.key;
    const badge = document.getElementById('day-badge');
    badge.textContent = labelFor(day);
    badge.dataset.kind = day.kind;
    addFormattedText(document.getElementById('day-summary'), editableAgenda.summary);
    const list = document.getElementById('agenda-list');
    list.replaceChildren();
    (editableAgenda.items || []).forEach(text => {
      const item = document.createElement('li');
      addFormattedText(item, text);
      list.appendChild(item);
    });

    const upcoming = document.getElementById('upcoming-days');
    upcoming.replaceChildren();
    let cursor = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
    let count = 0;
    while (count < 5) {
      const next = scheduleFor(cursor);
      if (next.kind !== 'NO SCHOOL') {
        const card = document.createElement('article');
        card.className = 'upcoming-day';
        const cardDate = document.createElement('time');
        cardDate.dateTime = next.key;
        cardDate.textContent = cursor.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        const title = document.createElement('strong');
        title.textContent = labelFor(next);
        const note = document.createElement('p');
        note.textContent = (next.items && next.items[0]) || next.summary;
        card.append(cardDate, title, note);
        upcoming.appendChild(card);
        count += 1;
      }
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  function renderHBWork() {
    document.getElementById('hb-work-title').textContent = siteContent.hbWork?.title || 'HB WORK';
    document.getElementById('hb-work-intro').textContent = siteContent.hbWork?.intro || defaultContent.hbWork.intro;
  }

  function normalizeContent(input) {
    const source = input && typeof input === 'object' && !Array.isArray(input) ? input : {};
    return {
      hbWorkOpen: Boolean(source.hbWorkOpen),
      hbWork: {
        title: String(source.hbWork?.title || defaultContent.hbWork.title),
        intro: String(source.hbWork?.intro || defaultContent.hbWork.intro)
      },
      agendaOverrides: source.agendaOverrides && typeof source.agendaOverrides === 'object' && !Array.isArray(source.agendaOverrides) ? source.agendaOverrides : {}
    };
  }

  async function loadSiteContent() {
    try {
      const response = await fetch('site-content.json', { cache: 'no-store' });
      if (response.ok) siteContent = normalizeContent(await response.json());
    } catch (error) {
      console.warn('Live Homebase settings could not be loaded.', error);
    }
    liveContentFingerprint = JSON.stringify(siteContent);
    try {
      const preview = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (preview) {
        const savedPreview = JSON.parse(preview);
        if (savedPreview?.baseFingerprint === liveContentFingerprint && savedPreview.content) {
          siteContent = normalizeContent(savedPreview.content);
        } else {
          localStorage.removeItem(CONTENT_STORAGE_KEY);
        }
      }
    } catch (error) {
      localStorage.removeItem(CONTENT_STORAGE_KEY);
      console.warn('Saved Homebase preview was invalid and has been cleared.', error);
    }
    renderHBWork();
    renderAgenda(renderedAgendaDate);
  }

  function setAgendaFormEnabled() {
    const enabled = document.getElementById('admin-agenda-custom').checked;
    ['admin-agenda-kind', 'admin-agenda-label', 'admin-agenda-summary', 'admin-agenda-items'].forEach(id => { document.getElementById(id).disabled = !enabled; });
  }

  function loadAgendaForm(dateKey) {
    const custom = siteContent.agendaOverrides?.[dateKey];
    document.getElementById('admin-agenda-custom').checked = Boolean(custom);
    document.getElementById('admin-agenda-kind').value = custom?.kind || 'AUTO';
    document.getElementById('admin-agenda-label').value = custom?.label || '';
    document.getElementById('admin-agenda-summary').value = custom?.summary || '';
    document.getElementById('admin-agenda-items').value = Array.isArray(custom?.items) ? custom.items.join('\n') : '';
    setAgendaFormEnabled();
  }

  // Only the editor uses the saved agenda and work settings.
  let settingsReady;
  let openingAdmin = false;
  async function openAdmin() {
    if (openingAdmin) return;
    openingAdmin = true;
    try {
      settingsReady ??= loadSiteContent();
      await settingsReady;
      if (!openingAdmin) return;
    } finally {
      openingAdmin = false;
    }
    const dateKey = iso(renderedAgendaDate);
    document.getElementById('admin-agenda-date').value = dateKey;
    loadAgendaForm(dateKey);
    document.getElementById('admin-hb-open').checked = Boolean(siteContent.hbWorkOpen);
    document.getElementById('admin-hb-title').value = siteContent.hbWork?.title || defaultContent.hbWork.title;
    document.getElementById('admin-hb-intro').value = siteContent.hbWork?.intro || defaultContent.hbWork.intro;
    document.getElementById('admin-overlay').hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('admin-close').focus();
  }

  function closeAdmin() {
    document.getElementById('admin-overlay').hidden = true;
    document.body.style.overflow = '';
  }

  function buildAdminContent() {
    const next = normalizeContent(siteContent);
    const dateKey = document.getElementById('admin-agenda-date').value;
    next.agendaOverrides = { ...next.agendaOverrides };
    if (document.getElementById('admin-agenda-custom').checked && dateKey) {
      const item = {
        kind: document.getElementById('admin-agenda-kind').value,
        summary: document.getElementById('admin-agenda-summary').value.trim(),
        items: document.getElementById('admin-agenda-items').value.split('\n').map(value => value.trim()).filter(Boolean)
      };
      const label = document.getElementById('admin-agenda-label').value.trim();
      if (label) item.label = label;
      next.agendaOverrides[dateKey] = item;
    } else if (dateKey) {
      delete next.agendaOverrides[dateKey];
    }
    next.hbWorkOpen = document.getElementById('admin-hb-open').checked;
    next.hbWork = {
      title: document.getElementById('admin-hb-title').value.trim().toUpperCase() || 'HB WORK',
      intro: document.getElementById('admin-hb-intro').value.trim() || defaultContent.hbWork.intro
    };
    return next;
  }

  function applyAdminContent(nextContent) {
    siteContent = normalizeContent(nextContent);
    localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify({ baseFingerprint: liveContentFingerprint, content: siteContent }));
    renderHBWork();
    renderAgenda(renderedAgendaDate);
  }

  function saveAdminPreview() {
    applyAdminContent(buildAdminContent());
    document.getElementById('admin-status').textContent = 'PREVIEW SAVED IN THIS BROWSER.';
  }

  const previewDate = new URLSearchParams(location.search).get('date');
  renderedAgendaDate = /^\d{4}-\d{2}-\d{2}$/.test(previewDate || '') ? new Date(`${previewDate}T12:00:00`) : new Date();

  document.getElementById('admin-close').addEventListener('click', closeAdmin);
  document.getElementById('admin-agenda-date').addEventListener('change', event => loadAgendaForm(event.target.value));
  document.getElementById('admin-agenda-custom').addEventListener('change', setAgendaFormEnabled);
  document.getElementById('admin-save-preview').addEventListener('click', saveAdminPreview);
  document.getElementById('admin-reset').addEventListener('click', () => {
    localStorage.removeItem(CONTENT_STORAGE_KEY);
    location.reload();
  });
  document.getElementById('admin-overlay').addEventListener('click', event => { if (event.target.id === 'admin-overlay') closeAdmin(); });

  document.currentScript.editor = {
    open: openAdmin,
    close() {
      openingAdmin = false;
      if (!document.getElementById('admin-overlay').hidden) closeAdmin();
    }
  };
})();
