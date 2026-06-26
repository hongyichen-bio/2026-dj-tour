/* 逐夢假期 DJ TOUR — 共用行為 + 版面注入 (設計 mockup)
   注入：loader / header / 右側懸浮社群 / footer，並掛上互動。
   每頁只需：<body data-page="home">…<main>內容</main> + <script src="assets/dj.js"> */
(function(){
  'use strict';
  var P = (document.body && document.body.dataset.page) || '';

  // ---- favicon + og/meta（統一注入每頁 <head>）----
  (function(){
    var FB='assets/favicon/';
    function esc(s){return (s||'').replace(/"/g,'&quot;');}
    var title=document.title||'逐夢假期 DJ TOUR';
    var desc='逐夢假期 DJ TOUR ・ 用自己的標準，帶你去真正值得去的地方。國內外旅遊、客製包團、遊輪行程。';
    var head=document.head, html=
      '<link rel="icon" type="image/svg+xml" href="'+FB+'favicon.svg">'+
      '<link rel="icon" type="image/png" sizes="96x96" href="'+FB+'favicon-96x96.png">'+
      '<link rel="shortcut icon" href="'+FB+'favicon.ico">'+
      '<link rel="apple-touch-icon" sizes="180x180" href="'+FB+'apple-touch-icon.png">'+
      '<link rel="manifest" href="'+FB+'site.webmanifest">'+
      '<meta name="theme-color" content="#235e73">'+
      '<meta name="description" content="'+esc(desc)+'">'+
      '<meta property="og:type" content="website">'+
      '<meta property="og:site_name" content="逐夢假期 DJ TOUR">'+
      '<meta property="og:title" content="'+esc(title)+'">'+
      '<meta property="og:description" content="'+esc(desc)+'">'+
      '<meta property="og:image" content="assets/og-image.png">'+
      '<meta property="og:image:width" content="487">'+
      '<meta property="og:image:height" content="573">'+
      '<meta name="twitter:card" content="summary_large_image">'+
      '<meta name="twitter:title" content="'+esc(title)+'">'+
      '<meta name="twitter:description" content="'+esc(desc)+'">'+
      '<meta name="twitter:image" content="assets/og-image.png">';
    if(head) head.insertAdjacentHTML('beforeend', html);
  })();

  var LOGO_PATHS =
    '<path id="P_D" fill="@D" d="M228.73,87.28C238.83,29.63,187.36,0,139.78,0h-57.95l-5.8,43.66c8.37,7.17,16.73,20.62,12.03,44.76-4.7,24.18-18.29,37.63-29.44,44.8l-11.33,43.78h68.24c53.62,0,103.27-27.79,113.19-89.71ZM126.88,136.26h-11.34s8.86-20.74,14.08-47.62,4.17-46.29,4.17-46.29h11.34c29.64.42,53.17,15.55,48.27,45.27-5.93,32.86-35.55,49.06-66.53,48.63Z"/>'+
    '<path id="P_S" fill="#7cb3c4" d="M103.88,88.5c-9.09,46.76-32.68,85.05-53.72,88.22-.98.2-1.93.27-2.88.27-14.31,0-23.5-17.21-25.4-42.92l7.74,4.35c2.64,1.53,5.78,2.31,9.07,2.31,2.67,0,5.39-.51,8.06-1.53,3-1.14,7.21-3.02,11.87-6,11.15-7.17,24.74-20.62,29.44-44.8,4.69-24.14-3.67-37.59-12.03-44.76-3.5-2.98-6.96-4.9-9.53-6.04-2.28-.98-9.31-2.85-17.44.78l-9.39,4.35C51.56,17.13,67.43,0,81.7,0c.94,0,1.87.08,2.77.27,19.8,3.17,28.51,41.47,19.42,88.22Z"/>'+
    '<path id="P_B" fill="#ec8e50" d="M42.85,116.24L2.05,93.15c-3.43-1.94-2.37-7.37,1.81-9.31l49.78-23.08c1.56-.72,3.22-.81,4.6-.24,4.95,2.05,15.6,8.79,11.87,27.97-3.73,19.18-17,25.92-22.75,27.97-1.6.57-3.23.49-4.51-.24Z"/>';
  var J = 'M256.01,43.11c6.67,102.6-46.95,153.43-127.85,155.86-37.55,1.13-93.94,0-93.94,0,12.27,5.56,35.15,16.05,80.25,20.25,32.26,3,91.72,4.69,128.35-21.97,47.42-34.5,53.29-74.84,57.17-154.14h-43.99Z';

  // ---- Loader (僅首頁顯示完整動畫；其他頁不顯示，換頁不卡) ----
  var loader = null;
  if(P==='home'||P==='home2'||P==='homefilm'){
  loader = document.createElement('div');
  loader.id = 'loader';
  loader.setAttribute('role','status');
  loader.innerHTML =
    '<div class="engine" aria-hidden="true"><svg viewBox="0 0 300 220.83" fill="none">'+
      LOGO_PATHS.replace('id="P_D"','id="dj-d-l"').replace('id="P_S"','id="dj-swoosh-l"').replace('id="P_B"','id="dj-beak-l"').replace('@D','#ffffff')+
      '<path id="dj-j-fill" fill="#ffffff" d="'+J+'"/>'+
      '<path id="dj-j-route" pathLength="100" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="'+J+'"/>'+
      '<path id="dj-j-comet" pathLength="100" fill="none" stroke="#F4A773" stroke-width="5" stroke-linecap="round" d="'+J+'"/>'+
    '</svg></div>'+
    '<div class="loader-word"><img class="lw-zh" src="assets/dj-word-zh.svg" alt="逐夢假期"><img class="lw-en" src="assets/dj-word-en.svg" alt="Dream Journey"></div>';
  document.body.prepend(loader);
  }

  // ---- Header ----
  var LINKS = [
    ['home','首頁','index.html'],['domestic','國內旅遊','domestic.html'],
    ['abroad','國外旅遊','abroad.html'],['events','最新活動','events.html'],
    ['faq','常見問題','faq.html'],['contact','聯絡我們','contact.html']
  ];
  var markLight = '<svg viewBox="0 0 300 220.83" width="46" height="34" fill="none">'+LOGO_PATHS.replace('@D','#235e73')+'<path fill="#235e73" d="'+J+'"/></svg>';
  var header = document.createElement('header');
  header.className = 'site';
  header.innerHTML =
    '<div class="wrap"><nav>'+
      '<a class="brand" href="index.html"><img class="brand-logo" src="assets/dj-logo-text.png" alt="逐夢假期 Dream Journey"></a>'+
      '<input type="checkbox" id="navtoggle" hidden>'+
      '<div class="nav-right">'+
        '<div class="navlinks">'+
          LINKS.map(function(l){return '<a data-k="'+l[0]+'" href="'+l[2]+'">'+l[1]+'</a>';}).join('')+
        '</div>'+
        '<div class="nav-icons">'+
          '<a class="icon-btn" href="member.html" aria-label="會員中心"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 4-6 8-6s8 2 8 6"/></svg></a>'+
          '<a class="icon-btn" href="cart.html" aria-label="購物車"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.5 13h11l2-9H6"/></svg><span class="cart-badge">2</span></a>'+
        '</div>'+
        '<label for="navtoggle" class="hamburger" aria-label="開啟選單"><span></span><span></span><span></span></label>'+
      '</div>'+
    '</nav></div>';
  document.body.prepend(header);
  var active = header.querySelector('.navlinks a[data-k="'+P+'"]');
  if(active) active.classList.add('active');

  // ---- 右側懸浮社群 ----
  var social = document.createElement('div');
  social.className = 'social-float';
  social.innerHTML =
    '<a class="s-line" href="#" aria-label="Line" title="加入 Line 好友"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 2C6.5 2 2 5.6 2 10c0 3.9 3.5 7.2 8.3 7.9.3.07.7.2.8.5.07.27.05.7.02.97l-.13.8c-.04.24-.2.93.82.5 1.02-.43 5.5-3.24 7.5-5.55C20.6 13.6 22 11.9 22 10c0-4.4-4.5-8-10-8Zm-3.7 10.7H6.4c-.27 0-.5-.22-.5-.5V8.4c0-.27.23-.5.5-.5s.5.23.5.5v3.3h1.4c.28 0 .5.22.5.5s-.22.5-.5.5Zm2-0.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5V8.4c0-.27.22-.5.5-.5s.5.23.5.5v3.8Zm4.3 0c0 .22-.14.4-.35.47a.5.5 0 0 1-.56-.18l-1.94-2.64v2.35c0 .28-.23.5-.5.5a.5.5 0 0 1-.5-.5V8.4c0-.21.14-.4.35-.47a.5.5 0 0 1 .56.18l1.94 2.64V8.4c0-.27.22-.5.5-.5s.5.23.5.5v3.8Zm3.2-2.4c.27 0 .5.23.5.5s-.23.5-.5.5h-1.4v.9h1.4c.27 0 .5.23.5.5s-.23.5-.5.5h-1.9a.5.5 0 0 1-.5-.5V8.4c0-.27.23-.5.5-.5h1.9c.27 0 .5.23.5.5s-.23.5-.5.5h-1.4v.9h1.4Z"/></svg></a>'+
    '<a class="s-fb" href="#" aria-label="Facebook" title="Facebook 粉專"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z"/></svg></a>'+
    '<a class="s-ig" href="#" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.2" fill="#fff" stroke="none"/></svg></a>';
  document.body.appendChild(social);

  // ---- Footer ----
  var footer = document.createElement('footer');
  footer.className = 'site';
  footer.innerHTML =
    '<div class="wrap"><div class="cols">'+
      '<div><div class="foot-brand"><img class="foot-logo" src="assets/dj-logo-foot.png" alt="逐夢假期 Dream Journey"></div>'+
        '<p style="max-width:30ch">南寶旅行社有限公司 / 逐夢假期。用自己的標準，帶你去真正值得去的地方。</p></div>'+
      '<div><h4>探索</h4><ul><li><a href="domestic.html">國內旅遊</a></li><li><a href="abroad.html">國外旅遊</a></li><li><a href="events.html">最新活動</a></li><li><a href="faq.html">常見問題</a></li></ul></div>'+
      '<div><h4>會員服務</h4><ul><li><a href="login.html">登入 / 註冊</a></li><li><a href="member.html">會員中心</a></li><li><a href="member.html">我的訂單</a></li><li><a href="cart.html">購物車</a></li></ul></div>'+
      '<div><h4>聯絡我們</h4><ul><li>台南市永康區中華二路 266 巷 10 號</li><li>電話 06-3021079</li><li>Line ID：kari198106</li></ul></div>'+
    '</div><div class="foot-bottom"><span>© 2026 逐夢假期 DJ TOUR. 本頁為設計草稿，圖片為示意。</span><span>南寶旅行社有限公司 統編 60402361</span></div></div>';
  document.body.appendChild(footer);

  // ---- Loader hide (僅首頁) ----
  if(loader){
    if(window.matchMedia('(prefers-reduced-motion:reduce)').matches){ loader.remove(); }
    else{
      var start = Date.now(), MIN = 1300;
      var hide = function(){
        var wait = Math.max(0, MIN-(Date.now()-start));
        setTimeout(function(){loader.classList.add('done');setTimeout(function(){loader.remove();},700);},wait);
      };
      hide(); // 固定時間後關閉，不等外部圖片載入
    }
  }

  // ---- Scroll reveal ----
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in')}); }
  else{
    var io = new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.16});
    els.forEach(function(e){io.observe(e)});
  }

  // ---- 旅遊查詢：目的地 mega 選單 + 分類切換 (home) ----
  var trigger = document.getElementById('destTrigger');
  if(trigger){
    var DEST = {
      '日本':['北海道(札幌、函館、旭川)','東北(仙台、青森、秋田)','東京(日光、輕井澤)','大阪(關西、廣島)','北陸(立山黑部、名古屋)','四國山陰山陽','九州(福岡、鹿兒島)','琉球'],
      '韓國':['首爾','釜山','濟州島','江原道'],'東南亞':['泰國','越南','新加坡','馬來西亞','峇里島','菲律賓'],
      '歐洲':['法國','義大利','瑞士','西班牙','英國','東歐'],'中東亞非':['杜拜','土耳其','埃及','約旦','摩洛哥'],
      '紐澳':['澳洲','紐西蘭'],'美洲':['美西','美東','加拿大','祕魯','阿拉斯加'],
      '台灣':['北部','中部','南部','東部','離島(澎湖、金門、馬祖)'],'自由行':['機加酒','訂房','票券'],
      '海島':['帛琉','沖繩','長灘島','馬爾地夫','關島'],'遊輪':['日本遊輪','地中海遊輪','加勒比海遊輪'],'中國':['北京','上海','張家界','九寨溝','雲南']
    };
    var panel = document.getElementById('destPanel'), tabs = document.getElementById('destTabs'), list = document.getElementById('destList');
    var regions = Object.keys(DEST);
    tabs.innerHTML = regions.map(function(r,i){return '<button type="button" class="'+(i===0?'active':'')+'" data-r="'+r+'">'+r+'</button>';}).join('');
    var render = function(r){ list.innerHTML = DEST[r].map(function(d){return '<a href="#" data-d="'+r+'・'+d+'">'+d+'</a>';}).join(''); };
    render(regions[0]);
    tabs.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;tabs.querySelectorAll('button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');render(b.dataset.r);});
    list.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();trigger.textContent=a.dataset.d;trigger.classList.add('chosen');panel.classList.remove('open');});
    trigger.addEventListener('click',function(e){e.stopPropagation();panel.classList.toggle('open');});
    document.addEventListener('click',function(e){if(!panel.contains(e.target)&&e.target!==trigger)panel.classList.remove('open');});
  }
  document.querySelectorAll('.seg-btn').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.seg-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');});});

  // ---- 會員登入頁 tabs ----
  document.querySelectorAll('.auth-tabs button').forEach(function(b){b.addEventListener('click',function(){document.querySelectorAll('.auth-tabs button').forEach(function(x){x.classList.remove('active')});b.classList.add('active');});});

  // ---- 行程卡點圖/標題進行程內頁 (活動卡無 price 不導向) ----
  document.querySelectorAll('.tour-card').forEach(function(card){
    if(!card.querySelector('.tc-price')) return;
    var go=function(){location.href='tour.html';};
    ['.tc-media','.tc-title'].forEach(function(sel){var el=card.querySelector(sel);if(el){el.style.cursor='pointer';el.addEventListener('click',go);}});
  });

  // ---- 列表頁：手機篩選抽屜 ----
  var filter = document.querySelector('.filter');
  if(filter){
    var close = document.createElement('button');
    close.type='button'; close.className='filter-close'; close.innerHTML='關閉 ✕';
    filter.prepend(close);
    var bd = document.createElement('div'); bd.className='filter-backdrop';
    document.body.appendChild(bd);
    var tgl = document.createElement('button');
    tgl.type='button'; tgl.className='filter-toggle';
    tgl.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16M7 12h10M10 19h4"/></svg>篩選行程';
    var rh = document.querySelector('.result-head');
    if(rh) rh.prepend(tgl);
    var openF=function(){filter.classList.add('open');bd.classList.add('open');document.body.style.overflow='hidden';};
    var shutF=function(){filter.classList.remove('open');bd.classList.remove('open');document.body.style.overflow='';};
    tgl.addEventListener('click',openF);
    close.addEventListener('click',shutF);
    bd.addEventListener('click',shutF);
    var apply = filter.querySelector('.btn');
    if(apply) apply.addEventListener('click',shutF);
  }

  // ---- Flatpickr 日期選擇（全站取代原生 date）----
  (function(){
    var css=document.createElement('link');css.rel='stylesheet';css.href='assets/flatpickr/flatpickr.min.css';document.head.appendChild(css);
    var s1=document.createElement('script');s1.src='assets/flatpickr/flatpickr.min.js';
    s1.onload=function(){var s2=document.createElement('script');s2.src='assets/flatpickr/zh-tw.js';s2.onload=initFp;s2.onerror=initFp;document.body.appendChild(s2);};
    document.body.appendChild(s1);
    function initFp(){
      if(typeof flatpickr==='undefined')return;
      try{var L=flatpickr.l10ns&&(flatpickr.l10ns.zh_tw||flatpickr.l10ns.zh);if(L)flatpickr.localize(L);}catch(e){}
      flatpickr('.js-date',{dateFormat:'Y/m/d',disableMobile:true});
      flatpickr('.js-daterange',{mode:'range',dateFormat:'Y/m/d',disableMobile:true});
    }
  })();

  // ---- 精選輪播（無接縫循環 + 拖移）----
  var fc = document.querySelector('.feature-carousel');
  if(fc){
    var track = fc.querySelector('.fc-track');
    var reals = Array.prototype.slice.call(track.children);
    var realN = reals.length;
    if(realN>1){
      // 前後各複製一張 → 無接縫循環（起始時第一張左邊就是最後一張）
      var cLast=reals[realN-1].cloneNode(true); cLast.setAttribute('aria-hidden','true');
      var cFirst=reals[0].cloneNode(true); cFirst.setAttribute('aria-hidden','true');
      track.insertBefore(cLast, reals[0]); track.appendChild(cFirst);
      var slides=Array.prototype.slice.call(track.children);
      var cur=1;
      var posOf=function(i){return slides[i].offsetLeft-(track.clientWidth-slides[i].offsetWidth)/2;};
      var jump=function(i){var b=track.style.scrollBehavior;track.style.scrollBehavior='auto';track.scrollLeft=posOf(i);track.style.scrollBehavior=b;};
      var glide=function(i){track.scrollTo({left:posOf(i),behavior:'smooth'});};
      var nearest=function(){var c=track.scrollLeft+track.clientWidth/2,best=0,bd=1e9;slides.forEach(function(s,i){var sc=s.offsetLeft+s.offsetWidth/2,d=Math.abs(sc-c);if(d<bd){bd=d;best=i;}});return best;};
      var realIdx=function(){return ((cur-1)+realN)%realN;};
      var prev=document.createElement('button'); prev.type='button'; prev.className='fc-arrow fc-prev'; prev.setAttribute('aria-label','上一個'); prev.innerHTML='‹';
      var next=document.createElement('button'); next.type='button'; next.className='fc-arrow fc-next'; next.setAttribute('aria-label','下一個'); next.innerHTML='›';
      fc.appendChild(prev); fc.appendChild(next);
      var dots=null;
      if(!fc.classList.contains('hero-banner')){
        dots=document.createElement('div'); dots.className='fc-dots';
        reals.forEach(function(s,i){var b=document.createElement('button');b.type='button';if(i===0)b.className='active';b.addEventListener('click',function(){cur=i+1;glide(cur);});dots.appendChild(b);});
        fc.parentNode.insertBefore(dots, fc.nextSibling);
      }
      var syncDots=function(){if(!dots)return;var r=realIdx();dots.querySelectorAll('button').forEach(function(d,di){d.classList.toggle('active',di===r);});};
      var normalize=function(){if(cur===0){cur=realN;jump(cur);}else if(cur===realN+1){cur=1;jump(cur);}syncDots();};
      var go=function(d){cur+=d;glide(cur);};
      prev.addEventListener('click',function(){go(-1);});
      next.addEventListener('click',function(){go(1);});
      var settleT;
      track.addEventListener('scroll',function(){clearTimeout(settleT);settleT=setTimeout(function(){cur=nearest();normalize();},130);});
      // 拖移（滑鼠/觸控）
      var down=false,sx=0,sl=0,moved=0;
      track.addEventListener('pointerdown',function(e){down=true;moved=0;sx=e.clientX;sl=track.scrollLeft;track.classList.add('dragging');});
      window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>moved)moved=Math.abs(dx);track.scrollLeft=sl-dx;});
      window.addEventListener('pointerup',function(){if(!down)return;down=false;track.classList.remove('dragging');cur=nearest();glide(cur);});
      track.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();}},true);
      // 起始定位在真正第一張（左側 peek = 最後一張）
      var initPos=function(){jump(1);syncDots();};
      requestAnimationFrame(initPos);
      window.addEventListener('load',initPos);
      // 自動輪播（循環、移入暫停）
      if(!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
        var timer=setInterval(function(){go(1);},5000);
        fc.addEventListener('mouseenter',function(){clearInterval(timer);});
        fc.addEventListener('mouseleave',function(){clearInterval(timer);timer=setInterval(function(){go(1);},5000);});
      }
    }
  }
})();
