const fs=require('fs'),path=require('path');
const dir=__dirname;
let s=fs.readFileSync(path.join(dir,'build.js'),'utf8');
function rep(a,b){ if(!s.includes(a)) throw new Error('not found: '+a.slice(0,60)); s=s.split(a).join(b); }
function between(a,b,v){ const i=s.indexOf(a), j=s.indexOf(b,i); if(i<0||j<0) throw new Error('range: '+a); s=s.slice(0,i)+v+s.slice(j); }

rep("'/02-COPINI-skin'","'/03-COPINI-skin'");
/* variables */
rep('--main:#2b2220;','--main:#111111;');
rep('--sub:#f1dfd9;','--sub:#ffeef2;');
rep('--point:#a4474f;','--point:#d9577c;');
rep('--bg:#fbf8f5;','--bg:#ffffff;');
rep('--muted:#8a7c77;','--muted:#77706f;');
rep('--line:#e8ddd8;','--line:#ececec;\n  --tile:#f6f4f3;      /* 상품 타일 */');
rep("--font-en:'Cormorant Garamond',Georgia,serif;","--font-en:'Archivo','Pretendard Variable',Helvetica,Arial,sans-serif;");
rep('family=Cormorant+Garamond:wght@400;500;600','family=Archivo:wdth,wght@62..125,400..900');
rep('--fs-hero:64px; --fs-h1:44px; --fs-h2:36px;','--fs-hero:54px; --fs-h1:40px; --fs-h2:28px;');
rep('--fw-medium:500; --fw-bold:700;','--fw-medium:600; --fw-bold:700;');

/* header */
between('const header = `','const footer = `',`const header = \`<header class="header">
  <div class="bar">
    <button class="menu-btn" type="button" aria-label="메뉴 열기"><i class="fa-solid fa-bars"></i></button>
    <nav class="gnb">
      <a href="products.html">SHOP</a>
      <a href="index.html#about">ABOUT</a>
      <a href="notice.html">JOURNAL</a>
      <a href="qna.html">CONTACT</a>
    </nav>
    <a class="logo" href="index.html">COPINI</a>
    <div class="util">
      <a class="hide-m" href="login.html">LOGIN</a>
      <a class="hide-m" href="products.html">SEARCH</a>
      <a href="cart.html">CART (0)</a>
    </div>
  </div>
</header>\`;

\`;
`.replace(/\n\n`;\n$/,'\n'));

/* card */
between('const card = p =>','const grid = list =>',`const SW = {LIP:['#b4555d','#9c3325','#f1a58c','#a96f5c'],FACE:['#efd3b8','#e2bd9c','#caa07d'],CHEEK:['#c9706b','#e8765c','#c98d82'],EYE:['#b59c87','#6f5444','#1d1715']};
const dots = p => \`<span class="dots" aria-hidden="true">\${SW[p.cat].map(c=>\`<i style="background:\${c}"></i>\`).join('')}</span>\`;
const card = p => \`        <li class="item">
          <a href="product-\${p.id}.html">
            <span class="thumb"><img src="images/02-products/item-\${p.id}.jpg" alt="\${p.ko}" width="600" height="600" loading="lazy">\${badges(p)}</span>
            <span class="info">
              <strong class="name">\${p.en}<br>\${p.ko}</strong>
              <span class="price"><b>\${won(p.price)}</b>\${p.was?\`<del>\${won(p.was)}</del>\`:''}</span>
              <span class="meta"><span class="cat">\${p.cat} · \${p.shade}</span><span class="stars">★★★★★</span></span>
              \${dots(p)}
            </span>
          </a>
        </li>\`;
`);

/* style override */
const over=`
/* ===== COPINI 레퍼런스 스타일 ===== */
.header{position:sticky;top:0;background:rgba(255,255,255,.94);border:0;padding:6px 20px;z-index:50}
.header .bar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:56px;padding:0 var(--space-md);border-radius:var(--radius)}
.gnb,.util{font:var(--fw-bold) 12px var(--font-en);letter-spacing:0;gap:var(--space-lg)}
.logo{font:900 24px/1 var(--font-en);font-stretch:125%;letter-spacing:-.01em;padding:0}
.page{max-width:calc(var(--container) + var(--gutter)*2)}
.page-title{text-align:left;font:800 var(--fs-h1)/1.15 var(--font-en);text-transform:uppercase;margin-bottom:var(--space-xs)}
.crumb{text-align:left;font-size:var(--fs-tiny)}
.sec-head{text-align:left}
.sec-head h2{font:800 var(--fs-h2)/1.2 var(--font-en);text-transform:uppercase}
.thumb{background:var(--tile)}
.badges{left:auto;right:12px}
.badge,.badge.new,.badge.sale{background:var(--point);color:#fff;padding:3px 12px;border-radius:var(--radius)}
.info{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px var(--space-xs);padding:var(--space-sm) 4px 0;align-content:start}
.name{margin:0;font-size:var(--fs-small)}
.price{text-align:right;display:flex;flex-direction:column}
.price b{margin:0}
.meta{grid-column:1/-1;display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;align-items:center}
.cat{margin:0}
.stars{font-size:var(--fs-tiny);letter-spacing:1px}
.dots{grid-column:1/-1;display:flex;gap:5px;margin-top:4px}
.dots i{width:12px;height:12px;border-radius:50%;display:block}
.footer{background:var(--sub);color:var(--main)}
.footer h4,.footer .logo,.footer .tel,.footer a:hover{color:var(--main)}
.footer a:hover{color:var(--point)}
.f-top{border-color:rgba(0,0,0,.1)}
.footer .logo{font-size:40px;margin-bottom:var(--space-md)}
@media (max-width:1100px){.gnb{background:#fff;gap:var(--space-md)}}
@media (max-width:700px){.header{padding:4px 6px}.header .bar{padding:0 10px;height:52px}.logo{font-size:19px}.info{grid-template-columns:1fr}.price{text-align:left;flex-direction:row;gap:6px;flex-wrap:wrap}}`;
rep('\nconst header = `','\ncss_over;\nconst header = `');
s=s.replace('\ncss_over;\n','\n');
rep('<style>${css}\n${style}\n</style>','<style>${css}\n${OVER}\n${style}\n</style>');
rep('function page(file',`const OVER = ${JSON.stringify(over)};\nfunction page(file`);
rep('<body>\n${header}',`<body\${file==='index.html'?' class="home"':''}>\n\${header}`);

/* home */
rep('const home = `  <!-- ===== 히어로 ===== -->',`const duo = (p,label) => \`<a class="tile" href="product-\${p}.html"><img src="images/02-products/item-\${p}.jpg" alt="\${label}" width="600" height="600"><span>\${label}</span></a>\`;
const ticker = Array(12).fill('<span>FREE SHIPPING ORDERS OVER 50,000원</span>').join('');
const home = \`  <!-- ===== 히어로 ===== -->`);
const slidesNew=`const slides = [
 ['01','NEW','YOUR LIPS, SIMPLIFIED','Introducing creamy colour combos','products-lip.html'],
 ['02','SIGNATURE','ROSE VEIL','차분한 로즈빛으로 채우는 데일리 립','product-01.html'],
 ['03','SKIN EDIT','SOFT BASE, EVERY DAY','결을 따라 얇게 쌓이는 베이스 컬렉션','products-face.html']];
`;
between('const slides = [','const duo = (p,label)',slidesNew);
rep('images/01-hero/hero-${s[0]}.jpg','images/01-hero/split-${s[0]}.jpg');
rep('<a class="btn" href="${s[4]}">SHOP NOW</a>','<a class="btn" href="${s[4]}">SHOP COMBOS</a>');
between('      <div class="swiper-pagination"></div>','  <!-- ===== 카테고리 ===== -->',`      <div class="swiper-pagination"></div>
    </div>
    <div class="ticker" aria-label="무료배송 안내"><div>\${ticker}</div></div>
  </section>

  <!-- ===== 브랜드 소개 ===== -->
  <section class="section intro reveal" id="about">
    <div class="container">
      <small>POWER PLAY</small>
      <p>Multi-use colour sticks designed to<br>sculpt, flush and define in seconds.<br>Build your Copini combo</p>
      <a href="products.html">SHOP NOW</a>
    </div>
  </section>

  <!-- ===== 베스트 ===== -->
  <section class="section best reveal">
    <div class="container">
      <div class="sec-head"><h2>Best Sellers</h2></div>
      <div class="duo">\${duo('10','Coral Melt · SHOP NOW')}\${duo('04','Nude Trace · SHOP NOW')}</div>
      \${grid([5,1,13,9,3,8,14,12].map(n=>P[n-1]))}
      <div class="more"><a class="btn" href="products.html">VIEW ALL</a></div>
    </div>
  </section>

`);
between('  <!-- ===== 베스트 ===== -->\n  <section class="section best reveal">\n    <div class="container">\n      <div class="sec-head"><h2>Best Sellers</h2><p>','  <!-- ===== 띠배너 2','');
rep("Editor's Pick",'Latest Drops');

rep('const homeCss = `\n','const homeCss = `\n.home .header{position:fixed;left:0;right:0;background:none;padding:6px 20px}\n.home .header .bar{background:rgba(255,255,255,.55);backdrop-filter:blur(10px)}\n.home main>.hero{position:relative}\n.ticker{position:absolute;left:0;right:0;bottom:0;z-index:5;overflow:hidden;white-space:nowrap;background:rgba(255,255,255,.4);backdrop-filter:blur(6px);font:var(--fw-medium) var(--fs-tiny)/32px var(--font-en)}\n.ticker div{display:inline-block;animation:tick 40s linear infinite}\n.ticker span{display:inline-block;padding:0 40px}\n@keyframes tick{to{transform:translateX(-50%)}}\n@media (prefers-reduced-motion:reduce){.ticker div{animation:none}}\n.intro{text-align:center}\n.intro small{font:var(--fw-bold) var(--fs-tiny) var(--font-en)}\n.intro p{font:var(--fw-regular) var(--fs-h1)/1.25 var(--font-en);margin:var(--space-sm) 0 var(--space-md)}\n.intro a{font:var(--fw-bold) var(--fs-small) var(--font-en);text-decoration:underline;text-underline-offset:4px}\n.duo{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-xs);margin-bottom:var(--space-xl)}\n.tile{display:block;position:relative;border-radius:var(--radius);overflow:hidden}\n.tile img{width:100%;aspect-ratio:1;object-fit:cover}\n.tile span{position:absolute;left:16px;right:16px;bottom:16px;text-align:center;line-height:40px;border:1px solid rgba(255,255,255,.9);border-radius:var(--radius);background:rgba(255,255,255,.55);font:var(--fw-medium) var(--fs-small) var(--font-en)}\n@media (max-width:700px){.intro p{font-size:22px}.intro p br{display:none}.tile span{font-size:var(--fs-tiny);left:8px;right:8px;bottom:8px}}\n');
rep('.hero .swiper-slide{position:relative;aspect-ratio:2000/900;overflow:hidden}','.hero .swiper-slide{position:relative;aspect-ratio:2000/900;min-height:520px;overflow:hidden}');
rep('.hero-text{position:absolute;inset:0;display:flex;align-items:center}','.hero-text{position:absolute;inset:0;display:flex;align-items:flex-end;padding-bottom:90px;color:#fff;text-shadow:0 1px 12px rgba(60,30,20,.45)}');
rep('.hero-text .container{width:100%;padding-left:calc(var(--gutter) + 48px)}','.hero-text .container{width:100%;max-width:none}\n.hero-text .btn{background:rgba(255,255,255,.95);border:0;color:var(--main);text-shadow:none;min-width:220px;min-height:44px;font-size:var(--fs-small)}');
rep('color:var(--point);font-weight:var(--fw-bold)}\n.hero-text h2{font:var(--fw-medium) var(--fs-hero)/1.08 var(--font-en);margin:var(--space-sm) 0}','font-weight:var(--fw-medium)}\n.hero-text h2{font:800 var(--fs-hero)/1.1 var(--font-en);margin:4px 0}');
/* mobile hero: 모델 쪽을 보여줌 */
rep('.hero .swiper-slide{aspect-ratio:auto;height:auto;background:var(--sub)}','.hero .swiper-slide{aspect-ratio:3/4;min-height:0}');
between('  .hero .swiper-slide>img{height:auto;','  .hero .swiper-button-prev,',`  .hero .swiper-slide>img{object-position:78% center}
  .hero-text{padding-bottom:64px;text-align:center}
  .hero-text .container{padding:0 var(--gutter)}
`);

/* list: 3열 */
rep('const listCss = `','const listCss = `\n@media (min-width:701px){.grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-xl) var(--space-sm)}}\n.cat-tabs{justify-content:flex-start}');
rep("const name = c==='ALL'?'Shop All':","const name = c==='ALL'?'Shop All Make Up':");

/* detail: 컬러칩 + 아코디언 */
rep('          <dt>수량</dt>','          <dt>컬러</dt><dd>${dots(p)}</dd>\n          <dt>수량</dt>');
rep('aria-label="관심상품"><i class="fa-regular fa-heart"></i></button></div>\n',`aria-label="관심상품"><i class="fa-regular fa-heart"></i></button></div>
        <div class="acc">
          <details open><summary>How To Use</summary><p>\${p.desc} 소량을 먼저 바르고 손끝으로 경계를 두드려 주세요.</p></details>
          <details><summary>Community Tested</summary><p>(테스트 결과 입력 영역)</p></details>
          <details><summary>Application</summary><p>원하는 부위에 얇게 한 번, 필요한 곳에 한 번 더 겹쳐 발라 주세요.</p></details>
          <details><summary>Key Ingredients</summary><p>(전성분 입력 영역)</p></details>
        </div>
`);
rep('const dCss = `','const dCss = `\n.acc{margin-top:var(--space-lg)}\n.acc summary{font:var(--fw-bold) var(--fs-h3) var(--font-en)}\n.acc p{background:none;padding:0;color:var(--muted)}');
rep('.p-info h2{font:var(--fw-medium)','.p-info h2{text-transform:uppercase;font:800');
fs.writeFileSync(path.join(dir,'build3.js'),s);
