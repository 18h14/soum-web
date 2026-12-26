/* La vie de Mao : sa journée tourne en rond, comme une horloge. Les textes sont dans projets.js, partie MAO.
   Mao en entier = une queue en 12 images, un corps (assis ou couché) et sa tête vivante posée dessus. */
{
const{$,$$,calm,mob,nb,encre,DR,change,typ}=K,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),deux=n=>String(n).padStart(2,'0');
const enMin=h=>{const[a,b]=h.split('h');return a*60+ +b},mod=m=>((m%1440)+1440)%1440,dite=m=>{m=Math.floor(mod(m));return deux(Math.floor(m/60))+'h'+deux(m%60)};
const J=MAO.journee.map(([h,e,p,t,c])=>({h,m:enMin(h),e,p,t:nb(t),c:nb(c)})),moment=m=>{m=mod(m);let i=J.length-1;while(i>0&&J[i].m>m)i--;return J[i]},mtn=()=>{const d=new Date;return d.getHours()*60+d.getMinutes()};

/* ---------- Mao en entier ---------- */
const IM={};const image=n=>IM[n]||=Object.assign(new Image,{decoding:'async',src:`img/mao-${n}.webp`});
/* la queue a 25 lames : on calcule où couper l'image entre chacune, avec la caméra du rendu 3D */
const HA=(z,y)=>(1.74-(z-.36)*12/(12+y))/6.2,QL=Array.from({length:25},(_,i)=>{const s=i/24;return{s,bas:HA(-3.27+i*.107-.042,.405+.05*s)}}).map((l,i,L)=>({...l,haut:i<24?L[i+1].bas:l.bas-.04}));
const QUEUE={repos:[1.5,1],content:[2.3,1.1],pense:[1,.6],malin:[6.5,.55],etoile:[3.6,1.25],oups:[4,.7],baille:[1,.8]};
class Corps{
  constructor(z,o={}){this.z=z;z.classList.add('mc');z.innerHTML='<canvas class="mcv" aria-hidden="true"></canvas><canvas class="mct" aria-hidden="true"></canvas>';this.cv=$('.mcv',z);this.c=this.cv.getContext('2d');this.k=this.kb=0;this.ph=0;this.am=1;this.n0=0;
    this.tete=new K.Tete($('.mct',z),{corps:1});this.tete.apres=n=>this.dessine(n);for(const n of['assis','couche','queue'])image(n).addEventListener('load',()=>this.tete.reveille());
    new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2),w=this.cv.clientWidth;if(w){this.cv.width=this.cv.height=Math.round(w*d);this.tete.reveille()}}).observe(this.cv);K.mao.caressable(z,this.tete);this.pose(o.pose||'assis',true)}
  pose(p,net){this.kb=p==='couche'?1:0;if(net||calm)this.k=this.kb;this.tete.reveille()}
  dessine(n){const c=this.c,W=this.cv.width,T=this.tete,dt=Math.min(.05,(n-this.n0)/1000);this.n0=n;if(!W)return;this.k+=(this.kb-this.k)*(1-Math.exp(-dt*7));if(Math.abs(this.kb-this.k)<.002)this.k=this.kb;const k=this.k;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,W);
    const[v,am]=QUEUE[T.etat]||QUEUE.repos;this.am+=(am*(n<T.rr?1.3:1)-this.am)*.05;this.ph+=dt*(n<T.rr?3:v);
    /* s'asseoir, se coucher : le corps se tasse puis s'étale, les pattes ne bougent pas */
    const bas=.958*W,pose_=(im,sy,sx,so)=>{if(!im.naturalWidth)return;const F=im.naturalWidth,N=30,y0=.43,h=(.965-y0)/N;for(let i=0;i<N;i++){const y=y0+i*h,u=i/N,r=(1+so*Math.sin(u*Math.PI))*sx,yd=bas+(y*W-bas)*sy,hd=h*W*sy;c.drawImage(im,0,y*F,F,h*F+.6,W/2-W/2*r,yd,W*r,hd+.8)}};
    const so=calm?0:(T.so||0)*(k>.5?1.5:.9);
    if(k<.5){const sy=1-.76*k,q=image('queue');if(q.naturalWidth){const F=q.naturalWidth;for(const l of QL){const dx=calm?0:(.05+.4*l.s**1.3)*Math.sin(this.ph-l.s*2.7)*.1534*this.am*W,yd=bas+(l.haut*W-bas)*sy;c.drawImage(q,0,l.haut*F,F,(l.bas-l.haut)*F+.5,dx,yd,W,(l.bas-l.haut)*W*sy+.7)}}pose_(image(this.leve&&image('leve').naturalWidth?'leve':'assis'),sy,1+.3*k,so)}
    else pose_(image('couche'),1+.8*(1-k),1-.24*(1-k),so);
    const e=k*k*(3-2*k);this.z.style.setProperty('--hx',(-8.87*e).toFixed(2)+'%');this.z.style.setProperty('--hy',(30*e+(k<.5?k*21:0)*(1-e)-(this.tete.so||0)*70*e).toFixed(2)+'%')}
}

/* ---------- la page : le ciel, le disque et les aiguilles suivent l'heure ---------- */
const CIEL=[[0,'#0b0820','#e6ebf1'],[245,'#1b1060','#b9adff'],[390,'#ff9ccb','#e4ff4f'],[540,'#e6ebf1','#ffb8d9'],[720,'#e4ff4f','#ffffff'],[880,'#c9bfff','#e4ff4f'],[960,'#b3a6ff','#ffffff'],[1050,'#8d7dff','#ffb8d9'],[1094,'#2417ff','#ffb8d9'],[1125,'#2417ff','#ffb8d9'],[1290,'#2b1272','#ff86c3'],[1440,'#0b0820','#e6ebf1']];
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mele=(a,b,f)=>'#'+hx(a).map((v,i)=>Math.round(v+(hx(b)[i]-v)*f).toString(16).padStart(2,'0')).join('');
const ciel=m=>{let i=0;while(i<CIEL.length-2&&CIEL[i+1][0]<=m)i++;const[a,b]=[CIEL[i],CIEL[i+1]],f=(m-a[0])/(b[0]-a[0]);return[mele(a[1],b[1],f),mele(a[2],b[2],f)]};
/* le texte prend la teinte qui se lit le mieux sur le ciel du moment */
const lum=h=>{const c=hx(h).map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]},surCiel=h=>lum(h)>.185?'#0b0820':'#ffffff';
let vit=null;
function page(r){vit?.fin();const z=$('#vim',r);
  z.innerHTML=`<section class="vm"><div class="vms_"><canvas class="vmc" tabindex="0" role="slider" aria-label="L’heure de Mao" aria-valuemin="0" aria-valuemax="1439" data-cur="Tourne le temps"></canvas><div class="vmo" data-cur="cache" aria-hidden="true"></div><div class="vmb"></div></div>
<div class="vmt"><h1 class="T">La vie de Mao</h1><p class="vma">Il n’a pas d’âge. Il est éternel, comme le temps.</p><p class="T vmh" aria-hidden="true"></p><p class="vmp" aria-live="polite"></p><div class="rg"><button class="b v plein" id="vsuite">Et après\u00a0?${DR}</button><button class="b v" id="vmtn">Maintenant</button><button class="b v" id="vcar">Le caresser</button></div></div></section>
<section class="vf"><h2 class="T">En deux mots</h2><dl>${MAO.fiche.map(([a,b])=>`<div><dt>${nb(a)}</dt><dd>${nb(b)}</dd></div>`).join('')}</dl><div class="rg"><button class="b v plein" data-mao>Lui parler${DR}</button><a class="b v" href="#accueil">Retour au site</a></div></section>`;
  const vm=$('.vm',z),cv=$('.vmc',z),c=cv.getContext('2d'),hh=$('.vmh',z),pp=$('.vmp',z),corps=new Corps($('.vmb',z)),fic=$('#fiche');
  let t=mtn()-(calm?0:300),but=mtn(),vt=0,q=0,avant=null,tire=null,vivant=true,im=0;fic._h=1;
  function pose(){const m=mod(t),[a,b]=ciel(m),i=surCiel(a),mo=moment(m);vm.style.setProperty('--c',a);vm.style.setProperty('--i',i);vm.style.setProperty('--d',b);vm.classList.toggle('clair',i!=='#ffffff');fic.style.setProperty('--c',a);fic.style.setProperty('--i',i);const cl=i!=='#ffffff';fic.classList.toggle('clair',cl);
    fic._h=Math.max(1,Math.floor(m));if(!(++im%3)||t===but)K.tic();hh.textContent=dite(m);if(t===but){cv.setAttribute('aria-valuenow',Math.floor(m));cv.setAttribute('aria-valuetext',dite(m)+'. '+moment(m).t)}
    if(mo!==avant){avant=mo;corps.pose(mo.p);corps.tete.mets(mo.e);if(tire===null&&Math.abs(but-t)>45)pp.textContent='';else pp.textContent=mo.t;$('meta[name=theme-color]').content=a}
    dessine(m,b)}
  function dessine(m,d){const s=cv.width,R=s/2,mi=m%60*6,he=m/2,ra=Math.PI/180,jour=clamp(Math.sin((m-360)/720*Math.PI),0,1);c.setTransform(1,0,0,1,R,R);c.clearRect(-R,-R,s,s);c.lineCap='round';
    /* les rayons : des lames, plus longues en plein jour, qui se tendent au passage de l'aiguille */
    for(let k=0;k<60;k++){const a=k*6,e=Math.abs(((a-mi+540)%360)-180),g=Math.exp(-((e/15)**2)),l=(.028+.05*jour+.075*g)*R,r0=.80*R;c.strokeStyle=d;c.globalAlpha=.5+.5*g+(k%5?0:.3);c.lineWidth=(k%5?.02:.03)*R;const x=Math.sin(a*ra),y=-Math.cos(a*ra);c.beginPath();c.moveTo(x*r0,y*r0);c.lineTo(x*(r0+l),y*(r0+l));c.stroke()}
    c.globalAlpha=1;c.fillStyle=d;c.beginPath();c.arc(0,0,.755*R,0,7);c.fill();c.strokeStyle='#0b0820';c.lineWidth=.062*R;
    for(const[a,l]of[[he,.49],[mi,.675]]){c.beginPath();c.moveTo(0,0);c.lineTo(Math.sin(a*ra)*l*R,-Math.cos(a*ra)*l*R);c.stroke()}}
  /* le temps file vers l'heure demandée ; Mao suit la grande aiguille des yeux */
  function pas(){q=0;if(!vivant||!cv.isConnected)return fin();const e=but-t;if(tire===null){vt=(vt+e*.012)*.86;t+=vt;if(Math.abs(e)<.4&&Math.abs(vt)<.05){t=but;vt=0;pp.textContent=moment(t).t}}pose();const a=mod(t)%60*6*Math.PI/180;if(tire!==null||vt)corps.tete.vers(Math.sin(a)*1.1,-Math.cos(a)*1.1);if(tire!==null||t!==but)lance()}
  const lance=()=>{if(!q)q=requestAnimationFrame(pas)},va=m=>{but=m;if(calm){t=but;pose();pp.textContent=moment(t).t}else lance()};
  function fin(){vivant=false;ro.disconnect()}vit={fin};
  const ro=new ResizeObserver(()=>{const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth;if(w){cv.width=cv.height=Math.round(w*d);pose()}});ro.observe(cv);
  /* on attrape le temps à la main : un tour complet, douze heures */
  const angle=e=>{const r=cv.getBoundingClientRect();return Math.atan2(e.clientX-r.left-r.width/2,-(e.clientY-r.top-r.height/2))*180/Math.PI};let a0=0;
  cv.onpointerdown=e=>{const r=cv.getBoundingClientRect(),d=Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)/r.width*2;if(d>1.05)return;cv.setPointerCapture(e.pointerId);a0=angle(e);tire=t;vt=0;corps.tete.surprends();lance()};
  cv.onpointermove=e=>{if(tire===null)return;const a=angle(e);let d=a-a0;d=((d+540)%360)-180;a0=a;t+=d*2;but=t;if(!q)pose()};
  const lache=()=>{if(tire===null)return;tire=null;but=Math.round(t);pp.textContent=moment(t).t;lance()};cv.onpointerup=cv.onpointercancel=lache;
  cv.onkeydown=e=>{const d={ArrowRight:15,ArrowUp:15,ArrowLeft:-15,ArrowDown:-15,PageUp:60,PageDown:-60}[e.key];if(d){e.preventDefault();va(Math.round(but+d))}};
  $('#vsuite').onclick=()=>{const m=mod(but),i=J.indexOf(moment(m)),n=J[(i+1)%J.length].m;va(but+mod(n-m)+(n===m?1440:0))};
  $('#vmtn').onclick=()=>{const m=mod(but),n=mtn();va(but+((n-m+2160)%1440)-720)};$('#vcar').onclick=$('.vmo',z).onclick=()=>corps.tete.ronronne();K.mao.caressable($('.vmo',z),corps.tete);
  pose();lance();Verre(z)}
/* un Mao entier posé dans une page : il dort, se redresse quand on s'approche, puis se recouche */
function pose(z,dodo){const o=new Corps(z,{pose:dodo?'couche':'assis'}),t=o.tete;if(!dodo){t.mets(z.dataset.etat||'repos');return o}t.mets('dort');let q=0;const debout=()=>{clearTimeout(q);if(t.etat==='dort'){o.pose('assis');t.mets('content');t.surprends()}q=setTimeout(()=>{if(performance.now()<t.rr)return debout();o.pose('couche');t.mets('dort')},4200)};
  z.addEventListener('pointerenter',debout);z.addEventListener('click',()=>{debout();t.ronronne()});return o}
K.vie={page,moment,mtn,dite,Corps,pose,J};
/* en bas de page, il dort sur le grand 18h14 */
addEventListener('DOMContentLoaded',()=>{const z=$('#maof');if(z)new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();pose(z,true)}},{rootMargin:'60% 0px'}).observe(z)});
}
