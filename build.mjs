// node build.mjs: out/site (one file per page, for GitHub Pages) and out/try (the same pages in one file, to look at before they are public)
import fs from 'node:fs';import {createHash} from 'node:crypto';import path from 'node:path';import {marked} from 'marked';import {W,SITE} from './content/words.mjs';
const H=import.meta.dirname,rd=f=>fs.readFileSync(path.join(H,f),'utf8'),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const page=f=>{const m=rd(f).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/),d={};for(const l of m[1].split('\n')){const i=l.indexOf(':');d[l.slice(0,i)]=l.slice(i+1).trim().replace(/^"|"$/g,'')}return{...d,html:marked.parse(m[2]).replace(/<thead>[\s\S]*?<\/thead>/,'')}};
const NAV=['news','roadmap','play','pictures','making','problems','thanks'];
const NEWS=fs.readdirSync(path.join(H,'content/en/news')).sort().map(f=>{const en=page('content/en/news/'+f),it=page('content/it/news/'+f);return{id:'news-'+f.replace(/^\d+-|\.md$/g,''),en,it:{...en,...it}}});
// the credits list, as kept in content/credits.md
const C=rd('content/credits.md'),rows=(head)=>{const i=C.indexOf('\n'+head);if(i<0)throw Error('credits: '+head);return C.slice(i+1).split('\n').slice(1).join('\n').split(/\n#{2,3} /)[0].split('\n').filter(l=>l.startsWith('|')).slice(2).map(l=>l.slice(1,-1).split('|').map(s=>s.trim()))};
const md=s=>marked.parseInline(s);
function thanks(t){
 const sounds=r=>{const m=new Map();for(const [who,what,lic,link,use] of r){const u=(link.match(/\((.*)\)$/)||[])[1];m.set(who,[...(m.get(who)||[]),`<a href="${esc(u)}">${esc(what)}</a> <small>${esc(lic)}</small>`])}return '<dl class="cr">'+[...m].sort((a,b)=>a[0].localeCompare(b[0],'en',{sensitivity:'base'})).map(([w,l])=>`<div><dt>${esc(w)}</dt><dd>${l.join('<br>')}</dd></div>`).join('')+'</dl>'};
 const libs=[['Versilian Community Sample Library','https://github.com/sgossner/VCSL','Versilian Studios (Sam Gossner)','CC0'],['VSCO 2 Community Edition','https://github.com/sgossner/VSCO-2-CE','Versilian Studios: Sam Gossner, Simon Dalzell, Elan Hickler (Soundemote)','CC0']];
 const code=[['Mali','https://github.com/cadsondemak/Mali','Sudarat Leotsithong, Cadson Demak','OFL 1.1'],['three.js','https://threejs.org','three.js authors','MIT'],['esbuild','https://esbuild.github.io','Evan Wallace','MIT'],['marked','https://marked.js.org','Christopher Jeffrey','MIT'],['Blender','https://www.blender.org','Blender Foundation','GPL']];
 const list=a=>'<dl class="cr">'+a.map(([n,u,w,l])=>`<div><dt>${w}</dt><dd><a href="${u}">${n}</a> <small>${l}</small></dd></div>`).join('')+'</dl>';
 return `<p class="lead">${t.thanksIntro}</p><h2>${t.thHead[0]}</h2>${list(libs)}<h2>${t.thHead[1]}</h2>${sounds([...rows('### Recordings whose licence'),...rows('### Recordings given freely')])}<p>${t.esc}</p><h2>${t.thHead[2]}</h2>${sounds(rows('## Other sounds'))}<h2>${t.thHead[3]}</h2>${list(code)}`}
function make(L,href,A){ // href(lang,page), A = where static is
 const t=W[L],P={},pic=(n,s='-s')=>`${A}pics/${n}${s}.webp`,img=(n,alt='',s='-s')=>`<img src="${pic(n,s)}" alt="${esc(alt)}" loading="lazy">`;
 const cut=(n,i,body,tag='div',at='')=>`<${tag} class="cut c${i%4}" ${at}>${img(n,t.pics[n]||'')}${body}</${tag}>`;
 const btn=(u,s,c='')=>u?`<a class="btn ${c}" href="${u}"><span>${s}</span></a>`:''; // no address yet, no button
 const col=(c,i,n=99)=>`<section class="col k${i}"><h2>${c[0]}</h2><ul>${c[1].slice(0,n).map(([a,b])=>`<li><b>${esc(a)}</b>${n<99?'':esc(b)}</li>`).join('')}</ul></section>`;
 const n0=NEWS[0],first=h=>[...h.matchAll(/<h2>(.*?)<\/h2>/g)].slice(0,4).map(m=>m[1]).filter(x=>!/^(Also new|Altre novità|Before you start|Prima di iniziare)$/.test(x)).join(' · ');
 P.home={title:'Yawnytown',body:`<header class="hero" style="background-image:url(${pic('farm','')})"><h1><img src="${A}logo.webp" alt="Yawnytown" width="2568" height="666"></h1><p class="tag">${t.tag}</p><div class="go" id="game">${`<a class="btn red big" href="${SITE.itch}"${SITE.embed&&!href(L,'home').startsWith('#')?` data-embed="${SITE.embed}"`:''}><span>${t.go}</span></a>`}<p><span>${t.free}</span></p></div></header>
<main id="main"><div class="wrap intro"><h2>${t.introT}</h2>${t.intro.map(p=>`<p class="lead">${p}</p>`).join('')}</div>
<div class="wrap cuts">${t.cards.map(([p,a,b],i)=>cut(p,i,`<h3>${a}</h3><p>${b}</p>`)).join('')}</div>
<div class="band blue"><div class="wrap two">${cut(n0[L].pic,1,'')}<div><h2>${t.latest}</h2><h3><a href="${href(L,n0.id)}">${esc(n0[L].title)}</a></h3><p class="when">${t.date(new Date(n0.en.date))}</p><p>${first(n0[L].html)}</p>${btn(href(L,'news'),t.all)}</div></div></div>
<div class="wrap"><h2>${t.nextT}</h2><div class="cols">${t.road.map((c,i)=>col(c,i,3)).join('')}</div><p class="mid">${btn(href(L,'roadmap'),t.see)}</p></div>
<div class="wrap made"><h2>${t.madeT}</h2><p class="lead">${t.made}</p><p>${btn(href(L,'making'),t.moreMade)}</p></div></main>`};
 const inner=(id,body,c='')=>P[id]={title:t[id]||body.t,body:`<main id="main" class="wrap in ${c}"><h1>${t[id]}</h1>${body}</main>`};
 inner('news',`<div class="list">${NEWS.map((n,i)=>`<a class="post" href="${href(L,n.id)}"><div class="cut c${i%4}">${img(n.en.pic)}</div><div><h2>${esc(n[L].title)}</h2><p class="when">${t.date(new Date(n.en.date))}</p><p>${first(n[L].html)}</p></div></a>`).join('')}</div>`);
 for(const n of NEWS)P[n.id]={title:n[L].title,nav:'news',body:`<main id="main" class="wrap in text"><p class="back"><a href="${href(L,'news')}">${t.all}</a></p><h1>${esc(n[L].title)}</h1><p class="when">${t.date(new Date(n.en.date))}</p><div class="cut wide">${img(n.en.pic,'','')}</div>${n[L].html}<p>${btn(n.en.link,t.onItch)}</p></main>`};
 inner('roadmap',`<p class="lead">${t.roadIntro}</p><div class="cols">${t.road.map((c,i)=>col(c,i)).join('')}</div><div class="vote"><h2>${t.voteT}</h2><p>${t.vote}</p></div>`);
 inner('play',page(`content/${L}/play.md`).html,'text');inner('problems',page(`content/${L}/problems.md`).html,'text');
 inner('making',page(`content/${L}/making.md`).html.replaceAll('PICS/',A+'pics/').replace('"THANKS"',`"${href(L,'thanks')}"`).replace(/<p>(<img[^>]*)><\/p>/g,'<div class="cut fig">$1 loading="lazy"></div>'),'text');
 inner('pictures',`<p class="lead">${t.picIntro}</p><div class="gal">${Object.entries(t.pics).map(([n,c],i)=>cut(n,i,`<span>${c}</span>`,'button',`data-big="${pic(n,'')}" data-cap="${esc(c)}"`)).join('')}</div>`);
 inner('thanks',thanks(t));
 const o=L==='en'?'it':'en';
 for(const [id,p] of Object.entries(P)){const on=p.nav||id;
  p.nav=`<a class="skip" href="#main">${t.skip}</a><nav class="top" aria-label="Yawnytown"><a class="name" href="${href(L,'home')}"><img src="${A}logo.webp" alt="Yawnytown, ${t.home}" width="2568" height="666"></a><div class="links">${NAV.slice(0,4).map(n=>`<a href="${href(L,n)}"${n===on?' aria-current="page"':''}>${t[n]}</a>`).join('')}</div><a class="lang" lang="${o}" href="${href(o,id)}">${t.other}</a></nav>`;
  p.foot=`<footer><div class="wrap"><h2>${t.tellT}</h2><p>${t.tell}</p><div class="btns">${btn(SITE.itch+'#comments',t.tellItch)}${btn(SITE.discussions,t.tellGit)}${btn(SITE.form,t.tellForm)}</div><p class="small">${NAV.map(n=>`<a href="${href(L,n)}">${t[n]}</a>`).join('')}<a href="${SITE.itch}">itch.io</a><a href="https://boia-games.itch.io">Boia Games ${L==='it'?'su':'on'} itch.io</a></p></div></footer>`}
 return P}
const FX=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter><filter id="ink2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="9"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter></svg><dialog id="big"><form method="dialog"><button class="btn"><span data-close></span></button></form><img alt=""><p></p></dialog>`;
const PL='<svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.3 3.6C6 9 6.500 15 5.900 20.600 11 18 16 15.200 20.300 12.200 16 9 11 6.200 6.300 3.600Z"/></svg><svg class="i-stop" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.200 4.300C5 9.500 5.500 15 5 19.800L9.600 20.100C9.800 15 9.300 9 9.800 4ZM14.300 4.100C14.600 9 14 15 14.400 20L19 19.700C18.700 14.500 19.300 9 18.900 4.400Z"/></svg>';
const player=(L,A)=>{const t=W[L].music;return `<section class="music" aria-label="${t.name}" data-a="${A}music/"><button class="btn m-go" data-on="${t.pause}" data-off="${t.listen}">${PL}<span>${t.listen}</span></button><div class="m-songs">${[1,2].map(n=>`<button data-song="${n}" aria-pressed="${n===1}"><span>Yawnytune ${n}</span></button>`).join('')}</div><input class="m-line" type="range" min="0" max="1000" value="0" aria-label="${t.where}"></section>`};
const js=rd('site.js'),css=rd('site.css'),V='?v='+createHash('md5').update(js+css).digest('hex').slice(0,8),desc={en:W.en.intro[0],it:W.it.intro[0]};
const head=(L,title,A,x='')=>`<!DOCTYPE html>\n<html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>${x}<meta name="description" content="${esc(desc[L])}"><link rel="stylesheet" href="${A}site.css${V}"></head><body>`;
fs.rmSync(path.join(H,'out'),{recursive:true,force:true});
for(const o of ['site','try']){fs.cpSync(path.join(H,'static'),path.join(H,'out',o),{recursive:true});fs.writeFileSync(path.join(H,'out',o,'site.css'),css);fs.writeFileSync(path.join(H,'out',o,'site.js'),js)}
// many pages
const file=(L,id)=>(L==='it'?'it/':'')+(id==='home'?'index':id)+'.html';
const url=(L,id,A)=>A+(L==='it'?'it/':'')+(id==='home'?'':id)||'./'; // GitHub Pages serves making.html at /making, and the old address still works
for(const L of ['en','it']){const A=L==='it'?'../':'',P=make(L,(l,id)=>url(l,id,A),A);
 for(const [id,p] of Object.entries(P)){const f=path.join(H,'out/site',file(L,id));fs.mkdirSync(path.dirname(f),{recursive:true});
  fs.writeFileSync(f,head(L,id==='home'?p.title:p.title+' · Yawnytown',A,`<meta property="og:image" content="https://www.yawnytown.com/pics/farm.webp"><link rel="canonical" href="https://www.yawnytown.com/${url(L,id,'').replace('./','')}"><link rel="alternate" hreflang="${L==='en'?'it':'en'}" href="https://www.yawnytown.com/${url(L==='en'?'it':'en',id,'').replace('./','')}">`)+p.nav+p.body+p.foot+player(L,A)+FX+`<script src="${A}site.js${V}"></script></body></html>`)}}
fs.writeFileSync(path.join(H,'out/site/.nojekyll'),'');
fs.writeFileSync(path.join(H,'out/site/CNAME'),'www.yawnytown.com\n');
fs.writeFileSync(path.join(H,'out/site/404.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Yawnytown</title><link rel="stylesheet" href="/site.css"><body><main class="wrap" style="padding:60px 20px"><p><a href="/"><img src="/logo.webp" alt="Yawnytown" style="width:280px;height:auto"></a></p><h1>This page isn’t here</h1><p><a href="/">Home</a></p><p lang="it">Questa pagina non c’è. <a href="/it/">Vai alla home</a></p></main></body></html>`);
// one file
let all='';for(const L of ['en','it']){const P=make(L,(l,id)=>'#'+l+'-'+id,'');for(const [id,p] of Object.entries(P))all+=`<div class="pg" lang="${L}" id="p-${L}-${id}" data-t="${esc(p.title)}" hidden>${(p.nav+p.body+p.foot).replaceAll('id="main"','').replace(/<a class="skip".*?<\/a>/,'').replaceAll('id="game"','')}</div>`}
fs.writeFileSync(path.join(H,'out/try/index.html'),head('en','Yawnytown website','','<meta name="claude:search" content="A first version of the website for Yawnytown, a cozy hand-drawn village builder: home, news, roadmap, how to play, pictures, known problems and thanks, in English and Italian. You read the pages before they go online. Also: game website preview.">')+all+FX+'<script src="site.js"></script></body></html>');
// docs is what GitHub Pages serves
fs.rmSync(path.join(H,'docs'),{recursive:true,force:true});fs.cpSync(path.join(H,'out/site'),path.join(H,'docs'),{recursive:true});
