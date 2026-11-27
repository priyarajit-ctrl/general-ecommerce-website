/* Kestrel shared components: header, footer, product card, cart, page logic. */
(()=>{
const P=window.PRODUCTS,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const inr=n=>'₹'+new Intl.NumberFormat('en-IN').format(n);
const find=id=>P.find(p=>p.id===id);
const qs=new URLSearchParams(location.search);

/* ---- cart (localStorage with in-memory fallback) ---- */
let mem={};
const Cart={
 get(){try{return JSON.parse(localStorage.getItem('kestrel-cart'))||mem}catch{return mem}},
 set(c){mem=c;try{localStorage.setItem('kestrel-cart',JSON.stringify(c))}catch{}Cart.badge()},
 add(id,q=1){const c=Cart.get();c[id]=Math.min((c[id]||0)+q,10);Cart.set(c)},
 setQty(id,q){const c=Cart.get();q<1?delete c[id]:c[id]=Math.min(q,10);Cart.set(c)},
 items(){return Object.entries(Cart.get()).map(([id,q])=>({p:find(id),q})).filter(i=>i.p)},
 count(){return Cart.items().reduce((n,i)=>n+i.q,0)},
 totals(){const sub=Cart.items().reduce((n,i)=>n+i.p.price*i.q,0),ship=sub===0||sub>=3000?0:149;return{sub,ship,total:sub+ship}},
 badge(){const n=Cart.count(),c=$('#cart-count');if(c){c.textContent=n;c.parentElement.setAttribute('aria-label',`Cart, ${n} item${n===1?'':'s'}`)}}
};
function toast(t){const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2200)}

/* ---- components ---- */
const bag=p=>`<img src="${p.img}" alt="${p.alt}" width="640" height="640" loading="lazy"${p.ph?` onerror="this.onerror=null;this.src='${p.ph}'"`:''}>`;
function card(p){const u=`product.html?id=${p.id}`;return `<article class="card"><a class="card-img" href="${u}">${p.badge?`<span class="badge">${p.badge}</span>`:''}${bag(p)}</a><div class="card-body"><h3><a href="${u}">${p.name}</a></h3><p class="spec">${p.spec}</p><p class="price"><strong>${inr(p.price)}</strong>${p.was?` <s><span class="sr">Original price </span>${inr(p.was)}</s>`:''}</p><button class="btn btn-out" data-add="${p.id}" aria-label="Add ${p.name} to cart">Add to cart</button></div></article>`}
const cards=l=>l.map(card).join('');

const page=document.body.dataset.page;
const cur=page==='category'?'shop':page;
const nav=(h,t,k)=>`<a href="${h}"${k===cur?' aria-current="page"':''}>${t}</a>`;
const menu=`<details class="menu${cur==='shop'?' on':''}"><summary>Shop</summary><div class="menu-panel"><a class="mh all" href="shop.html">All products</a>${CATS.map(c=>`<div><a class="mh" href="${c.slug}.html">${c.i} ${c.name.replace(/&/g,'&amp;')}</a>${c.subs.filter(t=>P.some(p=>p.cat===c.name&&p.sub===t)).map(t=>`<a href="${c.slug}.html?sub=${encodeURIComponent(t)}">${t.replace(/&/g,'&amp;')}</a>`).join('')}</div>`).join('')}</div></details>`;
$('#site-header').innerHTML=`<a class="skip" href="#main">Skip to content</a><div class="wrap hdr"><a class="logo" href="index.html"><b>K</b>Kestrel</a><form class="search" role="search" action="shop.html"><label class="sr" for="q">Search</label><input id="q" name="q" type="search" placeholder="Search products"><button class="search-submit" type="submit" aria-label="Search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg></button></form><a class="account-btn" href="account.html" aria-label="Sign in" title="Sign in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4.5 21a7.5 7.5 0 0 1 15 0"></path></svg></a><a class="cart-btn" href="cart.html" aria-label="Cart"><svg class="header-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.5L21 8H6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg><span class="count" id="cart-count">0</span></a><nav class="nav" aria-label="Main">${nav('index.html','Home','home')}${menu}${nav('new-arrivals.html','New Arrivals','new-arrivals')}${nav('best-sellers.html','Best Sellers','best-sellers')}${nav('sale.html','Sale','sale')}${nav('about.html','About Us','about')}${nav('contact.html','Contact','contact')}</nav></div>`;
document.addEventListener('click',e=>{const m=$('.menu');if(m&&!m.contains(e.target))m.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('.menu').open=false});
$('#q').value=qs.get('q')||'';
$('#site-footer').innerHTML=`<div class="wrap"><div class="footer-main">
 <div class="footer-brand"><a class="logo" href="index.html"><b>K</b>Kestrel</a><p>Thoughtful picks for the everyday, the away, and everywhere in between.</p><p class="footer-contact">Need a hand? <a href="contact.html">Talk to our team</a></p></div>
 <div class="footer-column"><h2>Shop</h2><nav class="footer-links" aria-label="Shop"><a href="shop.html">All products</a>${CATS.slice(0,6).map(c=>`<a href="${c.slug}.html">${c.name.replace(/&/g,'&amp;')}</a>`).join('')}</nav></div>
 <div class="footer-column"><h2>Customer care</h2><nav class="footer-links" aria-label="Customer care"><a href="support.html#shipping">Shipping information</a><a href="support.html#returns">Returns and exchanges</a><a href="support.html#warranty">Warranty</a><a href="contact.html">Contact us</a><a href="account.html">Your account</a></nav></div>
 <div class="footer-column"><h2>Discover</h2><nav class="footer-links" aria-label="Discover"><a href="new-arrivals.html">New arrivals</a><a href="best-sellers.html">Best sellers</a><a href="sale.html">Sale</a><a href="about.html">About Kestrel</a><a href="index.html#journal-title">From the journal</a><a href="index.html#social-title">Style feed</a></nav></div>
 </div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Kestrel. All rights reserved.</span><span>Made for wherever life takes you.</span></div></div>`;
Cart.badge();

/* ---- global behaviour: add to cart works identically on every page ---- */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-add]');if(!b)return;
 const p=find(b.dataset.add),q=b.dataset.q?+$(b.dataset.q).value:1;
 Cart.add(p.id,q);toast(`${p.name} added to cart`);
});
$$('form[data-demo]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const m=$('.msg',f.parentElement)||$('.msg',f);m.textContent=f.dataset.demo;f.reset()}));

/* ---- pages ---- */
const sl=$('.slider');
if(sl){
 const slides=$$('.slide',sl),dots=$('.dots',sl),box=$('#slides'),pp=$('.pp',sl);
 let i=0,timer,paused=matchMedia('(prefers-reduced-motion:reduce)').matches;
 dots.innerHTML=slides.map((_,k)=>`<button type="button" aria-label="Go to slide ${k+1}"></button>`).join('');
 const show=n=>{i=(n+slides.length)%slides.length;slides.forEach((s,k)=>s.hidden=k!==i);$$('button',dots).forEach((b,k)=>b.setAttribute('aria-current',k===i))};
 const stop=()=>clearInterval(timer),play=()=>{stop();if(!paused)timer=setInterval(()=>show(i+1),6000)};
 const label=()=>{pp.textContent=paused?'Play':'Pause';box.setAttribute('aria-live',paused?'polite':'off')};
 $('.prev',sl).onclick=()=>{show(i-1);play()};$('.next',sl).onclick=()=>{show(i+1);play()};
 dots.onclick=e=>{const k=$$('button',dots).indexOf(e.target.closest('button'));if(k>-1){show(k);play()}};
 pp.onclick=()=>{paused=!paused;label();play()};
 sl.addEventListener('mouseenter',stop);sl.addEventListener('mouseleave',play);sl.addEventListener('focusin',stop);sl.addEventListener('focusout',play);
 show(0);label();play();
}
if($('#best')){
 const track=$('#best'),controls=$$('.best-arrow');
 track.innerHTML=cards(P.slice(0,5));
 const updateBestControls=()=>controls.forEach(b=>{b.disabled=b.dataset.bestDirection==='-1'?track.scrollLeft<=1:track.scrollLeft+track.clientWidth>=track.scrollWidth-1});
 controls.forEach(b=>b.addEventListener('click',()=>track.scrollBy({left:+b.dataset.bestDirection*(track.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})));
 track.addEventListener('scroll',updateBestControls,{passive:true});
 window.addEventListener('resize',updateBestControls);
 updateBestControls();
}

const categoryImages={
  'fashion-clothing':'sage-green-crew-neck-t-shirt.webp',
  'kids-toys':'colorful-building-block-set.webp',
  electronics:'wireless-over-ear-headphones.webp',
  'home-living':'ceramic-table-lamp.webp',
  'beauty-personal-care':'moisturizing-cream-jar.webp',
  'footwear-accessories':'white-low-top-sneakers.webp',
  'sports-fitness':'hex-dumbbell-set.webp',
  'books-stationery':'hardcover-book-set.webp',
  'grocery-food':'fresh-vegetable-basket.webp',
  'pet-supplies':'cat-scratching-post.webp'
};
if($('#catgrid')){
 const track=$('#catgrid'),controls=$$('.category-arrow');
 track.innerHTML=CATS.map(c=>`<a class="ctile theme-${c.slug}" href="${c.slug}.html"><span class="ctile-art"><img src="img/products/${categoryImages[c.slug]}" alt="" width="144" height="144" loading="lazy"></span><span class="ctile-name">${c.name.replace(/&/g,'&amp;')}</span></a>`).join('');
 const updateCategoryControls=()=>controls.forEach(b=>{b.disabled=b.dataset.categoryDirection==='-1'?track.scrollLeft<=1:track.scrollLeft+track.clientWidth>=track.scrollWidth-1});
 controls.forEach(b=>b.addEventListener('click',()=>track.scrollBy({left:+b.dataset.categoryDirection*(track.clientWidth*.75),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})));
 track.addEventListener('scroll',updateCategoryControls,{passive:true});
 window.addEventListener('resize',updateCategoryControls);
 updateCategoryControls();
}
if($('#all-categories')) $('#all-categories').innerHTML=CATS.map(c=>`<a class="all-category-card theme-${c.slug}" href="${c.slug}.html"><img src="img/products/${categoryImages[c.slug]}" alt="" width="640" height="640" loading="lazy"><span class="all-category-content"><span class="all-category-kicker">EXPLORE COLLECTION</span><strong>${c.name.replace(/&/g,'&amp;')}</strong><span class="all-category-description">${c.blurb}</span><b aria-hidden="true">↗</b></span></a>`).join('');
if($('#newgrid')) $('#newgrid').innerHTML=cards(P.filter(p=>p.badge==='New').slice(0,4));

if($('#social-grid')){
 const track=$('#social-grid'),controls=$$('.social-arrow');
 const updateSocialControls=()=>controls.forEach(b=>{b.disabled=b.dataset.socialDirection==='-1'?track.scrollLeft<=1:track.scrollLeft+track.clientWidth>=track.scrollWidth-1});
 controls.forEach(b=>b.addEventListener('click',()=>{const item=track.firstElementChild,step=item?item.getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap):track.clientWidth*.75;track.scrollBy({left:+b.dataset.socialDirection*step,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}));
 track.addEventListener('scroll',updateSocialControls,{passive:true});
 window.addEventListener('resize',updateSocialControls);
 updateSocialControls();
}

let sub=qs.get('sub')||'';const here=CATS.find(c=>c.name===document.body.dataset.cat);
const subs=here?here.subs.filter(t=>P.some(p=>p.cat===here.name&&p.sub===t)):[];
const top=[...P].sort((a,b)=>b.sales-a.sales).slice(0,12);
const LISTS={category:p=>p.cat===document.body.dataset.cat&&(!sub||p.sub===sub),'new-arrivals':p=>p.badge==='New','best-sellers':p=>top.includes(p),sale:p=>p.was};
if(LISTS[page]){
 const sorts={best:(a,b)=>b.sales-a.sales,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,disc:(a,b)=>(1-b.price/b.was)-(1-a.price/a.was)};
 const draw=()=>{$$('[data-i]').forEach(b=>b.setAttribute('aria-pressed',(subs[+b.dataset.i]||'')===sub));const k=$('#sort').value;let l=P.filter(LISTS[page]);if(sorts[k])l=[...l].sort(sorts[k]);
  $('#grid').innerHTML=l.length?cards(l):'<p>Nothing here yet. <a href="shop.html">Browse all products</a>.</p>';
  $('#count').textContent=`${l.length} product${l.length===1?'':'s'}`};
 $('#sort').value={'best-sellers':'best',sale:'disc'}[page]||'featured';
 if(page==='category'){const box=document.createElement('div');box.className='chips';box.style.marginTop='24px';box.setAttribute('role','group');box.setAttribute('aria-label','Subcategory');
  box.innerHTML=['All',...subs].map((t,i)=>`<button class="chip" data-i="${i-1}">${t.replace(/&/g,'&amp;')}</button>`).join('');
  $('.toolbar').before(box);
  box.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;sub=subs[+b.dataset.i]||'';history.replaceState(null,'',location.pathname+(sub?'?sub='+encodeURIComponent(sub):''));draw()})}
 $('#sort').addEventListener('change',draw);draw();
}

if(page==='card'){
 const pick=id=>find(id);
 $('#variants').innerHTML=['voyager-cabin-55','rook-carry-on-pack','rook-daypack-22','tsa-combo-lock'].map(id=>cards([pick(id)])).join('');
 $('#markup').textContent=card(P[0]).replace(/></g,'>\n<');
}

if(page==='shop'){
 let cat=qs.get('cat')||'All',sort=qs.get('sort')||'featured';const term=(qs.get('q')||'').toLowerCase();
 const cats=['All',...CATS.map(c=>c.name)];if(!cats.includes(cat)&&!P.some(p=>p.trip===cat))cat='All';
 $('#chips').innerHTML=cats.map(c=>`<button class="chip" data-cat="${c}">${c}</button>`).join('');
 $('#sort').value=sort;
 const sorts={best:(a,b)=>b.sales-a.sales,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price};
 const draw=()=>{
  let l=P.filter(p=>(cat==='All'||p.cat===cat||p.trip===cat)&&(!term||`${p.name} ${p.spec} ${p.cat} ${p.sub}`.toLowerCase().includes(term)));
  if(sorts[sort])l=[...l].sort(sorts[sort]);
  $('#grid').innerHTML=l.length?cards(l):'<p>No bags match your search. Try another category or clear the search.</p>';
  $('#count').textContent=`${l.length} product${l.length===1?'':'s'}`;
  $('#title').textContent=cat==='All'?'All bags':cat;
  $$('.chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===cat));
  const u=new URLSearchParams();if(cat!=='All')u.set('cat',cat);if(sort!=='featured')u.set('sort',sort);if(term)u.set('q',term);
  history.replaceState(null,'','shop.html'+(u.toString()?'?'+u:''));
 };
 $('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){cat=b.dataset.cat;draw()}});
 $('#sort').addEventListener('change',e=>{sort=e.target.value;draw()});
 draw();
}

if(page==='product'){
 const p=find(qs.get('id')),m=$('#detail');
 if(!p){m.innerHTML='<h1>Product not found</h1><p><a href="shop.html">Back to all bags</a></p>'}
 else{
  document.title=`${p.name} – Kestrel Luggage`;
  m.innerHTML=`<div class="card-img">${p.badge?`<span class="badge">${p.badge}</span>`:''}${bag(p)}</div><div><p class="muted"><a href="${CATS.find(c=>c.name===p.cat).slug}.html">${p.cat}</a></p><h1>${p.name}</h1><p class="spec">${p.spec}</p><p class="price"><strong>${inr(p.price)}</strong>${p.was?` <s><span class="sr">Original price </span>${inr(p.was)}</s> <span class="save">Save ${Math.round((1-p.price/p.was)*100)}%</span>`:''}</p><p>${p.d}</p><div class="buy"><label class="sr" for="qty">Quantity</label><select id="qty">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<option>${n}</option>`)}</select><button class="btn btn-brand" data-add="${p.id}" data-q="#qty">Add to cart</button></div><ul class="ticks"><li>10-year warranty on shell, wheels and zips</li><li>Free shipping over ₹3,000, delivered in 2–4 days</li><li>30-day easy returns</li></ul></div>`;
  $('#related').innerHTML=cards(P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat)).slice(0,4));
 }
}

const summary=()=>{const t=Cart.totals();return `<div class="sum"><span>Subtotal</span><span>${inr(t.sub)}</span></div><div class="sum"><span>Shipping</span><span>${t.ship?inr(t.ship):'Free'}</span></div><div class="sum total"><span>Total</span><span>${inr(t.total)}</span></div>`};

if(page==='cart'){
 const draw=()=>{
  const it=Cart.items();
  $('#lines').innerHTML=it.length?it.map(({p,q})=>`<div class="row"><div class="thumb">${bag(p)}</div><div><a href="product.html?id=${p.id}"><strong>${p.name}</strong></a><div class="spec">${p.spec} · ${inr(p.price)}</div><div class="qty"><button data-q="${p.id}" data-d="-1" aria-label="Decrease quantity of ${p.name}">−</button><span aria-live="polite">${q}</span><button data-q="${p.id}" data-d="1" aria-label="Increase quantity of ${p.name}">+</button> <button class="link" data-rm="${p.id}">Remove</button></div></div><strong>${inr(p.price*q)}</strong></div>`).join(''):'<p>Your cart is empty. <a href="shop.html">Browse all bags</a></p>';
  $('#totals').innerHTML=summary();$('#go').hidden=!it.length;
 };
 $('#lines').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.rm)Cart.setQty(b.dataset.rm,0);else Cart.setQty(b.dataset.q,(Cart.get()[b.dataset.q]||0)+ +b.dataset.d);draw()});
 draw();
}

if(page==='checkout'){
 const it=Cart.items();
 $('#totals').innerHTML=it.map(({p,q})=>`<div class="sum"><span>${p.name} × ${q}</span><span>${inr(p.price*q)}</span></div>`).join('')+summary();
 if(!it.length){$('#form').hidden=true;$('#done').hidden=false;$('#done').innerHTML='<h2>Your cart is empty</h2><p><a href="shop.html">Browse all bags</a> before checking out.</p>'}
 $('#form').addEventListener('submit',e=>{e.preventDefault();
  const n='KST'+Math.floor(100000+Math.random()*900000);Cart.set({});
  $('#form').hidden=true;$('#done').hidden=false;
  $('#done').innerHTML=`<h2>Order placed</h2><p>Thanks, ${$('#name').value}. Your order <strong>${n}</strong> will arrive in 2–4 days. Confirmation goes to ${$('#email').value}.</p><p><a class="btn btn-brand" href="index.html">Back to home</a></p>`;
  $('#totals').innerHTML='';$('#done').focus();
 });
}
})();
