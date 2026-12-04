const products = [
  ['dome','4 MP Turret Camera','CCTV Cameras',3299,'Indoor or sheltered surveillance','4 MP resolution · Night vision · PoE'],
  ['bullet','4 MP Outdoor Bullet Camera','CCTV Cameras',3799,'Outdoor perimeter monitoring','4 MP resolution · Outdoor housing · PoE'],
  ['nvr','8-Channel Network Video Recorder','Recorders',6499,'Central recording for IP cameras','8 channels · HDMI output · Storage sold separately'],
  ['switch','8-Port PoE Network Switch','Networking',4299,'Power and connect compatible cameras','8 ports · PoE · Desktop enclosure'],
  ['router','Dual-Band Wi-Fi Router','Networking',2499,'Wi-Fi for homes and small offices','2.4 GHz and 5 GHz · Ethernet connections'],
  ['ptz','Outdoor PTZ Camera','CCTV Cameras',8499,'Adjustable viewing for larger areas','Pan and tilt controls · Outdoor housing'],
  ['hdd','2 TB Surveillance Hard Drive','Storage & Accessories',5599,'Add storage to a compatible recorder','2 TB capacity · 3.5-inch SATA drive'],
  ['cat6','Cat6 Ethernet Patch Cable','Storage & Accessories',399,'Connect recorders, routers and network switches','5 m length · RJ45 connectors']
];
const services = [
  ['◉','CCTV installation','Camera placement, cabling, recorder configuration and remote-viewing setup.'],
  ['⌘','Laptop & desktop repairs','Diagnostics, chip-level laptop repairs and desktop troubleshooting.'],
  ['⌁','Networking solutions','Network setup, Wi-Fi coverage, switches and structured cabling.'],
  ['◇','Security & surveillance','Plan coverage for homes, shops, offices and other premises.'],
  ['⚙','IT support & AMC','Ongoing IT support and annual maintenance for your setup.'],
  ['▦','CCTV wholesale & retail','Enquire about bulk quantities and equipment for your next project.']
];
const app = document.querySelector('#app');
const count = document.querySelector('#count');
const money = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0});
const price = amount => money.format(amount);
const load = (key, fallback) => {try {return JSON.parse(localStorage.getItem(key)) ?? fallback} catch {return fallback}};
const stockIds = new Set(products.map(([id])=>id));
const categories = [...new Set(products.map(product=>product[2]))];
const storedProducts = load('saaadya-products',[]);
products.push(...storedProducts);
const escapeHtml = value => value.replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
const imageFor = id => stockIds.has(id) ? id :
  ({'CCTV Cameras':'dome',Recorders:'nvr',Networking:'switch','Storage & Accessories':'cat6'})[products.find(item=>item[0]===id)?.[2]];
const categoryOptions = categories.map(name=>'<option>'+name.replaceAll('&','&amp;')+'</option>').join('');
const whatsapp = 'https://wa.me/918143404143';
const instagram = 'https://www.instagram.com/saaadyas/';
let cart = load('saaadya-cart',{});
let lastOrder = load('saaadya-last-order',null);
let toastTimer;
function notice(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {toast.textContent = ''},2400);
}
function saveCart() {
  localStorage.setItem('saaadya-cart',JSON.stringify(cart));
  count.textContent = products.reduce((sum,[id]) => sum+(cart[id]||0),0);
}
const button = (label, href, alt=false) => '<a class="btn '+(alt?'alt':'')+'" href="'+href+'">'+label+'</a>';
const heading = (title, desc, back='') => '<section class="pagehead"><div class="wrap">'+back+'<h1>'+title+'</h1><p>'+desc+'</p></div></section>';
const section = (inside, modifier='') => '<section class="section '+modifier+'"><div class="wrap">'+inside+'</div></section>';
function card([id,name,category,cost,desc]) {
  return `<article class="card product"><a href="#product/${id}" aria-label="View ${name}"><img src="${imageFor(id)}.webp" alt="${name}" loading="lazy"></a><div class="pad"><div class="meta">${category}</div><h3><a href="#product/${id}">${name}</a></h3><p>${desc}</p><div class="price">${price(cost)}</div><button class="btn alt" data-add="${id}">Add to cart</button></div></article>`;
}
const productGrid = list => '<div class="grid">'+list.map(card).join('')+'</div>';
const serviceGrid = list => '<div class="grid three service-grid">'+list.map(([icon,name,desc])=>`<article class="card pad"><div class="glyph" aria-hidden="true">${icon}</div><h3>${name}</h3><p>${desc}</p><a class="textlink" href="#contact/${encodeURIComponent(name)}">Request a quote</a></article>`).join('')+'</div>';
function teamCard() {
  return `<article class="team-feature">
    <div class="team-photo"><img src="ramasagar.webp" alt="Professional portrait of Damuka Ramasagar" loading="lazy"></div>
    <div class="team-copy"><div class="eyebrow">Based in Bellampalli</div><h2>Meet Ramasagar</h2>
      <p>Damuka Ramasagar is your local point of contact for CCTV, laptop repairs, and Wi-Fi and networking help in Bellampalli and nearby areas.</p>
      <div class="row"><a class="btn" href="${whatsapp}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a><a class="textlink" href="${instagram}" target="_blank" rel="noopener noreferrer">Instagram @saaadyas</a></div>
    </div>
  </article>`;
}
function categoriesPanel() {
  const labels = {
    'CCTV Cameras':['CCTV cameras','dome'],
    Recorders:['Video recorders','nvr'],
    Networking:['Wi-Fi & networking','router'],
    'Storage & Accessories':['Storage & accessories','hdd']
  };
  return '<div class="head"><div><div class="eyebrow">Find the right equipment</div><h2>Shop by category</h2></div></div><div class="grid category-grid">'+categories.map(name=>{
    const [label,image] = labels[name];
    return `<a class="category-tile" href="#shop/${encodeURIComponent(name)}"><img src="${image}.webp" alt="" loading="lazy"><strong>${label}</strong></a>`;
  }).join('')+'</div>';
}
function localHelp() {
  const questions = [
    ['What areas do you cover?','Saaadya serves Bellampalli and surrounding areas in Mancherial District. Call or WhatsApp to check your locality.'],
    ['Can you supply and install CCTV?','Yes. Contact the team for camera selection, installation, or maintenance of an existing setup.'],
    ['What can I share when asking for a quote?','For CCTV, include your locality and the areas you want covered. For repairs, include the device model and what is going wrong.'],
    ['Can I enquire about bulk quantities?','Yes. Share the equipment and quantities you need through the wholesale enquiry option.']
  ];
  return '<div class="head"><div><h2>Before you book</h2></div></div><div class="faq">'+questions.map(([question,answer])=>`<details><summary>${question}</summary><p>${answer}</p></details>`).join('')+'</div>';
}
function serviceShowcase() {
  const featured = [services[0], services[2], services[1]];
  return `<div class="showcase">
    <div class="showcase-stage" aria-hidden="true">
      ${['bullet','router','ramasagar'].map((image,i)=>`<img src="${image}.webp" alt="" loading="lazy" ${i === 0 ? 'class="active"' : ''}>`).join('')}
      <div class="showcase-grid"></div>
      <div class="showcase-meter"><i></i></div>
    </div>
    <div class="showcase-list">${featured.map(([icon,name,desc])=>`<article class="showcase-item">
      <div class="glyph" aria-hidden="true">${icon}</div>
      <h3>${name}</h3><p>${desc}</p>
      <a class="textlink" href="#contact/${encodeURIComponent(name)}">Request a quote</a>
    </article>`).join('')}</div>
  </div>`;
}
const demo = '<p class="notice">Demo catalog. Products, specifications and prices are illustrative.</p>';
const testimonials = () => '<div class="grid three">'+[
  ['Home CCTV installation','“We could see the entrance and parking area from our phones.”'],
  ['Laptop repair','“The team explained the issue and what needed replacing before starting.”'],
  ['Office networking','“We now have better Wi-Fi coverage across the workspace.”']
].map(([title,quote])=>`<article class="card pad"><div class="stars" aria-label="Five stars">★★★★★</div><blockquote>${quote}</blockquote><b>${title}</b><div class="meta">Sample testimonial</div></article>`).join('')+'</div>';
function home() {
  return `<section class="hero">
    <div class="hero-stage" aria-hidden="true">
      <div class="hero-art"></div>
      <div class="hero-grid"></div>
      <div class="optic"><i></i><i></i><i></i><b></b></div>
      <div class="frame"><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="wrap hero-content">
      <div class="eyebrow"><i class="live-dot"></i> CCTV & IT solutions in Bellampalli</div>
      <h1><span>Secure what</span><em>matters.</em></h1>
      <p>Shop CCTV and networking gear. Get it installed locally, or bring your laptop in for a repair.</p>
      <div class="row">${button('Explore the shop','#shop')}${button('Request a quote','#contact',true)}</div>
    </div>
    <a href="#featured" class="scroll-cue" data-scroll><span></span> Explore below</a>
    <div class="hero-caption" aria-hidden="true"><i></i> CCTV / SURVEILLANCE</div>
  </section>
  <div class="strip"><div class="wrap"><span>CCTV installation</span><span>Chip-level repair</span><span>Network setup</span><span>Wholesale & retail</span></div></div>`+
  section('<div id="featured" class="head"><div><div class="eyebrow">Shop equipment</div><h2>Featured products</h2><p>Sample catalog and pricing</p></div><a class="textlink" href="#shop">View all</a></div>'+productGrid(products.slice(0,4)))+
  section('<div class="head"><div><div class="eyebrow">On-site and repair services</div><h2>Get help with your setup</h2></div><a class="textlink" href="#services">All services</a></div>'+serviceShowcase()+'<div class="banner"><div><h3>Buying for multiple sites or in bulk?</h3><p>Tell us what you need for a tailored equipment quote.</p></div>'+button('Wholesale enquiries','#contact/CCTV%20wholesale%20%26%20retail')+'</div>','showcase-section')+
  section(categoriesPanel())+section(teamCard(),'local-section')+
  section('<div class="head"><div><h2>Testimonials</h2><p>Illustrative examples for the client preview.</p></div><a class="textlink" href="#reviews">View all</a></div>'+testimonials())+section(localHelp(),'tint');
}
function shop() {
  return heading('Shop equipment','CCTV cameras, recorders and networking equipment.')+
    section(demo+'<div class="filters"><label>Search products<input type="search" id="query" placeholder="Search cameras, recorders and more"></label><label>Category<select id="category"><option>All categories</option>'+categoryOptions+'</select></label><label>Sort by<select id="sort"><option value="">Featured</option><option value="asc">Price low to high</option><option value="desc">Price high to low</option></select></label></div><p id="results" role="status"></p><div id="catalog"></div>');
}
function filter() {
  const query = document.querySelector('#query').value.toLowerCase().trim();
  const category = document.querySelector('#category').value;
  const sort = document.querySelector('#sort').value;
  const list = products.filter(([,name,type]) => (category==='All categories'||type===category) && (name+' '+type).toLowerCase().includes(query));
  if (sort) list.sort((a,b) => sort==='asc'?a[3]-b[3]:b[3]-a[3]);
  document.querySelector('#results').textContent = list.length+' product'+(list.length===1?'':'s');
  document.querySelector('#catalog').innerHTML = list.length?productGrid(list):'<p>No matching products. Try a different search or category.</p>';
}
function product(id) {
  const found = products.find(entry => entry[0]===id);
  if(!found) return heading('Product unavailable','Browse the demo catalog.','<a class="crumb" href="#shop">Shop equipment</a>');
  const [,name,category,cost,description,specs] = found;
  return heading(name, category,'<a class="crumb" href="#shop">Shop equipment</a>')+section(`<div class="split"><img class="detail-photo" alt="${name}" src="${imageFor(id)}.webp"><div>${demo}<h2>${price(cost)}</h2><p>${description}.</p><h3>Sample specifications</h3><ul>${specs.split(' · ').map(item=>'<li>'+item+'</li>').join('')}</ul><div class="row"><button class="btn" data-add="${id}">Add to cart</button>${button('Ask about installation','#contact/CCTV%20installation',true)}</div></div></div>`);
}
const subtotal = () => products.reduce((sum,[id,,,cost]) => sum+(cart[id]||0)*cost,0);
const summary = (next='') => `<aside class="card pad summary"><h3>Order summary</h3>${products.filter(([id])=>cart[id]).map(([id,name,,cost])=>`<div class="line"><span>${name} × ${cart[id]}</span><b>${price(cost*cart[id])}</b></div>`).join('')}<div class="line"><b>Demo total</b><strong>${price(subtotal())}</strong></div>${next}</aside>`;
function cartPage() {
  const rows = products.filter(([id])=>cart[id]).map(([id,name,,cost])=>`<div class="line"><div><b><a href="#product/${id}">${name}</a></b><p>${price(cost)} each</p><button class="plain" data-remove="${id}">Remove</button></div><label>Quantity<input data-qty="${id}" type="number" min="1" max="99" value="${cart[id]}" aria-label="Quantity for ${name}"></label></div>`).join('');
  return heading('Shopping cart','Review your equipment before checkout.')+section(rows?'<div class="split"><div>'+rows+'</div>'+summary(button('Demo checkout','#checkout'))+'</div>':'<p>Your cart is empty.</p>'+button('Browse products','#shop'));
}
function checkout() {
  if (!subtotal()) return cartPage();
  return heading('Demo checkout','Preview the order flow with sample details.')+section('<p class="notice">Enter sample details only. This preview does not process payments or submit orders.</p><div class="split"><form class="form" id="checkout-form"><label>Full name<input required placeholder="Sample Customer"></label><label>Phone<input required type="tel" placeholder="90000 00000"></label><label>Delivery address<textarea required rows="3" placeholder="Sample address, Bellampalli"></textarea></label><div><button class="btn">Place demo order</button></div></form>'+summary()+'</div>');
}
function confirmation() {
  return heading('Order preview complete','Your demo order was recorded on this device.')+section(lastOrder?'<p>Reference <b>'+lastOrder.reference+'</b> · '+price(lastOrder.total)+'</p>'+button('Continue shopping','#shop') : button('Browse products','#shop'));
}
function contact(requested) {
  return heading('Contact & quotes','Serving Bellampalli and surrounding areas in Mancherial District, Telangana.')+section(`<div class="split"><div class="card pad"><h2>Request a quote</h2><p class="notice">You can preview the form here. Call the team to send a real enquiry.</p><form class="form" id="quote-form"><label>Your name<input required placeholder="Sample Customer"></label><label>Phone<input type="tel" required placeholder="90000 00000"></label><label>What do you need?<select><option>General enquiry</option>${services.map(([,name])=>`<option ${encodeURIComponent(name)===requested?'selected':''}>${name}</option>`).join('')}</select></label><label>Tell us about your request<textarea rows="4" required></textarea></label><div><button class="btn">Preview enquiry</button></div></form><p id="quote-result" role="status"></p></div><aside class="card pad"><h3>Call the team</h3><p>Damuka Ramasagar<br><a class="textlink" href="tel:+918143404143">+91 81434 04143</a></p><p>Lingampalli Ravikumar<br><a class="textlink" href="tel:+919553036648">+91 95530 36648</a></p><p>Bellampalli & surroundings<br>Mancherial District, Telangana</p><div class="row"><a class="btn" href="${whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp the team</a><a class="textlink" href="${instagram}" target="_blank" rel="noopener noreferrer">Instagram</a></div></aside></div>`);
}
function manage() {
  const rows = products.map(([id,name,category,cost])=>`<div class="line"><div><b><a href="#product/${id}">${name}</a></b><p>${category}</p></div><strong>${price(cost)}</strong></div>`).join('');
  return heading('Manage products','Add a sample listing and see it appear in the storefront.')+section(`<p class="notice">Admin preview. Listings are saved in this browser and use category imagery.</p><div class="split"><div class="card pad"><h3>Add a product</h3><form class="form" id="product-form"><label>Product name<input name="name" required maxlength="80"></label><label>Category<select name="category">${categoryOptions}</select></label><label>Price (₹)<input name="price" type="number" required min="1" max="999999"></label><label>Description<input name="description" required maxlength="160"></label><label>Specifications<input name="specs" required maxlength="180"></label><div><button class="btn">Add product</button></div></form></div><div class="card pad"><h3>Catalog</h3>${rows}</div></div>`);
}
function render(moveToTop=true) {
  const [route='home',id] = (location.hash.slice(1)||'home').split('/');
  const routes = {home,shop,product,services:()=>heading('Installation, repair & IT services','For homes, businesses and wholesale customers.')+section(serviceGrid(services)),reviews:()=>heading('Testimonials','Illustrative examples for the client preview.')+section(testimonials()),contact,cart:cartPage,checkout,confirmation,manage,about:()=>heading('Your local tech team','CCTV, repairs and networking in Bellampalli and nearby areas.')+section(teamCard(),'local-section')+section(localHelp())};
  app.innerHTML = (Object.hasOwn(routes,route)?routes[route]:home)(id);
  document.querySelectorAll('nav a').forEach(link=>{
    if (link.hash === '#'+route) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  if(route==='shop') {
    const selected = categories.find(name=>encodeURIComponent(name)===id);
    if (selected) document.querySelector('#category').value=selected;
    filter();
  }
  if(moveToTop) window.scrollTo({top:0,behavior:'instant'});
  observeMotion();
  saveCart();
  scheduleScrollEffects();
}
app.addEventListener('click',event=>{
  const scroll = event.target.closest('[data-scroll]');
  if (scroll) {
    event.preventDefault();
    document.querySelector(scroll.hash)?.scrollIntoView({block:'start'});
    return;
  }
  const add=event.target.closest('[data-add]');
  const remove=event.target.closest('[data-remove]');
  if(add) {
    const id=add.dataset.add;
    cart[id]=Math.min(99,(cart[id]||0)+1);
    saveCart();
    notice('Cart updated');
  }
  if(remove) {
    delete cart[remove.dataset.remove];
    render(false);
  }
});
app.addEventListener('input',event=>{if(event.target.id==='query') filter()});
app.addEventListener('change',event=>{
  const target=event.target;
  if (['category','sort'].includes(target.id)) filter();
  if (target.dataset.qty) {
    cart[target.dataset.qty]=Math.min(99,Math.max(1,Math.round(Number(target.value)||1)));
    render(false);
  }
});
app.addEventListener('submit',event=>{
  event.preventDefault();
  if(event.target.id==='checkout-form'&&subtotal()) {
    lastOrder={reference:'DEMO-'+Date.now().toString().slice(-6),total:subtotal()};
    localStorage.setItem('saaadya-last-order',JSON.stringify(lastOrder));
    cart={};
    saveCart();
    location.hash='confirmation';
  }
  if(event.target.id==='product-form') {
    const fields=new FormData(event.target);
    const item=['demo-'+Date.now(),escapeHtml(fields.get('name').trim()),fields.get('category'),
      Number(fields.get('price')),escapeHtml(fields.get('description').trim()),escapeHtml(fields.get('specs').trim())];
    if(!item[1]||!item[4]||!item[5]) {
      notice('Fill in each product field');
      return;
    }
    storedProducts.push(item);
    products.push(item);
    localStorage.setItem('saaadya-products',JSON.stringify(storedProducts));
    render(false);
    notice('Product added to the catalog');
  }
  if(event.target.id==='quote-form') {
    document.querySelector('#quote-result').textContent='Enquiry preview complete. Call the team to discuss your request.';
  }
});
document.querySelector('#search-link').addEventListener('click',()=>setTimeout(()=>document.querySelector('#query')?.focus(),60));
window.addEventListener('hashchange',()=>render());

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const motionObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('revealed');
    motionObserver.unobserve(entry.target);
  }
}, {rootMargin:'0px 0px -30px 0px'});
function observeMotion() {
  motionObserver.disconnect();
  if (reducedMotion.matches) return;
  for (const element of app.querySelectorAll('.section .head, .section .card, .section .banner, .category-tile, .team-feature')) {
    if (element.getBoundingClientRect().top < innerHeight - 30) continue;
    element.classList.add('reveal');
    motionObserver.observe(element);
  }
}

const desktopShowcase = matchMedia('(min-width: 761px)');
let scrollFrame = 0;
function scheduleScrollEffects() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollEffects);
}
function updateScrollEffects() {
  scrollFrame = 0;
  const distance = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty('--reading-progress', distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0);
  const hero = app.querySelector('.hero');
  if (hero) {
    const offset = Math.min(hero.offsetHeight, Math.max(0, -hero.getBoundingClientRect().top));
    hero.style.setProperty('--hero-shift', reducedMotion.matches ? '0px' : `${offset * .26}px`);
  }
  const stage = app.querySelector('.showcase-stage');
  if (!stage || !desktopShowcase.matches || reducedMotion.matches) return;
  const items = [...app.querySelectorAll('.showcase-item')];
  let active = 0;
  items.forEach((item,index) => {
    if (item.getBoundingClientRect().top < innerHeight * .56) active = index;
  });
  stage.querySelectorAll('img').forEach((image,index) => image.classList.toggle('active', index === active));
  stage.style.setProperty('--service-progress', (active + 1) / items.length);
}
window.addEventListener('scroll',scheduleScrollEffects,{passive:true});
window.addEventListener('resize',scheduleScrollEffects);
reducedMotion.addEventListener('change',scheduleScrollEffects);
render();
