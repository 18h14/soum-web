/* West Studio : Mao saute sur le titre, vise le W et lui met un coup de patte. Un clic, et il recommence.
   Le W est découpé en barres : chacune bascule sur un ressort. La patte de Mao est une pile de lames qui s'étire. */
{
const{$,$$,calm}=K,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,vert=matchMedia('(max-aspect-ratio:4/5)');
const sortie=u=>1-(1-u)**3,entree=u=>u*u*u,doux=u=>u*u*(3-2*u);
/* pièces rendues en 3D : [x, y, largeur, hauteur] dans la grande image ; p = pied et tête de chaque barre ; m = le même pied dans le reflet */
const PIECES=/*PIECES*/{"g":{"p":[[517.8,705.0],[691.1,317.6]],"m":[522.9,997.5],"i":[453,254,302,515,0,0,1.0],"r":[452,915,305,499,306,0,0.5]},"a":{"p":[[521.3,712.9],[378.8,410.0]],"m":[522.9,997.5],"i":[304,336,289,450,462,0,1.0],"r":[312,921,286,458,755,0,0.5]},"b":{"p":[[858.4,704.5],[698.4,316.8]],"m":[857.1,982.6],"i":[626,244,303,531,902,0,1.0],"r":[625,908,306,537,1209,0,0.5]},"c":{"p":[[879.9,719.9],[1066.0,198.3]],"m":[857.1,982.6],"i":[806,124,335,670,0,535,1.0],"r":[802,932,326,644,339,535,0.5]}}/*FIN*/;
const FOND={w:{src:'img/west-fond.webp',l:1600,h:1000,s:1,x:0,y:0},t:{src:'img/west-fond-m.webp',l:900,h:1400,s:.5,x:-12,y:463}};
const IM={},im=src=>IM[src]||=(()=>{const i=new Image;i.decoding='async';i.src=src;i.pret=i.decode().then(()=>{i.ok=true}).catch(()=>{});return i})();

function scene(fiche){
  const o=$('.ouv',fiche);if(!o||$('.ws',o)||!K.vie)return;
  const z=document.createElement('div');z.className='ws';z.innerHTML='<canvas aria-hidden="true"></canvas><div class="wsm" aria-hidden="true"></div><canvas aria-hidden="true"></canvas>';$('h1',o).before(z);
  const bulle=document.createElement('button');bulle.className='wsb b v givre';bulle.hidden=true;$('h1',o).after(bulle);
  const[cv,cb]=$$(':scope>canvas',z),c=cv.getContext('2d'),b=cb.getContext('2d'),nid=$('.wsm',z),h1=$('h1',o),atlas=im('img/west-barres.webp'),lames=im('img/mao-lames.webp'),pied=im('img/mao-pied.webp');
  let corps=null,W=0,H=0,D=1,F=FOND.w,fond=null,masque=null,q=0,n0=0,horloge=0,pret=false;
  /* l'état : un angle et une vitesse par barre */
  const B={a:{t:0,v:0},b:{t:0,v:0},c:{t:0,v:0}},vol={h:0,v:0,r:0,on:false};
  const M={x:0,y:0,s:0,ox:0,oy:0,rot:0,sx:1,sy:1,la:false,saut:-1};let coup=null,coups=0,ondes=[],eclats=[],etoile=null,choc=0,file=[];
  const dans=(ms,f)=>file.push({t:horloge+ms,f});

  /* ---------- où sont les choses ---------- */
  function mesure(){W=o.clientWidth;H=o.clientHeight;D=Math.min(devicePixelRatio||1,W>1500?1.25:W>900?1.5:2);for(const k of[cv,cb]){k.width=Math.round(W*D);k.height=Math.round(H*D)}
    F=vert.matches?FOND.t:FOND.w;fond=im(F.src);masque=null;fond.pret.then(()=>reveille());
    /* Mao s'assoit pile sur le haut des lettres */
    const r=o.getBoundingClientRect(),t=h1.getBoundingClientRect(),st=getComputedStyle(h1),fs=parseFloat(st.fontSize);b.font=`900 ${fs}px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif`;const m=b.measureText('W'),fa=m.fontBoundingBoxAscent||fs*.95,fd=m.fontBoundingBoxDescent||fs*.25,cap=m.actualBoundingBoxAscent||fs*.7;
    const haut=t.top-r.top+(t.height-(fa+fd))/2+fa-cap,k=ech(0),drW=k.x+(1105*F.s+F.x)*k.k;
    M.s=clamp(Math.min(H*.44,(haut-(W<700?150:118))/.88,W<700?W*.56:W*.27),120,440);M.x=Math.min(drW+M.s*(W<700?.2:.32),Math.min(t.right-r.left,W)-M.s*(W<700?.27:.3));M.y=haut+M.s*.006;
    nid.style.width=M.s+'px';const bas=innerWidth<700;bulle.style.left=bas?'auto':M.x+'px';bulle.style.right=bas?'12px':'auto';const yW=k.y+(150*F.s+F.y)*k.k;bulle.style.top=Math.max(76,Math.min(M.y-M.s*.885-(bas?50:56),bas?yW-54:H))+'px';placeMao()}
  function ech(p){const k=Math.max(W/F.l,H/F.h)*(1.02+.14*p);return{k,x:(W-F.l*k)/2,y:(H-F.h*k)/2+.1*H*p}}
  const defil=()=>clamp(-o.getBoundingClientRect().top/(H||1));
  /* un point de la boîte de Mao (0 à 1), à l'écran, avec son élan */
  const deMao=(u,v)=>{const x=(u-.5)*M.s*M.sx,y=(v-.958)*M.s*M.sy,a=M.rot;return[M.x+M.ox+x*Math.cos(a)-y*Math.sin(a),M.y+M.oy+x*Math.sin(a)+y*Math.cos(a)]};
  function placeMao(){nid.style.transform=`translate(${(M.x+M.ox-M.s/2).toFixed(2)}px,${(M.y+M.oy-M.s*.958).toFixed(2)}px) rotate(${M.rot.toFixed(4)}rad) scale(${M.sx.toFixed(4)},${M.sy.toFixed(4)})`}

  /* ---------- le W ---------- */
  const tourne=(p,b,t)=>{const x=p[0]-b[0],y=p[1]-b[1];return[b[0]+x*Math.cos(t)-y*Math.sin(t),b[1]+x*Math.sin(t)+y*Math.cos(t)]};
  function piece(n,r){const P=PIECES[n],q=r?P.r:P.i;if(q)c.drawImage(atlas,q[4],q[5],q[2]*q[6],q[3]*q[6],q[0],q[1],q[2],q[3])}
  function barre(n,r){const P=PIECES[n],s=r?-1:1;c.save();
    if(n==='g'){const A=P.p[0],Z=P.p[1],T=PIECES.b.p,Z2=tourne(Z,T[0],B.b.t),l=Math.hypot(Z[0]-A[0],Z[1]-A[1]),l2=Math.hypot(Z2[0]-A[0],Z2[1]-A[1]),d=Math.atan2(Z2[1]-A[1],Z2[0]-A[0])-Math.atan2(Z[1]-A[1],Z[0]-A[0]),O=r?P.m:A;c.translate(O[0],O[1]);c.rotate(d*s);c.scale(l2/l,l2/l);c.translate(-O[0],-O[1])}
    else{const O=r?P.m:P.p[0];if(n==='c'&&vol.on){const x=(P.p[0][0]+P.p[1][0])/2,y=(P.p[0][1]+P.p[1][1])/2,y2=r?P.m[1]+(P.p[0][1]-P.p[1][1])/2:y;c.translate(0,-vol.h*s);c.translate(x,y2);c.rotate(vol.r*s);c.translate(-x,-y2)}
      c.translate(O[0],O[1]);c.rotate(B[n].t*s);c.translate(-O[0],-O[1])}
    piece(n,r);c.restore()}
  /* le point touché : le flanc droit de la barre rose, aux trois quarts */
  const cible=(f=.74)=>{const P=PIECES.c.p,x=P[0][0]+(P[1][0]-P[0][0])*f+44,y=P[0][1]+(P[1][1]-P[0][1])*f+14,q=tourne([x,y],P[0],B.c.t),e=ech(defil());return[e.x+(q[0]*F.s+F.x)*e.k,e.y+(q[1]*F.s+F.y)*e.k]};

  /* ---------- la lumière : l'onde réveille les vraies lames du mur ---------- */
  function lisMasque(){if(masque||!fond.ok)return masque;const l=F.l/2,h=F.h/2,m=new OffscreenCanvas_(l,h),x=m.getContext('2d',{willReadFrequently:true});x.drawImage(fond,0,0,l,h);try{const d=x.getImageData(0,0,l,h),a=d.data;for(let i=0;i<a.length;i+=4){const v=Math.max(a[i],a[i+1],a[i+2])/255,r=a[i]/255;a[i]=150+105*r;a[i+1]=150;a[i+2]=255;a[i+3]=255*v*v}x.putImageData(d,0,0)}catch{return null}return masque=m}
  const OffscreenCanvas_=function(l,h){const k=document.createElement('canvas');k.width=l;k.height=h;return k},tampon=OffscreenCanvas_.call(null,2,2)||document.createElement('canvas');
  function dessineFond(e,n){c.drawImage(fond,e.x,e.y,F.l*e.k,F.h*e.k);
    ondes=ondes.filter(w=>horloge-w.t<w.d);if(!ondes.length||calm)return;const m=lisMasque();if(!m)return;if(tampon.width!==m.width||tampon.height!==m.height){tampon.width=m.width;tampon.height=m.height}const t=tampon.getContext('2d');
    for(const w of ondes){const u=(horloge-w.t)/w.d,r=(30+w.r*sortie(u))*1,ep=60+90*u;t.globalCompositeOperation='copy';const g=t.createRadialGradient(w.x/2,w.y/2,Math.max(0,r-ep),w.x/2,w.y/2,r+ep*.5);g.addColorStop(0,'rgb(0 0 0/0)');g.addColorStop(.66,`rgb(0 0 0/${(w.f*(1-u)**1.4).toFixed(3)})`);g.addColorStop(1,'rgb(0 0 0/0)');t.fillStyle=g;t.fillRect(0,0,tampon.width,tampon.height);t.globalCompositeOperation='source-in';t.drawImage(m,0,0);
      c.globalCompositeOperation='screen';c.drawImage(tampon,e.x,e.y,F.l*e.k,F.h*e.k);c.globalCompositeOperation='source-over'}}

  /* ---------- la patte : des lames fines sur une courbe, et le pied en céramique au bout ---------- */
  const NB=26,REPOS=[[.426,.622],[.4406,.775],[.441,.922]];
  function patte(){if(!coup||!lames.ok||!pied.ok)return;const s=M.s,A=deMao(...REPOS[0]),P=coup.p,Q=coup.q,L=lames.naturalWidth/8,h=lames.naturalHeight,
      an=Math.atan2(P[1]-Q[1],P[0]-Q[0]),W=[P[0]-Math.cos(an)*s*.047,P[1]-Math.sin(an)*s*.047],pt=u=>{const v=1-u;return[v*v*A[0]+2*v*u*Q[0]+u*u*W[0],v*v*A[1]+2*v*u*Q[1]+u*u*W[1],Math.atan2(2*v*(Q[1]-A[1])+2*u*(W[1]-Q[1]),2*v*(Q[0]-A[0])+2*u*(W[0]-Q[0]))-Math.PI/2]};
    for(let i=NB-1;i>=0;i--){const u=i/(NB-1),[x,y,a]=pt(u),l=s*(.060-.022*Math.min(1,u*1.5))*1.12*(i<2?.8+.1*i:1),k=Math.min(7,Math.floor(u*8));
      b.save();b.translate(x,y);b.rotate(a);b.drawImage(lames,k*L,0,L,h,-l/2,-l/2*h/L,l,l*h/L);b.restore()}
    const g=s*.134;b.save();b.translate(P[0],P[1]);b.rotate(an-Math.PI/2);b.drawImage(pied,-g/2,-g*.56,g,g);b.restore()}

  /* ---------- le coup ---------- */
  function tape(){if(calm||coup||!M.la||vol.on)return false;coups++;const gros=coups%3===0;coup={t:horloge,gros,p:[0,0],q:[0,0],touche:false};bulle.hidden=true;corps.leve=true;corps.tete.mets('malin');corps.tete.vers(-1,-.15);return true}
  const melange=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  function anime(dt){const t=horloge-coup.t,g=coup.gros,R=REPOS.map(p=>deMao(...p)),arme=deMao(.30-(g?.02:0),.40-(g?.06:0)),coude=deMao(.24,.66),T=cible(),E=g?620:430,F1=E+120,F2=F1+110,Z=F2+430;
    if(t<E){const u=sortie(clamp(t/300)),v=Math.sin(Math.max(0,t-300)/36)*(g?.012:.007)*M.s;coup.p=melange(R[2],arme,u);coup.p[0]+=v;coup.p[1]-=Math.sin(u*Math.PI)*M.s*.05;coup.q=melange(R[1],coude,u);M.rot=.07*u+(g?.05*clamp((t-300)/300):0);corps.tete.vers(-1,-.15)}
    else if(t<F1){const u=entree((t-E)/120),d=melange(arme,T,u);d[1]-=Math.sin(u*Math.PI)*M.s*.10;coup.p=d;coup.q=[(R[0][0]+d[0])/2+M.s*.01,Math.min(R[0][1],d[1])-M.s*(.02+.06*u)];M.rot=.07-.17*u}
    else{if(!coup.touche)impact();if(t<F2){const u=(t-F1)/110,d=[T[0]-0,T[1]];coup.fin||=[...coup.p];const m=[coup.fin[0]-M.s*.05*sortie(u),coup.fin[1]+M.s*.02*u];coup.p=m;coup.q=[(R[0][0]+m[0])/2,(R[0][1]+m[1])/2-M.s*.05];coup.f2=[...m];coup.q2=[...coup.q];M.rot=-.10}
      else if(t<Z){const u=doux((t-F2)/430);coup.p=melange(coup.f2,R[2],u);coup.p[1]+=Math.sin(u*Math.PI)*M.s*.03;coup.q=melange(coup.q2,R[1],u);M.rot=-.10*(1-u)}
      else{coup=null;corps.leve=false;M.rot=0;corps.tete.mets('content');g?dans(720,dit):dit()}}}
  function impact(){coup.touche=true;const g=coup.gros,[x,y]=cible(),e=ech(defil()),fx=(x-e.x)/e.k,fy=(y-e.y)/e.k;B.c.v-=g?4:7.6;
    if(g){vol.on=true;vol.v=1750;vol.h=1;vol.r=0;vol.w=-TAU/.98}
    dans(g?70:120,()=>{B.b.v-=g?5.2:4.4});dans(g?150:230,()=>{B.a.v-=g?4.6:3.7});
    ondes.push({t:horloge,d:1150,x:fx,y:fy,r:F.l*.62,f:1});etoile={t:horloge,x,y};choc=g?1.5:1;
    const C=['#e4ff4f','#ffb8d9','#ffffff','#8f86ff'];for(let i=0;i<(g?20:13);i++){const a=Math.PI+(Math.random()-.5)*2.6-.35,v=(260+Math.random()*560)*Math.min(1.2,H/760);eclats.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-140,a:Math.random()*3,w:(Math.random()-.5)*16,l:(7+Math.random()*13)*(W<700?.62:1),e:(4+Math.random()*4)*(W<700?.72:1),c:C[i%4],t:horloge,d:700+Math.random()*500})}
    onde(x,g?26:17);corps.tete.surprends();try{navigator.vibrate?.(g?[24,40,30]:18)}catch{}}
  /* les lettres du titre sentent le coup, de la plus proche à la plus loin */
  function onde(x,f){const r=o.getBoundingClientRect();$$('.c',h1).forEach(l=>{const q=l.getBoundingClientRect(),d=Math.abs(q.left+q.width/2-r.left-x);l.animate([{transform:'none'},{transform:`translateY(${-f}px) rotate(${(d/W*5-2).toFixed(1)}deg)`,offset:.3},{transform:`translateY(${(f*.22).toFixed(1)}px)`,offset:.65},{transform:'none'}],{duration:620,delay:d*.42,easing:'ease-out'})})}
  const MOTS=['Il tient bon. Encore\u00a0?','Plus fort\u00a0?','Même pas cassé.','Encore un\u00a0?'];
  function dit(){bulle.textContent=MOTS[Math.min(coups-1,2)%4+(coups>3?coups%2:0)]||MOTS[3];bulle.hidden=false;bulle.animate([{opacity:0,transform:'translate(var(--bx),14px) scale(.9)'},{opacity:1,transform:'translate(var(--bx),0)'}],{duration:480,easing:'cubic-bezier(.16,1,.3,1)'})}

  /* ---------- l'arrivée : un bond depuis la droite, puis il s'écrase un peu ---------- */
  function saute(){M.saut=horloge;nid.style.opacity=1}
  function bond(){const t=horloge-M.saut,d=520;if(t<d){const u=t/d;M.ox=(W-M.x+M.s*.7)*(1-u);M.oy=-(M.s*.62)*4*u*(1-u)*.9-(1-u)*M.s*.1;M.rot=-.16*(1-u);M.sx=.94;M.sy=1.07}
    else{if(!M.pose){M.pose=true;onde(M.x,-9);corps.tete.mets('content');const e=ech(defil());ondes.push({t:horloge,d:800,x:(M.x-e.x)/e.k,y:(M.y-e.y)/e.k,r:F.l*.3,f:.55})}
      const u=(t-d)/1000,k=Math.exp(-u*7)*Math.cos(u*19);M.ox=M.oy=M.rot=0;M.sy=1-.17*k;M.sx=1+.13*k;if(u>.62){M.sx=M.sy=1;M.la=true;M.saut=-1;corps.tete.vers(-1,-.1);dans(260,tape)}}placeMao()}

  /* ---------- la boucle ---------- */
  function pas(n){q=0;if(!z.isConnected)return;const dt=Math.min(.034,n0?(n-n0)/1000:.016);n0=n;horloge+=dt*1000;
    const vu=o.getBoundingClientRect().bottom>0;if(!vu){n0=0;return}
    file=file.filter(f=>f.t>horloge||(f.f(),false));
    if(M.saut>=0)bond();if(coup)anime(dt);if(M.la)placeMao();
    let bouge=false;for(const k of'abc'){const s=B[k];for(let i=0;i<2;i++){s.v+=(-88*s.t-3.1*s.v)*dt/2;s.t+=s.v*dt/2}s.t=clamp(s.t,-.75,.6);if(k==='c'&&!vol.on){const m=W<700?.05:.10;if(s.t>m&&s.v>0){s.t=m;s.v*=-.38;if(s.v<-.5&&M.la&&!coup)corps.tete.surprends()}}if(Math.abs(s.t)>.0006||Math.abs(s.v)>.006)bouge=true;else s.t=s.v=0}
    if(vol.on){vol.v-=3570*dt;vol.h+=vol.v*dt;vol.r+=vol.w*dt;if(vol.h<=0&&vol.v<0){vol.on=false;vol.h=vol.r=0;B.c.v+=2.6;B.b.v-=1.9;B.a.v-=1.3;const P=PIECES.c.p[0],x=P[0]*F.s+F.x,y=P[1]*F.s+F.y,e=ech(defil());ondes.push({t:horloge,d:1300,x,y,r:F.l*.75,f:1});choc=1.3;onde(e.x+x*e.k,20)}bouge=true}
    choc*=Math.exp(-dt*9);dessine();
    if(bouge||coup||M.saut>=0||ondes.length||eclats.length||etoile||choc>.02||file.length)reveille();else n0=0}
  function dessine(){if(!fond?.ok||!atlas.ok)return;const e=ech(defil());c.setTransform(D,0,0,D,0,0);const sx=choc*Math.sin(horloge/13)*7,sy=choc*Math.cos(horloge/17)*5;c.save();if(choc>.02){c.translate(W/2+sx,H/2+sy);c.scale(1+choc*.012,1+choc*.012);c.translate(-W/2,-H/2)}
    dessineFond(e);c.translate(e.x,e.y);c.scale(e.k,e.k);c.translate(F.x,F.y);c.scale(F.s,F.s);c.globalAlpha=.4;for(const n of'gabc')barre(n,true);c.globalAlpha=1;for(const n of'gabc')barre(n,false);c.restore();z.classList.add('pret');
    b.setTransform(D,0,0,D,0,0);b.clearRect(0,0,W,H);patte();
    if(etoile){const u=(horloge-etoile.t)/260;if(u>=1)etoile=null;else{b.strokeStyle='#e4ff4f';b.lineCap='round';b.lineWidth=5*(1-u)+1;const r=M.s*(.05+.16*sortie(u)),l=M.s*.11*(1-u);for(let i=0;i<9;i++){const a=i/9*TAU+.3;b.beginPath();b.moveTo(etoile.x+Math.cos(a)*r,etoile.y+Math.sin(a)*r);b.lineTo(etoile.x+Math.cos(a)*(r+l),etoile.y+Math.sin(a)*(r+l));b.stroke()}}}
    eclats=eclats.filter(p=>horloge-p.t<p.d);b.lineCap='round';for(const p of eclats){const t=(horloge-p.t)/1000,u=(horloge-p.t)/p.d,x=p.x+p.vx*t*(1-.25*u),y=p.y+p.vy*t+620*t*t,a=p.a+p.w*t,l=p.l*(1-u*u);b.strokeStyle=p.c;b.lineWidth=p.e*(1-u*u);b.beginPath();b.moveTo(x-Math.cos(a)*l,y-Math.sin(a)*l);b.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);b.stroke()}}
  const reveille=()=>{if(!q&&z.isConnected)q=requestAnimationFrame(pas)};

  /* ---------- en route ---------- */
  $('#chat')?.classList.remove('on');nid.style.opacity=0;corps=new K.vie.Corps(nid);im('img/mao-leve.webp');mesure();const ro=new ResizeObserver(()=>{if(z.isConnected){mesure();reveille()}});ro.observe(o);ro.observe(h1);setTimeout(()=>{if(z.isConnected&&!coup){mesure();reveille()}},460);
  addEventListener('scroll',function f(){if(!z.isConnected)return removeEventListener('scroll',f);reveille()},{passive:true});
  if(!calm){o.dataset.cur='Tape';o.addEventListener('click',e=>{if(!e.target.closest('.inf,a')&&tape())reveille()});bulle.addEventListener('click',e=>{e.stopPropagation();if(tape())reveille()})}
  /* il attend que la page soit posée, l'écran de chargement parti, et sa tête dessinée */
  Promise.all([atlas.pret,lames.pret,pied.pret,im(F.src).pret]).then(()=>{let essais=0;const f=()=>{if(!z.isConnected)return;if(($('#load')||!corps.tete.s)&&essais++<200)return setTimeout(f,100);if(!corps.tete.s)return;reveille();if(calm){M.la=true;nid.style.opacity=1;mesure();reveille();return}setTimeout(()=>{if(z.isConnected){mesure();n0=0;saute();reveille()}},620)};f()})}
(window.scenes||={}).west=scene;
}
