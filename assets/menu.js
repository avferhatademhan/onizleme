(function(){
var nav=document.querySelector('nav.pill');if(!nav)return;
var LG=(document.documentElement.lang||'tr').slice(0,2),EN=LG==='en',RU=LG==='ru',AR=LG==='ar';
var S=nav.querySelector('.srch'),P=S?S.getAttribute('data-p')||'':'';
var T=AR?{menu:'القائمة',close:'إغلاق',cta:'التواصل',tools:'',calc:[]}:RU?{menu:'Меню',close:'Закрыть',cta:'Контакты',tools:'',calc:[]}:EN?{menu:'Menu',close:'Close',cta:'Contact',tools:'',calc:[]}:{menu:'Menü',close:'Kapat',cta:'İletişim',tools:'Hesaplama araçları',calc:[['kidem-tazminati.html#hesapla','Kıdem ve ihbar tazminatı hesaplama'],['infaz-hesaplama.html#hesapla','İnfaz (yatar) hesaplama'],['emeklilik-hesaplama.html#hesapla','Emeklilik hesaplama'],['kira-artis-orani.html#hesapla','Kira artış hesaplama'],['nafaka-artis-orani-2026.html#hesapla','Nafaka artış hesaplama'],['trh-2010-yasam-tablosu.html#hesapla','Bakiye ömür sorgulama (TRH 2010)']]};
var IC={s:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
m:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
g:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>',
c:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/></svg>',
w:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.5z"/><path d="M9.3 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.5c.1.2 0 .5-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.1.4-.2.6-.1l1.5.6c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.6.4-3-.2a8.3 8.3 0 0 1-3.8-3.8c-.6-1.4-.5-2.4-.2-3z"/></svg>',
h:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9.5 18.5h5"/></svg>'};
var st=document.createElement('style');st.textContent=
'.mm-bar{display:none}'+
'@media (max-width:980px){nav.pill{display:none!important}'+
'.mm-bar{display:flex;align-items:center;gap:2px;background:rgba(255,253,249,.96);border-radius:999px;padding:4px;box-shadow:0 8px 30px -18px rgba(0,0,0,.5);flex:none;margin-left:auto}'+
'.mm-bar button,.mm-bar a{display:inline-flex;align-items:center;justify-content:center;height:38px;min-width:38px;border:0;background:none;border-radius:999px;color:#12343b;cursor:pointer;font:500 12px/1 var(--sans,system-ui);letter-spacing:.08em;text-decoration:none;padding:0 9px}'+
'.mm-lw{position:relative;display:inline-flex}.mm-lb i{width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg);margin:-3px 0 0 6px;transition:transform .2s}.mm-lw.on .mm-lb i{transform:rotate(-135deg);margin-top:3px}'+'.mm-ld{position:absolute;top:calc(100% + 10px);right:-6px;min-width:180px;background:#fffdf9;border:1px solid #e8e0d2;border-radius:16px;box-shadow:0 18px 40px -16px rgba(0,0,0,.45);padding:6px;display:none;z-index:130}'+'[dir=rtl] .mm-ld{right:auto;left:-6px}[dir=rtl] .mm-lb i{margin:-3px 6px 0 0}[dir=rtl] .mm-lw.on .mm-lb i{margin-top:3px}[dir=rtl] .mm-bar .mm-ld a small{margin-left:0;margin-right:14px}.mm-lw.on .mm-ld{display:block}'+'.mm-bar .mm-ld a{display:flex;justify-content:space-between;align-items:center;height:auto;padding:12px 14px;border-radius:10px;font:500 15px/1.2 var(--sans,system-ui);letter-spacing:0;color:#12343b}'+'.mm-bar .mm-ld a small{font-size:10.5px;letter-spacing:.12em;color:#8a7f6c;margin-left:14px}.mm-bar .mm-ld a[aria-current]{background:#f2ece1;font-weight:600}.mm-bar .mm-ld a:active{background:#ece4d6}'+'.mm-bar svg{width:19px;height:19px}.mm-bar .mm-open{background:#12343b;color:#f5f0e6;width:38px;padding:0}'+
'.nm2{display:block!important}.brand.txt b,header.top .name>span{line-height:1.02}.brand.txt b{font-size:24px}.brand .lm,header.top .name .lm,header.top .name>svg{height:46px;width:auto}.brand.txt,header.top .name{gap:9px!important}header.top .name{font-size:24px}.site-header,header.top .in{flex-wrap:nowrap!important;padding:16px 16px!important;gap:10px!important}}'+
'@media (max-width:380px){.brand.txt b,header.top .name{font-size:22px}.brand .lm,header.top .name>svg{height:38px}.brand.txt,header.top .name{gap:7px!important}.mm-bar button,.mm-bar a{height:35px;min-width:35px;padding:0 7px}.mm-bar .mm-open{width:35px}.site-header,header.top .in{padding:14px 12px!important;gap:8px!important}}'+
'@media (max-width:640px){.hero .cta a[href*="wa.me"]{display:none}.hero-copy .kicker{font-size:10px}.hero-copy h1{font-size:31px!important;line-height:1.06}.hero-copy p.sub{font-size:15.5px;line-height:1.5}.hero .cta{margin-top:18px}.hero .cta a{padding:12px 20px;font-size:11.5px}}'+
'.mm-p{position:fixed;inset:0;z-index:120;background:#fbf8f2;display:flex;flex-direction:column;overflow-y:auto;opacity:0;transform:translateY(-8px);transition:opacity .22s,transform .22s}'+
'.mm-p.on{opacity:1;transform:none}'+
'.mm-top{display:flex;align-items:center;justify-content:space-between;padding:18px 20px 10px}'+
'.mm-top b{font:600 22px/1 var(--serif,Georgia);color:#12343b}'+
'.mm-top button{width:42px;height:42px;border-radius:50%;border:1px solid #e3dccf;background:#fff;color:#12343b;display:inline-flex;align-items:center;justify-content:center;cursor:pointer}.mm-top svg{width:20px;height:20px}'+
'.mm-l{list-style:none;margin:0;padding:6px 20px}.mm-l a{display:flex;justify-content:space-between;align-items:center;padding:15px 2px;border-bottom:1px solid #ebe4d8;font:500 21px/1.2 var(--serif,Georgia);color:#12343b;text-decoration:none}'+
'.mm-l a:after{content:"";width:8px;height:8px;border-top:1.5px solid #b49b72;border-right:1.5px solid #b49b72;transform:rotate(45deg);margin-right:6px;flex:none}.mm-l a[aria-current]{color:#a08a63}'+
'[dir=rtl] .mm-l a:after{transform:rotate(-135deg);margin-right:0;margin-left:6px}'+
'.mm-cta{display:flex;gap:10px;padding:20px 20px 6px}.mm-cta a{flex:1;text-align:center;padding:15px 10px;border-radius:999px;font:500 12.5px/1 var(--sans,system-ui);letter-spacing:.14em;text-transform:uppercase;text-decoration:none}'+
'.mm-cta .a1{background:#12343b;color:#f5f0e6}.mm-cta .a2{border:1px solid #12343b;color:#12343b}'+
'.mm-h{margin:22px 20px 8px;font:500 11px/1 var(--sans,system-ui);letter-spacing:.18em;text-transform:uppercase;color:#8a7f6c}'+
'.mm-t{display:flex;flex-direction:column;gap:8px;padding:0 20px}.mm-t a{display:flex;align-items:center;gap:12px;padding:10px 14px 10px 10px;border:1px solid #e3dccf;border-radius:999px;background:#fff;color:#12343b;text-decoration:none;font:500 12px/1.3 var(--sans,system-ui);letter-spacing:.1em;text-transform:uppercase}'+
'.mm-t svg{box-sizing:content-box;width:18px;height:18px;padding:7px;border-radius:50%;background:#12343b;color:#f5f0e6;flex:none}'+
'.mm-lg{margin-top:auto;padding:26px 20px 30px;display:flex;flex-wrap:wrap;align-items:center;gap:6px 18px;font:15px/1.4 var(--sans,system-ui)}'+
'.mm-lg svg{width:18px;height:18px;color:#8a7f6c}.mm-lg a{color:#12343b;text-decoration:none}.mm-lg a[aria-current]{font-weight:600;text-decoration:underline;text-underline-offset:5px}';
document.head.appendChild(st);
var langs=[].slice.call(nav.querySelectorAll('a.lang')),first=langs[0];
var bar=document.createElement('div');bar.className='mm-bar';
bar.innerHTML=(S?'<button type="button" class="mm-s" aria-label="'+S.getAttribute('aria-label')+'">'+IC.s+'</button>':'')+
 '<a class="mm-tel" href="tel:+905323431512" aria-label="'+(AR?'اتصال':RU?'Позвонить':EN?'Call':'Telefonla ara')+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.6 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6 6l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7 2 2 0 0 1 6.6 3.5z"/></svg></a>'+

 (langs.length?'<span class="mm-lw"><button type="button" class="mm-lb" aria-haspopup="true" aria-expanded="false" aria-label="Language">'+(AR?'AR':RU?'RU':EN?'EN':'TR')+'<i></i></button><span class="mm-ld" role="menu"></span></span>':'')+
 '<button type="button" class="mm-open" aria-label="'+T.menu+'" aria-expanded="false">'+IC.m+'</button>';
nav.parentNode.insertBefore(bar,nav.nextSibling);
if(S)bar.querySelector('.mm-s').onclick=function(){S.click()};
var lw=bar.querySelector('.mm-lw');
if(lw){var NM0={'TR':'Türkçe','EN':'English','RU':'Русский','عربي':'العربية'},CD={'TR':'TR','EN':'EN','RU':'RU','عربي':'AR'},cur0=AR?'عربي':RU?'RU':EN?'EN':'TR',m0={};
 m0[cur0]=location.pathname.split('/').pop()||'index.html';langs.forEach(function(a){m0[a.textContent.trim()]=a.getAttribute('href')});
 var ld=lw.querySelector('.mm-ld'),lb=lw.querySelector('.mm-lb'),hh='';
 ['TR','EN','RU','عربي'].forEach(function(k){if(m0[k])hh+='<a role="menuitem" href="'+m0[k]+'" lang="'+CD[k].toLowerCase()+'"'+(k===cur0?' aria-current="true"':'')+'><span>'+NM0[k]+'</span><small>'+CD[k]+'</small></a>'});
 ld.innerHTML=hh;
 function lclose(){lw.classList.remove('on');lb.setAttribute('aria-expanded','false')}
 lb.onclick=function(e){e.stopPropagation();var o=!lw.classList.contains('on');lw.classList.toggle('on',o);lb.setAttribute('aria-expanded',o?'true':'false')};
 document.addEventListener('click',function(e){if(!lw.contains(e.target))lclose()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')lclose()});}
var ob=bar.querySelector('.mm-open'),pn=null;
function esc(s){var d=document.createElement('div');d.textContent=s;return d.innerHTML}
function build(){
 var links=[].slice.call(nav.querySelectorAll('a:not(.lang)')),cta=links[links.length-1],items='';
 links.slice(0,-1).forEach(function(a){items+='<li><a href="'+a.getAttribute('href')+'"'+(a.hasAttribute('aria-current')?' aria-current="page"':'')+'>'+esc(a.textContent)+'</a></li>'});
 var wa=document.querySelector('a.wa'),wah=wa?wa.getAttribute('href'):'https://wa.me/905323431512';
 var tl='';T.calc.forEach(function(c,i){tl+='<a href="'+P+c[0]+'">'+(i==1?IC.h:IC.c)+'<span>'+c[1]+'</span></a>'});
 var NM={'TR':'Türkçe','EN':'English','RU':'Русский','عربي':'العربية'},cur=AR?'عربي':RU?'RU':EN?'EN':'TR',lg={};lg[cur]='#';
 langs.forEach(function(a){lg[a.textContent.trim()]=a.getAttribute('href')});
 var lh=IC.g;['TR','EN','RU','عربي'].forEach(function(k){if(lg[k])lh+='<a href="'+(k===cur?location.pathname.split('/').pop()||'index.html':lg[k])+'"'+(k===cur?' aria-current="true"':'')+(k==='عربي'?' lang="ar"':k==='RU'?' lang="ru"':'')+'>'+NM[k]+'</a>'});
 pn=document.createElement('div');pn.className='mm-p';pn.setAttribute('role','dialog');pn.setAttribute('aria-modal','true');pn.setAttribute('aria-label',T.menu);
 pn.innerHTML='<div class="mm-top"><b>Av. Ferhat Ademhan</b><button type="button" aria-label="'+T.close+'">'+IC.x+'</button></div><ul class="mm-l">'+items+'</ul>'+
  '<div class="mm-cta"><a class="a1" href="'+cta.getAttribute('href')+'">'+T.cta+'</a><a class="a2" href="'+wah+'" rel="noopener">WhatsApp</a></div>'+
  (tl?'<p class="mm-h">'+T.tools+'</p><div class="mm-t">'+tl+'</div>':'')+'<div class="mm-lg">'+lh+'</div>';
 document.body.appendChild(pn);pn.querySelector('.mm-top button').onclick=close;
 pn.addEventListener('click',function(e){if(e.target.tagName==='A'&&e.target.getAttribute('href').indexOf('#')>-1)close()});
}
function open(){if(!pn)build();pn.style.display='flex';requestAnimationFrame(function(){pn.classList.add('on')});document.body.style.overflow='hidden';ob.setAttribute('aria-expanded','true');pn.querySelector('.mm-top button').focus()}
function close(){if(!pn)return;pn.classList.remove('on');document.body.style.overflow='';ob.setAttribute('aria-expanded','false');setTimeout(function(){if(pn&&!pn.classList.contains('on'))pn.style.display='none'},220);ob.focus()}
ob.onclick=open;document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pn&&pn.classList.contains('on'))close()});
})();
