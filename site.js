{const big=document.getElementById('big');
addEventListener('click',e=>{const b=e.target.closest('[data-big]'),g=e.target.closest('[data-embed]');
 if(b){big.querySelector('img').src=b.dataset.big;big.querySelector('img').alt=b.dataset.cap;big.querySelector('p').textContent=b.dataset.cap;big.querySelector('[data-close]').textContent=(b.closest('[lang]')||document.documentElement).lang==='it'?'Chiudi':'Close';big.showModal()}
 else if(e.target===big)big.close();
 if(g&&innerWidth>=800&&!e.metaKey&&!e.ctrlKey){e.preventDefault();const f=document.createElement('iframe');f.src=g.dataset.embed;f.allow='autoplay; fullscreen; gamepad';f.allowFullscreen=true;f.title='Yawnytown';g.closest('.hero').classList.add('on');g.closest('.go').replaceChildren(f);f.focus()}});
const P=document.querySelectorAll('.pg');
if(P.length){const show=()=>{let id=location.hash.slice(1);if(!document.getElementById('p-'+id))id='en-home';for(const p of P)p.hidden=p.id!=='p-'+id;const p=document.getElementById('p-'+id);document.documentElement.lang=p.lang;scrollTo(0,0)};addEventListener('hashchange',show);show()}}
