// ตั้งค่าโฆษณาที่ไฟล์นี้ไฟล์เดียว
// 1) ใส่รหัสผู้เผยแพร่ AdSense ใน client  2) ใส่รหัสหน่วยโฆษณาของแต่ละช่องใน slots
// ช่องที่ยังไม่มีรหัสจะแสดงกรอบตัวอย่างขนาดเท่าของจริง
const ADS = {
  client: '', // ca-pub-xxxxxxxxxxxxxxxx
  slots: { 'home-top': '', 'home-feed': '', 'article-1': '', 'article-2': '', 'article-side': '' },
};
{
  const boxes = document.querySelectorAll('.ad[data-slot]');
  let live = 0;
  for (const box of boxes) {
    const id = ADS.slots[box.dataset.slot];
    if (!ADS.client || !id) continue;
    const ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.cssText = 'display:block;width:100%;height:var(--h)';
    ins.dataset.adClient = ADS.client;
    ins.dataset.adSlot = id;
    box.lastElementChild.replaceChildren(ins);
    box.classList.add('live');
    live++;
  }
  if (live) {
    const s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADS.client;
    document.head.append(s);
    for (let i = 0; i < live; i++) (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}
