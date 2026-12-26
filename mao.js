/* Mao, le chat IA. Trois morceaux : sa tête en 3D, sa cachette au bord de l'écran, sa conversation.
   Il répond tout de suite à ce qu'il connaît (prix, délais, paiement…). Pour le reste, il demande à Claude, si le visiteur l'autorise. */
{
const{$,$$,calm,fine,toast,modale,MAIL}=K,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rad=Math.PI/180;

/* =============== la tête : 45 angles rendus en 3D, les yeux dessinés par-dessus en direct =============== */
/* il s'assoupit quand plus rien ne bouge, et sursaute quand tu reviens ; la nuit, il a les yeux lourds */
let bouge_=performance.now();for(const e of['pointermove','pointerdown','keydown','scroll','touchstart'])addEventListener(e,()=>{bouge_=performance.now()},{passive:true});const nuit_=()=>{const h=new Date().getHours();return h>22||h<6};let fatigue=nuit_();setInterval(()=>{fatigue=nuit_()},60000);
/* une planche de 45 têtes par chat : Mao, et Oam, son reflet */
const planche=src=>{const i=new Image;i.decoding='async';i.va=()=>{if(!i.src){i.onload=()=>{i.ok=true;Tete.all.forEach(t=>t.reveille())};i.src=src}};return i},PL=planche('img/mao-tete.webp'),PLO=planche('img/oam-tete.webp'),charge=()=>PL.va();
class Tete{static all=[];
  constructor(cv,o={}){this.cv=cv;this.oam=!!o.oam;this.pl=o.oam?PLO:PL;if(o.oam)PLO.va();this.c=cv.getContext('2d');this.r=o.r||0;this.y=this.p=this.ty=this.tp=0;this.vy=this.vp=0;this.etat='repos';this.clin=0;this.prochain=performance.now()+1800;this.regard=0;this.parle=0;this.vu=false;this.q=0;this.ro=this.vro=this.tro=0;this.g='';this.rr=this.ouv=0;this.assoupi=false;this.calmeG=performance.now()+4000+Math.random()*7000;Tete.all=Tete.all.filter(t=>t.cv.isConnected);Tete.all.push(this);
    new ResizeObserver(()=>{const b=cv.clientWidth,d=Math.min(devicePixelRatio||1,2.5);if(b){cv.width=cv.height=Math.round(b*d);this.reveille()}}).observe(cv);
    new IntersectionObserver(e=>{this.vu=e[0].isIntersecting;this.reveille()}).observe(cv)}
  vers(dx,dy){const a=-this.r*rad,x=dx*Math.cos(a)-dy*Math.sin(a),y=dx*Math.sin(a)+dy*Math.cos(a);this.ty=clamp(x,-1,1)*32;this.tp=clamp(y,-1,1)*16;this.regard=performance.now();this.reveille()}
  geste(g,ms){if(!this.g&&!calm){this.g=g;this.g0=performance.now();this.gd=ms;this.reveille()}}
  surprends(){this.geste('sursaute',480)}
  /* on le caresse : il ferme les yeux et vibre */
  ronronne(ms=1900){const n=performance.now();if(n>this.rr)souffle(this.cv.parentNode,'rrrrr');this.rr=n+ms;this.regard=n;this.ty=0;this.tp=7;this.tro=6;navigator.vibrate?.([16,34,16,34,16]);this.reveille();if(calm)setTimeout(()=>this.reveille(),ms+40)}
  mets(e){this.assoupi=false;if(this.etat!==e){this.etat=e;this.depuis=performance.now();this.reveille()}}
  reveille(){if(!this.q&&this.pl.ok&&this.vu)this.q=requestAnimationFrame(n=>this.pas(n))}
  pas(n){this.q=0;if(!this.vu||!this.cv.width)return;
    if(calm){this.y=0;this.p=0;this.dessine(n);this.apres?.(n);return}
    const libre=this.etat==='repos'||this.etat==='content',s=this.etat==='repos'&&n-bouge_>40000;if(s!==this.assoupi){this.assoupi=s;this.z0=n;if(!s)this.surprends()}
    const dodo=this.assoupi||this.etat==='dort';if(!dodo)this.z0=n;
    /* sans rien à suivre, il regarde autour de lui et penche la tête */
    if(dodo){this.ty=3;this.tp=9;this.tro=5}else if(this.etat==='pense'){this.ty=Math.sin(n/620)*14;this.tp=-9;this.tro=6}else if(this.etat==='ecoute')this.tro=9;
    else if(n-this.regard>2600){this.regard=n+Math.random()*1800;this.ty=(Math.random()*2-1)*22;this.tp=(Math.random()*2-1)*8;this.tro=Math.random()<.45?(Math.random()*2-1)*9:0}
    /* un petit geste de temps en temps : clin d'œil, oreille qui gratte, hochement, bâillement */
    if(libre&&!dodo&&n>this.rr&&!this.g&&n>this.calmeG){this.calmeG=n+6000+Math.random()*9000;const r=Math.random();r<.32?this.geste('clin',420):r<.56?this.geste('non',640):r<(fatigue?.6:.8)?this.geste('hoche',760):this.geste('baille',2100)}
    let gy=0,gp=0;this.ouv=0;if(this.g){const u=(n-this.g0)/this.gd;if(u>=1)this.g='';else if(this.g==='non')gy=Math.sin(u*Math.PI*7)*11*(1-u);else if(this.g==='hoche')gp=8*Math.sin(u*Math.PI*2);else if(this.g==='sursaute')gp=-11*Math.sin(u*Math.PI);else if(this.g==='baille'){this.ouv=Math.sin(u*Math.PI)**.7;gp=-9*this.ouv}}
    this.vy=(this.vy+(this.ty-this.y)*.035)*.8;this.vp=(this.vp+(this.tp-this.p)*.035)*.8;this.vro=(this.vro+(this.tro-this.ro)*.028)*.8;this.y+=this.vy;this.p+=this.vp;this.ro+=this.vro;
    if(n>this.prochain){this.clin=n;this.prochain=n+(Math.random()<.2?260:1800+Math.random()*3600)}
    /* il respire, plus lentement quand il dort ; il vibre quand il ronronne */
    this.so=dodo?Math.sin(n/1300)*.02:Math.sin(n/820)*.008;const tr=n<this.rr?Math.sin(n/9)*.8:0;this.cv.style.transform=`translate(${tr.toFixed(2)}px,${(-this.so*45).toFixed(2)}%) rotate(${this.ro.toFixed(2)}deg) scale(1,${(1+this.so).toFixed(4)})`;
    const y0=this.y,p0=this.p;this.y=clamp(y0+gy,-32,32);this.p=clamp(p0+gp,-16,16);this.dessine(n);this.y=y0;this.p=p0;this.apres?.(n);this.reveille()}
  /* même caméra que le rendu 3D : un point du visage donne sa place exacte à l'écran */
  proj(x,y,z){const p=this.p*rad,w=this.y*rad,y1=y*Math.cos(p)-z*Math.sin(p),z1=y*Math.sin(p)+z*Math.cos(p),x2=x*Math.cos(w)-y1*Math.sin(w),y2=x*Math.sin(w)+y1*Math.cos(w),k=2.8889/(y2+12);return[(.5+x2*k)*this.s,(.5-(z1-.36)*k)*this.s]}
  pt(x,z){const q=Math.min(.97,(Math.abs(x/1)**2.7+Math.abs((z+.12)/.69)**2.7)**(1/2.7));return this.proj(x,-.55-.61*Math.sqrt(1-q*q),z)}
  plan(x,z){const o=this.pt(x,z),a=this.pt(x+.06,z),b=this.pt(x,z+.06);this.c.setTransform((a[0]-o[0])/.06,(a[1]-o[1])/.06,(b[0]-o[0])/.06,(b[1]-o[1])/.06,o[0],o[1])}
  dessine(n){const c=this.c,s=this.s=this.cv.width,PL=this.pl,F=PL.naturalWidth/9,fx=clamp((this.y+32)/8,0,8),fy=Math.round(clamp((this.p+16)/8,0,4)),i=Math.floor(fx),u=fx-i;
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,s,s);c.globalAlpha=1;const im=(k,dx=0)=>c.drawImage(PL,k*F,fy*F,F,F,dx*s,0,s,s);/* Oam a des lunettes fines : on cale les deux images l'une sur l'autre avant de les fondre */if(this.oam){const h=.0386,f=clamp((u-.4)/.2,0,1);if(f<1)im(i,u*h);if(f>0&&i<8){c.globalAlpha=f;im(i+1,(u-1)*h)}}else if(u<.5){im(i);if(u>.04&&i<8){c.globalAlpha=u;im(i+1)}}else{im(Math.min(8,i+1));if(u<.96){c.globalAlpha=1-u;im(i)}}c.globalAlpha=1;
    const py=clamp((this.p+16)/8,0,4),vp=this.p;this.p=fy*8-16; /* les yeux suivent l'image affichée */
    const e=n<this.rr?'content':this.g==='baille'&&this.ouv>.25?'baille':this.g==='sursaute'?'surpris':this.assoupi?'dort':this.etat,cligne=this.g==='clin',k=(n-this.clin)/150,cl=k>0&&k<1?Math.abs(Math.cos(k*Math.PI)):1,gx=this.y/32*.12,gz=-(py-2)/2*.05;
    c.lineCap=c.lineJoin='round';/* des yeux de lumière pour l'un, dessinés à l'encre pour l'autre */c.strokeStyle=c.fillStyle=this.oam?'#2417ff':'#e4ff4f';c.shadowColor='rgb(228 255 79/.75)';c.shadowBlur=this.oam?0:s*.035;
    for(const d of[-1,1]){this.plan(d*.42+gx,-.03+gz);c.beginPath();
      if(e==='pense'){c.lineWidth=.045;c.arc(0,0,.2,0,7);c.stroke();c.lineWidth=.06;c.beginPath();const m=-n/150*d,h=-n/900*d;c.moveTo(Math.sin(m)*.13,Math.cos(m)*.13);c.lineTo(0,0);c.lineTo(Math.sin(h)*.08,Math.cos(h)*.08);c.stroke()}
      else if(e==='content'||cligne&&d>0){c.lineWidth=.085;c.arc(0,-.09,.17,.35,Math.PI-.35);c.stroke()}
      else if(e==='baille'){c.lineWidth=.075;c.arc(0,.12,.16,Math.PI+.5,-.5);c.stroke()}
      else if(e==='surpris'){c.arc(0,0,.17,0,7);c.fill()}
      else if(e==='malin'){c.lineWidth=.05;c.arc(0,.045,.145,Math.PI,0);c.closePath();c.stroke();c.fill()}
      else if(e==='oups'){c.lineWidth=.085;c.moveTo(-.13*d,-.05);c.lineTo(.13*d,.07);c.stroke()}
      else if(e==='etoile'){const R=.2+(calm?0:.018*Math.sin(n/170)),t=calm?0:n/1500*d;for(let j=0;j<10;j++){const r=j%2?R*.47:R,q=t+j*Math.PI/5;c[j?'lineTo':'moveTo'](Math.sin(q)*r,Math.cos(q)*r)}c.closePath();c.lineWidth=.05;c.stroke();c.fill()}
      else if(e==='dort'){c.lineWidth=.07;c.arc(0,.05,.15,Math.PI+.4,-.4);c.stroke()}
      else{const o=e==='ecoute'?1.12:1,h=Math.max(.05,.38*cl*o*(fatigue&&e==='repos'?.68:1)),w=.2*o;if(this.oam){c.ellipse(0,0,w*.56,h*.44,0,0,7);c.fill();if(h>.2){c.fillStyle='#fff';c.beginPath();c.arc(-.035,.075,.036,0,7);c.fill();c.fillStyle='#2417ff'}}else{c.roundRect?c.roundRect(-w/2,-h/2,w,h,Math.min(w,h)/2):c.ellipse(0,0,w/2,h/2,0,0,7);c.fill()}}}
    /* le museau */
    c.shadowBlur=0;c.fillStyle=c.strokeStyle=this.oam?'#ff4f9e':'#ffb8d9';this.plan(gx*.8,-.36+gz*.7);c.beginPath();c.moveTo(-.06,.035);c.lineTo(.06,.035);c.lineTo(0,-.035);c.closePath();c.lineWidth=.03;c.stroke();c.fill();if(this.oam)c.fillStyle=c.strokeStyle='#0b0820';
    c.lineWidth=.035;c.beginPath();if(this.ouv>.05){c.fillStyle='#ff5fa8';c.ellipse(0,-.15-.02*this.ouv,.05+.06*this.ouv,.02+.12*this.ouv,0,0,7);c.fill()}else if(this.parle>n){c.ellipse(0,-.13,.07,.02+.05*Math.abs(Math.sin(n/85)),0,0,7);c.fill()}else{c.arc(-.06,-.05,.06,Math.PI+.3,-.05);c.moveTo(.12,-.066);c.arc(.06,-.05,.06,Math.PI+.05,-.3);c.stroke()}
    this.p=vp;
    /* il dort : des z montent au-dessus de son oreille */
    if(e==='dort'&&!calm){c.setTransform(1,0,0,1,0,0);c.textAlign='center';for(let j=0;j<3;j++){const u=((n-(this.z0||0))/3000+j/3)%1,z=(.055+.06*u)*s;c.globalAlpha=Math.sin(u*Math.PI);c.font=`900 ${z}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;c.lineWidth=z*.2;c.strokeStyle='#0b0820';c.fillStyle='#e4ff4f';const x=(.83+.03*Math.sin(u*7+j)+.07*u)*s,y=(.30-.25*u)*s;c.strokeText('Z',x,y);c.fillText('Z',x,y)}c.globalAlpha=1}}
}
/* un mot qui s'envole au-dessus de lui */
function souffle(z,t){if(!z)return;const i=document.createElement('i');i.className='rrr T';i.textContent=t;i.setAttribute('aria-hidden','true');z.append(i);setTimeout(()=>i.remove(),1700)}
/* le caresser : quelques allers-retours sur sa tête, à la souris ou au doigt */
function caressable(el,t){let L=0,x=0,y=0,t0=0;el.addEventListener('pointermove',e=>{const n=performance.now();L=n-t0>420?0:L+Math.hypot(e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY;t0=n;if(L>t.cv.clientWidth*1.6&&n>t.rr-350)t.ronronne(1100)},{passive:true})}

K.Tete=Tete;K.mao={caressable};

/* =============== sa cachette : il sort la tête là où rien ne gêne =============== */
const bt=$('#chat'),t1=new Tete($('canvas',bt),{r:-62}),t3=new Tete($('#bmao canvas')),dm=$('#mao');let pose_=0,vuBulle=false,nouv=null;const bs_=$('span',bt),bl0=bt.getAttribute('aria-label'),H0=new Date().getHours(),bs0=H0>22||H0<5?'Encore debout\u00a0?':bs_.textContent;bs_.textContent=bs0;
const LIEUX=[.4,.52,.28,.64,.18,.74],GENE='a,button,input,label,textarea,p,li,figcaption,.pz i,.cps picture,dt,dd,summary,h1,h2,h3,pre,.bar,#ck,#fp,#vc,#carteA,#carteC,#carteD,.sk .ct,.inf,.rtf,.pst,#ets';
/* clientWidth : sans la barre de défilement, sinon aucun point du bord droit ne touche la page */
function libre(y){const L=bt.offsetWidth*.62,W=document.documentElement.clientWidth;for(const dx of[14,L*.55,L])for(const dy of[-30,0,30]){const E=document.elementsFromPoint(W-dx,y+dy).find(e=>e!==bt&&!bt.contains(e)&&!e.closest('#cur,#toast,#haut'));if(!E||E.closest(GENE))return false}return true}
function place(){if(!PL.ok)return;clearTimeout(pose_);if($('dialog[open]')||$('#menu').classList.contains('on')||$('#load')||$('.ws')?.getBoundingClientRect().bottom>innerHeight*.3||Tete.all.some(t=>t!==t1&&t!==t3&&t.vu&&t.cv.isConnected&&t.cv.clientWidth>58)){bt.classList.remove('on');return}
  const h=innerHeight,cur=parseFloat(bt.dataset.y);let y=cur&&libre(cur)?cur:LIEUX.map(f=>Math.round(f*h)).find(libre);if(!y){bt.classList.remove('on');return}
  if(y!==cur&&bt.classList.contains('on')&&!calm){bt.classList.remove('on');pose_=setTimeout(()=>{bt.dataset.y=y;bt.style.top=y+'px';bt.classList.add('on')},420)}else{bt.dataset.y=y;bt.style.top=y+'px';bt.classList.add('on')}}
let ty=0,ly=scrollY;addEventListener('scroll',()=>{clearTimeout(ty);if(!fine&&scrollY-ly>50)bt.classList.remove('on');bt.classList.remove('dit');ty=setTimeout(()=>{ly=scrollY;place();setTimeout(murmure,900)},260)},{passive:true});addEventListener('resize',()=>{clearTimeout(ty);ty=setTimeout(place,300)});addEventListener('hashchange',()=>setTimeout(place,1500));$('#burger').addEventListener('click',()=>setTimeout(place,60));
if(fine&&!calm)addEventListener('pointermove',e=>{for(const t of Tete.all){if(!t.vu)continue;const r=t.cv.getBoundingClientRect();t.vers((e.clientX-r.left-r.width/2)/(innerWidth*.45),(e.clientY-r.top-r.height/2)/(innerHeight*.45))}},{passive:true});
$('#bmao').addEventListener('pointerenter',()=>t3.mets('content'));$('#bmao').addEventListener('pointerleave',()=>t3.mets('repos'));
/* le panier se remplit : il jette un œil, content */
function reagit(e,ms=2200){for(const t of[t3,t1]){t.mets(e);t.geste('hoche',760)}t3.vers(1,.2);setTimeout(()=>{t1.mets('repos');t3.mets('repos')},ms)}
caressable(bt,t1);bt.addEventListener('pointerenter',()=>{t1.r=-10;t1.mets('content')});bt.addEventListener('pointerleave',()=>{t1.r=-62;t1.mets('repos')});

/* ce qu'il souffle, une seule fois par partie, et jamais deux de suite trop vite */
const dits=new Set;let dernier=0;const libreP=()=>bt.classList.contains('on')&&!bt.classList.contains('dit')&&!$('dialog[open]')&&$('#ck').hidden;
function dit(t,ms=4200){bs_.textContent=t;bt.classList.add('dit');dernier=performance.now();clearTimeout(bt._t);bt._t=setTimeout(()=>{bt.classList.remove('dit');setTimeout(()=>{if(!bt.classList.contains('dit'))bs_.textContent=nouv?'Ta commande a bougé':bs0},400)},ms)}
function murmure(){if(nouv||$('#home').hidden||performance.now()-dernier<(fine?13000:26000)||!libreP())return;const y=innerHeight/2,s=[...document.querySelectorAll('#home>section')].find(s=>{const r=s.getBoundingClientRect();return r.top<=y&&r.bottom>y})?.id,t=MAO.murmures[s];if(t&&!dits.has(s)){dits.add(s);dit(K.nb(t))}}

/* =============== ce qu'il sait déjà =============== */
const eur=n=>n.toLocaleString('fr-FR')+'\u00a0€',sv=id=>SERVICES.find(s=>s.id===id),liste=L=>L.map(s=>`• ${s.titre}\u00a0: ${eur(s.prix)}`).join('\n');
const norme=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9€]+/g,' ').trim();
const NB_={discord:'le Discord',logo:'le logo',identite:'l’identité',page:'le site d’une page',vitrine:'le site vitrine',signature:'le site signature'},voir=s=>({t:'Voir '+(NB_[s.id]||s.nom.toLowerCase()),f:()=>va(()=>BOUTIQUE.montre(s.id))}),B={
  boutique:{t:'Voir la boutique',f:()=>va(()=>BOUTIQUE.montre())},panier:{t:'Mon panier',f:()=>BOUTIQUE.sac()},compte:{t:'Mon compte',f:()=>BOUTIQUE.compte()},ecrire:{t:'Écrire à Soum',f:()=>ecrire()},projets:{t:'Voir les projets',f:()=>va(()=>{location.hash='#projets'})},
  conditions:{t:'Conditions de vente',f:()=>va(()=>{location.hash='#conditions'})},confidentialite:{t:'Confidentialité',f:()=>va(()=>{location.hash='#confidentialite'})},retractation:{t:'Renoncer au contrat',f:()=>va(()=>{location.hash='#retractation'})},
  histoire:{t:'Le coin histoire',f:()=>va(()=>{location.hash='#histoire'})},west:{t:'Écrire pour West',f:()=>ecrire('Je voudrais apprendre à créer mes sites avec Claude (West).\n\nCe que je sais déjà faire\u00a0: \nCe que je veux créer\u00a0: ')},
  vie:{t:'Voir ma vie',f:()=>va(()=>{location.hash='#vie-de-mao'})},suivi:{t:'Suivre ma commande',f:()=>va(()=>{location.hash='#suivi'})},avis:{t:'Lire les avis',f:()=>va(()=>{location.hash='#avis'})},donner:{t:'Laisser un avis',f:()=>va(()=>K.avis.ouvre())}};
/* payer : la commande confirmée la plus récente, sinon la page de suivi */
const due=()=>K.QR&&K.suivi.liste().find(c=>c.e===1);if(K.QR)B.payer={t:'Payer ma commande',f:()=>va(()=>{const c=due();c?K.paie(c.ref):location.hash='#suivi'})};
/* les réseaux de Soum, lus dans projets.js */
const RES=SITE.reseaux.filter(r=>r.lien||r.copie),pseudo=r=>r.copie||r.lien.replace(/[?#].*$/,'').replace(/\/+$/,'').split('/').pop(),oule=L=>L.join(', ').replace(/, ([^,]*)$/,' et $1');RES.filter(r=>r.lien).forEach(r=>B['reseau-'+r.nom.toLowerCase()]={t:r.nom,f:()=>open(r.lien,'_blank','noopener')});
SERVICES.forEach(s=>B[s.id]=voir(s));PROJETS.forEach(p=>B['projet-'+p.id]={t:'Voir '+p.nom,f:()=>va(()=>{location.hash='#projet-'+p.id})});
const va=f=>{dm.close();setTimeout(f,60)},ecrire=mot=>{const q=mot||fil.filter(m=>m.r==='user').at(-1)?.t;dm.close();setTimeout(()=>{$('#ecrire').click();const a=$('#amb');if(q&&!a.value){a.value=mot||'Ma question : '+q;a.dispatchEvent(new Event('input',{bubbles:true}))}},80)};
/* « où en est ma commande ? », un numéro complet, ou quatre caractères quand il vient de les demander */
function piste(q,attend){const n=' '+norme(q)+' ',a=r=>r.test(n);if(a(/retract|rembours|annul|renonc|passer (ma|une) commande|\bpa[iy]e|modifi|\bavis\b/))return null;const ref=a(/1814/)||attend?K.suivi.lireRef(q):null;if(ref)return{ref};
  const bouge=a(/ou (en )?(est|sont|es)\b|suivre|suivi|statut|\betat\b|avanc|quand|recu|recev|arriv|\bpret|livr|nouvelles?|boug|fini/);if(bouge&&a(/\b(ma|mes|cette|la|une) commandes?\b|\bcolis\b|commande 1814/))return{};
  return bouge&&K.suivi.liste().length&&a(/\b(mon|ma|mes) (logo|site|projet|identite|serveur|discord|page|habillage)/)?{}:null}

/* =============== Claude, pour les questions libres =============== */
let ia=null,iaVu=false;(async()=>{try{ia=await window.claude?.use?.('sample')||null}catch{ia=null}iaVu=true;etat()})();
/* ses réponses, sa façon de parler et les consignes de Claude : tout est dans voix.js */
const V=K.voix({B,RES,due,eur,sv,norme,pseudo,oule}),sait=V.sait;

/* =============== la conversation =============== */
const FIL=$('#fil'),SUG=$('#sug'),zone=$('#mq'),go=$('#mgo'),t2=new Tete($('#mtete')),TOC=['clin','non','hoche','baille'],GO0=go.innerHTML;let fil=[],ctl=null,occupe=false;
const etat=()=>{const e=$('#mst');if(e)e.textContent='L’IA du site, '+K.vie.moment(K.vie.mtn()).c};
const memoire=()=>{if(fil.length&&CHOIX.ok('mao'))try{localStorage.setItem('soum.mao',JSON.stringify(fil.slice(-20)))}catch{}};
function bulle(m){const d=document.createElement('div');d.className='bu '+(m.r==='user'?'moi':'lui');const p=document.createElement('p');p.textContent=m.t;d.append(p);if(m.r!=='user'){if(m.src==='ia'){const s=document.createElement('small');s.textContent='Écrit par une IA, à vérifier';d.append(s)}vues(d,m);boutons(d,m.b)}FIL.append(d);return d}
function vues(d,m){if(m.vue==='suivi'&&Array.isArray(m.refs))m.refs.forEach(r=>{const x=K.suivi.mini(r);if(x)d.append(x)});
  if(m.vue==='notes'){const r=document.createElement('div');r.className='ebu';r.setAttribute('role','group');r.setAttribute('aria-label','Choisir une note');r.innerHTML=K.avis.MOTS.map((w,i)=>`<button aria-label="${i+1} sur 5, ${w.toLowerCase()}"><span class="eto"></span></button>`).join('');const L=[...r.children],g=K.avis.lot(L.map(b=>b.firstChild));L.forEach((b,i)=>{b.onpointerenter=e=>{if(e.pointerType==='mouse'){g.allume(i+1);t2.mets(K.avis.TETE[i])}};b.onclick=()=>{g.allume(i+1,1);t2.mets(K.avis.TETE[i]);setTimeout(()=>K.avis.ouvre(i+1),calm?0:620)}});r.onpointerleave=()=>{g.allume(0);if(!occupe)t2.mets('repos')};d.append(r)}}
function boutons(d,b){const L=(b||[]).filter(k=>B[k]);if(!L.length)return;const r=document.createElement('div');r.className='ba';L.forEach(k=>{const x=document.createElement('button');x.className='b v';x.textContent=B[k].t;x.onclick=B[k].f;r.append(x)});d.append(r)}
const bas=()=>{FIL.scrollTo({top:FIL.scrollHeight,behavior:calm?'auto':'smooth'})};
function idees(){const libre_=V.idees().filter(i=>!fil.some(m=>m.t===i)).slice(0,fil.length?3:6);SUG.innerHTML='';libre_.forEach(i=>{const b=document.createElement('button');b.className='v';b.textContent=i;b.onclick=()=>demande(i);SUG.append(b)})}
function rend(){FIL.textContent='';bulle({r:'mao',t:V.bienv()});fil.forEach(bulle);$('#mvide').hidden=!fil.length;idees();FIL.scrollTop=FIL.scrollHeight}
const pense=()=>{const d=document.createElement('div');d.className='bu lui pe';d.innerHTML='<p><span class="sr">Mao réfléchit</span><i></i><i></i><i></i></p>';FIL.append(d);bas();return d};
function fini(etat_='content'){occupe=false;ctl=null;go.innerHTML=GO0;go.setAttribute('aria-label','Envoyer');FIL.removeAttribute('aria-busy');t2.mets(etat_);setTimeout(()=>{if(!occupe)t2.mets('repos')},2600);idees();$('#mvide').hidden=!fil.length;memoire();bas()}
/* le texte arrive mot à mot, une bulle après l'autre ; une nouvelle question termine tout d'un coup */
let vite=null;
function ecrit(d,m,apres){d.remove();const b=bulle({...m,b:[],vue:''}),p=$('p',b);let q=0;const fin=()=>{cancelAnimationFrame(q);p.textContent=m.t;vues(b,m);boutons(b,m.b);bas();apres?.()};if(calm)return fin(),()=>{};const W=m.t.split(/(\s+)/),t0=performance.now(),T=Math.min(1500,W.length*20);p.textContent='';t2.parle=t0+T;const f=n=>{const i=Math.ceil(W.length*Math.min(1,(n-t0)/T));if(i>=W.length)return fin();p.textContent=W.slice(0,Math.max(1,i)).join('');FIL.scrollTop=FIL.scrollHeight;q=requestAnimationFrame(f)};q=requestAnimationFrame(f);return()=>{cancelAnimationFrame(q);p.textContent=m.t;vues(b,m);boutons(b,m.b)}}
function dit_(d,m){const T=m.t.split('\n\n'),L=T.map((t,i)=>({r:'mao',t,...(i===T.length-1?{b:m.b,vue:m.vue}:{})}));fil.push(...L);
  let i=0,stop=null,tm=0,p=d;const un=()=>{stop=ecrit(p,L[i],()=>{stop=null;i++;if(i<L.length){p=pense();tm=setTimeout(un,calm?0:520+Math.min(700,L[i].t.length*6))}else{vite=null;memoire()}})};
  vite=()=>{vite=null;clearTimeout(tm);if(stop){stop();i++}else p?.remove();for(;i<L.length;i++)bulle(L[i]);bas()};un()}
async function demande(q){q=q.trim().slice(0,500);if(!q||occupe)return;vite?.();occupe=true;const num=fil.at(-1)?.num;fil.push({r:'user',t:q});bulle(fil.at(-1));zone.value='';haut();SUG.innerHTML='';FIL.setAttribute('aria-busy','true');t2.mets('pense');const d=pense(),s=piste(q,num);
  if(s){const[m]=await Promise.all([K.suivi.pourMao(s.ref),new Promise(r=>setTimeout(r,calm?0:760))]),x={r:'mao',...m};fini(m.vue?'content':'oups');dit_(d,x);return}
  const l=sait(q);
  if(l?.sur||!ia){const bon=l&&(l.sur||l.court);if(l?.geste)setTimeout(()=>l.geste==='ronron'?t2.ronronne(2600):t2.geste(l.geste,l.geste==='baille'?2100:760),760);const m={r:'mao',...(bon?l:V.repli())};await new Promise(r=>setTimeout(r,calm?0:Math.min(1250,380+q.length*7+m.t.length*1.5)));fini(bon?'content':'oups');dit_(d,m);return}
  /* question libre : Claude répond, le bouton d'envoi devient un bouton d'arrêt */
  ctl=new AbortController;go.innerHTML='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>';go.setAttribute('aria-label','Arrêter la réponse');
  const att=setTimeout(()=>{if(d.isConnected&&!$('small',d)){const s=document.createElement('small');s.textContent=ia._ok?'Je cherche la meilleure réponse…':'Une fenêtre peut te demander ton accord pour utiliser Claude.';d.append(s);bas()}},1300);
  const net=t=>t.replace(/\*\*|__|^#+ /gm,'').replace(/^\s*[-*] /gm,'• ').replace(/\n?\s*BOUTON\s*:?.*$/s,'').replace(/\n?\s*BOUT?O?N?$/,'').trim();let b=null,p=null;
  try{const tours=[];for(const m of fil.slice(-12)){tours.push({role:m.r==='user'?'user':'assistant',content:m.t.slice(0,900)})}while(tours.length&&tours[0].role!=='user')tours.shift();
    const r=await ia([{role:'user',content:V.regles()},...tours],{cache:false,signal:ctl.signal,onText:({text})=>{const t=net(text);if(!t)return;if(!b){clearTimeout(att);d.remove();b=bulle({r:'mao',t:'',b:[]});p=$('p',b);t2.mets('repos')}p.textContent=t;t2.parle=performance.now()+320;FIL.scrollTop=FIL.scrollHeight}});
    ia._ok=true;clearTimeout(att);const k=r.text.match(/BOUTON\s*:\s*([a-z0-9-]+)/)?.[1],m={r:'mao',t:net(r.text)||V.repli().t,b:k&&B[k]?[k]:[],src:'ia'};d.remove();b?.remove();fil.push(m);bulle(m);fini()}
  catch(e){clearTimeout(att);d.remove();const c=e?.code,reste=e?.text?net(e.text):'';if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(c))ia=null;b?.remove();
    if(c==='cancelled'){if(reste){const m={r:'mao',t:reste+'…',src:'ia'};fil.push(m);bulle(m)}else fil.pop();return fini('repos')}
    const m=c==='rate_limited'?{t:'J’ai trop réfléchi ces dernières minutes, je fais une sieste. Réessaie un peu plus tard, ou écris à Soum.',b:['ecrire']}:c==='session_expired'?{t:'Ta session Claude a expiré. Reconnecte-toi pour que je réponde aux questions libres, ou écris à Soum.',b:['ecrire']}:l?.court?l:V.repli();etat();fini('oups');dit_(pense(),m)}}
const haut=()=>{zone.style.height='auto';zone.style.height=Math.min(120,zone.scrollHeight)+'px'};
go.onclick=()=>occupe?ctl?.abort():demande(zone.value);zone.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();demande(zone.value)}});
zone.addEventListener('input',()=>{haut();if(!occupe){t2.mets('ecoute');t2.vers(-.35,1);clearTimeout(zone._t);zone._t=setTimeout(()=>{if(!occupe)t2.mets('repos')},1200)}});
caressable($('#mtete'),t2);$('#mtete').onclick=()=>{const g=TOC[Math.floor(Math.random()*4)];t2.geste(g,g==='baille'?2100:g==='clin'?420:760)};
$('#mvide').onclick=()=>{ctl?.abort();vite?.();fil=[];V.oublie();try{localStorage.removeItem('soum.mao')}catch{}rend();toast('Discussion effacée')};
function annonce(ref){nouv=ref;bs_.textContent=ref?'Ta commande a bougé':bs0;bt.setAttribute('aria-label',ref?'Ta commande a bougé, demander à Mao':bl0);if(ref&&bt.classList.contains('on')&&!$('dialog[open]')){vuBulle=true;bt.classList.add('dit');setTimeout(()=>bt.classList.remove('dit'),7000)}}
addEventListener('vu',()=>{if(nouv&&!K.suivi.liste().some(c=>c.v!==c.e))annonce(null)});
function ouvre(q){charge();if(nouv&&!q){q='Où en est ma commande\u00a0?';annonce(null)}if(!fil.length&&CHOIX.ok('mao'))try{const f=JSON.parse(localStorage.getItem('soum.mao'));if(Array.isArray(f))fil=f.filter(m=>m&&typeof m.t==='string'&&(m.r==='user'||m.r==='mao')).slice(-20)}catch{}
  V.reprend(fil);rend();etat();modale(dm,fine?null:$('#mah'));if(fine)zone.focus({preventScroll:true});bt.classList.remove('on','dit');t2.mets('content');setTimeout(()=>{if(!occupe)t2.mets('repos')},1500);if(q)demande(q)}
bt.onclick=()=>ouvre();document.addEventListener('click',e=>{if(e.target.closest('[data-mao]'))ouvre()});$$('dialog').forEach(d=>d.addEventListener('close',()=>setTimeout(place,240)));
addEventListener('choix',()=>{if(CHOIX.ok('mao'))memoire();setTimeout(()=>{if(!vuBulle&&bt.classList.contains('on')){vuBulle=true;bt.classList.add('dit');setTimeout(()=>bt.classList.remove('dit'),5200)}},1500)});
Object.assign(K.mao,{claude:()=>ia,west:()=>B.west.f(),place,ouvre,sait,piste,annonce,reagit});
/* il arrive une fois la page ouverte, puis la question des cookies suit */
K.demarre=()=>{charge();const f=()=>{if(!PL.ok)return setTimeout(f,200);place();if(CHOIX.fait())setTimeout(()=>{if(bt.classList.contains('on')&&!vuBulle){vuBulle=true;bt.classList.add('dit');setTimeout(()=>bt.classList.remove('dit'),4600)}},2200)};setTimeout(f,1500);setTimeout(()=>K.cookies?.(),2100)};
}
