const fs = require('fs'), path = require('path');
const base = require('path').join(__dirname, '..').replace(/\/g, '/');
const out = base + '/03-COPINI-skin';
fs.mkdirSync(out, { recursive: true });
fs.cpSync(base + '/01-COPINI', out + '/images', { recursive: true });

const P = [
 ['Rose Veil','로즈 베일 립스틱','Dusty Rose','LIP',24000,28000,'부드러운 로즈빛이 입술의 윤곽을 차분하게 채워요.'],
 ['Brick Wash','브릭 워시 립 틴트','Brick Red','LIP',19000,0,'맑은 벽돌색 레드가 얇게 겹쳐지는 리퀴드 컬러예요.'],
 ['Peach Dew','피치 듀 립 오일','Clear Peach','LIP',18000,22000,'투명한 피치 광택이 입술의 생기를 더해 주어요.'],
 ['Nude Trace','누드 트레이스 립 펜슬','Nude Brown','LIP',14000,0,'누드 브라운으로 입술선에 은은한 그림자를 더해요.'],
 ['Cloud Cushion','클라우드 스킨 쿠션','Soft Beige','FACE',32000,38000,'보드랍고 얇게 피부 결을 따라 밀착되는 쿠션이에요.'],
 ['Silk Base','실크 베이스 파운데이션','Natural Beige','FACE',34000,0,'차분한 베이지 베이스로 피부 표현의 바탕을 정돈해요.'],
 ['Spot Edit','스팟 에디트 컨실러','Light Sand','FACE',17000,21000,'밝은 샌드 컬러로 원하는 부위만 톤을 섬세하게 정리해요.'],
 ['Soft Set','소프트 셋 루스 파우더','Veil Ivory','FACE',23000,0,'가벼운 아이보리 파우더로 베이스의 마지막 질감을 정리해요.'],
 ['Petal Press','페탈 프레스 파우더 블러쉬','Muted Rose','CHEEK',21000,26000,'잔잔한 장밋빛이 두 볼 위에 보송하게 번지는 블러쉬예요.'],
 ['Coral Melt','코랄 멜트 치크 스틱','Soft Coral','CHEEK',20000,0,'따뜻한 코랄 컬러가 피부 위에 부드러운 생기를 더해요.'],
 ['Rose Drop','로즈 드롭 리퀴드 블러쉬','Rose Beige','CHEEK',22000,0,'로즈 베이지 한 방울로 은은한 혈색을 연출해요.'],
 ['Halo Light','헤일로 라이트 하이라이터','Champagne','CHEEK',25000,30000,'샴페인빛 광이 빛을 받는 각도에 따라 은은하게 드러나요.'],
 ['Taupe Study','토프 스터디 아이 팔레트','Taupe Quad','EYE',36000,42000,'맑은 베이지부터 깊은 브라운까지 네 가지 음영을 담았어요.'],
 ['Lash Form','래쉬 폼 마스카라','Deep Brown','EYE',19000,0,'깊은 브라운 컬러가 속눈썹의 결을 또렷하게 살려요.'],
 ['Ink Line','잉크 라인 리퀴드 아이라이너','Soft Black','EYE',16000,20000,'섬세한 펜촉 팁으로 눈매를 따라 가는 선을 그릴 수 있어요.'],
 ['Brow Sketch','브로우 스케치 듀오','Ash Brown','EYE',15000,0,'애쉬 브라운 펜슬과 스크류 브러시로 눈썹 결을 정리해요.']
].map((a,i)=>({n:i+1,id:String(i+1).padStart(2,'0'),en:a[0],ko:a[1],shade:a[2],cat:a[3],price:a[4],was:a[5],desc:a[6],isNew:[3,4,7,10,11,14,16,2].includes(i+1)}));
const won = v => v.toLocaleString('en-US') + '원';
const off = p => Math.round((1 - p.price / p.was) * 100);
const badges = p => (p.isNew||p.was) ? `<span class="badges">${p.isNew?'<em class="badge new">NEW</em>':''}${p.was?`<em class="badge sale">${off(p)}%</em>`:''}</span>` : '';

const SW = {LIP:['#b4555d','#9c3325','#f1a58c','#a96f5c'],FACE:['#efd3b8','#e2bd9c','#caa07d'],CHEEK:['#c9706b','#e8765c','#c98d82'],EYE:['#b59c87','#6f5444','#1d1715']};
const dots = p => `<span class="dots" aria-hidden="true">${SW[p.cat].map(c=>`<i style="background:${c}"></i>`).join('')}</span>`;
const card = p => `        <li class="item">
          <a href="product-${p.id}.html">
            <span class="thumb"><img src="images/02-products/item-${p.id}.jpg" alt="${p.ko}" width="600" height="600" loading="lazy">${badges(p)}</span>
            <span class="info">
              <strong class="name">${p.en}<br>${p.ko}</strong>
              <span class="price"><b>${won(p.price)}</b>${p.was?`<del>${won(p.was)}</del>`:''}</span>
              <span class="meta"><span class="cat">${p.cat} · ${p.shade}</span><span class="stars">★★★★★</span></span>
              ${dots(p)}
            </span>
          </a>
        </li>`;
const grid = list => `<ul class="grid">
${list.map(card).join('\n')}
      </ul>`;

const css = `
:root{
  /* ===== 색상 : 여기만 바꾸면 전체 적용 ===== */
  --main:#111111;      /* 메인색: 글자·푸터 */
  --sub:#ffeef2;       /* 서브색: 연한 면 */
  --point:#d9577c;     /* 포인트색: 버튼·가격·배지·링크호버 */
  --bg:#ffffff;        /* 배경색 */
  --surface:#ffffff;
  --muted:#77706f;
  --line:#ececec;
  --tile:#f6f4f3;      /* 상품 타일 */
  /* ===== 간격 ===== */
  --section-space:120px;  /* 섹션별 간격 */
  --space-xs:8px; --space-sm:16px; --space-md:24px; --space-lg:40px; --space-xl:64px;
  --gutter:32px;          /* 좌우 여백 */
  --container:1500px;
  /* ===== 글자 크기(계층) ===== */
  --fs-hero:54px; --fs-h1:40px; --fs-h2:28px; --fs-h3:22px; --fs-body:15px; --fs-small:13px; --fs-tiny:11px;
  /* ===== 두께 ===== */
  --fw-light:300; --fw-regular:400; --fw-medium:600; --fw-bold:700;
  /* ===== 모서리 ===== */
  --radius:8px;
  --font-ko:'Pretendard Variable',Pretendard,-apple-system,'Malgun Gothic',sans-serif;
  --font-en:'Archivo','Pretendard Variable',Helvetica,Arial,sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--main);font:var(--fw-regular) var(--fs-body)/1.65 var(--font-ko);word-break:keep-all}
img{display:block;max-width:100%;height:auto}
a{color:inherit;text-decoration:none}
a:hover{color:var(--point)}
ul,ol{list-style:none}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
.container{max-width:calc(var(--container) + var(--gutter)*2);margin:0 auto;padding:0 var(--gutter)}
.en{font-family:var(--font-en)}
.blind{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
/* header */
.topbar{background:var(--point);color:#fff;text-align:center;font-size:var(--fs-small);padding:var(--space-xs)}
.header{background:var(--bg);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:50}
.header .container{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:84px;gap:var(--space-sm)}
.logo{grid-column:2;font:var(--fw-medium) 34px/1 var(--font-en);letter-spacing:.2em;padding-left:.2em}
.gnb{grid-column:1;grid-row:1;display:flex;gap:var(--space-md);font:var(--fw-medium) var(--fs-small) var(--font-ko);letter-spacing:.06em;white-space:nowrap}
.util{grid-column:3;grid-row:1;justify-self:end;display:flex;gap:var(--space-md);align-items:center;font-size:var(--fs-small)}
.util i{font-size:17px}
.menu-btn{display:none;background:none;border:0;font-size:20px;justify-self:start}
/* footer */
.footer{background:var(--main);color:#cfc3be;margin-top:var(--section-space);padding:var(--space-xl) 0 var(--space-lg);font-size:var(--fs-small)}
.footer a:hover{color:#fff}
.f-top{display:grid;grid-template-columns:2fr 1fr 1fr 1.4fr;gap:var(--space-lg);padding-bottom:var(--space-lg);border-bottom:1px solid rgba(255,255,255,.14)}
.footer h4{color:#fff;font-weight:var(--fw-medium);margin-bottom:var(--space-sm);letter-spacing:.08em}
.footer .logo{display:block;color:#fff;margin-bottom:var(--space-sm)}
.footer .tel{font:var(--fw-medium) var(--fs-h2) var(--font-en);color:#fff}
.f-bottom{padding-top:var(--space-md);display:flex;justify-content:space-between;flex-wrap:wrap;gap:var(--space-sm)}
.sns{display:flex;gap:var(--space-md);font-size:18px}
/* common */
.section{margin-top:var(--section-space)}
.sec-head{text-align:center;margin-bottom:var(--space-lg)}
.sec-head h2{font:var(--fw-medium) var(--fs-h2)/1.2 var(--font-en)}
.sec-head p{color:var(--muted);font-size:var(--fs-small);margin-top:var(--space-xs)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 var(--space-lg);border:1px solid var(--main);border-radius:var(--radius);background:transparent;font-weight:var(--fw-medium);transition:.25s}
.btn:hover{border-color:var(--point);color:var(--point)}
.btn-point{background:var(--point);border-color:var(--point);color:#fff}
.btn-point:hover{color:#fff;filter:brightness(.9)}
.btn-sm{min-height:36px;padding:0 var(--space-sm);font-size:var(--fs-small)}
.more{text-align:center;margin-top:var(--space-lg)}
/* product card */
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space-xl) var(--space-md)}
.item a{display:block}
.thumb{display:block;position:relative;aspect-ratio:1;border-radius:var(--radius);overflow:hidden;background:var(--sub)}
.thumb img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.item a:hover img{transform:scale(1.04)}
.badges{position:absolute;left:12px;top:12px;display:flex;gap:4px}
.badge{font-style:normal;font-size:var(--fs-tiny);font-weight:var(--fw-bold);padding:2px 8px;border-radius:var(--radius)}
.badge.new{background:var(--surface);color:var(--point)}
.badge.sale{background:var(--point);color:#fff}
.cat{display:block;margin-top:var(--space-sm);font-size:var(--fs-tiny);color:var(--muted);letter-spacing:.08em;text-transform:uppercase}
.name{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-weight:var(--fw-medium);margin:4px 0}
.price b{color:var(--point);font-weight:var(--fw-bold);margin-right:var(--space-xs)}
.price del{color:var(--muted);font-size:var(--fs-small)}
/* sub page */
.page{padding-top:var(--space-xl)}
.page-title{text-align:center;font:var(--fw-medium) var(--fs-h1)/1.2 var(--font-en);margin-bottom:var(--space-sm)}
.crumb{text-align:center;color:var(--muted);font-size:var(--fs-small);margin-bottom:var(--space-lg)}
.tbl{width:100%;border-collapse:collapse;border-top:2px solid var(--main);background:var(--surface)}
.tbl th,.tbl td{padding:var(--space-sm) var(--space-xs);border-bottom:1px solid var(--line);text-align:center}
.tbl th{font-weight:var(--fw-medium);font-size:var(--fs-small);background:var(--sub)}
.tbl td.left{text-align:left}
.field{width:100%;height:50px;padding:0 var(--space-sm);border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}
textarea.field{height:260px;padding:var(--space-sm);resize:vertical}
.paging{display:flex;justify-content:center;gap:var(--space-xs);margin-top:var(--space-xl)}
.paging a{width:38px;height:38px;display:flex;align-items:center;justify-content:center;border:1px solid var(--line);border-radius:var(--radius)}
.paging a.on{background:var(--point);border-color:var(--point);color:#fff}
/* motion */
.js .reveal{opacity:0;transform:translateY(32px);transition:opacity .7s,transform .7s}
.js .reveal.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.js .reveal{opacity:1;transform:none;transition:none}}
@media (max-width:1100px){
  :root{--section-space:80px;--fs-hero:44px;--fs-h1:34px;--fs-h2:30px;--gutter:20px}
  .grid{grid-template-columns:repeat(3,minmax(0,1fr))}
  .menu-btn{display:block;grid-column:1;grid-row:1}
  .gnb{display:none;position:absolute;left:0;right:0;top:100%;background:var(--bg);flex-direction:column;padding:var(--space-md);border-bottom:1px solid var(--line)}
  .gnb.open{display:flex}
  .f-top{grid-template-columns:1fr 1fr}
}
@media (max-width:700px){
  :root{--section-space:60px;--fs-hero:30px;--fs-h1:28px;--fs-h2:26px;--fs-body:14px;--gutter:16px}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-lg) 10px}
  .header .container{height:64px}
  .logo{font-size:25px}
  .util{gap:var(--space-sm)}
  .util .hide-m{display:none}
}`;

const header = `<header class="header">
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
</header>`;
const footer = `<footer class="footer">
  <div class="container">
    <div class="f-top">
      <div><a class="logo" href="index.html">COPINI</a><p>매일의 얼굴에 스며드는 차분한 컬러.<br>코피니 뷰티 컬렉션.</p></div>
      <div><h4>SHOP</h4><ul><li><a href="products-lip.html">Lip</a></li><li><a href="products-face.html">Face</a></li><li><a href="products-cheek.html">Cheek</a></li><li><a href="products-eye.html">Eye</a></li></ul></div>
      <div><h4>COMMUNITY</h4><ul><li><a href="notice.html">공지사항</a></li><li><a href="review.html">상품후기</a></li><li><a href="qna.html">상품문의</a></li><li><a href="faq.html">자주 묻는 질문</a></li></ul></div>
      <div><h4>CUSTOMER CENTER</h4><p class="tel">0000-0000</p><p>평일 10:00 - 17:00 (점심 12:00 - 13:00)<br>주말·공휴일 휴무</p></div>
    </div>
    <div class="f-bottom">
      <p>상호 COPINI · 대표 000 · 사업자등록번호 000-00-00000 · 통신판매업 제0000호<br>주소 (입력) · 이용약관 · <strong>개인정보처리방침</strong><br>© COPINI. All rights reserved.</p>
      <div class="sns"><a href="#" aria-label="인스타그램"><i class="fa-brands fa-instagram"></i></a><a href="#" aria-label="유튜브"><i class="fa-brands fa-youtube"></i></a><a href="#" aria-label="카카오톡"><i class="fa-solid fa-comment"></i></a></div>
    </div>
  </div>
</footer>`;

const js = `<script>
document.querySelector('.menu-btn').addEventListener('click',function(){document.querySelector('.gnb').classList.toggle('open')});
(function(){
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
  var io=new IntersectionObserver(function(list){list.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.05});
  els.forEach(function(e){io.observe(e)});
})();
</script>`;

const OVER = "\n/* ===== COPINI 레퍼런스 스타일 ===== */\n.header{position:sticky;top:0;background:rgba(255,255,255,.94);border:0;padding:6px 20px;z-index:50}\n.header .bar{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;height:56px;padding:0 var(--space-md);border-radius:var(--radius)}\n.gnb,.util{font:var(--fw-bold) 12px var(--font-en);letter-spacing:0;gap:var(--space-lg)}\n.logo{font:900 24px/1 var(--font-en);font-stretch:125%;letter-spacing:-.01em;padding:0}\n.page{max-width:calc(var(--container) + var(--gutter)*2)}\n.page-title{text-align:left;font:800 var(--fs-h1)/1.15 var(--font-en);text-transform:uppercase;margin-bottom:var(--space-xs)}\n.crumb{text-align:left;font-size:var(--fs-tiny)}\n.sec-head{text-align:left}\n.sec-head h2{font:800 var(--fs-h2)/1.2 var(--font-en);text-transform:uppercase}\n.thumb{background:var(--tile)}\n.badges{left:auto;right:12px}\n.badge,.badge.new,.badge.sale{background:var(--point);color:#fff;padding:3px 12px;border-radius:var(--radius)}\n.info{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px var(--space-xs);padding:var(--space-sm) 4px 0;align-content:start}\n.name{margin:0;font-size:var(--fs-small)}\n.price{text-align:right;display:flex;flex-direction:column}\n.price b{margin:0}\n.meta{grid-column:1/-1;display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px;align-items:center}\n.cat{margin:0}\n.stars{font-size:var(--fs-tiny);letter-spacing:1px}\n.dots{grid-column:1/-1;display:flex;gap:5px;margin-top:4px}\n.dots i{width:12px;height:12px;border-radius:50%;display:block}\n.footer{background:var(--sub);color:var(--main)}\n.footer h4,.footer .logo,.footer .tel,.footer a:hover{color:var(--main)}\n.footer a:hover{color:var(--point)}\n.f-top{border-color:rgba(0,0,0,.1)}\n.footer .logo{font-size:40px;margin-bottom:var(--space-md)}\n@media (max-width:1100px){.gnb{background:#fff;gap:var(--space-md)}}\n@media (max-width:700px){.header{padding:4px 6px}.header .bar{padding:0 10px;height:52px}.logo{font-size:19px}.info{grid-template-columns:1fr}.price{text-align:left;flex-direction:row;gap:6px;flex-wrap:wrap}}";
function page(file, title, body, style='', script='', head='') {
  fs.writeFileSync(path.join(out, file), `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | COPINI</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
${head}<style>${css}
${OVER}
${style}
</style>
<script>document.documentElement.className='js'</script>
</head>
<body${file==='index.html'?' class="home"':''}>
${header}

<main>
${body}
</main>

${footer}
${script}${js}
</body>
</html>
`);
}
const sub = (title, crumb, inner) => `  <div class="container page">
    <h1 class="page-title">${title}</h1>
    <p class="crumb">HOME &gt; ${crumb}</p>
${inner}
  </div>`;

/* ---------- index ---------- */
const slides = [
 ['01','NEW','YOUR LIPS, SIMPLIFIED','Introducing creamy colour combos','products-lip.html'],
 ['02','SIGNATURE','ROSE VEIL','차분한 로즈빛으로 채우는 데일리 립','product-01.html'],
 ['03','SKIN EDIT','SOFT BASE, EVERY DAY','결을 따라 얇게 쌓이는 베이스 컬렉션','products-face.html']];
const duo = (p,label) => `<a class="tile" href="product-${p}.html"><img src="images/02-products/item-${p}.jpg" alt="${label}" width="600" height="600"><span>${label}</span></a>`;
const ticker = Array(12).fill('<span>FREE SHIPPING ORDERS OVER 50,000원</span>').join('');
const home = `  <!-- ===== 히어로 ===== -->
  <section class="hero">
    <div class="swiper hero-swiper">
      <div class="swiper-wrapper">
${slides.map(s=>`        <div class="swiper-slide">
          <img src="images/01-hero/split-${s[0]}.jpg" alt="${s[3]}" width="2000" height="900">
          <div class="hero-text"><div class="container"><span>${s[1]}</span><h2>${s[2]}</h2><p>${s[3]}</p><a class="btn" href="${s[4]}">SHOP COMBOS</a></div></div>
        </div>`).join('\n')}
      </div>
      <div class="swiper-pagination"></div>
    </div>
    <div class="ticker" aria-label="무료배송 안내"><div>${ticker}</div></div>
  </section>

  <!-- ===== 브랜드 소개 ===== -->
  <section class="section intro reveal" id="about">
    <div class="container">
      <small>POWER PLAY</small>
      <p>Multi-use colour sticks designed to <br>sculpt, flush and define in seconds. <br>Build your Copini combo</p>
      <a href="products.html">SHOP NOW</a>
    </div>
  </section>

  <!-- ===== 베스트 ===== -->
  <section class="section best reveal">
    <div class="container">
      <div class="sec-head"><h2>Best Sellers</h2></div>
      <div class="duo">${duo('10','Coral Melt · SHOP NOW')}${duo('04','Nude Trace · SHOP NOW')}</div>
      ${grid([5,1,13,9,3,8,14,12].map(n=>P[n-1]))}
      <div class="more"><a class="btn" href="products.html">VIEW ALL</a></div>
    </div>
  </section>

  <!-- ===== 카테고리 ===== -->
  <section class="section category reveal">
    <div class="container">
      <div class="sec-head"><h2>Shop by Category</h2><p>원하는 부위부터 골라보세요</p></div>
      <ul class="cate">
${['lip','face','cheek','eye'].map(c=>`        <li><a href="products-${c}.html"><img src="images/05-category/${c}.jpg" alt="${c} 카테고리" width="600" height="450" loading="lazy"><strong class="en">${c[0].toUpperCase()+c.slice(1)}</strong></a></li>`).join('\n')}
      </ul>
    </div>
  </section>

  <!-- ===== 추천상품 ===== -->
  <section class="section recommend reveal">
    <div class="container">
      <div class="sec-head"><h2>Latest Drops</h2><p>지금 추천하는 코피니의 컬러</p></div>
      ${grid([1,5,9,13,2,6,12,15].map(n=>P[n-1]))}
    </div>
  </section>

  <!-- ===== 띠배너 1 ===== -->
  <section class="section promo promo-1 reveal">
    <div class="container">
      <a class="banner" href="products-lip.html">
        <img src="images/04-campaign/banner-01.jpg" alt="립 컬러 기획전" width="1500" height="420" loading="lazy">
        <span class="banner-text"><small>SPECIAL EDIT</small><strong>The Lip Library</strong><em>나에게 맞는 무드의 립 컬러</em></span>
      </a>
    </div>
  </section>

  <!-- ===== 신상품 ===== -->
  <section class="section new-arrival reveal">
    <div class="container">
      <div class="sec-head"><h2>New Arrivals</h2><p>새로 도착한 제품</p></div>
      ${grid(P.filter(p=>p.isNew))}
    </div>
  </section>

  <!-- ===== 띠배너 2 (룩북) ===== -->
  <section class="section promo promo-2 reveal">
    <div class="container">
      <a class="banner" href="products-face.html">
        <img src="images/04-campaign/banner-02.jpg" alt="글로우 룩북" width="1500" height="420" loading="lazy">
        <span class="banner-text"><small>LOOKBOOK</small><strong>Skin in Light</strong><em>빛을 머금은 피부 표현</em></span>
      </a>
    </div>
  </section>

  <!-- ===== 팝업 400x300 2개 (사용하지 않으면 이 블록 삭제) ===== -->
  <div class="popups">
${[['01','선물 포장 기획전','products-cheek.html'],['02','새로운 컬러 텍스처','products-lip.html']].map(p=>`    <div class="popup" id="popup-${p[0]}" role="dialog" aria-label="${p[1]}">
      <a href="${p[2]}"><img src="images/04-campaign/popup-${p[0]}.jpg" alt="${p[1]}" width="400" height="300"></a>
      <div class="popup-bar"><button type="button" data-today>오늘 하루 보지 않기</button><button type="button" data-close>닫기</button></div>
    </div>`).join('\n')}
  </div>`;
const homeCss = `
.home .header{position:fixed;left:0;right:0;background:none;padding:6px 20px}
.home .header .bar{background:rgba(255,255,255,.88);backdrop-filter:blur(10px)}
.home main>.hero{position:relative}
.ticker{position:absolute;left:0;right:0;bottom:0;z-index:5;overflow:hidden;white-space:nowrap;background:rgba(255,255,255,.4);backdrop-filter:blur(6px);font:var(--fw-medium) var(--fs-tiny)/32px var(--font-en)}
.ticker div{display:inline-block;animation:tick 40s linear infinite}
.ticker span{display:inline-block;padding:0 40px}
@keyframes tick{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.ticker div{animation:none}}
.intro{text-align:center}
.intro small{font:var(--fw-bold) var(--fs-tiny) var(--font-en)}
.intro p{font:var(--fw-regular) var(--fs-h1)/1.25 var(--font-en);margin:var(--space-sm) 0 var(--space-md)}
.intro a{font:var(--fw-bold) var(--fs-small) var(--font-en);text-decoration:underline;text-underline-offset:4px}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:var(--space-xs);margin-bottom:var(--space-xl)}
.tile{display:block;position:relative;border-radius:var(--radius);overflow:hidden}
.tile img{width:100%;aspect-ratio:1;object-fit:cover}
.tile span{position:absolute;left:16px;right:16px;bottom:16px;text-align:center;line-height:40px;border:1px solid rgba(255,255,255,.9);border-radius:var(--radius);background:rgba(255,255,255,.55);font:var(--fw-medium) var(--fs-small) var(--font-en)}
@media (max-width:700px){.intro p{font-size:22px}.intro p br{display:none}.tile span{font-size:var(--fs-tiny);left:8px;right:8px;bottom:8px}}
.hero{--swiper-theme-color:var(--point);--swiper-navigation-size:24px}
.hero .swiper-slide{position:relative;aspect-ratio:2000/900;min-height:520px;overflow:hidden}
.hero .swiper-slide>img{width:100%;height:100%;object-fit:cover}
.hero-text{position:absolute;inset:0;display:flex;align-items:flex-end;padding-bottom:90px;color:#fff;text-shadow:0 1px 12px rgba(60,30,20,.45)}
.hero-text .container{width:100%;max-width:none}
.hero-text .btn{background:rgba(255,255,255,.95);border:0;color:var(--main);text-shadow:none;min-width:220px;min-height:44px;font-size:var(--fs-small)}
.hero-text span{font-size:var(--fs-small);letter-spacing:.2em;font-weight:var(--fw-medium)}
.hero-text h2{font:800 var(--fs-hero)/1.1 var(--font-en);margin:4px 0}
.hero-text p{margin-bottom:var(--space-md)}
.cate{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space-md)}
.cate a{display:block;text-align:center}
.cate img{width:100%;border-radius:var(--radius)}
.cate strong{display:block;font-size:var(--fs-h3);margin-top:var(--space-sm);font-weight:var(--fw-medium)}
.banner{display:block;position:relative;border-radius:var(--radius);overflow:hidden}
.banner>img{width:100%;aspect-ratio:1500/420;object-fit:cover}
.banner-text{position:absolute;inset:0 auto 0 0;width:45%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.banner-text small{letter-spacing:.2em;color:var(--point);font-weight:var(--fw-bold)}
.banner-text strong{font:var(--fw-medium) var(--fs-h1)/1.2 var(--font-en)}
.banner-text em{font-style:normal;font-size:var(--fs-small)}
.popups{position:fixed;left:24px;top:150px;display:flex;gap:var(--space-sm);z-index:100}
.popup{width:400px;background:var(--surface);border-radius:var(--radius);overflow:hidden;box-shadow:0 12px 40px rgba(43,34,32,.25)}
.popup.off{display:none}
.popup-bar{display:flex;justify-content:space-between;padding:var(--space-xs) var(--space-sm);background:var(--main)}
.popup-bar button{background:none;border:0;color:#fff;font-size:var(--fs-small)}
@media (max-width:900px){.popups{left:50%;top:auto;bottom:16px;transform:translateX(-50%);flex-direction:column-reverse;width:min(240px,70vw)}.popup{width:100%}}
@media (max-width:700px){
  .hero .swiper-slide{aspect-ratio:3/4;min-height:0}
  .hero .swiper-slide>img{object-position:78% center}
  .hero-text{padding-bottom:64px;text-align:center}
  .hero-text .container{padding:0 var(--gutter)}
  .hero .swiper-button-prev,.hero .swiper-button-next{display:none}
  .cate{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .banner>img{aspect-ratio:4/3;object-position:right}
  .banner-text{inset:0 0 auto;width:100%;padding:var(--space-sm);background:rgba(251,248,245,.86)}
}`;
const homeJs = `<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js"></script>
<script>
if(window.Swiper){new Swiper('.hero-swiper',{loop:true,speed:800,autoplay:{delay:4500,disableOnInteraction:false},pagination:{el:'.swiper-pagination',clickable:true},navigation:{prevEl:'.swiper-button-prev',nextEl:'.swiper-button-next'}})}
document.querySelectorAll('.popup').forEach(function(p){
  var key='hide-'+p.id,today=new Date().toDateString();
  try{if(localStorage.getItem(key)===today)p.classList.add('off')}catch(e){}
  p.querySelector('[data-close]').onclick=function(){p.classList.add('off')};
  p.querySelector('[data-today]').onclick=function(){try{localStorage.setItem(key,today)}catch(e){}p.classList.add('off')};
});
</script>
`;
page('index.html','메인',home,homeCss,homeJs,'<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css">\n');

/* ---------- product list ---------- */
const listCss = `
@media (min-width:701px){.grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-xl) var(--space-sm)}}
.cat-tabs{justify-content:flex-start}
.cat-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:var(--space-xs);margin-bottom:var(--space-lg)}
.cat-tabs a{padding:8px 22px;border:1px solid var(--line);border-radius:var(--radius);font-size:var(--fs-small)}
.cat-tabs a.on{background:var(--point);border-color:var(--point);color:#fff}
.sortbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:var(--space-sm);border-block:1px solid var(--line);padding:var(--space-sm) 0;margin-bottom:var(--space-lg);font-size:var(--fs-small)}
.sortbar ul{display:flex;gap:var(--space-md);flex-wrap:wrap}
.sortbar .on{color:var(--point);font-weight:var(--fw-bold)}`;
for (const c of ['ALL','LIP','FACE','CHEEK','EYE']) {
  const list = c==='ALL'?P:P.filter(p=>p.cat===c);
  const file = c==='ALL'?'products.html':`products-${c.toLowerCase()}.html`;
  const name = c==='ALL'?'Shop All Make Up':c[0]+c.slice(1).toLowerCase();
  page(file, name, sub(name, name, `    <nav class="cat-tabs">
${['ALL','LIP','FACE','CHEEK','EYE'].map(x=>`      <a href="${x==='ALL'?'products':'products-'+x.toLowerCase()}.html"${x===c?' class="on"':''}>${x}</a>`).join('\n')}
    </nav>
    <div class="sortbar">
      <p>총 <b>${list.length}</b>개의 상품</p>
      <ul><li><a class="on" href="#">신상품</a></li><li><a href="#">상품명</a></li><li><a href="#">낮은가격</a></li><li><a href="#">높은가격</a></li><li><a href="#">인기상품</a></li></ul>
    </div>
    <section class="reveal">
      ${grid(list)}
    </section>
    <nav class="paging" aria-label="페이지"><a href="#" aria-label="이전"><i class="fa-solid fa-angle-left"></i></a><a class="on" href="#">1</a><a href="#">2</a><a href="#">3</a><a href="#" aria-label="다음"><i class="fa-solid fa-angle-right"></i></a></nav>`), listCss);
}

/* ---------- product detail ---------- */
const dCss = `
.acc{margin-top:var(--space-lg)}
.acc summary{font:var(--fw-bold) var(--fs-h3) var(--font-en)}
.acc p{background:none;padding:0;color:var(--muted)}
.p-top{display:grid;grid-template-columns:minmax(0,600px) minmax(0,560px);justify-content:center;gap:var(--space-xl)}
.p-img{width:100%;border-radius:var(--radius)}
.p-info h2{text-transform:uppercase;font:800 var(--fs-h1)/1.15 var(--font-en)}
.p-info .ko{font-size:var(--fs-h3);font-weight:var(--fw-medium)}
.p-info .desc{color:var(--muted);margin:var(--space-sm) 0}
.p-price{padding:var(--space-md) 0;border-block:1px solid var(--line)}
.p-price b{font-size:var(--fs-h2);color:var(--point);margin-right:var(--space-sm)}
.p-price del{color:var(--muted)}
.p-info dl{display:grid;grid-template-columns:100px 1fr;gap:var(--space-sm);margin:var(--space-md) 0;align-items:center}
.p-info dt{color:var(--muted);font-size:var(--fs-small)}
.qty{display:inline-flex;border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;background:var(--surface)}
.qty button,.qty input{width:42px;height:40px;border:0;background:none;text-align:center}
.total{display:flex;justify-content:space-between;align-items:center;padding:var(--space-md) 0;border-top:1px solid var(--main)}
.total b{font-size:var(--fs-h3);color:var(--point)}
.buy{display:grid;grid-template-columns:1fr 1fr 56px;gap:var(--space-xs)}
.buy .btn{padding:0}
.tabs{display:grid;grid-template-columns:repeat(3,1fr);margin-top:var(--section-space);border-bottom:1px solid var(--main)}
.tabs button{height:56px;border:0;background:var(--sub);font-weight:var(--fw-medium)}
.tabs button.on{background:var(--main);color:#fff;border-radius:var(--radius) var(--radius) 0 0}
.panel{display:none;padding-top:var(--space-lg)}
.panel.on{display:block}
.detail-img{width:800px;margin:0 auto;border-radius:var(--radius)}
.panel-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:var(--space-md);gap:var(--space-sm)}
.score{font-size:var(--fs-h3);color:var(--point)}
.review{border-top:1px solid var(--line);padding:var(--space-md) 0;display:flex;justify-content:space-between;gap:var(--space-md)}
.review .stars{color:var(--point)}
.review small{color:var(--muted)}
.review img{width:96px;height:96px;border-radius:var(--radius);object-fit:cover;flex:none}
details{border-bottom:1px solid var(--line);padding:var(--space-sm) 0}
summary{cursor:pointer}
details p{background:var(--sub);border-radius:var(--radius);padding:var(--space-sm);margin-top:var(--space-sm)}
.related{margin-top:var(--section-space)}
@media (max-width:900px){.p-top{grid-template-columns:minmax(0,600px)}}`;
const dJs = `<script>
(function(){
  var tabs=document.querySelectorAll('.tabs button'),panels=document.querySelectorAll('.panel');
  tabs.forEach(function(t,i){t.onclick=function(){tabs.forEach(function(x,j){x.classList.toggle('on',i===j);panels[j].classList.toggle('on',i===j)})}});
  var q=document.querySelector('.qty input'),total=document.querySelector('.total b'),unit=+total.getAttribute('data-unit');
  document.querySelectorAll('.qty button').forEach(function(b){b.onclick=function(){q.value=Math.max(1,+q.value+(+b.getAttribute('data-step')));total.textContent=(unit*q.value).toLocaleString('en-US')+'원'}});
})();
</script>
`;
for (const p of P) {
  const rel = P.filter(x=>x.cat===p.cat && x!==p).concat(P.filter(x=>x.cat!==p.cat)).slice(0,4);
  const body = sub('Product', p.cat+' &gt; '+p.ko, `    <div class="p-top">
      <div><img class="p-img" src="images/02-products/item-${p.id}.jpg" alt="${p.ko}" width="600" height="600"></div>
      <div class="p-info">
        <h2>${p.en}</h2>
        <p class="ko">${p.ko}</p>
        <p class="desc">${p.desc}</p>
        <p class="p-price"><b>${won(p.price)}</b>${p.was?`<del>${won(p.was)}</del> <em class="badge sale">${off(p)}%</em>`:''}</p>
        <dl>
          <dt>배송비</dt><dd>3,000원 (5만원 이상 무료)</dd>
          <dt><label for="opt">옵션</label></dt><dd><select class="field" id="opt"><option>${p.shade}</option></select></dd>
          <dt>컬러</dt><dd>${dots(p)}</dd>
          <dt>수량</dt><dd><span class="qty"><button type="button" data-step="-1" aria-label="수량 감소">−</button><input value="1" readonly aria-label="수량"><button type="button" data-step="1" aria-label="수량 증가">+</button></span></dd>
        </dl>
        <div class="total"><span>총 상품금액</span><b data-unit="${p.price}">${won(p.price)}</b></div>
        <div class="buy"><button type="button" class="btn">장바구니</button><button type="button" class="btn btn-point">바로 구매하기</button><button type="button" class="btn" aria-label="관심상품"><i class="fa-regular fa-heart"></i></button></div>
        <div class="acc">
          <details open><summary>How To Use</summary><p>${p.desc} 소량을 먼저 바르고 손끝으로 경계를 두드려 주세요.</p></details>
          <details><summary>Community Tested</summary><p>(테스트 결과 입력 영역)</p></details>
          <details><summary>Application</summary><p>원하는 부위에 얇게 한 번, 필요한 곳에 한 번 더 겹쳐 발라 주세요.</p></details>
          <details><summary>Key Ingredients</summary><p>(전성분 입력 영역)</p></details>
        </div>
      </div>
    </div>

    <div class="tabs"><button type="button" class="on">상세정보</button><button type="button">리뷰 (3)</button><button type="button">문의 (3)</button></div>
    <div class="panel on">
      <img class="detail-img" src="images/03-detail/detail-${p.id}.jpg" alt="${p.ko} 상세설명. ${p.desc}" width="800" height="3000" loading="lazy">
    </div>
    <div class="panel">
      <div class="panel-head"><p class="score">★ 4.7 <small>/ 5 (예시 데이터)</small></p><a class="btn btn-sm" href="board-write.html">리뷰 쓰기</a></div>
      <div class="review"><div><p class="stars">★★★★★</p><p>[예시] ${p.shade} 색감이 화면과 비슷하고 매일 쓰기 좋아요.</p><small>sam*** · 2026.11.28</small></div><img src="images/02-products/item-${p.id}.jpg" alt="리뷰 첨부 사진 예시"></div>
      <div class="review"><div><p class="stars">★★★★★</p><p>[예시] 가볍게 발리고 패키지가 깔끔해서 마음에 들어요.</p><small>tes*** · 2026.11.20</small></div></div>
      <div class="review"><div><p class="stars">★★★★☆</p><p>[예시] 처음에는 양 조절을 조금씩 하는 게 좋았어요.</p><small>dem*** · 2026.11.12</small></div></div>
    </div>
    <div class="panel">
      <div class="panel-head"><p>상품에 대해 궁금한 점을 남겨주세요.</p><a class="btn btn-sm" href="board-write.html">문의하기</a></div>
      <details><summary>[답변완료] 색상이 궁금합니다. · sam***</summary><p>[예시 답변] 옵션 색상은 ${p.shade}입니다.</p></details>
      <details><summary>[답변완료] 배송은 얼마나 걸리나요? · tes***</summary><p>[예시 답변] 결제 확인 후 영업일 기준 2~3일 정도 소요됩니다.</p></details>
      <details><summary><i class="fa-solid fa-lock"></i> [답변대기] 비밀글입니다. · dem***</summary><p>작성자만 확인할 수 있습니다.</p></details>
    </div>

    <section class="related reveal">
      <div class="sec-head"><h2>You may also like</h2></div>
      ${grid(rel)}
    </section>`);
  page(`product-${p.id}.html`, p.ko, body, dCss, dJs);
  if (p.n===1) page('product-detail.html', p.ko, body, dCss, dJs);
}

/* ---------- cart ---------- */
const cartItems = [P[0],P[4],P[12]];
const sum = cartItems.reduce((a,p)=>a+p.price,0);
page('cart.html','장바구니', sub('Shopping Bag','장바구니', `    <table class="tbl cart">
      <thead><tr><th><input type="checkbox" id="all" checked aria-label="전체선택"></th><th>이미지</th><th>상품명</th><th>수량</th><th>합계</th><th>삭제</th></tr></thead>
      <tbody>
${cartItems.map(p=>`        <tr>
          <td class="c-chk"><input type="checkbox" class="chk" checked aria-label="${p.ko} 선택"></td>
          <td class="c-img"><a href="product-${p.id}.html"><img src="images/02-products/item-${p.id}.jpg" alt="${p.ko}"></a></td>
          <td class="left c-name"><a href="product-${p.id}.html">${p.ko}</a><br><small>옵션: ${p.shade}</small></td>
          <td class="c-qty"><input class="field" type="number" value="1" min="1" aria-label="수량"></td>
          <td class="c-sum"><b>${won(p.price)}</b></td>
          <td class="c-del"><button type="button" class="btn btn-sm" aria-label="삭제"><i class="fa-solid fa-xmark"></i></button></td>
        </tr>`).join('\n')}
      </tbody>
    </table>
    <div class="sumbox"><div>상품금액<b>${won(sum)}</b></div><i class="fa-solid fa-plus"></i><div>배송비<b>0원</b></div><i class="fa-solid fa-equals"></i><div>결제예정금액<b class="pt">${won(sum)}</b></div></div>
    <div class="actions"><a class="btn" href="products.html">쇼핑 계속하기</a><button type="button" class="btn">선택상품 주문</button><button type="button" class="btn btn-point">전체상품 주문</button></div>`), `
.cart img{width:90px;border-radius:var(--radius);margin:0 auto}
.cart .field{width:70px;height:40px;padding:0 var(--space-xs)}
.cart b{color:var(--point)}
.sumbox{display:flex;justify-content:space-around;align-items:center;background:var(--sub);border-radius:var(--radius);padding:var(--space-lg);margin-top:var(--space-lg);text-align:center}
.sumbox b{display:block;font-size:var(--fs-h3)}
.sumbox .pt{color:var(--point)}
.actions{display:flex;justify-content:center;flex-wrap:wrap;gap:var(--space-xs);margin-top:var(--space-lg)}
@media (max-width:700px){
  .cart thead tr{display:flex;justify-content:flex-start}.cart thead th:not(:first-child){display:none}.cart thead,.cart tbody{display:block}.cart thead th{border:0;width:100%;text-align:left;padding-left:var(--space-sm)}
  .cart tbody tr{display:grid;grid-template-columns:32px 90px 1fr auto;align-items:center;border-bottom:1px solid var(--line)}
  .cart td{border:0;padding:6px}
  .c-chk{grid-row:1/3}.c-img{grid-column:2;grid-row:1/3}.c-name{grid-column:3;grid-row:1}.c-del{grid-column:4;grid-row:1}.c-qty{grid-column:3;grid-row:2;text-align:left!important}.c-sum{grid-column:4;grid-row:2}
  .sumbox{flex-direction:column;gap:var(--space-sm)}
}`, `<script>
document.getElementById('all').onchange=function(){var v=this.checked;document.querySelectorAll('.chk').forEach(function(c){c.checked=v})};
</script>
`);

/* ---------- login / signup ---------- */
const formCss = `
.form{max-width:480px;margin:0 auto;display:grid;gap:var(--space-sm)}
.form label{font-size:var(--fs-small);font-weight:var(--fw-medium);display:grid;gap:6px}
.form .row{display:flex;justify-content:space-between;flex-wrap:wrap;gap:var(--space-xs);font-size:var(--fs-small)}
.agree{border:1px solid var(--line);border-radius:var(--radius);padding:var(--space-sm);display:grid;gap:var(--space-xs);font-size:var(--fs-small)}`;
page('login.html','로그인', sub('Login','로그인', `    <form class="form" onsubmit="return false">
      <label>아이디<input class="field" type="text" autocomplete="username"></label>
      <label>비밀번호<input class="field" type="password" autocomplete="current-password"></label>
      <div class="row"><span><input type="checkbox" id="keep"> <span>아이디 저장</span></span><a href="#">아이디 · 비밀번호 찾기</a></div>
      <button type="button" class="btn btn-point">로그인</button>
      <a class="btn" href="signup.html">회원가입</a>
      <button type="button" class="btn"><i class="fa-solid fa-comment"></i>&nbsp; 카카오 로그인</button>
    </form>`), formCss);
page('signup.html','회원가입', sub('Join Us','회원가입', `    <form class="form" onsubmit="return false">
      <label>아이디<input class="field" type="text" placeholder="영문 소문자/숫자 4~16자"></label>
      <label>비밀번호<input class="field" type="password" autocomplete="new-password"></label>
      <label>비밀번호 확인<input class="field" type="password" autocomplete="new-password"></label>
      <label>이름<input class="field" type="text"></label>
      <label>휴대전화<input class="field" type="tel" placeholder="010-0000-0000"></label>
      <label>이메일<input class="field" type="email"></label>
      <div class="agree"><label style="display:block"><input type="checkbox"> 전체 동의</label><span><input type="checkbox"> [필수] 이용약관 동의</span><span><input type="checkbox"> [필수] 개인정보 수집·이용 동의</span><span><input type="checkbox"> [선택] 마케팅 정보 수신 동의</span></div>
      <button type="button" class="btn btn-point">가입하기</button>
    </form>`), formCss);

/* ---------- boards ---------- */
const bCss = `
.b-tabs{display:flex;justify-content:center;flex-wrap:wrap;gap:var(--space-xs);margin-bottom:var(--space-lg)}
.b-tabs a{padding:8px 20px;border:1px solid var(--line);border-radius:var(--radius);font-size:var(--fs-small)}
.b-tabs a.on{background:var(--point);border-color:var(--point);color:#fff}
.b-foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:var(--space-sm);margin-top:var(--space-md)}
.search{display:flex;gap:var(--space-xs)}.search .field{height:36px;width:220px}
.board img{width:56px;border-radius:var(--radius);display:inline-block;vertical-align:middle;margin-right:var(--space-sm)}
details{border-bottom:1px solid var(--line);padding:var(--space-md) 0}
summary{cursor:pointer;font-weight:var(--fw-medium)}
details p{background:var(--sub);border-radius:var(--radius);padding:var(--space-md);margin-top:var(--space-sm)}
.view h2{font-size:var(--fs-h3);border-top:2px solid var(--main);padding:var(--space-md) 0 var(--space-xs)}
.view .meta{color:var(--muted);font-size:var(--fs-small);border-bottom:1px solid var(--line);padding-bottom:var(--space-sm)}
.view .body{padding:var(--space-xl) 0;border-bottom:1px solid var(--line)}
.write{display:grid;gap:var(--space-sm);max-width:900px;margin:0 auto}
@media (max-width:700px){.board .opt{display:none}}`;
const bTabs = on => `    <nav class="b-tabs">${[['notice','공지사항'],['review','상품후기'],['qna','상품문의'],['faq','FAQ']].map(a=>`<a href="${a[0]}.html"${a[0]===on?' class="on"':''}>${a[1]}</a>`).join('')}</nav>\n`;
const boards = {
 notice:['Notice','공지사항',[['배송 안내','COPINI'],['교환 및 반품 안내','COPINI'],['회원 혜택 안내','COPINI'],['개인정보처리방침 개정 안내','COPINI'],['고객센터 운영시간 안내','COPINI']]],
 review:['Review','상품후기',[1,5,9,13,3].map(n=>[`[예시] ${P[n-1].ko} 사용 후기`,'sam***',n])],
 qna:['Q&amp;A','상품문의',[1,5,9,13,3].map(n=>[`[예시] ${P[n-1].ko} 문의드립니다`,'tes***',n])]};
for (const [k,[t,ko,rows]] of Object.entries(boards)) {
  page(k+'.html', ko, sub(t, ko, bTabs(k) + `    <table class="tbl board">
      <thead><tr><th class="opt">번호</th><th>제목</th><th class="opt">작성자</th><th>${k==='qna'?'상태':'작성일'}</th></tr></thead>
      <tbody>
${rows.map((r,i)=>`        <tr><td class="opt">${rows.length-i}</td><td class="left">${r[2]?`<img src="images/02-products/item-${String(r[2]).padStart(2,'0')}.jpg" alt="">`:''}<a href="board-view.html">${r[0]}</a></td><td class="opt">${r[1]}</td><td>${k==='qna'?(i?'답변완료':'답변대기'):'2026.11.'+(28-i*3)}</td></tr>`).join('\n')}
      </tbody>
    </table>
    <div class="b-foot"><div class="search"><input class="field" type="search" aria-label="검색어"><button type="button" class="btn btn-sm">검색</button></div><a class="btn btn-sm btn-point" href="board-write.html">글쓰기</a></div>
    <nav class="paging"><a class="on" href="#">1</a><a href="#">2</a><a href="#">3</a></nav>`), bCss);
}
page('faq.html','자주 묻는 질문', sub('FAQ','자주 묻는 질문', bTabs('faq') + [['배송은 얼마나 걸리나요?','결제 확인 후 영업일 기준 2~3일 정도 소요됩니다.'],['교환·반품은 어떻게 하나요?','상품 수령 후 7일 이내에 고객센터 또는 상품문의 게시판으로 접수해 주세요.'],['배송비는 얼마인가요?','기본 3,000원이며 5만원 이상 구매 시 무료입니다.'],['주문을 취소할 수 있나요?','상품 발송 전까지 마이페이지에서 취소할 수 있습니다.']].map(f=>`    <details><summary>Q. ${f[0]}</summary><p>${f[1]}</p></details>`).join('\n')), bCss);
page('board-view.html','게시글', sub('Notice','게시글 보기', `    <article class="view"><h2>배송 안내</h2><p class="meta">COPINI · 2026.11.28 · 조회 0</p><div class="body">결제 확인 후 영업일 기준 2~3일 이내에 발송됩니다.<br>도서산간 지역은 추가 배송일과 배송비가 발생할 수 있습니다.</div></article>
    <div class="b-foot"><a class="btn btn-sm" href="notice.html">목록</a></div>`), bCss);
page('board-write.html','글쓰기', sub('Write','글쓰기', `    <form class="write" onsubmit="return false">
      <input class="field" placeholder="제목" aria-label="제목">
      <textarea class="field" placeholder="내용을 입력해 주세요" aria-label="내용"></textarea>
      <input type="file" aria-label="파일 첨부">
      <div class="b-foot"><a class="btn btn-sm" href="notice.html">취소</a><button type="button" class="btn btn-sm btn-point">등록</button></div>
    </form>`), bCss);

/* ---------- verify ---------- */
const files = fs.readdirSync(out).filter(f=>f.endsWith('.html'));
let missing = [], heads = new Set(), foots = new Set();
for (const f of files) {
  const h = fs.readFileSync(out+'/'+f,'utf8');
  for (const m of h.matchAll(/(?:src|href)="([^"#:]+)"/g)) if (!fs.existsSync(out+'/'+m[1])) missing.push(f+' -> '+m[1]);
  heads.add(h.match(/<header[\s\S]*?<\/header>/)[0]); foots.add(h.match(/<footer[\s\S]*?<\/footer>/)[0]);
}
console.log({files:files.length, missing, headerVariants:heads.size, footerVariants:foots.size});
