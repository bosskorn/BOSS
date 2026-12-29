{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const nav = $('#nav'), menu = $('.menu');
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  nav.onclick = e => e.target.closest('a') && setMenu(false);
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  if ($('#months')) {
    const MONTHS = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
    const SHORT = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
    // from/to = เดือนแรกและเดือนสุดท้ายที่น่าไป, x/y = ตำแหน่งบนแผนที่ (%)
    const PLACES = [
      { name: 'กระบี่', art: 'sea', theme: 'ทะเล', from: 11, to: 4, x: 37.9, y: 76.9, side: '', why: 'ทะเลอันดามันสงบ น้ำใส ออกเรือได้เกือบทุกวัน', href: 'krabi.html' },
      { name: 'เชียงใหม่', art: 'mountain', theme: 'ภูเขา', from: 11, to: 2, x: 38.8, y: 19.5, side: 'l', why: 'อากาศเย็น ขึ้นดอยอินทนนท์ดูทะเลหมอก' },
      { name: 'น่าน', art: 'rice', theme: 'ภูเขา', from: 8, to: 2, x: 47.8, y: 19.6, side: 'u', why: 'นาเขียวช่วงฝน แล้วต่อด้วยลมหนาวที่ดอยเสมอดาว' },
      { name: 'พระนครศรีอยุธยา', art: 'temple', theme: 'เมืองเก่า', from: 11, to: 2, x: 46.7, y: 43.3, side: 'u', label: 'อยุธยา', why: 'แดดไม่แรง ปั่นจักรยานเที่ยวเมืองมรดกโลกได้ทั้งวัน' },
      { name: 'เกาะสมุย', art: 'beach', theme: 'ทะเล', from: 1, to: 8, x: 43.7, y: 69.2, side: '', why: 'ฝั่งอ่าวไทยยังเล่นน้ำได้ ตอนที่อันดามันเข้ามรสุม' },
      { name: 'เขาใหญ่', art: 'waterfall', theme: 'น้ำตก', from: 6, to: 2, x: 50.9, y: 42.8, side: '', why: 'น้ำตกเหวสุวัตน้ำเยอะช่วงฝน แล้วเย็นสบายช่วงหนาว' },
      { name: 'เชียงคาน', art: 'river', theme: 'เมืองเก่า', from: 10, to: 2, x: 52.3, y: 24.4, side: '', why: 'บ้านไม้ริมโขง และทะเลหมอกบนภูทอก' },
      { name: 'สามพันโบก อุบลราชธานี', art: 'canyon', theme: 'ริมน้ำ', from: 1, to: 5, x: 71.6, y: 35.4, side: 'l', label: 'อุบลราชธานี', why: 'น้ำโขงลดจนเห็นแก่งหินเป็นหลุมนับพัน' },
      { name: 'ภูเก็ต', art: 'beach', theme: 'ทะเล', from: 11, to: 4, x: 35.1, y: 77.9, side: 'l', why: 'หาดฝั่งตะวันตกคลื่นเบา เดินเล่นเมืองเก่าต่อได้' },
      { name: 'เกาะช้าง', art: 'sea', theme: 'ทะเล', from: 11, to: 4, x: 55.9, y: 55.6, side: '', why: 'ทะเลตราดสงบ นั่งเรือต่อไปเกาะหมากและเกาะกูดได้' },
      { name: 'กาญจนบุรี', art: 'river', theme: 'ริมน้ำ', from: 11, to: 2, x: 41.3, y: 45, side: 'l', why: 'นอนแพริมแคว นั่งรถไฟสายมรณะตอนอากาศเย็น' },
      { name: 'หัวหิน', art: 'beach', theme: 'ทะเล', from: 12, to: 8, x: 43.5, y: 52.8, side: 'l', why: 'ใกล้กรุงเทพฯ ไปเช้าเย็นกลับได้ ฝนน้อยเกือบทั้งปี' },
    ];
    const inSeason = (p, m) => p.from <= p.to ? m >= p.from && m <= p.to : m >= p.from || m <= p.to;
    const link = (p, cls, body) => p.href ? `<a class="${cls}" href="${p.href}">${body}</a>` : `<div class="${cls}">${body}</div>`;
    const lens = $('#lens');
    lens.insertAdjacentHTML('beforeend', PLACES.map(p => `<i class="pin ${p.side}" style="left:${p.x}%;top:${p.y}%;font-style:normal"><span>${p.label || p.name}</span></i>`).join(''));
    $('#months').innerHTML = SHORT.map((m, i) => `<button type="button" data-m="${i + 1}" aria-label="${MONTHS[i]}">${m}</button>`).join('');
    const showMonth = m => {
      $$('#months button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === m));
      const now = PLACES.filter(p => inSeason(p, m));
      $('#month-name').textContent = `เดือน${MONTHS[m - 1]} น่าไป ${now.length} ที่`;
      $$('.pin').forEach((el, i) => el.classList.toggle('on', inSeason(PLACES[i], m)));
      $('#picks').innerHTML = now.slice(0, 4).map(p => link(p, '', `<img src="img/${p.art}.svg" alt="" width="64" height="54"><span><strong>${p.name}</strong><span>${p.why}</span></span>`)).join('');
    };
    $('#months').onclick = e => { const b = e.target.closest('button'); if (b) showMonth(+b.dataset.m); };
    showMonth(new Date().getMonth() + 1);

    // จุดหมาย: ค้นหาและกรองตามธีม
    const rail = $('#rail'), q = $('#q');
    let theme = '';
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      const hit = PLACES.filter(p => (!theme || p.theme === theme) && (!t || (p.name + p.theme + p.why).toLowerCase().includes(t)));
      rail.innerHTML = hit.map(p => link(p, 'card', `<img src="img/${p.art}.svg" alt="ภาพวาด${p.name}" loading="lazy" width="800" height="600"><div><h3>${p.name}</h3><p>${p.why}</p><span class="tag">น่าไป ${SHORT[p.from - 1]} – ${SHORT[p.to - 1]}</span></div>`)).join('');
      $('#count').textContent = hit.length ? `${hit.length} จุดหมาย${theme ? ' ธีม' + theme : ''}` : 'ไม่พบจุดหมายที่ค้นหา ลองพิมพ์ชื่อจังหวัด หรือคำว่า ทะเล ภูเขา น้ำตก';
      $('#clear').hidden = !theme && !t;
      $$('#themes button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === theme));
      rail.scrollLeft = 0;
    };
    const go = () => { draw(); $('#places').scrollIntoView(); };
    $('#themes').onclick = e => { const b = e.target.closest('button'); if (b) { theme = theme === b.dataset.t ? '' : b.dataset.t; go(); } };
    $$('.panel').forEach(a => a.onclick = e => { e.preventDefault(); q.value = ''; theme = a.dataset.t; go(); });
    $('#find').onsubmit = e => { e.preventDefault(); theme = ''; go(); };
    $('#clear').onclick = () => { theme = q.value = ''; draw(); };
    const slide = d => rail.scrollBy({ left: d * 300, behavior: 'smooth' });
    $('#prev').onclick = () => slide(-1); $('#next').onclick = () => slide(1);
    rail.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); slide(d); } };
    draw();

    // รูปแบบโฆษณา: กดแล้วไฮไลต์ตำแหน่งบนหน้าเว็บจำลอง
    const pick = k => {
      $$('.offer button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
      $$('.mock [data-k]').forEach(b => b.classList.toggle('hit', b.dataset.k === k));
    };
    $$('.offer button').forEach(b => b.onclick = () => pick(b.dataset.k));
    pick('banner');

    // ฟอร์มติดต่อ: ใส่ URL รับข้อมูลใน data-endpoint ของ <form>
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
