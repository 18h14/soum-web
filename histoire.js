/* Le coin histoire : Oam, son panneau à lames et son étagère. Les textes sont dans contes.js, les scènes dans scenes.js.
   Oam = Mao à l'envers. Ses lames sont debout, comme des pages, et il n'apparaît qu'ici. */
{
const{$,$$,calm,fine,DR}=K,nb=t=>K.nb(t).replace(/« /g,'«\u00a0').replace(/ »/g,'\u00a0»'),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),el=(h,p)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstElementChild;p?.append(e);return e};
const IM={},im=n=>IM[n]||=Object.assign(new Image,{decoding:'async',src:`img/${n}.webp`});
[...CONTES].forEach(C=>{C.dos=nb(C.dos);for(const k in C.pages){const p=C.pages[k];for(const q of['t','p','aide','fin','morale'])if(p[q])p[q]=nb(p[q]);p.choix=p.choix?.map(c=>[nb(c[0]),c[1]])}});

/* ---------- Oam, allongé sur le rebord ---------- */
const HA=(z,y)=>(1.74-(z-.36)*12/(12+y))/6.2,QO=Array.from({length:18},(_,i)=>{const z=-1.93-i*.095,y=-.9-.05*Math.min(1,i/4);return{s:i/17,haut:HA(z+.0475,y),bas:HA(z-.0475,y)}});
class Oam{
  constructor(z,o={}){this.z=z;z.classList.add('oam');z.innerHTML='<canvas class="oc" aria-hidden="true"></canvas><canvas class="ot" aria-hidden="true"></canvas><button class="oz" type="button" aria-label="Toucher Oam"></button><button class="oq" type="button" aria-label="Tirer la queue d’Oam"></button><p class="od v givre" role="status" hidden></p>';
    this.cv=$('.oc',z);this.c=this.cv.getContext('2d');this.ph=0;this.am=1;this.n0=0;this.tire=0;this.vt=0;this.tp=[0,0];this.k=0;
    this.tete=new K.Tete($('.ot',z),{oam:true,corps:1});this.tete.apres=n=>this.dessine(n);for(const n of['oam-corps','oam-pattes','oam-queue'])im(n).addEventListener('load',()=>this.tete.reveille());
    new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2),w=this.cv.clientWidth;if(w){this.cv.width=this.cv.height=Math.round(w*d);this.tete.reveille()}}).observe(this.cv);
    K.mao.caressable($('.oz',z),this.tete);$('.oz',z).onclick=()=>{this.dit(nb(OAM_DIT[this.k++%OAM_DIT.length]));this.tete.surprends()};this.queue($('.oq',z),o.tire)}
  /* on tire sa queue : elle s'allonge, puis elle revient comme un ressort */
  queue(b,f){let y0=null,max=0;const lache=()=>{if(y0===null)return;y0=null;const fort=max>.45;max=0;this.tete.surprends();if(fort)f?f():this.dit('Aïe. Bon. Je l’avais cherché.')};
    b.onpointerdown=e=>{y0=e.clientY;b.setPointerCapture(e.pointerId);this.tete.mets('surpris')};b.onpointermove=e=>{if(y0===null)return;this.tire=clamp((e.clientY-y0)/90,0,1);max=Math.max(max,this.tire);this.vt=0;if(calm)this.tete.reveille()};b.onpointerup=b.onpointercancel=()=>{lache();setTimeout(()=>this.tete.mets('repos'),500)};
    b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();y0=0;max=1;this.tire=1;lache()}}}
  tape(i=1){this.tp[i]=performance.now();this.tete.reveille()}
  dit(t,ms=3600){const d=$('.od',this.z);clearTimeout(this.td);d.textContent=t;d.hidden=false;this.tete.parle=performance.now()+Math.min(1600,t.length*42);this.tete.reveille();if(!calm)d.animate([{opacity:0,transform:'translateX(18px) scale(.94)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.16,1,.3,1)'});this.td=setTimeout(()=>{d.hidden=true},ms)}
  dessine(n){const c=this.c,W=this.cv.width,dt=Math.min(.05,(n-this.n0)/1000);this.n0=n;if(!W)return;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,W);const T=this.tete,v={content:2.4,etoile:3.4,malin:5,surpris:5,oups:4,pense:1}[T.etat]||1.35;this.ph+=dt*v;this.am+=((T.assoupi||T.etat==='dort'?.4:1)-this.am)*.05;
    if(this.tire>.001||Math.abs(this.vt)>.001){this.vt+=(-this.tire*140-this.vt*9)*dt;if(!$('.oq',this.z).matches(':active'))this.tire+=this.vt*dt}else this.tire=this.vt=0;
    const LG=HA(-2,-.8)*W,so=calm?0:(T.so||0)*1.1,co=im('oam-corps'),q=im('oam-queue'),p=im('oam-pattes');
    if(q.naturalWidth){const F=q.naturalWidth;for(const l of QO){const dx=calm?0:(.04+.34*l.s**1.4)*Math.sin(this.ph-l.s*2.5)*.161*this.am*W,e=Math.max(-.3,this.tire);c.drawImage(q,0,l.haut*F,F,(l.bas-l.haut)*F+.6,dx,(l.haut+e*.13*l.s)*W,W,(l.bas-l.haut)*W*(1+e*.42)+.8)}}
    if(co.naturalWidth)c.drawImage(co,0,LG-LG*(1+so),W,W*(1+so));
    if(p.naturalWidth){const F=p.naturalWidth;[[0,.385,.324],[.385,1,.448]].forEach(([a,b,x],i)=>{const u=(n-this.tp[i])/420,k=u>0&&u<1?Math.sin(u*Math.PI):0,ba=calm?0:Math.sin(n/1100+i*1.9)*.022*this.am-k*.05*(i?1:-1);c.save();c.translate(x*W,.6*W);c.rotate(ba);c.scale(1,1+k*.16);c.translate(-x*W,-.6*W);c.drawImage(p,a*F,0,(b-a)*F,F,a*W,0,(b-a)*W,W);c.restore()})}}
}

/* ---------- les fins trouvées ---------- */
const TOTAL=CONTES.reduce((n,C)=>n+Object.values(C.pages).filter(p=>p.fin).length,0);let FINS=new Set;
const lisF=()=>{if(CHOIX.ok('gouts'))try{FINS=new Set(JSON.parse(localStorage.getItem('soum.fins'))||[])}catch{}},gardeF=()=>{if(CHOIX.ok('gouts'))try{localStorage.setItem('soum.fins',JSON.stringify([...FINS]))}catch{}};
addEventListener('choix',()=>{if(CHOIX.ok('gouts'))gardeF();else try{localStorage.removeItem('soum.fins')}catch{}});
const LIVRES=[...CONTES,{id:'machine',...MACHINE,dos:nb(MACHINE.dos)}];
/* l'étagère : chaque livre est une lame, on tire celle qu'on veut */
function etagere(z,cible){z.classList.add('eta');z.innerHTML=LIVRES.map((C,i)=>`<a class="dos" href="#histoire-${C.id}" data-l="${C.id}" style="--c:${C.d||C.c};--i:${C.i};--t:${C.t};--h:${[96,82,90,78,86,74,92,84][i]}%;--k:${i}"><b class="T">${C.dos}</b><i aria-hidden="true"></i>${C.vrai?'<span class="sr">, la vraie</span>':''}</a>`).join('');marque(z);if(cible)z.addEventListener('click',e=>{const a=e.target.closest('.dos');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();e.stopPropagation();cible(a.dataset.l)})}
const marque=(z,id)=>$$('.dos',z).forEach(a=>{const C=CONTES.find(c=>c.id===a.dataset.l),n=C?Object.keys(C.pages).filter(k=>FINS.has(C.id+'.'+k)).length:0;a.classList.toggle('lu',!!n||!!(C&&FINS.has(C.id)));a.dataset.l===id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});

/* ---------- la voix : le navigateur lit à voix haute, si une voix française est installée ---------- */
const SY=window.speechSynthesis,voix=()=>{try{return SY?.getVoices().filter(v=>/^fr/i.test(v.lang)).sort((a,b)=>/fr-FR/i.test(b.lang)-/fr-FR/i.test(a.lang)||b.localService-a.localService)[0]}catch{}};
let lit=false;

/* ---------- le panneau ---------- */
const BR={canard:['mini','juste','enorme'],toile:['site','araignee']};
const apres=p=>[...(p.suite?[p.suite]:[]),...(p.choix||[]).map(c=>c[1]).filter(k=>k[0]!=='@'),...(BR[p.s]||[])];
const reste=(C,k,v=0)=>{const p=C.pages[k],S=apres(p);return v>9||!S.length?0:1+Math.min(...S.map(s=>reste(C,s,v+1)))};
let fin_=null;
function page(r){fin_?.();lisF();const z=$('#hip',r),fic=$('#fiche');
  z.innerHTML=`<section class="hi"><header class="hih"><h1 class="T">Le coin histoire</h1><p>Moi c’est Oam. Mao, mais à l’envers. Lui, il répond. Moi, je raconte.</p></header>
<div class="hip" id="panneau"><div class="oam"></div><div class="his" aria-hidden="false"></div><div class="hit"><h2 class="T" tabindex="-1"></h2><p class="hix"></p><p class="hia"></p><div class="rg hic"></div></div><div class="hiv" aria-hidden="true">${'<i></i>'.repeat(innerWidth<700?8:14)}</div></div>
<div class="hib"><button class="b v rond" id="hprec" aria-label="Page précédente"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg></button><div class="hil" role="img"></div><button class="b v" id="hvoix" aria-pressed="false" hidden><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM17 8.5a5 5 0 010 7M19.5 6a8.5 8.5 0 010 12"/></svg><span>Écouter</span></button></div>
<section class="hie" aria-labelledby="hiet"><h2 class="T" id="hiet">L’étagère</h2><p>La première histoire est vraie. Les autres, c’est Oam qui les a inventées.</p><div class="hir"></div><p class="hif"></p></section></section>`;
  const hi=$('.hi',z),pan=$('.hip',z),sc=$('.his',z),ti=$('.hit h2',z),tx=$('.hix',z),ai=$('.hia',z),ch=$('.hic',z),fil=$('.hil',z),prec=$('#hprec',z),bv=$('#hvoix',z),eta=$('.hir',z),lames=$$('.hiv i',z);
  const oam=new Oam($('.oam',z),{tire:()=>{if(C?.id==='machine')api.lance?.();else oam.dit('Hé. C’est pas une sonnette.')}});
  let C=null,cle='',pas=[],nettoie=[],vivant=true,tour=0,api=null,dernierTexte='';fic._h=1094;
  fin_=()=>{vivant=false;arrete();SY?.cancel();lit=false;fin_=null};
  const arrete=()=>{nettoie.forEach(f=>{try{f()}catch{}});nettoie=[]};

  /* ce que chaque scène reçoit */
  const outils=()=>{const t=tour,ok=()=>vivant&&t===tour&&z.isConnected;return{oam,C,z:sc,ok,el,im,clamp,calm,fine,nb,
    plus:f=>nettoie.push(f),attends:(f,ms)=>{const i=setTimeout(()=>ok()&&f(),ms);nettoie.push(()=>clearTimeout(i))},
    boucle(f){let q=0,n0=0,vu=true;const o=new IntersectionObserver(e=>{vu=e[0].isIntersecting;if(vu&&!q&&ok())q=requestAnimationFrame(p)});o.observe(sc);const p=n=>{q=0;if(!ok())return;const dt=Math.min(.05,n0?(n-n0)/1000:.016);n0=n;f(dt,n);if(vu)q=requestAnimationFrame(p);else n0=0};q=requestAnimationFrame(p);nettoie.push(()=>{cancelAnimationFrame(q);o.disconnect()})},
    ecoute(o,ev,f,op){o.addEventListener(ev,f,op);nettoie.push(()=>o.removeEventListener(ev,f,op))},
    fini(){if(!ok()||this.f)return;this.f=true;pan.classList.add('fait');ch.classList.add('pret');$$('[data-attend]',ch).forEach(b=>b.hidden=false);$('[data-passe]',ch)?.remove();const b=$('[data-suite]',ch);if(b){b.classList.add('plein');b.firstChild.textContent='La suite'}oam.tete.mets('content')},
    bouton(t,f,plein){const b=document.createElement('button');b.className='b v'+(plein?' plein':'');b.innerHTML=t;b.onclick=f;ch.append(b);Verre(ch);return b},
    texte(t){ecris(t)},aide(t){ai.textContent=nb(t)},vers:k=>tourne(k),
    toile(f){const cv=el('<canvas class="toi" aria-hidden="true"></canvas>',sc),c=cv.getContext('2d'),o={cv,c,w:0,h:0};const m=()=>{const d=Math.min(devicePixelRatio||1,2),w=sc.clientWidth,h=sc.clientHeight;if(!w)return;cv.width=w*d;cv.height=h*d;c.setTransform(d,0,0,d,0,0);o.w=w;o.h=h;f?.(o)};const ro=new ResizeObserver(m);ro.observe(sc);nettoie.push(()=>ro.disconnect());m();return o},
    corps(e,pose,etat){const b=new K.vie.Corps(e,{pose});if(etat)b.tete.mets(etat);return b}}};

  /* le texte arrive mot à mot, et la bouche d'Oam suit */
  function ecris(t){dernierTexte=t;const W=nb(t).split(' ');tx.innerHTML='';W.forEach((w,i)=>{const s=document.createElement('span');s.textContent=w;if(!calm)s.style.setProperty('--d',i*34+'ms');tx.append(s,' ')});tx.classList.remove('va');void tx.offsetWidth;tx.classList.add('va');if(!calm&&!lit){oam.tete.parle=performance.now()+W.length*34+200;oam.tete.reveille()}if(lit)lisHaut()}
  function lisHaut(){if(!SY)return;SY.cancel();const u=new SpeechSynthesisUtterance([ti.textContent,dernierTexte].join('. ').replace(/«\s*|\s*»/g,'').replace(/18h1(\d)/g,'18 heures 1$1')),v=voix();if(v){u.voice=v;u.lang=v.lang}else u.lang='fr-FR';u.rate=.96;u.pitch=.82;u.onboundary=()=>{oam.tete.parle=performance.now()+260;oam.tete.reveille()};u.onend=()=>{oam.tete.parle=0};SY.speak(u)}

  function pose(){const M=C.id==='machine',p=M?null:C.pages[cle];tour++;arrete();sc.innerHTML='';sc.className='his';ch.innerHTML='';ch.className='rg hic';pan.classList.remove('fait');hi.classList.remove('env');
    const cl=K.clair(C.c);for(const e of[hi,fic]){e.style.setProperty('--c',C.c);e.style.setProperty('--i',C.i);e.style.setProperty('--t',C.t);e.style.setProperty('--l',C.l)}fic.classList.toggle('clair',cl);hi.classList.toggle('clair',cl);$('meta[name=theme-color]').content=C.c;fic._h=C.vrai?1094:C.id==='minute'?1095:1290;K.tic();
    api=outils();SCENES.oam=oam;marque(eta,C.id);const n=[...FINS].filter(f=>f.includes('.')).length;$('.hif',z).textContent=n?`${n} fin${n>1?'s':''} trouvée${n>1?'s':''} sur ${TOTAL}.${n===TOTAL?' Tu les as toutes. Oam est vexé.':''}`:`${TOTAL} fins à trouver. Tes choix changent l’histoire.`;
    if(M){ti.textContent=C.dos;ai.textContent='';fil.innerHTML='';prec.hidden=true;oam.tete.mets('malin');SCENES.machine(sc,api);Verre(z);return}
    ti.textContent=p.t;ai.textContent=p.aide||'';ecris(p.p);oam.tete.mets(p.fin?'content':'repos');
    const R=pas.length+reste(C,cle);fil.innerHTML=Array.from({length:R},(_,i)=>`<i class="${i<pas.length?'la':''}"></i>`).join('');fil.setAttribute('aria-label',`Page ${pas.length} sur ${R}`);prec.hidden=false;prec.disabled=pas.length<2;
    if(p.suite){const b=api.bouton('Passer'+DR,()=>tourne(p.suite),!p.s);b.dataset.suite=''}
    (p.choix||[]).forEach(([t,k])=>{const b=api.bouton(t,()=>k==='@boutique'?location.hash='#boutique':k==='@west'?K.mao.west?.():k==='@etagere'?versEtagere():tourne(k),!p.attend);if(p.attend){b.hidden=true;b.dataset.attend='';b.classList.add('plein')}});
    if(p.attend){const b=api.bouton('Passer',()=>api.fini());b.dataset.passe=''}
    if(p.fin){FINS.add(C.id+'.'+cle);gardeF();const e=el(`<div class="hfi"><p class="T">Fin ${p.fin}</p><p>${p.morale}</p></div>`);ai.after(e);nettoie.push(()=>e.remove());marque(eta,C.id);
      const autres=Object.keys(C.pages).filter(k=>C.pages[k].fin&&k!==cle),br=[...pas].reverse().find(k=>k!==cle&&apres(C.pages[k]).length>1);if(autres.length&&br)api.bouton(autres.every(k=>FINS.has(C.id+'.'+k))?'Revoir une autre fin':'Changer la fin',()=>{pas=pas.slice(0,pas.indexOf(br));tourne(br)});api.bouton('Une autre histoire',versEtagere,true)}
    else if(C.vrai&&cle==='e'){FINS.add(C.id);gardeF();marque(eta,C.id)}
    try{SCENES[p.s]?.(sc,api)}catch(e){console.error('scène',p.s,e)}Verre(z)}

  /* les lames se ferment, la page change derrière, elles se rouvrent */
  let ferme=false;async function tourne(k,recule){if(ferme)return;const net=calm||!C;if(recule)pas.pop();else pas.push(k);cle=k;
    if(net)return pose();ferme=true;oam.tape(recule?0:1);oam.tete.vers(recule?-.8:.3,1);const D=lames.length,coul=C.l;const V=$('.hiv',z);V.style.setProperty('--v',coul);V.classList.add('on');
    await Promise.all(lames.map((l,i)=>l.animate([{transform:'perspective(900px) rotateY(-92deg)'},{transform:'none'}],{duration:330,delay:(recule?D-i:i)*17,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'}).finished));if(!vivant)return;pose();ti.focus({preventScroll:true});
    lames.forEach((l,i)=>l.animate([{transform:'none'},{transform:'perspective(900px) rotateY(92deg)'}],{duration:420,delay:40+(recule?D-i:i)*17,easing:'cubic-bezier(.3,0,.2,1)',fill:'both'}).finished.then(()=>{if(i===(recule?0:D-1)){V.classList.remove('on');ferme=false}}))}
  const versPanneau=()=>{const y=pan.getBoundingClientRect().top+scrollY-$('.oam',pan).offsetWidth*.52-(innerHeight<560?56:84);K.seconde()?.scrollTo(y,{duration:calm?.01:1})||scrollTo({top:y,behavior:calm?'auto':'smooth'})};
  const versEtagere=()=>{const y=$('.hie',z).getBoundingClientRect().top+scrollY-120;K.seconde()?.scrollTo(y,{duration:calm?.01:1.1})||scrollTo({top:y,behavior:calm?'auto':'smooth'});$('.dos',eta)?.focus({preventScroll:true})};
  function ouvre(id,net){const N=LIVRES.find(c=>c.id===id)||CONTES[0];if(ferme)return;const p=C;pas=[];if(p&&N!==p)C={...p,l:N.l};const go=()=>{C=N};if(!p||calm||net){go();if(N.id==='machine'){cle='';pose()}else tourne(N.debut)}
    else{ferme=true;const V=$('.hiv',z);V.style.setProperty('--v',N.l);V.classList.add('on');Promise.all(lames.map((l,i)=>l.animate([{transform:'perspective(900px) rotateY(-92deg)'},{transform:'none'}],{duration:330,delay:i*17,easing:'cubic-bezier(.5,0,.2,1)',fill:'both'}).finished)).then(()=>{if(!vivant)return;go();cle=N.debut||'';pas=N.debut?[N.debut]:[];pose();lames.forEach((l,i)=>l.animate([{transform:'none'},{transform:'perspective(900px) rotateY(92deg)'}],{duration:420,delay:60+i*17,easing:'cubic-bezier(.3,0,.2,1)',fill:'both'}).finished.then(()=>{if(i===lames.length-1){V.classList.remove('on');ferme=false}}))})}
    if(!net){versPanneau();history.replaceState(null,'',id==='vraie'?'#histoire':'#histoire-'+id)}}
  etagere(eta,id=>ouvre(id));prec.onclick=()=>pas.length>1&&tourne(pas.at(-2),true);
  hi.addEventListener('keydown',e=>{if(/INPUT|TEXTAREA/.test(e.target.tagName)||e.target.getAttribute('role')==='slider'||e.altKey||e.metaKey||e.ctrlKey)return;if(e.key==='ArrowRight'){const b=$('[data-suite]',ch);if(b){e.preventDefault();b.click()}}if(e.key==='ArrowLeft'&&!prec.disabled){e.preventDefault();prec.click()}});
  const montreV=()=>{if(vivant)bv.hidden=!voix()};montreV();SY?.addEventListener?.('voiceschanged',montreV);bv.onclick=()=>{lit=!lit;bv.setAttribute('aria-pressed',lit);$('span',bv).textContent=lit?'Couper le son':'Écouter';if(lit)lisHaut();else SY.cancel()};
  ouvre(location.hash.slice(1).replace(/^histoire-?/,'')||'vraie',true);if(!calm)setTimeout(()=>vivant&&oam.dit(C.id==='vraie'?'Celle-là est vraie. Promis.':'Assieds-toi. Je commence.'),1700)}

/* ---------- l'entrée, sur la page d'accueil ---------- */
function coin(){const s=$('#coin');if(!s)return;etagere($('.coe',s));const z=$('.oam',s);new IntersectionObserver((e,o)=>{if(!e.some(x=>x.isIntersecting))return;o.disconnect();lisF();marque($('.coe',s));const a=new Oam(z);s._oam=a;let t=0;$$('.dos',s).forEach((d,i)=>{d.addEventListener('pointerenter',()=>{const r=z.getBoundingClientRect(),q=d.getBoundingClientRect();a.tete.vers((q.left+q.width/2-r.left-r.width*.35)/(innerWidth*.4),1);a.tete.mets('content');clearTimeout(t);t=setTimeout(()=>a.tete.mets('repos'),1200)})})},{rootMargin:'50% 0px'}).observe(s)}
addEventListener('DOMContentLoaded',coin);
/* on quitte le coin histoire : Oam se tait */
addEventListener('hashchange',()=>{if(!/^#histoire/.test(location.hash))fin_?.()});
K.histoire={page,Oam};
}
