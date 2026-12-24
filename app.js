(function(){
// Albums show oldest to newest by year (ties: album number, then disc). Flip the sign on y() for newest first.
const y=a=>+(a.year||9999);window.ALBUMS.sort((p,q)=>y(p)-y(q)||p.album-q.album||p.disc-q.disc);
const ALL=window.ALBUMS,A=ALL.filter(a=>!a.collection),VALS=ALL.filter(a=>a.collection==='valentine'),app=document.getElementById('app'),P=document.getElementById('player');
const slugify=t=>t.toLowerCase().replace(/[\u2019']/g,'').replace(/&/g,'and').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function slug(a){if(!a)return'';const ss=ALL.filter(x=>x.album===a.album),k=ss.indexOf(a),base=slugify(a.albumTitle||('Christmas '+a.year));return ss.length<2||k<1?base:base+(ss.length===2?'-back':'-disc-'+(k+1))}
function dec(x){try{return decodeURIComponent(x)}catch(e){return x}}
// Albums live at real addresses (/xmas-in-storyville/) so shared links get their own preview.
// Old #A05-CD1 and #slug links still work and are turned into the real address.
const href=a=>a?'/'+slug(a)+'/':'/';
// Move between pages without reloading: links point at real addresses, clicks are handled here.
function nav(id){const a=id?ALL.find(x=>x.id===id||slug(x)===id):null;if(id==='valentine'&&VALS.length)return nav(VALS[0].id);const to=href(a);if(location.pathname!==to||location.hash)history.pushState(null,'',to+location.search);route()}
document.addEventListener('click',e=>{const l=e.target.closest('a[href]');if(!l||l.target||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const u=new URL(l.href,location.href);if(u.origin!==location.origin)return;
 const p=dec(u.pathname.replace(/^\/+|\/+$/g,'')),h=dec(u.hash.slice(1)),id=h||p;if(id&&!ALL.some(x=>x.id===id||slug(x)===id)&&id!=='valentine')return;e.preventDefault();nav(id)});
function byHash(){const h=location.href.includes('#')?dec(location.hash.slice(1)):dec(location.pathname.replace(/^\/+|\/+$/g,''));return h?ALL.find(x=>x.id===h||slug(x)===h):undefined}
const LOCAL=window.CD_AUDIO===true,can=t=>LOCAL||t.yt;let cdp=null,cdMode=false;
let yt=null,ready=false,cur=null,skips=0,timer=0;
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const time=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const SIDES=['Front','Back'],side=a=>ALL.filter(x=>x.album===a.album).length>2?'Disc '+a.disc:(SIDES[a.disc-1]||'Disc '+a.disc);
const sidesOf=a=>ALL.filter(x=>x.album===a.album).sort((x,y)=>x.disc-y.disc);
// Disc face follows Charley's printed label: presents line on top, title and disc below, red blackletter.
const cd=(a,label)=>el('div',{className:'cd disc'},a.photo?el('img',{src:a.photo,alt:'Photo of '+a.title}):el('div',{className:'face',role:'img',ariaLabel:'Disc: '+label},el('span',{className:'top',textContent:'Uncle Charley Presents'}),el('span',{className:'bot'},(a.albumTitle||'Christmas '+a.year),el('br'),label.includes(', ')?'Disc '+a.disc:'')));
// Covers show when artOk is set in data.js (user 2026-11-25: public site mirrors the private one).
const cover=(a,alt)=>(LOCAL||a.artOk)&&a.cover?el('img',{className:'cover',src:'art/'+a.cover,alt}):'';
const LOVES=`<h2>A few things Charley loved</h2>
<svg class="wall" viewBox="0 0 640 310" role="img" aria-label="Charley's wall: his canoe paddle, his fly rod, his hammer, his banjo and his Santa suit, hung on knotty pine boards">
<defs><filter id="wpen" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.12" numOctaves="2" seed="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.8 1.5" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="f"/><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="f" in2="w" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="wink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<rect width="640" height="310" fill="#f6eedd"/>
<g opacity=".7">
<rect x="14" y="14" width="612" height="282" fill="#d98a3d"/><rect x="14" y="14" width="612" height="282" fill="#e9b26a" opacity=".55"/>
<ellipse cx="60" cy="190" rx="9" ry="13" fill="#8c4a1c"/><ellipse cx="236" cy="44" rx="7" ry="10" fill="#8c4a1c"/><ellipse cx="380" cy="214" rx="10" ry="14" fill="#8c4a1c"/><ellipse cx="604" cy="262" rx="8" ry="11" fill="#8c4a1c"/>
<path d="M70 52h400l10-8c34-16 104-16 126 0 12 10 12 28 0 38-22 16-92 16-126 0l-10-8H70z" fill="#c4262e"/>
<rect x="70" y="52" width="410" height="14" fill="#f1cf91"/><rect x="50" y="44" width="26" height="30" rx="7" fill="#f1cf91"/>
<path d="M40 136h570v4H40z" fill="#2c5a3a"/><rect x="34" y="131" width="84" height="14" rx="7" fill="#e6c38c"/>
<circle cx="98" cy="154" r="15" fill="#c9d0d2"/><path d="M606 140c10 16-6 34 4 52" stroke="#fff" stroke-width="2" fill="none"/><path d="M606 190l10 8-7 5z" fill="#f4c430"/><path d="M609 194c5-7 13-6 13-6" stroke="#c4262e" stroke-width="3" fill="none"/>
<path d="M262 172h62c12 0 22 5 28 15l-3 3c-8-7-15-10-25-10h-62z" fill="#8f979b"/><rect x="258" y="168" width="20" height="26" rx="3" fill="#a9b0b3"/><rect x="290" y="180" width="18" height="66" rx="5" fill="#c4262e"/>
<circle cx="78" cy="226" r="40" fill="#8c4a1c"/><circle cx="78" cy="226" r="31" fill="#fbf6ec"/><rect x="116" y="220" width="132" height="12" rx="3" fill="#7a3f17"/><path d="M246 216h26l6 6v8l-6 6h-26z" fill="#7a3f17"/><rect x="70" y="222" width="18" height="5" fill="#d9b27c"/><g transform="translate(518 150) scale(1.35) translate(-525 -150)"><path d="M496 176h58l18 32-10 4-10-18v50h-54v-50l-10 18-10-4z" fill="#c4262e"/><rect x="496" y="238" width="58" height="10" fill="#fbf6ec"/><rect x="521" y="178" width="8" height="62" fill="#fbf6ec"/><circle cx="567" cy="209" r="6" fill="#fbf6ec"/><circle cx="483" cy="209" r="6" fill="#fbf6ec"/><ellipse cx="525" cy="176" rx="18" ry="5" fill="#fbf6ec"/><rect x="498" y="214" width="54" height="8" fill="#1b1410"/><rect x="518" y="212" width="14" height="12" fill="#f4c430"/><path d="M508 180q-4 10 2 18q4 10 15 12q11-2 15-12q6-8 2-18q-8 6-17 6t-17-6z" fill="#fbf6ec"/><path d="M511 161Q518 140 534 140Q552 142 560 170L553 172Q548 156 539 160Z" fill="#c4262e"/><rect x="509" y="157" width="33" height="8" rx="3" fill="#fbf6ec"/><circle cx="558" cy="175" r="5.5" fill="#fbf6ec"/></g></g><g filter="url(#wpen)">
<rect x="14" y="14" width="612" height="282" fill="#d98a3d"/><rect x="14" y="14" width="612" height="282" fill="#e9b26a" opacity=".55"/>
<ellipse cx="60" cy="190" rx="9" ry="13" fill="#8c4a1c"/><ellipse cx="236" cy="44" rx="7" ry="10" fill="#8c4a1c"/><ellipse cx="380" cy="214" rx="10" ry="14" fill="#8c4a1c"/><ellipse cx="604" cy="262" rx="8" ry="11" fill="#8c4a1c"/>
<path d="M70 52h400l10-8c34-16 104-16 126 0 12 10 12 28 0 38-22 16-92 16-126 0l-10-8H70z" fill="#c4262e"/>
<rect x="70" y="52" width="410" height="14" fill="#f1cf91"/><rect x="50" y="44" width="26" height="30" rx="7" fill="#f1cf91"/>
<path d="M40 136h570v4H40z" fill="#2c5a3a"/><rect x="34" y="131" width="84" height="14" rx="7" fill="#e6c38c"/>
<circle cx="98" cy="154" r="15" fill="#c9d0d2"/><path d="M606 140c10 16-6 34 4 52" stroke="#fff" stroke-width="2" fill="none"/><path d="M606 190l10 8-7 5z" fill="#f4c430"/><path d="M609 194c5-7 13-6 13-6" stroke="#c4262e" stroke-width="3" fill="none"/>
<path d="M262 172h62c12 0 22 5 28 15l-3 3c-8-7-15-10-25-10h-62z" fill="#8f979b"/><rect x="258" y="168" width="20" height="26" rx="3" fill="#a9b0b3"/><rect x="290" y="180" width="18" height="66" rx="5" fill="#c4262e"/>
<circle cx="78" cy="226" r="40" fill="#8c4a1c"/><circle cx="78" cy="226" r="31" fill="#fbf6ec"/><rect x="116" y="220" width="132" height="12" rx="3" fill="#7a3f17"/><path d="M246 216h26l6 6v8l-6 6h-26z" fill="#7a3f17"/><rect x="70" y="222" width="18" height="5" fill="#d9b27c"/><g transform="translate(518 150) scale(1.35) translate(-525 -150)"><path d="M496 176h58l18 32-10 4-10-18v50h-54v-50l-10 18-10-4z" fill="#c4262e"/><rect x="496" y="238" width="58" height="10" fill="#fbf6ec"/><rect x="521" y="178" width="8" height="62" fill="#fbf6ec"/><circle cx="567" cy="209" r="6" fill="#fbf6ec"/><circle cx="483" cy="209" r="6" fill="#fbf6ec"/><ellipse cx="525" cy="176" rx="18" ry="5" fill="#fbf6ec"/><rect x="498" y="214" width="54" height="8" fill="#1b1410"/><rect x="518" y="212" width="14" height="12" fill="#f4c430"/><path d="M508 180q-4 10 2 18q4 10 15 12q11-2 15-12q6-8 2-18q-8 6-17 6t-17-6z" fill="#fbf6ec"/><path d="M511 161Q518 140 534 140Q552 142 560 170L553 172Q548 156 539 160Z" fill="#c4262e"/><rect x="509" y="157" width="33" height="8" rx="3" fill="#fbf6ec"/><circle cx="558" cy="175" r="5.5" fill="#fbf6ec"/></g></g>
<g filter="url(#wink)" fill="none" stroke="#1b1410" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
<rect x="14" y="14" width="612" height="282"/>
<path d="M96 14v282M178 14v282M260 14v282M342 14v282M424 14v282M506 14v282M588 14v282" stroke-width="1.8"/>
<path d="M30 30c4 30-4 70 2 110M120 24c-3 40 5 90-1 140M200 60c4 40-4 80 2 120M282 20c-4 30 4 60 0 90M365 120c3 40-4 70 1 110M446 30c-4 50 4 80 0 120M530 90c4 40-3 80 1 140M610 26c-3 30 3 60-1 90" stroke-width="1" opacity=".55"/>
<ellipse cx="60" cy="190" rx="9" ry="13" stroke-width="1.6"/><ellipse cx="236" cy="44" rx="7" ry="10" stroke-width="1.6"/><ellipse cx="380" cy="214" rx="10" ry="14" stroke-width="1.6"/><ellipse cx="604" cy="262" rx="8" ry="11" stroke-width="1.6"/>
<path d="M70 52h400l10-8c34-16 104-16 126 0 12 10 12 28 0 38-22 16-92 16-126 0l-10-8H70z"/><path d="M50 51c0-4 3-7 7-7h12c4 0 7 3 7 7v16c0 4-3 7-7 7H57c-4 0-7-3-7-7z"/><path d="M70 66h410"/>
<path d="M500 52l60-6M506 60l66 0M500 68l60 6" stroke-width="1.2"/>
<circle cx="170" cy="76" r="5" fill="#1b1410"/><circle cx="410" cy="76" r="5" fill="#1b1410"/>
<path d="M40 136h570l3 2-3 2H40z"/><path d="M41 131h70c4 0 7 3 7 7s-3 7-7 7H41c-4 0-7-3-7-7s3-7 7-7z"/><path d="M48 131v14M58 131v14M68 131v14M78 131v14" stroke-width="1"/>
<circle cx="98" cy="154" r="15"/><circle cx="98" cy="154" r="4" fill="#1b1410"/><path d="M98 139v-3"/>
<circle cx="230" cy="141" r="3"/><circle cx="340" cy="140" r="3"/><circle cx="450" cy="140" r="2.6"/><circle cx="550" cy="139" r="2.4"/>
<circle cx="180" cy="150" r="5" fill="#1b1410"/><circle cx="440" cy="150" r="5" fill="#1b1410"/>
<path d="M606 140c10 16-6 34 4 52" stroke-width="1.2"/><path d="M606 190l10 8-7 5z" stroke-width="1.6"/>
<circle cx="292" cy="164" r="4" fill="#1b1410"/>
<path d="M262 172h62c12 0 22 5 28 15l-3 3c-8-7-15-10-25-10h-62z"/><path d="M258 171c0-2 1-3 3-3h14c2 0 3 1 3 3v20c0 2-1 3-3 3h-14c-2 0-3-1-3-3z"/><path d="M290 186c0-3 2-6 5-6h8c3 0 5 3 5 6v56c0 3-2 5-5 5h-8c-3 0-5-2-5-5z"/>
<path d="M294 196l10-6M294 208l10-6M294 220l10-6M294 232l10-6" stroke-width="1"/>
<circle cx="78" cy="226" r="40"/><circle cx="78" cy="226" r="31" stroke-width="2"/><path d="M78 186v4M78 262v4M38 226h4M114 226h4M50 198l3 3M106 198l-3 3M50 254l3-3M106 254l-3-3" stroke-width="2"/><path d="M116 220h132v12H116zM246 216h26l6 6v8l-6 6h-26z"/><path d="M60 223h212M60 225h212M60 227h212M60 229h212" stroke-width=".7"/><path d="M150 232h12" stroke-width="1"/><path d="M70 222h18v5H70z" stroke-width="1.4"/><path d="M140 220v12M164 220v12M188 220v12M212 220v12M234 220v12" stroke-width=".9"/><path d="M252 216v-5M262 216v-5M252 236v5M262 236v5M152 232v6" stroke-width="2.4"/><circle cx="160" cy="240" r="4" fill="#1b1410"/><circle cx="222" cy="240" r="4" fill="#1b1410"/><g transform="translate(518 150) scale(1.35) translate(-525 -150)"><path d="M525 166l-29 9M525 166l29 9"/><path d="M496 176h58l18 32-10 4-10-18v50h-54v-50l-10 18-10-4z"/><path d="M496 238h58M496 248h58" stroke-width="1.6"/><path d="M521 178v60M529 178v60" stroke-width="1.4"/><circle cx="567" cy="209" r="6" stroke-width="1.6"/><circle cx="483" cy="209" r="6" stroke-width="1.6"/><ellipse cx="525" cy="176" rx="18" ry="5" stroke-width="1.6"/><path d="M498 214h54v8h-54z" stroke-width="1.4"/><path d="M518 212h14v12h-14z" stroke-width="1.6"/><path d="M508 180L519 166M542 180L531 166" stroke-width="1"/><path d="M508 180q-4 10 2 18q4 10 15 12q11-2 15-12q6-8 2-18q-8 6-17 6t-17-6z" stroke-width="1.8"/><path d="M514 183q5-4 11 0q6-4 11 0" stroke-width="1.6"/><path d="M516 192q3 4 0 8M534 192q-3 4 0 8M525 196v8" stroke-width=".9" opacity=".6"/><path d="M511 161Q518 140 534 140Q552 142 560 170L553 172Q548 156 539 160Z"/><rect x="509" y="157" width="33" height="8" rx="3" stroke-width="1.6"/><circle cx="558" cy="175" r="5.5" stroke-width="1.6"/><path d="M504 196l8 6M538 228l8 6M506 230l6-4" stroke-width="1" opacity=".6"/></g></g>
<g font-family="Caveat, cursive" font-size="24" fill="#1b1410"><text x="210" y="106" transform="rotate(-3 210 106)">his paddle</text><text x="470" y="128" transform="rotate(2 470 128)">his fly rod</text><text x="330" y="236" transform="rotate(-4 330 236)">his hammer</text><text x="120" y="284" transform="rotate(-2 120 284)">his banjo</text><text x="352" y="284" transform="rotate(-3 352 284)">his Santa suit</text></g>
</svg>`;
// Walkman-style transport keys: icons instead of words (labels stay for screen readers)
const ICON={prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.5v14H6zM20 5v14L9.5 12z"/></svg>',
 next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5H18v14h-2.5zM4 5l10.5 7L4 19z"/></svg>',
 play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15L19.5 12z"/></svg>',
 pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 5h4v14h-4zM13.5 5h4v14h-4z"/></svg>',
 eject:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5l8 9H4zM4 16h16v3.5H4z"/></svg>'};
const setIco=(b,i,l)=>{if(!b)return;if(b.dataset.ico!==i){b.innerHTML=ICON[i];b.dataset.ico=i}b.setAttribute('aria-label',l);b.title=l};
const ASH=document.getElementById('ashtray');
const PHONE=matchMedia('(max-width:700px)');
function ashSpot(){if(!ASH)return;const on=document.body.classList.contains('playing'),bar=document.querySelector('#player .now'),h=(PHONE.matches&&document.querySelector('.djrow'))||document.querySelector('.landhead');if(on&&bar){if(ASH.parentNode!==bar)bar.prepend(ASH)}else if(h){if(ASH.parentNode!==h)h.prepend(ASH)}else ASH.remove()}
new MutationObserver(ashSpot).observe(document.body,{attributes:true,attributeFilter:['class']});PHONE.addEventListener('change',ashSpot);
const SLOT=document.createElement('span');SLOT.className='minicd';if(ASH)ASH.prepend(SLOT);
{const openCur=()=>{if(SLOT.dataset.id)nav(SLOT.dataset.id)};SLOT.setAttribute('role','button');SLOT.tabIndex=0;SLOT.title='Open this album';SLOT.setAttribute('aria-label','Open the album that is playing');SLOT.style.cursor='pointer';SLOT.onclick=openCur;SLOT.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCur()}};window.__openCur=openCur}
const INFO=document.createElement('span');INFO.className='lcdinfo';INFO.title='Open this album';INFO.onclick=()=>window.__openCur&&window.__openCur();{const n=document.getElementById('now');if(n)n.before(INFO)}
function slotLabel(){if(!cur)return;bigInfo();const a=cur.a,ss=sidesOf(a),k=ss.indexOf(a)+1;
 if(SLOT.dataset.id!==a.id){SLOT.dataset.id=a.id;const d=el('div',{className:'pdisc'});if(a.cover)d.style.backgroundImage='url(art/'+a.cover+')';SLOT.replaceChildren(d);spin()}
 const t=(a.year?a.year+' \u00b7 ':'')+(ss.length>1?'Album '+k+' of '+ss.length:(a.albumTitle||''));if(INFO.textContent!==t)INFO.textContent=t}
new MutationObserver(slotLabel).observe(document.getElementById('now'),{childList:true,characterData:true,subtree:true});
const ALLSPOT='https://open.spotify.com/playlist/5z063si3vX8Jhbgtv91YTM';
const BIG=el('div',{className:'bigcd'},el('div',{className:'pdisc'})),SIZE=el('button',{className:'sizebtn',type:'button'}),SPL=el('p',{className:'spline'});
{const sp=el('a',{target:'_blank',rel:'noopener'});sp.textContent='Play it in the Spotify app';SPL.append('Want it with your phone locked? ',sp);BIG.append(el('img',{className:'bigwish',src:'art/merry-wishes-gold.webp',alt:'Merry Wishes To You & Yours, Charley (in his handwriting)'}));const XB=el('button',{className:'plx',type:'button',ariaLabel:'Close the player',title:'Close the player',textContent:'\u2715',onclick:()=>document.getElementById('close').click()});P.prepend(XB,SIZE,BIG);P.append(SPL)}
function full(on){P.classList.toggle('full',on);document.documentElement.classList.toggle('plfull',on&&PHONE.matches);SIZE.textContent=on?'▾  Back to the page':'▴  Big CD';SIZE.setAttribute('aria-expanded',on);requestAnimationFrame(()=>{try{dock()}catch(e){}})}
SIZE.onclick=()=>full(!P.classList.contains('full'));
{let y0=null;BIG.addEventListener('touchstart',e=>{y0=e.touches[0].clientY},{passive:true});BIG.addEventListener('touchend',e=>{if(y0!==null&&e.changedTouches[0].clientY-y0>70)full(false);y0=null},{passive:true})}
const MQ=el('div',{className:'mq',ariaHidden:'true'},el('span'));
{const n=document.getElementById('now');n.before(MQ)}
function bigInfo(){if(!cur)return;{const tr=cur.a.tracks[cur.i],k=cur.a.id+cur.i,sp=MQ.firstChild;if(tr&&sp.dataset.t!==k){sp.dataset.t=k;sp.replaceChildren(el('b',{className:'mqt',textContent:tr.n+'. '+tr.title}),el('span',{className:'mqa',textContent:tr.artist}))}}const a=cur.a,d=BIG.firstChild;d.style.backgroundImage=a.cover?'url(art/'+a.cover+')':'';SPL.lastChild.href=(mix||!a.spotify)?ALLSPOT:a.spotify}
{let was=false;new MutationObserver(()=>{const on=document.body.classList.contains('playing');if(on&&!was&&PHONE.matches)full(true);if(!on)full(false);was=on}).observe(document.body,{attributes:true,attributeFilter:['class']})}
PHONE.addEventListener('change',()=>full(P.classList.contains('full')));full(false);

{const d=el('section',{className:'loves'});d.innerHTML=LOVES;const w=d.querySelector('.wall'),row=el('div',{className:'wallrow'});w.replaceWith(row);row.append(w);document.getElementById('memory').before(d)}

const PLANK=`<svg viewBox="0 0 320 104" aria-hidden="true"><defs>
<filter id="bpen" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.12" numOctaves="2" seed="3" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.8 1.5" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="f"/><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="2" seed="5" result="w"/><feDisplacementMap in="f" in2="w" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="bink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<g class="board">
<path d="M10 18 Q160 9 310 15 L312 88 Q160 97 8 90 Z" fill="#d98a3d"/>
<g filter="url(#bpen)"><path d="M10 18 Q160 9 310 15 L312 88 Q160 97 8 90 Z" fill="#e9b26a"/>
<path d="M14 40 Q90 34 170 40 T308 36 M12 66 Q120 74 210 66 T310 70" stroke="#b36a2c" stroke-width="3" fill="none" opacity=".6"/>
<ellipse cx="262" cy="56" rx="7" ry="10" fill="#8c4a1c"/><ellipse cx="128" cy="80" rx="5" ry="7" fill="#8c4a1c"/></g>
<g filter="url(#bink)" fill="none" stroke="#1b1410" stroke-linecap="round" stroke-linejoin="round">
<path d="M10 18 Q160 9 310 15 L312 88 Q160 97 8 90 Z" stroke-width="3"/>
<path d="M14 40 Q90 34 170 40 T308 36" stroke-width="1.2" opacity=".55"/><path d="M12 66 Q120 74 210 66 T310 70" stroke-width="1.2" opacity=".55"/>
<ellipse cx="262" cy="56" rx="7" ry="10" stroke-width="1.6"/><ellipse cx="262" cy="56" rx="12" ry="16" stroke-width="1" opacity=".5"/>
</g>
<g><circle cx="24" cy="28" r="4.5" fill="#9aa0a5" stroke="#1b1410" stroke-width="1.6"/><circle cx="298" cy="26" r="4.5" fill="#9aa0a5" stroke="#1b1410" stroke-width="1.6"/><circle cx="22" cy="78" r="4.5" fill="#9aa0a5" stroke="#1b1410" stroke-width="1.6"/><circle cx="300" cy="78" r="4.5" fill="#9aa0a5" stroke="#1b1410" stroke-width="1.6"/></g>
<g class="knob"><circle cx="70" cy="53" r="30" fill="#f6eedd"/><circle cx="70" cy="53" r="30" fill="none" stroke="#1b1410" stroke-width="3" filter="url(#bink)"/><circle cx="70" cy="53" r="23" fill="none" stroke="#1b1410" stroke-width="1" opacity=".35" filter="url(#bink)"/>
<path d="M61 38 L88 53 L61 68 Z" fill="#d42a30"/><path d="M61 38 L88 53 L61 68 Z" fill="none" stroke="#1b1410" stroke-width="2.6" stroke-linejoin="round" filter="url(#bink)"/></g>
<text x="200" y="66" text-anchor="middle" font-family="Caveat, cursive" font-weight="600" font-size="44" fill="#1b1410">Press Play</text>
</g></svg>`;
function tabsBar(on){return el('nav',{className:'tabs',ariaLabel:'Collections'},el('a',{href:'/',className:on==='xmas'?'on':'',textContent:'Christmas',ariaCurrent:on==='xmas'?'page':null}),el('a',{href:VALS.length?href(VALS[0]):'/#valentine',className:'val'+(on==='val'?' on':''),textContent:"♥ Valentine's Special",ariaCurrent:on==='val'?'page':null}))}
function flow(){
 const albums=[...new Set(A.map(a=>a.album))].map(n=>{const s=sidesOf({album:n});return {a:s[0],songs:s.reduce((k,x)=>k+x.tracks.length,0),discs:s.length}});
 const st=el('div',{className:'stage',tabIndex:0,ariaLabel:'Albums. Use the left and right arrow keys to browse.'}),chips=el('div',{className:'chips',role:'group',ariaLabel:'Pick a year'});
 const nm=el('b'),sb=el('p'),open=el('a',{className:'btn open',textContent:'Open album'}),pl=el('button',{className:'btn play'});pl.innerHTML=ICON.play+'<span>Play this album</span>';
 let cur=Math.floor(Math.random()*albums.length),recs=[],sx=null,moved=false;
 albums.forEach((o,i)=>{const name=o.a.albumTitle||'Christmas '+o.a.year;
  const r=el('div',{className:'rec'},cover(o.a,'Cover of '+name)||cd(o.a,name),el('span',{className:'yr',textContent:o.a.year}));
  r.onclick=()=>{if(moved)return;i===cur?nav(o.a.id):go(i)};st.append(r);recs.push(r);
  chips.append(el('button',{textContent:o.a.year,onclick:()=>go(i)}))});
 const lay=(off=0)=>{const w=st.clientWidth<700?120:170;
  recs.forEach((r,i)=>{const d=i-cur+off,ad=Math.abs(d),sg=Math.sign(d);
   r.style.transform='translateX('+(ad<.01?0:sg*(w*.55+ad*w*.55))+'px) translateZ('+(-Math.min(ad,1)*160-ad*40)+'px) rotateY('+(-sg*Math.min(ad,1)*55)+'deg)';
   r.style.zIndex=100-Math.round(ad*10);r.style.opacity=ad>4.5?0:1;r.style.filter='brightness('+(1-Math.min(ad,3)*.18)+')';r.classList.toggle('on',Math.round(ad*10)===0)})};
 function go(i){cur=Math.max(0,Math.min(albums.length-1,i));lay();const o=albums[cur],a=o.a;
  nm.textContent=a.albumTitle||'Christmas '+a.year;sb.textContent=a.year+' · '+o.songs+' songs'+(o.discs>2?' on '+o.discs+' discs':'');open.href=href(a);
  pl.onclick=()=>{nav(a.id);setTimeout(()=>document.querySelector('.playall')?.click(),80)};
  [...chips.children].forEach((b,k)=>b.setAttribute('aria-pressed',k===cur))}
 const L=el('button',{className:'arrow l',ariaLabel:'Previous album',textContent:'‹',onclick:()=>go(cur-1)}),R=el('button',{className:'arrow r',ariaLabel:'Next album',textContent:'›',onclick:()=>go(cur+1)});
 st.onkeydown=e=>{if(e.key==='ArrowLeft'){go(cur-1);e.preventDefault()}if(e.key==='ArrowRight'){go(cur+1);e.preventDefault()}};
 st.onpointerdown=e=>{sx=e.clientX;moved=false;recs.forEach(r=>r.style.transition='none')};
 st.onpointermove=e=>{if(sx===null)return;const dx=e.clientX-sx;if(Math.abs(dx)>6)moved=true;lay(dx/200)};
 const up=e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;recs.forEach(r=>r.style.transition='');go(cur-Math.round(dx/200));setTimeout(()=>moved=false,0)};
 st.onpointerup=up;st.onpointercancel=up;st.onpointerleave=up;
 requestAnimationFrame(()=>go(cur));addEventListener('resize',()=>lay());
 const grid=el('ul',{className:'shelf allgrid',id:'allalbums',hidden:true});
 albums.forEach(o=>{const a=o.a,name=a.albumTitle||'Christmas '+a.year;grid.append(el('li',{},el('a',{href:href(a)},cover(a,'Cover of '+name)||cd(a,name),el('b',{textContent:name}),a.year+', '+o.songs+' songs')))});
 const see=el('button',{className:'seeall',ariaExpanded:'false'});see.setAttribute('aria-controls','allalbums');see.textContent='See all albums \u25BE';
 see.onclick=()=>{const op=grid.hidden;grid.hidden=!op;see.setAttribute('aria-expanded',op);see.textContent=op?'Hide the list \u25B4':'See all albums \u25BE';if(op)grid.scrollIntoView({behavior:'smooth',block:'start'})};
 const fit=()=>{grid.hidden=PHONE.matches?false:see.getAttribute('aria-expanded')!=='true'};fit();PHONE.addEventListener('change',fit);
 return el('div',{className:'flow'},st,L,R,el('div',{className:'flowinfo'},nm,sb,el('div',{className:'flowbtns'},pl,open)),chips,el('div',{className:'seewrap'},see),grid)}
function valentine(){app.replaceChildren(el('div',{className:'landhead'},el('h1',{className:'script',textContent:"Uncle Charley's Christmas"})),el('section',{className:'albumsec'},tabsBar('val'),el('div',{className:'valsoon'},el('div',{className:'valheart',textContent:'♥',ariaHidden:'true'}),el('b',{textContent:"Charley's Valentine's Special"}),el('p',{textContent:'A one-off he made for Valentine’s Day. Coming soon.'}))));document.title="Valentine's Special - Uncle Charley's Christmas"}
function home(){
 const list=el('section',{className:'albumsec'},tabsBar('xmas'),flow());
 const djb=el('button',{className:'go bigplay plank',onclick:randomize,ariaLabel:'Press play: let Charley DJ, every song from every album, shuffled'});djb.innerHTML=PLANK;
 const dj=el('div',{className:'rand'},el('div',{className:'djbox'},el('div',{className:'djrow'},djb),el('span',{className:'djsub',textContent:'Let Charley DJ: every song from every album, shuffled'})),el('div',{className:'findbox subs'},el('span',{className:'djsub',textContent:'Add the albums to your playlists:'}),el('div',{className:'subbtns'},
  el('a',{className:'subbtn sp',href:'https://open.spotify.com/user/31vslitdm3ylwmhiagfgye54idka',target:'_blank',rel:'noopener',textContent:'Spotify'}),
  el('a',{className:'subbtn yt',href:'https://www.youtube.com/@UncleCharleysChristmas/playlists',target:'_blank',rel:'noopener',textContent:'YouTube'}))));
 const wish=el('img',{className:'mxy wishes',src:'art/merry-wishes-gold.webp',alt:"Merry Wishes To You & Yours, Charley (in his handwriting)"});
 app.replaceChildren((()=>{const h=el('div',{className:'landhead'},el('h1',{className:'script',textContent:"Uncle Charley's Christmas"}));return h})(),
  el('div',{className:'ledewrap'},el('div',{className:'lede'},...window.INTRO.map(t=>el('p',{textContent:t})),el('div',{className:'ledeend'},el('img',{className:'mxy note',src:'art/merry-xmas-yall.webp',alt:"Merry Xmas y'all, in Charley's handwriting"}),el('img',{className:'sig',src:'art/charley-signature-ink.webp',alt:'Charley'})))),dj,list,wish);
 ashSpot();document.title="Uncle Charley's Christmas";
}
function page(a){
 const ol=el('ol');
 a.tracks.forEach((t,i)=>{const b=el('button',{disabled:!can(t)},el('span',{className:'n',textContent:t.n}),el('span',{},t.title,el('small',{textContent:t.artist+(can(t)?'':' (not available to stream)')})),el('time',{textContent:t.sec?time(t.sec):''}));
  b.onclick=()=>{mix=null;LOCAL?playCd(a,i):play(a,i)};const li=el('li',{className:'t'},b);li.dataset.k=a.id+i;ol.append(li)});
 const go=el('button',{className:'go playall'});{const ss=sidesOf(a),k=ss.indexOf(a),n=ss.slice(k).reduce((m,x)=>m+x.tracks.length,0),lbl=ss.length<2?'Play all '+n+' songs':k===0?'Play the whole album':'Play the '+side(a),sub=ss.length<2?'':k===0?(ss.length>2?'All '+ss.length+' discs, '+n+' songs, back to back':'Front and Back, '+n+' songs, no flipping needed'):n+' songs';go.innerHTML=ICON.play+'<span>'+lbl+(sub?'<small>'+sub+'</small>':'')+'</span>';go.setAttribute('aria-label',lbl+(sub?', '+sub:''))}{const fi=a.tracks.findIndex(can);go.disabled=fi<0;go.onclick=()=>{if(fi<0)return;mix=null;play(a,fi)}};
 const acts=el('div',{className:'acts'},LOCAL?'':go);if(a.spotify)acts.append(el('a',{className:'btn',href:a.spotify,target:'_blank',rel:'noopener',textContent:'Listen on Spotify'}));if(a.youtube)acts.append(el('a',{className:'btn',href:a.youtube,target:'_blank',rel:'noopener',textContent:'Watch on YouTube'}));if(a.spotify&&!LOCAL)acts.append(el('p',{className:'applenote',textContent:'On Apple Music? A free playlist-transfer site like TuneMyMusic or Soundiiz can copy the Spotify playlist into your library.'}));
 const total=a.tracks.reduce((s,t)=>s+t.sec,0);
 const name=(a.albumTitle||'Christmas '+a.year),sides=sidesOf(a),flips=el('div',{className:'flips',role:'group',ariaLabel:'Side of the album'});
 sides.forEach(x=>{const b=el('button',{textContent:side(x),onclick:()=>flip(x)});b.dataset.side=x.id;b.setAttribute('aria-pressed',x===a);flips.append(b)});
 if(sides.length>1){const other=sides[(sides.indexOf(a)+1)%sides.length];const fb=el('button',{className:'flipbtn',textContent:sides.length>2?'Go to '+side(other)+' \u2192':'Flip to the '+side(other)+' \u21BB',onclick:()=>flip(other)});LOCAL?acts.prepend(fb):go.after(fb)}
 const art=el('div',{className:'art'});
 if(LOCAL||a.artOk)((arts,wr)=>{const o=[];for(let k=0;k<Math.max(arts.length,wr.length);k++){const pr=[arts[k],wr[k]].filter(Boolean);o.push(...(((k+(a.disc===2?1:0))%2)?pr.reverse():pr))}return o})([[a.cover,'Cover of '+name],...(a.extras||[]).filter(e=>e[2]!=='w')].filter(e=>e[0]),[[a.sleeve,"Charley's printed note for "+name],...(a.extras||[]).filter(e=>e[2]==='w')].filter(e=>e[0])).forEach(([f,alt])=>{if(f)art.append(el('button',{className:'artbtn',ariaLabel:'Enlarge: '+alt,onclick:()=>zoom('art/'+f,alt)},el('img',{className:'cover',src:'art/'+f,alt})))});
 app.replaceChildren(el('div',{className:'page'},a.collection?el('div',{className:'albumsec valtabs'},tabsBar('val')):'',
  el('div',{className:'head'},el('a',{className:'back',href:'/',textContent:'\u2190 All albums'}),el('h1',{textContent:name}),sides.length>1?flips:el('p',{className:'onlyside',textContent:ALL.some(x=>x.album===a.album&&x.disc>1)?side(a):''}),el('p',{className:'count',textContent:`${a.year?a.year+', ':''}${a.tracks.length} songs${a.tracks.every(t=>t.sec)?`, ${Math.round(total/60)} minutes`:''}`})),
  art.children.length?art:'',
  el('div',{className:'cdrow hastv'},tvSet(a,name),el('div',{className:'cdside'},LOCAL?makeDeck(a):'',acts)),el('h2',{className:'listhead'},el('span',{textContent:sides.length>1?'Album '+(sides.indexOf(a)+1)+' of '+sides.length:'The songs'}),el('small',{textContent:sides.length>1?side(a)+', '+a.tracks.length+' songs'+(sides.indexOf(a)===0?(sides.length>2?' \u00b7 the other discs play right after':' \u00b7 the Back plays right after'):''):a.tracks.length+' songs'})),ol));
 document.title=a.title+" | Uncle Charley's Christmas";mark();
}
let flipping=false;
function flip(x){if(flipping||byHash()===x)return;const f=document.querySelector('.flipper');if(calm.matches||!f)return go();
 flipping=true;f.classList.add('out');setTimeout(go,240);
 function go(){flipping=false;if(!document.querySelector('.page'))return;kept=true;nav(x.id)}}
let kept=false;
function zoom(src,alt){
 const L=[...document.querySelectorAll('.page .artbtn img')].map(i=>({src:i.getAttribute('src'),alt:i.alt}));let k=Math.max(0,L.findIndex(x=>x.src===src));if(!L.length)L.push({src,alt});
 const img=el('img'),cnt=el('span',{className:'zcount',ariaLive:'polite'}),pv=el('button',{className:'zarrow zl',ariaLabel:'Previous photo',textContent:'‹'}),nx=el('button',{className:'zarrow zr',ariaLabel:'Next photo',textContent:'›'});
 const show=n=>{k=(n+L.length)%L.length;img.src=L[k].src;img.alt=L[k].alt;cnt.textContent=(k+1)+' of '+L.length};
 pv.onclick=()=>show(k-1);nx.onclick=()=>show(k+1);
 const d=el('dialog',{className:'zoom'+(L.length>1?' multi':'')},el('div',{className:'zstage'},img,...(PHONE.matches?[]:[pv,nx])),el('div',{className:'zbar'},...(PHONE.matches?[pv]:[]),cnt,el('button',{className:'go',textContent:'Close',onclick:()=>d.close()}),...(PHONE.matches?[nx]:[])));
 d.onkeydown=e=>{if(L.length<2)return;if(e.key==='ArrowLeft'){show(k-1);e.preventDefault()}if(e.key==='ArrowRight'){show(k+1);e.preventDefault()}};
 {let x0=null;img.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});img.addEventListener('touchend',e=>{if(x0===null||L.length<2)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45)show(dx<0?k+1:k-1)},{passive:true})}
 show(k);d.onclick=e=>{if(e.target===d)d.close()};d.onclose=()=>d.remove();document.body.append(d);d.showModal()}
function mark(){document.querySelectorAll('li.t').forEach(l=>{const on=cur&&l.dataset.k===cur.a.id+cur.i;l.classList.toggle('on',!!on);on?l.firstChild.setAttribute('aria-current','true'):l.firstChild.removeAttribute('aria-current')})}
function play(a,i){count('play-'+a.id+'-'+(i+1),a.tracks[i].title+', '+a.tracks[i].artist,true);clearTimeout(timer);cur={a,i};P.hidden=false;document.body.classList.add('playing');const t=a.tracks[i];
 document.getElementById('now').textContent=`${t.n}. ${t.title}, ${t.artist}`;mark();
 stopCd();show();
 if(yt&&ready)return yt.loadVideoById(t.yt);if(yt)return;
 if(!window.YT){if(document.getElementById('ytapi'))return;window.onYouTubeIframeAPIReady=make;const s=el('script',{id:'ytapi',src:'https://www.youtube.com/iframe_api'});
  s.onerror=()=>{document.getElementById('now').textContent='YouTube could not load. Check your connection and reload.'};document.body.append(s)}else make();}
// Private home copy only: the public site never sets CD_AUDIO and ships no audio.
// Front ends: turn the disc over and keep playing. Back ends: stop.
let mix=null;
// Randomize all: every song once, in random order, then reshuffle.
// Anonymous counting (GoatCounter). Never in the private copy.
const GC=/^[a-z0-9-]+$/.test(window.GOAT||'')&&!LOCAL,gq=[];let lastPath=null;
function count(path,title,event){if(!GC)return;const v={path,title,event:!!event};window.goatcounter&&goatcounter.count?goatcounter.count(v):gq.push(v)}
function visit(){const a=byHash(),p=a?'/'+a.id:'/';if(p!==lastPath){lastPath=p;count(p,a?a.title:'Home')}}
if(GC){window.goatcounter={no_onload:true};const c=el('script',{async:true,src:'https://gc.zgo.at/count.js'});c.dataset.goatcounter='https://'+window.GOAT+'.goatcounter.com/count';c.onload=()=>{gq.splice(0).forEach(v=>goatcounter.count(v))};document.head.append(c);document.getElementById('privacy').hidden=false;
 setTimeout(()=>fetch('https://'+window.GOAT+'.goatcounter.com/counter/TOTAL.json').then(r=>r.ok?r.json():null).then(j=>{const n=j&&String(j.count||'').trim();if(!n)return;const v=document.getElementById('visits');v.replaceChildren(el('span',{className:'vlabel',textContent:'Folks who\u2019ve dropped by the party'}),el('span',{className:'vcount',textContent:n}));v.hidden=false}).catch(()=>{}),1500)}
function randomize(){count('dj','Let Charley DJ',true);const q=[];A.forEach(a=>a.tracks.forEach((t,i)=>{if(can(t))q.push({a,i})}));
 for(let k=q.length-1;k>0;k--){const j=Math.floor(Math.random()*(k+1));[q[k],q[j]]=[q[j],q[k]]}
 if(!q.length)return;mix={q,k:0};playMix()}
function playMix(){const {a,i}=mix.q[mix.k];LOCAL?playCd(a,i):play(a,i)}
function mixStep(d){const k=mix.k+d;if(k<0)return;if(k>=mix.q.length)return randomize();mix.k=k;playMix()}
function nextSide(){const s=sidesOf(cur.a),n=s[s.indexOf(cur.a)+1];if(!n)return false;
 const watching=byHash()===cur.a;
 if(cdMode)playCd(n);else{const i=n.tracks.findIndex(t=>t.yt);if(i<0)return false;play(n,i)}
 if(watching)flip(n);return true}
function starts(a){let x=0;return a.tracks.map(t=>{const s=x;x+=t.frames/75;return s})}
function playCd(a,i){if(yt&&ready)yt.stopVideo();clearTimeout(timer);
 if(cdMode&&cur&&cur.a===a&&!cdp.error){if(i!==undefined){cdp.currentTime=starts(a)[i];cdp.play().catch(()=>{});track();return}
  cdp.paused?cdp.play().catch(()=>{}):cdp.pause();return}
 if(!cdp){cdp=new Audio();cdp.ontimeupdate=track;cdp.onplay=()=>cheer(true);cdp.onpause=()=>{if(cdMode&&!cdp.ended)cheer(false)};cdp.onended=()=>{if(!cdMode)return;if(mix)mixStep(1);else if(!nextSide())cheer(false)};
  cdp.onerror=()=>{if(cdMode){cheer(false);say('This CD is not on this Mac yet.')}}}
 cdMode=true;cur={a,i:i||0};cdp.src='audio/'+a.id+'.flac';if(i)cdp.addEventListener('loadedmetadata',()=>{if(cur&&cur.a===a)cdp.currentTime=starts(a)[i]},{once:true});cdp.play().catch(()=>{});show();track();mark()}
const say=t=>document.querySelectorAll('#now,.deck .song').forEach(n=>{if(n.textContent!==t)n.textContent=t});
function track(){if(!cdMode||!cur||cdp.error||cdp.seeking&&cdp.readyState<1)return;const s=starts(cur.a);let i=0;while(i+1<s.length&&cdp.currentTime>=s[i+1]-.01)i++;
 if(mix){const m=mix.q[mix.k];if(m.a===cur.a&&cdp.readyState>0&&!cdp.seeking&&cdp.currentTime>=starts(m.a)[m.i]+m.a.tracks[m.i].frames/75-.3)return mixStep(1)}
 const t=cur.a.tracks[i];say(`${t.n}. ${t.title}, ${t.artist}`);if(cur.i!==i){cur.i=i;mark()}deck()}
function deck(){const d=document.querySelector('.deck');if(!d)return;const mine=cdMode&&cur&&d.dataset.id===cur.a.id,r=d.querySelector('input'),len=+r.max,pos=mine?cdp.currentTime:0;
 if(!d.dataset.drag)r.value=pos;r.setAttribute('aria-valuetext',time(Math.floor(pos)));d.querySelector('.at').textContent=time(Math.floor(pos));d.querySelector('.len').textContent=time(Math.round(len));
 const on=mine&&!cdp.paused;setIco(d.querySelector('.pp'),on?'pause':'play',on?'Pause':'Play CD');setIco(d.querySelector('.pv'),'prev','Previous song');setIco(d.querySelector('.nx'),'next','Next song');d.querySelectorAll('.pv,.nx,input').forEach(e=>e.disabled=!mine);d.querySelector('.song').hidden=!mine}
function makeDeck(a){const len=a.tracks.reduce((s,t)=>s+t.frames/75,0),r=el('input',{type:'range',min:0,max:len,step:1,value:0,ariaLabel:'Position in CD'});
 const b=(c,t,f)=>el('button',{className:c,textContent:t,onclick:f});
 const d=el('div',{className:'deck'},el('p',{className:'song'}),r,el('div',{className:'times'},el('span',{className:'at'}),el('span',{className:'len'})),
  el('div',{className:'ctl'},b('pv','Previous',()=>step(-1)),b('pp go','Play CD',()=>{if(!cur||cur.a!==a||!cdMode)mix=null;playCd(a)}),b('nx','Next',()=>step(1))));
 d.dataset.id=a.id;r.oninput=()=>{mix=null;d.dataset.drag=1;d.querySelector('.at').textContent=time(Math.floor(r.value))};
 r.onchange=()=>{delete d.dataset.drag;if(cdMode){cdp.currentTime=+r.value;track()}};return d}
function show(){const d=document.querySelector('.deck'),here=cdMode&&cur&&d&&d.dataset.id===cur.a.id;P.hidden=!cur||!!here;P.classList.toggle('cdmode',cdMode);document.body.classList.toggle('playing',!P.hidden);ashSpot();spin();deck()}
function stopCd(){cdMode=false;if(cdp)cdp.pause();P.classList.remove('cdmode');deck()}
let merry=false,raf=0;const sysCalm=matchMedia('(prefers-reduced-motion: reduce)');let pick=null;try{pick=localStorage.getItem('calm')}catch(e){}const calm={get matches(){return pick===null?sysCalm.matches:pick==='1'}},sky=el('canvas',{id:'snow'}),lights=el('div',{id:'lights'});
sky.setAttribute('aria-hidden','true');lights.setAttribute('aria-hidden','true');document.body.append(sky,lights);
// The string is hung badly on purpose, and differently every visit.
const rnd=(a,b)=>a+Math.random()*(b-a),NS='http://www.w3.org/2000/svg',sv=(t,o)=>{const e=document.createElementNS(NS,t);for(const k in o)e.setAttribute(k,o[k]);return e};
let hungAt=0;
function hang(){const W=document.documentElement.clientWidth,H=innerHeight,big=W>900;hungAt=W;const g=sv('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`}),pts=[];
 const span=(a,b,sag,curl)=>{for(let t=0;t<40;t++){const u=t/40;let x=a[0]+(b[0]-a[0])*u,y=a[1]+(b[1]-a[1])*u+Math.sin(Math.PI*u)*sag;if(curl&&u>.35&&u<.65){const q=(u-.35)/.3*6.283;x+=Math.sin(q)*13;y+=(1-Math.cos(q))*9}pts.push([x,y])}};
 const nails=[];if(big){for(let y=H*rnd(.55,.75);y>90;y-=rnd(110,190))nails.push([rnd(6,20),y])}
 nails.push([rnd(4,16),rnd(4,14)]);const n=Math.max(3,Math.round(W/(big?230:130)));for(let k=1;k<n;k++)nails.push([W*(k+rnd(-.3,.3))/n,rnd(2,16)]);nails.push([W-rnd(6,18),rnd(4,18)]);
 if(big){for(let y=rnd(110,190);y<H*rnd(.4,.85);y+=rnd(110,190))nails.push([W-rnd(6,20),y])}
 const low=Math.floor(rnd(1,n))+(nails.findIndex(p=>p[1]<20)),curl=Math.floor(rnd(0,nails.length-1));
 for(let k=0;k+1<nails.length;k++){const a=nails[k],b=nails[k+1],flat=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1]);span(a,b,flat?(k===low-1?rnd(52,70):rnd(12,34)):rnd(2,14),k===curl)}
 const e=pts[pts.length-1];let tail=[];for(let t=0;t<=12;t++)tail.push([e[0]-t*(big?1.4:.6),e[1]+t*(big?6:2.4)+Math.sin(t/2)*2]);
 const d=a=>a.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
 g.append(sv('path',{d:d(pts.concat(tail)),class:'wire'}));const z=tail[12];g.append(sv('path',{d:`M${z[0]-5} ${z[1]}h10v9h-10zM${z[0]-2.5} ${z[1]+9}v5M${z[0]+2.5} ${z[1]+9}v5`,class:'plug'}));
 const C=['#e8433f','#f2c14e','#4fc26b','#5aa9f0'];let run=0,next=18,last=-1,count=0;const dead=Math.floor(rnd(3,9));
 for(let k=1;k<pts.length;k++){run+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);if(run<next)continue;next=run+rnd(34,big?74:56);let c;do c=Math.floor(rnd(0,4));while(c===last);last=c;count++;
  const r=Math.random(),tilt=r<.72?rnd(-28,28):r<.9?rnd(-95,95):rnd(150,210),out=count===dead;
  const b=sv('g',{transform:`translate(${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)}) rotate(${tilt.toFixed(0)})`,class:out?'bulb out':'bulb'});b.style.setProperty('--c',out?'#4b4d46':C[c]);b.style.setProperty('--d',rnd(-3,0).toFixed(2)+'s');
  b.append(sv('rect',{x:-2.5,y:-2,width:5,height:5,class:'cap'}),sv('ellipse',{cx:0,cy:9.5,rx:5.5,ry:7.5,class:'glass'}),sv('ellipse',{cx:-1.8,cy:6.6,rx:1.3,ry:2.2,class:'glint'}));g.append(b)}
 lights.replaceChildren(g)}
const cb=document.getElementById('calm');function setCalm(){document.body.classList.toggle('calm',calm.matches);cb.textContent=calm.matches?'Turn the snow and lights back on':'Turn off the snow and lights';if(!calm.matches&&merry&&!raf)snow()}
cb.onclick=()=>{pick=calm.matches?'0':'1';try{localStorage.setItem('calm',pick)}catch(e){}setCalm()};
hang();let rh=0;addEventListener('resize',()=>{clearTimeout(rh);rh=setTimeout(()=>{if(Math.abs(document.documentElement.clientWidth-hungAt)>4)hang()},250)});
function spin(){document.querySelectorAll('#player .pdisc').forEach(mc=>mc.classList.toggle('turn',merry&&!!cur));document.querySelectorAll('.page .tvdisc .pdisc').forEach(d=>d.classList.toggle('turn',merry&&!!cur&&cur.a.album===+(d.dataset.album||0)));document.querySelectorAll('.page .disc').forEach(d=>d.classList.toggle('turn',merry&&!!cur&&byHash()===cur.a))}
setCalm();
function cheer(on){merry=on;setIco(document.getElementById('pause'),on?'pause':'play',on?'Pause':'Play');document.body.classList.toggle('merry',on);spin();deck();if(on&&!raf&&!calm.matches)snow()}
function snow(){const c=sky.getContext('2d'),N=innerWidth<700?55:120,f=[...Array(N)].map(()=>({x:Math.random(),y:-Math.random(),r:1.5+Math.random()*3,v:.0006+Math.random()*.0012,w:Math.random()*6}));
 let last=0;(function go(ts){if(sky.width!==innerWidth||sky.height!==innerHeight){sky.width=innerWidth;sky.height=innerHeight}
 const k=last?Math.min(3,(ts-last)/16.7):1;last=ts||0;c.clearRect(0,0,sky.width,sky.height);c.fillStyle='rgba(255,255,255,.85)';let live=false;
 if(calm.matches){raf=0;return}for(const p of f){p.y+=p.v*k;if(p.y>1.02&&merry){p.y=-.02;p.x=Math.random()}if(p.y<=1.02&&(merry||p.y>0))live=true;else continue;
  c.beginPath();c.arc((p.x+Math.sin(p.y*8+p.w)*.015)*sky.width,p.y*sky.height,p.r,0,7);c.fill()}
 if(live)raf=requestAnimationFrame(go);else{raf=0;c.clearRect(0,0,sky.width,sky.height)}})()}
function make(){yt=new YT.Player('yt',{host:'https://www.youtube-nocookie.com',videoId:cur.a.tracks[cur.i].yt,playerVars:{autoplay:1,playsinline:1,rel:0,origin:location.origin},
 events:{onReady:()=>{ready=true;if(cur)yt.loadVideoById(cur.a.tracks[cur.i].yt)},onStateChange:e=>{if(!cdMode)cheer(e.data===1||e.data===3&&merry);if(e.data===1)skips=0;if(e.data===0)step(1)},
 onError:()=>{document.getElementById('now').textContent='This one will not play here. Trying the next song.';if(++skips<4)timer=setTimeout(()=>step(1),2500)}}})}
function step(d){if(!cur)return;if(mix)return mixStep(d);if(cdMode){const s=starts(cur.a),k=cur.i+d;if(s[k]!==undefined){cdp.currentTime=s[k];track()}else if(d>0)nextSide();return}let i=cur.i+d;while(cur.a.tracks[i]&&!can(cur.a.tracks[i]))i+=d;if(cur.a.tracks[i])play(cur.a,i);else if(d>0)nextSide()}
setIco(document.getElementById('prev'),'prev','Previous song');setIco(document.getElementById('next'),'next','Next song');setIco(document.getElementById('close'),'eject','Close player');setIco(document.getElementById('pause'),'pause','Pause');
const pz=document.getElementById('pause');pz.onclick=()=>{if(!cur)return;if(cdMode)cdp.paused?cdp.play().catch(()=>{}):cdp.pause();else if(yt&&ready)yt.getPlayerState()===1?yt.pauseVideo():yt.playVideo()};
document.getElementById('next').onclick=()=>step(1);document.getElementById('prev').onclick=()=>step(-1);
document.getElementById('close').onclick=()=>{mix=null;clearTimeout(timer);stopCd();if(ready)yt.stopVideo();cur=null;cheer(false);P.hidden=true;document.body.classList.remove('playing');mark()};
function paint(a){const T=window.THEMES||{},t=(a&&T[a.album])||T.home||T[1];for(const k in t)document.documentElement.style.setProperty('--'+k,t[k])}
function route(){setTimeout(visit,50);const a=byHash();if(location.hash!=='#valentine'){const want=a?'/'+slug(a)+'/':'/';if(location.pathname!==want||location.href.includes('#'))history.replaceState(history.state,'',want+location.search)}document.querySelector('header').hidden=!a;paint(a);a?page(a):location.hash==='#valentine'?(VALS.length?location.replace('#'+slug(VALS[0])):valentine()):home();show();if(cdMode)track();if(kept){kept=false;if(!calm.matches)document.querySelector('.flipper')?.classList.add('in');document.querySelector(`[data-side="${byHash()?.id}"]`)?.focus({preventScroll:true})}else scrollTo(0,0)}
if(LOCAL)document.getElementById('foot').textContent="Private copy. Play CD plays Charley's disc exactly as burned. Tap a song to jump to it on the disc.";
const M=document.getElementById('memory'),F=document.getElementById('memform'),note=document.getElementById('memnote'),URL_=window.MESSAGE_URL;
M.hidden=!URL_&&!LOCAL;
F.onsubmit=async e=>{e.preventDefault();const b=F.querySelector('button'),v=Object.fromEntries(new FormData(F));v.share=F.elements.share.checked;
 if(!URL_){note.textContent='The memory box is not connected yet. Nothing was sent.';return}
 b.disabled=true;note.textContent='Sending...';
 try{const r=await fetch(URL_,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(v)}),j=await r.json();if(!j.ok)throw 0;F.reset();note.textContent='Thank you. Your message was sent.';count('memory','Memory sent',true)}
 catch(x){note.textContent='Your message did not send. It is still here, so please try again in a moment.'}
 b.disabled=false};
// TV on album pages: wood set whose screen shows the YouTube video (laid over it, never moved) and whose window holds the spinning disc.
const TVSVG=`<svg viewBox="0 0 420 300" aria-hidden="true"><defs><filter id="tvpen" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.12" numOctaves="2" seed="3" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.7 1.45" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter><filter id="tvink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<g filter="url(#tvpen)"><rect x="10" y="44" width="400" height="236" rx="18" fill="#9a6232"/><rect x="24" y="56" width="226" height="212" rx="16" fill="#3a332c"/><circle cx="332" cy="128" r="66" fill="#1d1a17"/><rect x="292" y="206" width="80" height="20" rx="4" fill="#d6b25a"/><circle cx="302" cy="250" r="12" fill="#d9c9a3"/><circle cx="362" cy="250" r="12" fill="#d9c9a3"/><rect x="40" y="280" width="34" height="12" fill="#5a381a"/><rect x="346" y="280" width="34" height="12" fill="#5a381a"/><ellipse cx="210" cy="44" rx="22" ry="8" fill="#555"/></g>
<g filter="url(#tvink)" fill="none" stroke="#1b1410" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M210 40 150 2M210 40 272 6"/><circle cx="150" cy="2" r="4"/><circle cx="272" cy="6" r="4"/><ellipse cx="210" cy="44" rx="22" ry="8"/><rect x="10" y="44" width="400" height="236" rx="18"/><rect x="24" y="56" width="226" height="212" rx="16"/><circle cx="332" cy="128" r="66"/><circle cx="332" cy="128" r="72" stroke="#6b4220" stroke-width="1.6"/><rect x="292" y="206" width="80" height="20" rx="4"/><circle cx="302" cy="250" r="12"/><path d="M302 242v8"/><circle cx="362" cy="250" r="12"/><path d="M368 244l-6 6"/><path d="M40 280h34v12H40zM346 280h34v12h-34z"/><path d="M262 70c20 3 40-2 60 2M262 262c30-2 50 3 70 0" stroke="#6b4220" stroke-width="1.4"/></g>
<text x="332" y="221" text-anchor="middle" font-family="Caveat,cursive" font-size="17" font-weight="600" fill="#3a2410">Charley's</text></svg>`;
function tvSet(a,name){const w=el('div',{className:'tvset'});w.innerHTML=TVSVG;
 const sc=el('button',{className:'tvscreen',ariaLabel:'Play '+name});if(a.cover)sc.append(el('img',{src:'art/'+a.cover,alt:''}));
 sc.append(el('span',{className:'tvplay',ariaHidden:'true'}));sc.querySelector('.tvplay').innerHTML=ICON.play;
 sc.onclick=()=>{const b=document.querySelector('.acts .playall');if(b&&!b.disabled)b.click();else if(LOCAL){const p=document.querySelector('.deck .pp');p&&p.click()}};
 const d=el('div',{className:'tvdisc flipper'}),pd=el('div',{className:'pdisc'});pd.dataset.album=a.album;if(a.cover)pd.style.backgroundImage='url(art/'+a.cover+')';d.append(pd);
 w.append(sc,d);return w}
let docked=false;
function dock(){const f=document.getElementById('frame'),s=document.querySelector('.page .tvscreen');let r=null,ok=false;
 if(f&&s&&cur&&!LOCAL&&!cdMode&&!P.hidden&&!P.classList.contains('full')){const pg=byHash();
  if(pg&&pg.album===cur.a.album){r=s.getBoundingClientRect();ok=r.width>=200&&r.height>=200&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth}}
 if(ok){f.classList.add('docked');f.style.left=r.left+'px';f.style.top=r.top+'px';f.style.width=r.width+'px';f.style.height=r.height+'px'}
 else if(docked||f&&f.classList.contains('docked')){f.classList.remove('docked');f.style.cssText=''}
 docked=ok;document.body.classList.toggle('tvdock',ok);if(s)s.classList.toggle('live',ok)}
{let q=0;const ask=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;dock()})};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);setInterval(dock,500)}
addEventListener('hashchange',route);addEventListener('popstate',()=>{if(!location.hash)route()});route();
})();
// Fly rod scroll bar (desktop): the fly rides the line down the rod as you scroll; drag or click the rod to move.
{const ROD=`<svg class="shaft" viewBox="0 0 36 100" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="rpen" x="-20%" y="0" width="140%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.08" numOctaves="2" seed="4" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -1.6 1.4" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs><polygon points="16.8,0 19.2,0 22,100 14,100" fill="#c98a4b" filter="url(#rpen)"/><polygon points="16.8,0 19.2,0 22,100 14,100" fill="none" stroke="#1b1410" stroke-width="1.1" vector-effect="non-scaling-stroke"/></svg>
<svg class="butt" viewBox="0 0 36 96" aria-hidden="true"><defs><filter id="rink" x="-10%" y="-5%" width="120%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="2.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
<g filter="url(#rpen)"><rect x="14.8" y="0" width="6.4" height="8" fill="#7b2f22"/><rect x="13.4" y="8" width="9.2" height="40" rx="3" fill="#d4a86a"/><rect x="14.4" y="48" width="7.2" height="16" fill="#8d9396"/><circle cx="25" cy="58" r="9" fill="#a9b0b3"/><circle cx="25" cy="58" r="3.4" fill="#5d6366"/><rect x="13.4" y="64" width="9.2" height="16" rx="3" fill="#d4a86a"/></g>
<g filter="url(#rink)" fill="none" stroke="#1b1410" stroke-width="1.3" stroke-linecap="round"><path d="M14.8 0v8M21.2 0v8"/><rect x="13.4" y="8" width="9.2" height="40" rx="3"/><path d="M14.6 16h6.8M14.6 25h6.8M14.6 34h6.8M14.6 42h6.8"/><rect x="14.4" y="48" width="7.2" height="16"/><circle cx="25" cy="58" r="9"/><circle cx="25" cy="58" r="3.4"/><path d="M25 58l5-6"/><rect x="13.4" y="64" width="9.2" height="16" rx="3"/><path d="M15 80q3 8 6 0"/></g></svg>
<span class="guide" style="top:22%"></span><span class="guide" style="top:44%"></span><span class="guide" style="top:64%"></span><span class="guide" style="top:80%"></span>
<i class="line"></i>
<svg class="fly" viewBox="0 0 26 34" aria-hidden="true"><g filter="url(#rpen)"><path d="M13 6c-6 3-9 9-7 15 3-3 5-4 7-4" fill="#c8502a"/><path d="M13 6c6 3 9 9 7 15-3-3-5-4-7-4" fill="#e3b23c"/><ellipse cx="13" cy="15" rx="2.6" ry="6" fill="#3d5a3a"/></g><g filter="url(#rink)" fill="none" stroke="#1b1410" stroke-width="1.2" stroke-linecap="round"><path d="M13 2v4"/><path d="M13 6c-6 3-9 9-7 15 3-3 5-4 7-4M13 6c6 3 9 9 7 15-3-3-5-4-7-4"/><ellipse cx="13" cy="15" rx="2.6" ry="6"/><path d="M13 21v6c0 4 6 4 6 0v-2"/><path d="M19 25l-1.6 1.4"/></g></svg>`;
 const r=document.createElement('div');r.className='rod';r.setAttribute('aria-hidden','true');r.innerHTML=ROD;document.body.append(r);
 const fly=r.querySelector('.fly'),line=r.querySelector('.line');
 const track=()=>r.clientHeight-96-44;
 const pos=()=>{const m=document.documentElement.scrollHeight-innerHeight,f=m>0?scrollY/m:0,y=Math.round(f*track());fly.style.transform=`translateY(${y}px)`;line.style.height=(y+6)+'px';r.classList.toggle('none',m<40)};
 const go=e=>{const b=r.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientY-b.top-17)/track()));scrollTo({top:f*(document.documentElement.scrollHeight-innerHeight)})};
 let drag=false;r.addEventListener('pointerdown',e=>{drag=true;r.setPointerCapture(e.pointerId);go(e);e.preventDefault()});
 r.addEventListener('pointermove',e=>{if(drag)go(e)});r.addEventListener('pointerup',()=>drag=false);r.addEventListener('pointercancel',()=>drag=false);
 addEventListener('scroll',pos,{passive:true});addEventListener('resize',pos);new ResizeObserver(pos).observe(document.body);pos()}

