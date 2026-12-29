{
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const nav = $('#nav'), menu = $('.menu');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  nav.onclick = e => e.target.closest('a') && setMenu(false);
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  if ($('#find')) {
    // ข้อมูลที่เที่ยวอยู่ใน data-* ของการ์ดแต่ละใบใน index.html
    const month = $('#f-m'), region = $('#f-r'), theme = $('#f-t');
    const cards = $$('.card'), pins = $$('.pin'), tip = $('#tip');
    const inSeason = ({ from, to }, m) => +from <= +to ? m >= +from && m <= +to : m >= +from || m <= +to;
    const apply = () => {
      const m = +month.value, shown = new Set();
      for (const c of cards) {
        const d = c.dataset;
        const ok = (!m || inSeason(d, m)) && (!region.value || d.r === region.value) && (!theme.value || d.t === theme.value);
        c.hidden = !ok;
        if (ok) shown.add(d.k);
      }
      pins.forEach(p => p.hidden = !shown.has(p.dataset.k));
      tip.textContent = '';
      const where = region.value ? `ภาค${region.value}` : 'ทั่วไทย';
      $('#count').textContent = `${theme.value || 'ที่เที่ยว'}${where}${m ? ` น่าไปเดือน${month.selectedOptions[0].text}` : ''} ${shown.size} แห่ง`;
      $('#none').hidden = shown.size > 0;
      $('.feed').hidden = !shown.size;
      $('#clear').hidden = !m && !region.value && !theme.value;
    };
    const hot = (k, on) => {
      const pin = pins.find(p => p.dataset.k === k), card = cards.find(c => c.dataset.k === k);
      pin.classList.toggle('hot', on);
      tip.textContent = on ? `${card.querySelector('h3').textContent} · ${card.querySelector('.where').textContent}` : '';
    };
    for (const el of [...cards, ...pins]) {
      el.addEventListener('pointerenter', () => hot(el.dataset.k, true));
      el.addEventListener('pointerleave', () => hot(el.dataset.k, false));
      el.addEventListener('focusin', () => hot(el.dataset.k, true));
      el.addEventListener('focusout', () => hot(el.dataset.k, false));
    }
    pins.forEach(p => p.onclick = () => cards.find(c => c.dataset.k === p.dataset.k).scrollIntoView({ block: 'center' }));
    $('#find').onchange = apply;
    $('#find').onsubmit = e => { e.preventDefault(); apply(); $('#places').scrollIntoView(); };
    $('#clear').onclick = () => { month.value = region.value = theme.value = ''; apply(); };
    month.value = new Date().getMonth() + 1;
    apply();

    // ใส่ URL รับข้อมูลใน data-endpoint ของฟอร์ม
    const form = $('#ask'), out = $('#ask-out'), KEY = 'ask-draft';
    try { for (const [k, v] of Object.entries(JSON.parse(sessionStorage.getItem(KEY) || '{}'))) if (form.elements[k]) form.elements[k].value = v; } catch {}
    form.oninput = () => { try { sessionStorage.setItem(KEY, JSON.stringify(Object.fromEntries(new FormData(form)))); } catch {} };
    form.onsubmit = async e => {
      e.preventDefault();
      const url = form.dataset.endpoint;
      if (!url) { out.textContent = 'ฟอร์มนี้ยังไม่ได้เชื่อมต่อระบบรับข้อความ ข้อมูลจึงยังไม่ถูกส่งออกไป'; return; }
      out.textContent = 'กำลังส่ง…';
      try {
        const r = await fetch(url, { method: 'POST', body: new FormData(form) });
        if (!r.ok) throw 0;
        out.textContent = 'ส่งข้อมูลเรียบร้อย ทีมงานจะติดต่อกลับทางอีเมล';
        form.reset(); sessionStorage.removeItem(KEY);
      } catch { out.textContent = 'ส่งไม่สำเร็จ กรุณาลองอีกครั้ง ข้อความที่พิมพ์ไว้ยังอยู่ครบ'; }
    };
  }
}
