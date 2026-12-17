// Draws the page from kits.js. ReelStudio writes kits.js, so nothing here needs changing.
const $ = s => document.querySelector(s), box = $('#kit'), {profile, kits} = window.PAGE;
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), rich = t => esc(t).replace(/`([^`]+)`/g, '<code>$1</code>');
const flat = t => t.toLowerCase().replace(/[^a-z0-9]/g, ''), find = w => kits.find(k => k.words.some(x => flat(x) === flat(w)));
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const inside = k => `${k.pic ? `<img src="${esc(k.pic)}" alt="" width="60" height="60">` : `<i aria-hidden="true">${esc(k.title[0])}</i>`}<span><b>${esc(k.title)}</b><small>${esc(k.line)}</small></span>${arrow}`;

$('#about').innerHTML = [profile.line1, profile.line2].filter(Boolean).map(esc).join('<br>');
const reels = kits.filter(k => k.live && !k.mine), mine = kits.filter(k => k.live && k.mine);
$('#kits').innerHTML = reels.map(k => `<li><button class="row" data-k="${esc(k.words[0])}">${inside(k)}</button></li>`).join('');
$('#mine').innerHTML = mine.map(k => `<li><a class="row" href="${esc(k.links[0][1])}">${inside(k)}</a></li>`).join('');
$('#h1').hidden = !reels.length; $('#h2').hidden = !mine.length;
$('#kits').onclick = e => { const b = e.target.closest('[data-k]'); if (b) location.hash = encodeURIComponent(b.dataset.k); };

$('#word').onsubmit = e => {
  e.preventDefault();
  const w = $('#w').value, k = flat(w) && find(w);
  $('#say').textContent = k ? '' : flat(w) ? "I don't have that word. Check the spelling in the Reel, or pick one below." : 'Type the word you saw in the Reel.';
  if (k) { $('#w').blur(); location.hash = encodeURIComponent(k.words[0]); show(); }
};

// the address decides what is open, so the phone's back button closes a kit and every kit can be sent as a link
function show() {
  let w = ''; try { w = decodeURIComponent(location.hash.slice(1)); } catch {}
  const k = flat(w) && find(w);
  if (!k) { if (box.open) box.close(); return; }
  box.innerHTML = `<header><div><h3 id="kt">${esc(k.title)}</h3><p class="soft">${esc(k.line)}</p></div><button class="x" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    ${k.steps.length ? `<ol>${k.steps.map(s => `<li><span>${rich(s)}</span></li>`).join('')}</ol>` : ''}${k.note ? `<p class="note soft">${rich(k.note)}</p>` : ''}
    <div class="goes">${k.links.map(([t, u], i) => `<a class="go ${i ? 'alt' : ''}" href="${esc(u)}">${esc(t)}</a>`).join('')}</div>`;
  if (!box.open) box.showModal();
}
box.onclick = e => { if (e.target === box || e.target.closest('.x')) box.close(); };
box.onclose = () => { if (location.hash) history.replaceState(null, '', location.pathname + location.search); };
addEventListener('hashchange', show);
show();
