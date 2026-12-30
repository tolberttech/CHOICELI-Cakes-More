{
  const WHATSAPP = '231778956979';
  const $ = id => document.getElementById(id);
  const wa = text => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  // Mobile menu
  const nav = $('nav'), menu = $('menu');
  const toggle = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => toggle(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) toggle(false); };

  // Gallery filters
  const shots = [...document.querySelectorAll('.shot')];
  const filters = [...document.querySelectorAll('[data-f]')];
  const show = cat => {
    filters.forEach(b => b.setAttribute('aria-pressed', b.dataset.f === cat));
    shots.forEach(s => { s.hidden = cat !== 'all' && s.dataset.cat !== cat; });
  };
  // The page address remembers the filter, so gallery.html#wedding opens on wedding cakes
  const names = filters.map(b => b.dataset.f);
  filters.forEach(b => { b.onclick = () => { show(b.dataset.f); history.replaceState(null, '', '#' + b.dataset.f); }; });
  const fromHash = () => { const h = location.hash.slice(1); if (names.includes(h)) show(h); };
  if (filters.length) { fromHash(); addEventListener('hashchange', fromHash); }

  // Photo viewer
  const box = $('box');
  let at = 0;
  // On pages with several photo groups, step through the group that was tapped
  let group = null;
  const visible = () => [...group.querySelectorAll('.shot')].filter(s => s.offsetParent);
  const open = i => {
    const list = visible();
    at = (i + list.length) % list.length;
    const img = list[at].querySelector('img');
    $('bigimg').src = img.src;
    $('bigimg').alt = $('cap').textContent = img.alt;
    $('like').href = wa(`Hello Choicell Cakes & More, I would like to order something like this from your website: ${img.alt}.`);
    if (!box.open) box.showModal();
  };
  if (box) {
  shots.forEach(s => { s.onclick = () => { group = s.parentElement; open(visible().indexOf(s)); }; });
  $('prev').onclick = () => open(at - 1);
  $('next').onclick = () => open(at + 1);
  $('close').onclick = () => box.close();
  box.onclick = e => { if (e.target === box) box.close(); };
  box.onkeydown = e => {
    if (e.key === 'ArrowLeft') open(at - 1);
    if (e.key === 'ArrowRight') open(at + 1);
  };
  }

  // Enquiry form: builds a WhatsApp message
  const want = $('want'), send = $('send');
  if (want) {
  const asks = {
    class: 'I want to enroll in the two-month beginner class in cake decoration.',
    cake: 'I want to order a cake.',
    food: 'I want to order pastries, pizza or catering.',
    review: 'I would like to share a review.',
    other: 'I have a question.',
  };
  const update = () => {
    const order = want.value === 'cake' || want.value === 'food';
    $('whenbox').hidden = !order;
    send.href = wa([
      `Hello Choicell Cakes & More, my name is ${$('name').value.trim()}.`,
      asks[want.value],
      order && $('when').value && `Date needed: ${$('when').value.split('-').reverse().join('/')} (day/month/year)`,
      $('msg').value.trim(),
    ].filter(Boolean).join('\n'));
    if ($('name').value.trim()) $('err').textContent = '';
  };
  $('form').oninput = update;
  $('form').onsubmit = e => { e.preventDefault(); send.click(); };
  send.onclick = e => {
    update();
    if (!$('name').value.trim()) {
      e.preventDefault();
      $('err').textContent = 'Please enter your name first.';
      $('name').focus();
    }
  };
  // contact.html#cake opens the form with "Order a cake" chosen
  const choose = () => { const h = location.hash.slice(1); if (h in asks) want.value = h; update(); };
  addEventListener('hashchange', choose);
  choose();
  }
}
