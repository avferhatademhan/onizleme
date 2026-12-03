(function(){
var b=document.querySelector('.srch');if(!b)return;
var LG=(document.documentElement.lang||'tr').slice(0,2),EN=LG==='en',P=b.getAttribute('data-p')||'';
var T=LG==='ar'?{ph:'ابحث: الجنسية، الإقامة، منع الدخول…',no:'لا توجد نتائج.',cl:'إغلاق',hd:'البحث في الموقع'}:LG==='ru'?{ph:'Поиск: ВНЖ, запрет на въезд, гражданство…',no:'Ничего не найдено.',cl:'Закрыть',hd:'Поиск по сайту'}:EN?{ph:'Search: residence permit, entry ban, divorce…',no:'No matching page.',cl:'Close',hd:'Search the site'}:{ph:'Ara: tahdit kodu, nafaka, kıdem, vize reddi…',no:'Eşleşen sayfa bulunamadı.',cl:'Kapat',hd:'Sitede ara'};
var M={'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'};
function nz(s){return (s||'').toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g,function(c){return M[c]})}
var d,inp,ul,idx=null,sel=-1;
function css(){var s=document.createElement('style');s.textContent=
'.srch{border:0;background:none;cursor:pointer;padding:6px 10px;color:inherit;display:inline-flex;align-items:center}.srch svg{width:17px;height:17px}'+
'.sr-o{position:fixed;inset:0;z-index:100;background:rgba(18,52,59,.55);display:flex;justify-content:center;align-items:flex-start;padding:9vh 16px 16px}'+
'.sr-p{background:#fffdf9;width:100%;max-width:680px;border-radius:14px;box-shadow:0 30px 80px -20px rgba(0,0,0,.5);overflow:hidden}'+
'.sr-h{display:flex;align-items:center;gap:10px;padding:16px 18px;border-bottom:1px solid #e6dfd2}.sr-h svg{width:20px;height:20px;color:#7a8a86;flex:none}'+
'.sr-h input{flex:1;border:0;outline:0;background:none;font:400 18px/1.4 var(--sans,system-ui);color:#12343b;min-width:0}'+
'.sr-h button{border:1px solid #e6dfd2;background:none;border-radius:8px;padding:5px 10px;font:12px var(--sans,system-ui);color:#5b6a67;cursor:pointer}'+
'.sr-l{list-style:none;margin:0;padding:6px;max-height:62vh;overflow:auto}.sr-l li a{display:block;padding:12px 14px;border-radius:10px;color:#12343b;text-decoration:none}'+
'.sr-l li a b{display:block;font:500 16px/1.35 var(--serif,Georgia);margin-bottom:3px}.sr-l li a span{display:block;font:14px/1.5 var(--sans,system-ui);color:#5b6a67}'+
'.sr-l li a:hover,.sr-l li.on a{background:#f1ebe0}.sr-n{padding:18px;color:#5b6a67;font:15px var(--sans,system-ui)}';
document.head.appendChild(s)}
function load(cb){if(idx)return cb();var s=document.createElement('script');s.src=P+'assets/arama-'+(LG==='ar'?'ar':LG==='ru'?'ru':EN?'en':'tr')+'.js';s.onload=function(){idx=(window.ARAMA||[]).map(function(r){return {u:r[0],t:r[1],d:r[2],t2:nz(r[1]),sl:r[0].replace(/\.html$/,'').replace(/-/g,' '),h2:nz(r[3]),d2:nz(r[2])}});cb()};document.head.appendChild(s)}
function run(){var q=nz(inp.value).trim();ul.innerHTML='';sel=-1;if(!q||!idx)return;
var w=q.split(/\s+/).filter(function(x){return x.length>1});if(!w.length)return;
var res=[];idx.forEach(function(r){var sc=0;for(var i=0;i<w.length;i++){var x=w[i],s=0;if(r.t2.indexOf(x)>-1)s+=6;if(r.h2.indexOf(x)>-1)s+=2+Math.min(r.h2.split(x).length-2,6)*0.7;if(r.d2.indexOf(x)>-1)s+=1;if(!s)return;sc+=s}if(r.t2.indexOf(q)>-1)sc+=10;if(r.t2.indexOf(q)===0)sc+=3;sc-=r.t2.length/100;if(r.sl.indexOf(q)===0)sc+=6-r.sl.length/8;res.push([sc,r])});
res.sort(function(a,b){return b[0]-a[0]});res=res.slice(0,8);
if(!res.length){ul.innerHTML='<li class="sr-n">'+T.no+'</li>';return}
res.forEach(function(x){var li=document.createElement('li'),a=document.createElement('a');a.href=x[1].u;var bb=document.createElement('b');bb.textContent=x[1].t;var sp=document.createElement('span');sp.textContent=x[1].d;a.appendChild(bb);a.appendChild(sp);li.appendChild(a);ul.appendChild(li)})}
function mv(k){var it=ul.querySelectorAll('li a');if(!it.length)return;sel=(sel+k+it.length)%it.length;ul.querySelectorAll('li').forEach(function(l,i){l.className=i===sel?'on':''});it[sel].scrollIntoView({block:'nearest'})}
function close(){if(d){d.remove();d=null;document.body.style.overflow='';b.focus()}}
function open(){if(d)return;d=document.createElement('div');d.className='sr-o';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',T.hd);
d.innerHTML='<div class="sr-p"><div class="sr-h"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" autocomplete="off" aria-label="'+T.hd+'" placeholder="'+T.ph+'"><button type="button">'+T.cl+'</button></div><ul class="sr-l"></ul></div>';
document.body.appendChild(d);document.body.style.overflow='hidden';inp=d.querySelector('input');ul=d.querySelector('ul');inp.focus();
d.addEventListener('click',function(e){if(e.target===d)close()});d.querySelector('.sr-h button').onclick=close;
inp.addEventListener('input',function(){load(run)});
inp.addEventListener('keydown',function(e){if(e.key==='Escape')close();else if(e.key==='ArrowDown'){e.preventDefault();mv(1)}else if(e.key==='ArrowUp'){e.preventDefault();mv(-1)}else if(e.key==='Enter'){var it=ul.querySelectorAll('li a');if(it.length){e.preventDefault();location.href=it[sel<0?0:sel].href}}});
load(function(){})}
css();b.addEventListener('click',open);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();
