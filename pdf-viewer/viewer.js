/* Phones and tablets: open PDF links inside the page, with a Back button.
   A bare PDF replaces the website there, and closing it closes the website too.
   Computers keep the normal behaviour (PDF in a new tab).
   Any same-site <a href="….pdf"> without a download attribute is picked up automatically. */
(() => {
  // Some Samsung phones report a mouse, so hover/pointer queries alone miss them.
  const ua = navigator.userAgent;
  const touch = /Android|iPhone|iPad|iPod|Mobile/i.test(ua) ||
    (navigator.maxTouchPoints > 0 && !/Windows|CrOS/.test(ua)) ||
    matchMedia('(hover: none) and (pointer: coarse)').matches;
  if (!touch || !window.HTMLDialogElement || !window.IntersectionObserver) return;
  const base = new URL('.', document.currentScript.src).href;
  const ZOOMS = [1, 1.5, 2, 3];
  let view = null, lib = null;

  const css = document.createElement('style');
  css.textContent = `
.pdfv{position:fixed;inset:0 auto auto 0;width:100vw;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#dfe4ec;color:#172b45;font:16px/1.3 system-ui,sans-serif;overflow:hidden}
.pdfv[open]{display:flex;flex-direction:column}
.pdfv-bar{flex:none;display:flex;gap:8px;align-items:center;padding:8px;background:#142d4e}
.pdfv-bar button,.pdfv-bar a{flex:none;display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 12px;border:1px solid #fff;border-radius:8px;background:transparent;color:#fff;font:600 16px/1 system-ui,sans-serif;text-decoration:none;box-sizing:border-box}
.pdfv-bar .pdfv-back{background:#fff;color:#142d4e;margin-right:auto}
.pdfv-bar button:disabled{opacity:.45}
.pdfv-bar :focus-visible{outline:3px solid #e6a12c;outline-offset:2px}
.pdfv-scroll{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
.pdfv-pages{padding:8px;box-sizing:border-box}
.pdfv-page{position:relative;background:#fff;margin:0 0 8px;overflow:hidden;box-shadow:0 1px 4px #0003}
.pdfv-page canvas{display:block;width:100%;height:100%}
.pdfv-text{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.pdfv-msg{padding:24px;text-align:center;margin:0}`;
  document.head.append(css);

  const loadLib = () => lib ||= import(base + 'pdf.min.js').then(m => {
    m.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js';
    return m;
  }).catch(e => { lib = null; throw e; });

  function open(url) {
    const d = document.createElement('dialog');
    d.className = 'pdfv';
    d.setAttribute('aria-label', 'PDF viewer');
    d.innerHTML = `<div class="pdfv-bar"><button type="button" class="pdfv-back">← Back</button>
<button type="button" class="pdfv-out" aria-label="Zoom out" disabled>−</button><button type="button" class="pdfv-in" aria-label="Zoom in">+</button>
<a class="pdfv-save" download>Download</a></div>
<div class="pdfv-scroll" tabindex="0"><p class="pdfv-msg" role="status">Opening…</p><div class="pdfv-pages"></div></div>`;
    const $ = s => d.querySelector(s);
    $('.pdfv-save').href = url;
    const v = view = { d, zoom: 0, slots: [], x: scrollX, y: scrollY, overflow: document.documentElement.style.overflow };
    $('.pdfv-back').onclick = () => history.back();
    d.addEventListener('cancel', e => { e.preventDefault(); history.back(); });
    $('.pdfv-out').onclick = () => zoom(v, -1);
    $('.pdfv-in').onclick = () => zoom(v, 1);
    document.body.append(d);
    document.documentElement.style.overflow = 'hidden';
    d.showModal();
    load(v, url).catch(() => {
      if (view !== v) return;
      const m = $('.pdfv-msg');
      m.hidden = false;
      m.textContent = 'This PDF could not be shown here. Use Download to open it, or Back to return.';
    });
  }

  async function load(v, url) {
    const pdfjs = await loadLib();
    if (view !== v) return;
    v.task = pdfjs.getDocument({ url, disableAutoFetch: true, disableStream: true, standardFontDataUrl: base + 'standard_fonts/' });
    const doc = await v.task.promise.catch(async () => {
      // Loading in pieces failed: fetch the whole file instead.
      const res = await fetch(url);
      if (!res.ok) throw Error(res.status);
      v.task = pdfjs.getDocument({ data: await res.arrayBuffer(), standardFontDataUrl: base + 'standard_fonts/' });
      return v.task.promise;
    });
    const first = (await doc.getPage(1)).getViewport({ scale: 1 });
    if (view !== v) return;
    v.d.querySelector('.pdfv-msg').hidden = true;
    const scroll = v.d.querySelector('.pdfv-scroll'), pages = v.d.querySelector('.pdfv-pages');
    v.io = new IntersectionObserver(es => es.forEach(e => {
      const s = v.slots[e.target.dataset.i];
      s.near = e.isIntersecting;
      s.near ? draw(v, s) : clear(s);
    }), { root: scroll, rootMargin: '75% 0px' });
    for (let i = 0; i < doc.numPages; i++) {
      const el = document.createElement('div');
      el.className = 'pdfv-page';
      el.dataset.i = i;
      el.setAttribute('role', 'group');
      el.setAttribute('aria-label', `Page ${i + 1} of ${doc.numPages}`);
      el.style.aspectRatio = `${first.width} / ${first.height}`;
      pages.append(el);
      v.slots.push({ el, doc, n: i + 1 });
      v.io.observe(el);
    }
  }

  function clear(s) {
    s.job?.cancel();
    s.job = null;
    const c = s.el.querySelector('canvas');
    if (c) { c.width = c.height = 0; c.remove(); }
  }

  async function draw(v, s) {
    const run = s.run = (s.run || 0) + 1;
    const stale = () => view !== v || !s.near || s.run !== run;
    try {
      const page = await s.doc.getPage(s.n);
      if (stale()) return;
      const one = page.getViewport({ scale: 1 });
      s.el.style.aspectRatio = `${one.width} / ${one.height}`;
      // Sharp on phone screens, capped so large zooms stay within phone memory limits.
      const want = s.el.clientWidth / one.width * Math.max(2, devicePixelRatio || 1);
      const scale = Math.min(want, Math.sqrt(9e6 / (one.width * one.height)));
      const viewport = page.getViewport({ scale });
      const c = document.createElement('canvas');
      c.width = Math.floor(viewport.width);
      c.height = Math.floor(viewport.height);
      c.setAttribute('aria-hidden', 'true');
      s.job?.cancel();
      const job = s.job = page.render({ canvasContext: c.getContext('2d'), viewport });
      await job.promise;
      if (stale()) { c.width = c.height = 0; return; }
      s.el.querySelector('canvas')?.remove();
      s.el.prepend(c);
      if (!s.text) {
        s.text = document.createElement('div');
        s.text.className = 'pdfv-text';
        s.el.append(s.text);
        s.text.textContent = (await page.getTextContent()).items.map(t => t.str + (t.hasEOL ? '\n' : '')).join('');
      }
    } catch (e) {
      if (e?.name !== 'RenderingCancelledException') console.error(e);
    }
  }

  function zoom(v, step) {
    const next = Math.min(ZOOMS.length - 1, Math.max(0, v.zoom + step));
    if (next === v.zoom) return;
    const sc = v.d.querySelector('.pdfv-scroll');
    const ratio = ZOOMS[next] / ZOOMS[v.zoom];
    const x = (sc.scrollLeft + sc.clientWidth / 2) * ratio, y = (sc.scrollTop + sc.clientHeight / 2) * ratio;
    v.zoom = next;
    v.d.querySelector('.pdfv-pages').style.width = ZOOMS[next] * 100 + '%';
    v.d.querySelector('.pdfv-out').disabled = next === 0;
    v.d.querySelector('.pdfv-in').disabled = next === ZOOMS.length - 1;
    sc.scrollTo(x - sc.clientWidth / 2, y - sc.clientHeight / 2);
    v.slots.forEach(s => s.near && draw(v, s));
  }

  function close() {
    const v = view;
    if (!v) return;
    view = null;
    v.io?.disconnect();
    v.slots.forEach(clear);
    v.task?.destroy();
    v.d.close();
    v.d.remove();
    document.documentElement.style.overflow = v.overflow;
    scrollTo({ left: v.x, top: v.y, behavior: 'instant' });
  }

  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.hasAttribute('download') || a.origin !== location.origin || !/\.pdf$/i.test(a.pathname)) return;
    e.preventDefault();
    history.pushState({ pdfViewer: a.href }, '');
    open(a.href);
  });
  // The phone's own Back button closes the viewer, leaving the page exactly where it was.
  addEventListener('popstate', e => {
    close();
    if (e.state?.pdfViewer) open(e.state.pdfViewer);
  });
  if (history.state?.pdfViewer) open(history.state.pdfViewer);
})();
