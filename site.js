{const big=document.getElementById('big');
addEventListener('click',e=>{const b=e.target.closest('[data-big]'),g=e.target.closest('[data-embed]');
 if(b){big.querySelector('img').src=b.dataset.big;big.querySelector('img').alt=b.dataset.cap;big.querySelector('p').textContent=b.dataset.cap;big.querySelector('[data-close]').textContent=(b.closest('[lang]')||document.documentElement).lang==='it'?'Chiudi':'Close';big.showModal()}
 else if(e.target===big)big.close();
 if(g&&innerWidth>=800&&!e.metaKey&&!e.ctrlKey){e.preventDefault();const f=document.createElement('iframe');f.src=g.dataset.embed;f.allow='autoplay; fullscreen; gamepad';f.allowFullscreen=true;f.title='Yawnytown';g.closest('.hero').classList.add('on');g.closest('.go').replaceChildren(f);f.focus()}});
// the game in the itch.io frame asks which language this page is in
addEventListener('message',e=>{if(e.data==='yawnytown:lang?'&&/^https:\/\/([\w-]+\.)*itch\.zone$/.test(e.origin))e.source.postMessage({yawnytown:'lang',lang:document.documentElement.lang},e.origin)});
const P=document.querySelectorAll('.pg');
if(P.length){const show=()=>{let id=location.hash.slice(1);if(!document.getElementById('p-'+id))id='en-home';for(const p of P)p.hidden=p.id!=='p-'+id;const p=document.getElementById('p-'+id);document.documentElement.lang=p.lang;scrollTo(0,0)};addEventListener('hashchange',show);show()}
// the music: nothing is loaded before somebody presses Listen. When the page changes it goes on from the same point
const M=document.querySelector('.music');
if(M){const go=M.querySelector('.m-go'),line=M.querySelector('.m-line'),songs=[...M.querySelectorAll('[data-song]')],A=new Audio();A.preload='none';
let s={n:1,t:0,on:false},drag=false,up=0;try{s={...s,...JSON.parse(sessionStorage.music||'{}')}}catch{}
const keep=()=>{if(A.src&&!A.seeking&&A.readyState)s.t=A.currentTime;try{sessionStorage.music=JSON.stringify(s)}catch{}};
const draw=()=>{M.classList.toggle('on',s.on);go.querySelector('span').textContent=s.on?go.dataset.on:go.dataset.off;songs.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.song===s.n))};
const fade=()=>{clearInterval(up);A.volume=0;up=setInterval(()=>{A.volume=Math.min(.8,A.volume+.05);if(A.volume>=.8)clearInterval(up)},50)};
const load=t=>{A.src=M.dataset.a+'yawnytune-'+s.n+'.mp3';s.t=t;A.addEventListener('loadedmetadata',()=>{if(t)A.currentTime=t},{once:true})};
const play=()=>{if(!A.src)load(s.t);s.on=true;fade();draw();A.play().catch(e=>{if(e.name!=='AbortError'){s.on=false;draw()}})};
const stop=()=>{s.on=false;A.pause();draw();keep()};
go.addEventListener('click',()=>s.on?stop():play());
songs.forEach(b=>b.addEventListener('click',()=>{const n=+b.dataset.song;if(n!==s.n){s.n=n;load(0);line.value=0}play()}));
line.addEventListener('input',()=>{drag=true});line.addEventListener('change',()=>{drag=false;const r=line.value/1000;if(!A.src)load(0);if(A.duration)A.currentTime=r*A.duration;else A.addEventListener('loadedmetadata',()=>A.currentTime=r*A.duration,{once:true});if(!s.on)play()});
A.addEventListener('timeupdate',()=>{if(!drag&&A.duration)line.value=A.currentTime/A.duration*1000});
A.addEventListener('ended',()=>{s.n=3-s.n;load(0);play()});A.addEventListener('pause',()=>{if(s.on&&!A.ended&&A.readyState>2&&!A.seeking){s.on=false;draw()}});
addEventListener('pagehide',keep);addEventListener('click',e=>{if(s.on&&e.target.closest('[data-embed]')&&document.querySelector('.hero.on'))stop()});
draw();if(s.on)play()}}
