(function(){
  if (document.getElementById('srchBackdrop')) return;
  const scriptEl = document.currentScript;
  const baseUrl = (scriptEl && scriptEl.src)
    ? scriptEl.src.replace(/search_popup\.js(?:\?.*)?$/, '')
    : '../';

  const css = document.createElement('style');
  css.id = 'global-search-css';
  css.textContent = [
    '.gsrch-bd{position:fixed;inset:0;z-index:9999;display:none;align-items:flex-start;justify-content:center;padding:10vh 16px 20px;background:rgba(10,12,16,.72);backdrop-filter:blur(4px);}',
    '.gsrch-bd.open{display:flex;}',
    '.gsrch-md{width:100%;max-width:680px;border:1px solid var(--line-strong,#4a5060);border-radius:12px;background:var(--surface,#181a1f);color:var(--fg,#d4d7de);box-shadow:0 24px 64px rgba(0,0,0,.45);overflow:hidden;font-family:inherit;}',
    '.gsrch-top{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid var(--line,#2c303a);}',
    '.gsrch-in{flex:1;border:none;outline:none;background:transparent;color:var(--strong,#f2f4f8);font-family:inherit;font-size:1.05em;}',
    '.gsrch-kbd{padding:2px 8px;border:1px solid var(--line-strong,#4a5060);border-radius:5px;background:var(--head,#23262e);color:var(--fg,#d4d7de);font-size:.8em;cursor:pointer;}',
    '.gsrch-list{max-height:55vh;overflow-y:auto;padding:6px;}',
    '.gsrch-it{display:block;padding:10px 12px;border-radius:8px;color:var(--fg,#d4d7de);text-decoration:none;}',
    '.gsrch-it:hover,.gsrch-it.active{background:var(--head,#23262e);color:var(--strong,#f2f4f8);}',
    '.gsrch-t{font-weight:700;font-size:.96em;}',
    '.gsrch-s{font-size:.8em;color:var(--muted,#98a0ad);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}',
    '.gsrch-empty{padding:20px;text-align:center;color:var(--muted,#98a0ad);font-size:.92em;}',
    '@media print{.gsrch-bd{display:none!important;}}'
  ].join('');
  document.head.appendChild(css);

  const bd = document.createElement('div');
  bd.className = 'gsrch-bd';
  bd.id = 'srchBackdrop';
  bd.setAttribute('role', 'dialog');
  bd.setAttribute('aria-modal', 'true');
  bd.setAttribute('aria-label', '全站關鍵詞搜尋');
  bd.innerHTML =
    '<div class="gsrch-md">' +
      '<div class="gsrch-top">' +
        '<input type="text" class="gsrch-in" id="gsrchInput" placeholder="全站搜尋（例：牡丹社、1908、供需、浮力、韋達）…" autocomplete="off" />' +
        '<button type="button" class="gsrch-kbd" id="gsrchClose">Esc</button>' +
      '</div>' +
      '<div class="gsrch-list" id="gsrchList"></div>' +
    '</div>';
  document.body.appendChild(bd);

  const input = document.getElementById('gsrchInput');
  const list = document.getElementById('gsrchList');
  const closeBtn = document.getElementById('gsrchClose');
  let activeIdx = 0;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function loadIndex(cb) {
    if (window.CAPEXAM_INDEX) { cb(); return; }
    const sc = document.createElement('script');
    sc.src = baseUrl + 'search_index.js';
    sc.onload = cb;
    document.head.appendChild(sc);
  }
  function render(raw) {
    const DATA = window.CAPEXAM_INDEX || [];
    const q = (raw || '').trim().toLowerCase();
    const res = !q
      ? DATA.slice(0, 12)
      : DATA.filter(d => d.t.toLowerCase().includes(q) || d.k.toLowerCase().includes(q) || d.u.toLowerCase().includes(q)).slice(0, 24);
    activeIdx = 0;
    if (!res.length) {
      list.innerHTML = '<div class="gsrch-empty">找不到符合「' + esc(raw) + '」的單元或關鍵詞。</div>';
      return;
    }
    list.innerHTML = res.map((r, i) =>
      '<a class="gsrch-it' + (i === 0 ? ' active' : '') + '" href="' + esc(baseUrl + r.u) + '">' +
        '<div class="gsrch-t">' + esc(r.t) + '</div>' +
        '<div class="gsrch-s">' + esc(r.k.slice(0, 90)) + '</div>' +
      '</a>'
    ).join('');
  }
  function setActive(next) {
    const els = list.querySelectorAll('.gsrch-it');
    if (!els.length) return;
    activeIdx = (next + els.length) % els.length;
    els.forEach((el, i) => el.classList.toggle('active', i === activeIdx));
    els[activeIdx].scrollIntoView({ block: 'nearest' });
  }
  function openSearch() {
    bd.classList.add('open');
    input.focus();
    loadIndex(() => render(input.value));
  }
  function closeSearch() { bd.classList.remove('open'); }

  closeBtn.addEventListener('click', closeSearch);
  bd.addEventListener('click', e => { if (e.target === bd) closeSearch(); });
  input.addEventListener('input', e => render(e.target.value));
  input.addEventListener('keydown', e => {
    if (e.isComposing || e.keyCode === 229) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(activeIdx + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(activeIdx - 1); }
    else if (e.key === 'Enter') {
      const el = list.querySelector('.gsrch-it.active');
      if (el) { e.preventDefault(); location.href = el.getAttribute('href'); }
    }
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      bd.classList.contains('open') ? closeSearch() : openSearch();
    } else if (e.key === 'Escape' && bd.classList.contains('open')) {
      closeSearch();
    }
  });
})();
