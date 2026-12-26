// --- LAYOUT CONDIVISO (HEADER, DRAWER SINISTRO, NAV MOBILE, TEMA, TOAST) ---

const NAV_ITEMS = [
  { id: 'itinerario', href: 'index.html', icon: '🗓️', label: 'Itinerario', drawerLabel: 'Itinerario & Checklist' },
  { id: 'mappa', href: 'mappa.html', icon: '🗺️', label: 'Mappa', drawerLabel: 'Mappa Interattiva' },
  { id: 'luoghi', href: 'luoghi.html', icon: '🏛️', label: 'Luoghi', drawerLabel: 'Tutti i Luoghi' },
  { id: 'chicche', href: 'chicche.html', icon: '✨', label: 'Chicche', drawerLabel: 'Chicche & Food' },
  { id: 'gemini', href: 'gemini.html', icon: '🤖', label: 'Gemini', drawerLabel: 'Prompt per Gemini' }
];

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.add('hidden'), 2600);
}

async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      // fallback below
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  return ok;
}

function getDoneIds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.done) || '[]');
  } catch (_) {
    return [];
  }
}

function updateProgressSummary() {
  const doneIds = getDoneIds();
  const mainItems = PLACES.filter(p => p.time !== 'Extra');
  const pct = mainItems.length ? Math.round((doneIds.length / mainItems.length) * 100) : 0;
  const el = document.getElementById('progressSummary');
  if (el) el.textContent = `${pct}% tappe`;
  const drawerEl = document.getElementById('drawerProgress');
  if (drawerEl) drawerEl.textContent = `${pct}% tappe`;
}

function injectPwaMeta() {
  const head = document.head;
  if (!head) return;
  if (!head.querySelector('link[rel="manifest"]')) {
    const manifest = document.createElement('link');
    manifest.rel = 'manifest';
    manifest.href = 'manifest.json';
    head.appendChild(manifest);
  }
  if (!head.querySelector('link[rel="icon"]')) {
    const icon = document.createElement('link');
    icon.rel = 'icon';
    icon.type = 'image/svg+xml';
    icon.href = 'icons/icon.svg';
    head.appendChild(icon);
  }
  if (!head.querySelector('meta[name="theme-color"]')) {
    const meta = document.createElement('meta');
    meta.name = 'theme-color';
    meta.content = '#4f46e5';
    head.appendChild(meta);
  }
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

function importSyncFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('sync');
  if (!raw) return false;
  try {
    const json = decodeURIComponent(escape(atob(raw)));
    const data = JSON.parse(json);
    if (Array.isArray(data.done)) {
      localStorage.setItem(STORAGE_KEYS.done, JSON.stringify(data.done));
    }
    if (typeof data.notes === 'string') {
      localStorage.setItem(STORAGE_KEYS.notes, data.notes);
    }
    params.delete('sync');
    const qs = params.toString();
    const cleanUrl = `${window.location.pathname}${qs ? `?${qs}` : ''}`;
    window.history.replaceState({}, '', cleanUrl);
    return true;
  } catch (_) {
    return false;
  }
}

function buildSyncUrl() {
  const payload = {
    done: getDoneIds(),
    notes: localStorage.getItem(STORAGE_KEYS.notes) || ''
  };
  const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  const base = window.location.href.split('?')[0].replace(/[^/]+$/, 'index.html');
  return `${base}?sync=${encodeURIComponent(encoded)}`;
}

async function shareSyncState() {
  const url = buildSyncUrl();
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Stato Viaggio Milano 3–6 Gen',
        text: 'Apri questo link per sincronizzare checklist e note del viaggio a Milano:',
        url
      });
      showToast('Link di sincronizzazione condiviso!');
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyToClipboard(url);
  showToast('Link di sincronizzazione copiato!');
}

function initSharedLayout() {
  injectPwaMeta();
  registerServiceWorker();
  const syncedNow = importSyncFromUrl();
  const currentPage = document.body.dataset.page || 'itinerario';

  const shellHtml = `
    <div id="toast" class="fixed bottom-6 right-4 z-50 hidden max-w-sm rounded-xl bg-slate-900 text-white dark:bg-indigo-600 px-4 py-3 text-sm font-medium shadow-xl"></div>

    <div id="drawerBackdrop" class="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-[2px] opacity-0 pointer-events-none transition-opacity duration-300" aria-hidden="true"></div>

    <aside id="leftDrawer" class="fixed top-0 left-0 bottom-0 z-50 flex w-72 max-w-[84vw] -translate-x-full flex-col border-r border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl transition-transform duration-300 ease-out" aria-label="Menu di navigazione" aria-hidden="true">
      <div class="flex items-center justify-between gap-3 border-b border-stone-200 dark:border-slate-800 px-4 py-3.5">
        <a href="index.html" class="flex items-center gap-2.5 min-w-0">
          <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-xs font-extrabold text-white shadow">MI</div>
          <div class="min-w-0">
            <div class="text-sm font-extrabold tracking-tight truncate">Milano 3–6 Gen</div>
            <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">Guida di viaggio</div>
          </div>
        </a>
        <button id="menuCloseBtn" type="button" aria-label="Chiudi menu" class="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 transition">
          ✕
        </button>
      </div>

      <nav class="flex-1 overflow-y-auto p-3 space-y-1.5" aria-label="Sezioni">
        <div class="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">Sezioni</div>
        ${NAV_ITEMS.map(item => {
          const active = item.id === currentPage;
          const cls = active
            ? 'flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-bold transition bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400'
            : 'flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-900';
          return `<a href="${item.href}" class="${cls}"><span class="text-lg leading-none">${item.icon}</span><span>${item.drawerLabel}</span></a>`;
        }).join('')}
      </nav>

      <div class="border-t border-stone-200 dark:border-slate-800 p-4 space-y-3 text-xs">
        <div class="rounded-xl bg-stone-100 dark:bg-slate-900 p-3 space-y-1">
          <div class="font-bold text-slate-800 dark:text-slate-100">🏠 Alloggio Base</div>
          <div class="text-slate-500 dark:text-slate-400">Corso di Porta Vigentina, 36 · M3 Crocetta</div>
          <a href="${gmapsPlaceUrl(BASE_STAY)}" target="_blank" rel="noopener" class="inline-flex items-center gap-1 pt-1 font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            Apri su Google Maps ↗
          </a>
        </div>
        <div class="flex items-center justify-between text-slate-500 dark:text-slate-400 px-1">
          <span>Avanzamento tappe</span>
          <span id="drawerProgress" class="font-bold text-indigo-600 dark:text-indigo-400">0% tappe</span>
        </div>
        <button id="drawerSyncBtn" type="button" class="flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 font-bold text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition">
          📤 Condividi stato (WhatsApp)
        </button>
        <button id="drawerClearCacheBtn" type="button" class="flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-900/60 px-3 py-2 font-semibold text-slate-500 dark:text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-800 transition">
          🔄 Aggiorna app / Svuota cache
        </button>
      </div>
    </aside>

    <header class="sticky top-0 z-30 border-b border-stone-200/80 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl items-center justify-between gap-2.5 px-3 py-3 sm:px-6">
        <div class="flex items-center gap-2.5 min-w-0">
          <button id="menuOpenBtn" type="button" aria-label="Apri menu di navigazione" aria-controls="leftDrawer" aria-expanded="false" class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <a href="index.html" class="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white font-extrabold shadow-md">MI</a>
          <div class="min-w-0">
            <h1 class="text-sm sm:text-lg font-extrabold tracking-tight truncate">Milano 3–6 Gennaio 2027</h1>
            <p class="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">Crocetta Charme · Corso di Porta Vigentina, 36</p>
          </div>
        </div>

        <nav class="hidden lg:flex items-center gap-1 rounded-xl bg-stone-100 dark:bg-slate-900 p-1" aria-label="Navigazione principale">
          ${NAV_ITEMS.map(item => {
            const active = item.id === currentPage;
            const cls = active
              ? 'rounded-lg px-3.5 py-2 text-xs font-bold transition bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
              : 'rounded-lg px-3.5 py-2 text-xs font-bold transition text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white';
            return `<a href="${item.href}" class="${cls}">${item.icon} ${item.label}</a>`;
          }).join('')}
        </nav>

        <div class="flex items-center gap-2 shrink-0">
          <a href="${gmapsPlaceUrl(BASE_STAY)}" target="_blank" rel="noopener" class="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold hover:bg-stone-100 dark:hover:bg-slate-800 transition">
            📍 Alloggio
          </a>
          <button id="themeToggle" type="button" aria-label="Cambia tema" class="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition">
            <span id="themeIcon">🌙</span>
          </button>
        </div>
      </div>
    </header>
  `;

  document.body.insertAdjacentHTML('afterbegin', shellHtml);

  const footerHtml = `
    <footer class="hidden md:block border-t border-stone-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
      Roadmap Milano 3–6 Gennaio 2027 · Dati salvati in locale (localStorage) · Verifica sempre orari festivi prima di partire.
    </footer>
  `;

  document.body.insertAdjacentHTML('beforeend', footerHtml);

  // Drawer logic
  const leftDrawer = document.getElementById('leftDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');

  function openDrawer() {
    if (!leftDrawer || !drawerBackdrop) return;
    leftDrawer.classList.remove('-translate-x-full');
    leftDrawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop.classList.remove('opacity-0', 'pointer-events-none');
    drawerBackdrop.classList.add('opacity-100');
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!leftDrawer || !drawerBackdrop) return;
    leftDrawer.classList.add('-translate-x-full');
    leftDrawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop.classList.add('opacity-0', 'pointer-events-none');
    drawerBackdrop.classList.remove('opacity-100');
    if (menuOpenBtn) menuOpenBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  menuOpenBtn?.addEventListener('click', openDrawer);
  menuCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

  let touchStartX = null;
  leftDrawer?.addEventListener('touchstart', e => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  leftDrawer?.addEventListener('touchend', e => {
    if (touchStartX === null) return;
    if (e.changedTouches[0].clientX - touchStartX < -55) closeDrawer();
    touchStartX = null;
  }, { passive: true });

  // Theme logic
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  function applyTheme(dark) {
    document.documentElement.classList.toggle('dark', dark);
    if (themeIcon) themeIcon.textContent = dark ? '☀️' : '🌙';
  }
  applyTheme(localStorage.getItem(STORAGE_KEYS.theme) === 'dark');
  themeToggle?.addEventListener('click', () => {
    const isDark = !document.documentElement.classList.contains('dark');
    applyTheme(isDark);
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? 'dark' : 'light');
  });

  document.getElementById('drawerSyncBtn')?.addEventListener('click', shareSyncState);
  document.getElementById('drawerClearCacheBtn')?.addEventListener('click', async () => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map(r => r.unregister()));
      }
      sessionStorage.clear();
    } catch (_) {}
    window.location.href = `${window.location.pathname}?refresh=${Date.now()}`;
  });

  updateProgressSummary();
  if (syncedNow) {
    showToast('Stato sincronizzato dal link condiviso!');
  }
}

document.addEventListener('DOMContentLoaded', initSharedLayout);
