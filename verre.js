/* =====================================================================
   VERRE LIQUIDE
   1. Verre(el)  : le verre des boutons, menus, cartes. Une carte de déplacement
      calculée à la taille de l'élément courbe vraiment le fond sur les bords
      (Chrome, Edge). Ailleurs : flou, reflets et bordure lumineuse.
   2. Mur        : le mur de lames 3D de l'accueil et du contact (WebGL).
   3. Vitrine    : les images de projets vues à travers des lames de verre (WebGL).
   4. Spirale    : la sculpture de la section Moi (WebGL).
   ===================================================================== */
const DOUX=matchMedia('(prefers-reduced-motion:reduce)').matches,TACT=!matchMedia('(hover:hover) and (pointer:fine)').matches;
const REFRACTE=/Chrome\/\d/.test(navigator.userAgent)&&!/Mobile|Android/.test(navigator.userAgent)&&CSS.supports('backdrop-filter','blur(1px)');
const Verres=new Set();
{
const NS='http://www.w3.org/2000/svg';let n=0,defs;
function carte(w,h,r,e){ /* rouge = décalage x, vert = décalage y ; neutre au centre, fort au bord */
  const k=w*h>90000?.34:.5,W=Math.max(8,Math.round(w*k)),H=Math.max(8,Math.round(h*k)),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),I=x.createImageData(W,H),D=I.data,hw=w/2,hh=h/2;r=Math.min(r,hw,hh);
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const px=(i+.5)/k-hw,py=(j+.5)/k-hh,qx=Math.abs(px)-hw+r,qy=Math.abs(py)-hh+r,ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),d=l+Math.min(Math.max(qx,qy),0)-r;
    let nx=0,ny=0;if(l>0){nx=ax/l*Math.sign(px);ny=ay/l*Math.sign(py)}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
    const t=Math.min(1,Math.max(0,-d/e)),b=Math.pow(1-t,2.4),o=(j*W+i)*4;D[o]=127.5-nx*b*127;D[o+1]=127.5-ny*b*127;D[o+2]=128;D[o+3]=255}
  x.putImageData(I,0,0);return c.toDataURL()}
function filtre(el){const w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;const key=w+'x'+h;if(el._v===key)return;el._v=key;
  const cs=getComputedStyle(el),r=parseFloat(cs.borderTopLeftRadius)||0,small=w*h<60000,force=+el.dataset.force||(small?46:70),e=Math.min(+el.dataset.bord||(small?22:38),Math.min(w,h)/2),id=el._id||(el._id='v'+(++n));
  if(!defs){const s=document.createElementNS(NS,'svg');s.setAttribute('width',0);s.setAttribute('height',0);s.style.cssText='position:absolute;pointer-events:none';s.setAttribute('aria-hidden','true');defs=document.createElementNS(NS,'defs');s.append(defs);document.body.append(s)}
  document.getElementById(id)?.remove();const f=document.createElementNS(NS,'filter');f.id=id;for(const[a,v]of Object.entries({x:0,y:0,width:w,height:h,filterUnits:'userSpaceOnUse',primitiveUnits:'userSpaceOnUse','color-interpolation-filters':'sRGB'}))f.setAttribute(a,v);
  const u=carte(w,h,r,e),dm=(s,o)=>`<feDisplacementMap in="SourceGraphic" in2="m" scale="${s}" xChannelSelector="R" yChannelSelector="G" result="${o}"/>`;
  f.innerHTML=`<feImage href="${u}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/>`+(small?dm(force,'a')+dm(force*.86,'b')+dm(force*.72,'c')+`<feColorMatrix in="a" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="r"/><feColorMatrix in="b" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="g"/><feColorMatrix in="c" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="l"/><feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="l" mode="screen"/>`:dm(force,'a'));
  defs.append(f);const b=el.dataset.flou??(small?1.5:5);el.style.backdropFilter=`blur(${b}px) url(#${id}) saturate(1.45) brightness(var(--vb,1.04))`}
const ro=new ResizeObserver(L=>L.forEach(x=>{clearTimeout(x.target._t);x.target._t=setTimeout(()=>filtre(x.target),x.target._v?140:0)}));
window.Verre=(root=document)=>root.querySelectorAll('.v').forEach(el=>{if(Verres.has(el))return;Verres.add(el);if(REFRACTE&&!el.parentElement.closest(".v"))ro.observe(el)});
window.Purge=()=>Verres.forEach(e=>{if(!e.isConnected){Verres.delete(e);ro.unobserve(e);if(e._id)document.getElementById(e._id)?.remove()}});
/* sur téléphone, la lumière tourne avec le défilement */
if(TACT&&!DOUX){let d=0;addEventListener('scroll',()=>{const n=performance.now();if(n-d<48)return;d=n;for(const el of Verres){const r=el.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight&&r.width)el.style.setProperty('--la',((scrollY*.22+r.left*.3)%360).toFixed(0)+'deg')}},{passive:true})}
/* la lumière suit le curseur : angle du liseré pour tous, reflet pour les plus proches */
let q=0,mx=0,my=0;if(!DOUX)addEventListener(TACT?'pointerdown':'pointermove',e=>{mx=e.clientX;my=e.clientY;if(!q)q=requestAnimationFrame(()=>{q=0;for(const el of Verres){const r=el.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50||!r.width)continue;const x=mx-r.left,y=my-r.top,s=el.style;s.setProperty('--la',(Math.atan2(y-r.height/2,x-r.width/2)*57.3+90).toFixed(0)+'deg');const near=x>-120&&y>-120&&x<r.width+120&&y<r.height+120;if(near){s.setProperty('--gx',x.toFixed(0)+'px');s.setProperty('--gy',y.toFixed(0)+'px')}if(near!==el._n){el._n=near;s.setProperty('--go',near?1:0)}}})},{passive:true});
}

/* ---------- WebGL ---------- */
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let DEFILE=0;addEventListener('scroll',()=>DEFILE=performance.now(),{passive:true});
class Toile{
  constructor(cv,o={}){this.cv=cv;this.opt=o;const g=this.g=cv.getContext('webgl2',{antialias:!!o.aa,alpha:!!o.alpha,powerPreference:TACT?'default':'high-performance'});if(!g)throw Error('webgl2');this.vis=false;this.q=1;this.n=0;this.ms=16;this.sale=true;this.t0=performance.now();
    /* un téléphone peut couper la 3D pour récupérer de la mémoire : on la reconstruit au retour */
    cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.perdu=true});cv.addEventListener('webglcontextrestored',()=>{this.perdu=false;this.init();this.W0=0;this.taille();this.boucle()});
    this.io=new IntersectionObserver(e=>{this.vis=e.at(-1).isIntersecting;if(this.vis)this.boucle()},{rootMargin:TACT?'0px':'80px'});this.io.observe(cv);this.ro=new ResizeObserver(()=>{if(cv.clientWidth===this.w&&cv.clientHeight===this.h)return;this.taille();if(DOUX)this.dessine(0)});this.ro.observe(cv)}
  prog(v,f){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(g.getProgramInfoLog(p));const u={};for(let i=0;i<g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i++){const a=g.getActiveUniform(p,i);u[a.name]=g.getUniformLocation(p,a.name)}return{p,u}}
  taille(){if(this.perdu)return;const r=Math.min(devicePixelRatio||1,TACT?1.75:1.5)*this.q;this.w=this.cv.clientWidth;this.h=this.cv.clientHeight;if(!this.w||!this.h)return;this.cv.width=Math.round(this.w*r);this.cv.height=Math.round(this.h*r);this.sale=true;this.prete?.()}
  /* qualité automatique : si l'appareil peine, la 3D baisse sa définition ; si ça ne change rien, elle la reprend */
  mesure(ms){if(ms>120||this.fini)return;this.ms+=(ms-this.ms)*.08;if(++this.n<50)return;this.n=0;
    if(this.av){if(this.ms>this.av.ms*.92){this.q=this.av.q;this.av=null;this.fini=true;this.taille();return}this.av=null}
    if(this.ms>23&&this.q>.5){this.av={q:this.q,ms:this.ms};this.q*=.78;this.taille();if(this.q<.62)document.documentElement.classList.add('leger')}}
  boucle(){if(this.rq||!this.vis)return;let l=performance.now(),d0=l;const f=n=>{this.rq=0;if(!this.vis||document.hidden||this.perdu)return;
      if(!DOUX)this.rq=requestAnimationFrame(f);if(this.fige?.()&&!this.sale){l=d0=n;return}
      /* au repos sur téléphone : une image sur deux, pour la batterie */
      const lent=TACT&&this.repos&&n-DEFILE>900;if(lent&&n-l<30){d0=n;return}if(!lent)this.mesure(n-d0);d0=n;const d=Math.min(.05,(n-l)/1000);l=n;if(this.w){this.sale=false;this.dessine(d)}};this.rq=requestAnimationFrame(f)}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)Toile.all?.forEach(t=>t.boucle())});Toile.all=[];

/* ---------- 2. Mur de lames ---------- */
class Mur extends Toile{
  constructor(cv,o){super(cv);Toile.all.push(this);this.o=o;this.mots=o.mots;this.i=0;this.k=1;this.ferme=0;this.m=[-999,-999];this.p=[-999,-999];this.f=0;this.sur=false;this.ondes=[];this.init();
    cv.addEventListener('pointermove',e=>this.bouge(e));cv.addEventListener('pointerdown',e=>{if(TACT)this.bouge(e)});for(const t of['pointerleave','pointerup','pointercancel'])cv.addEventListener(t,()=>{if(TACT||t==='pointerleave'){this.sur=false;clearTimeout(this.tl);this.tl=setTimeout(()=>this.doigt=false,1300)}});
    cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();this.onde(e.clientX-r.left,e.clientY-r.top);if(this.mots.length>1)setTimeout(()=>this.mot((this.i+1)%this.mots.length),180)});this.taille()}
  init(){const g=this.g;this.fb=this.fr=this.rb=this.rd=this.ct=null;
    this.A=this.prog(`uniform sampler2D ta,tb;uniform vec2 R,C;uniform ivec2 N;uniform float k,T,F,cl,sh;uniform vec2 P;uniform vec4 on[4];uniform vec3 c0,c1,c2,c3,c4,cs;out vec4 c;
const vec2 S[6]=vec2[6](vec2(0,-.5),vec2(.5,-.34),vec2(.5,.34),vec2(0,.5),vec2(-.5,.34),vec2(-.5,-.34));const int I[12]=int[12](0,1,5,1,2,5,5,2,4,2,3,4);
float hh(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
void main(){ivec2 ij=ivec2(gl_InstanceID%N.x,gl_InstanceID/N.x);vec2 a=S[I[gl_VertexID]],p=(vec2(ij)+.5)*C;float r=hh(vec2(ij));
float dl=r*.18+p.x/R.x*.5+abs(p.y/R.y-.5)*.2,q=clamp(k*1.9-dl,0.,1.);q=q*q*(3.-2.*q);
float m=smoothstep(.3,.62,mix(texelFetch(ta,ij,0).r,texelFetch(tb,ij,0).r,q));float z0=clamp(cl*1.8-(1.-p.y/R.y)*.6-r*.2,0.,1.);m*=1.-z0;
float d=distance(p,P),gg=exp(-d*d/(2.*130.*130.))*F,w=0.;for(int i=0;i<4;i++){float e=on[i].z;if(e<0.)continue;float x=(distance(p,on[i].xy)-e*980.)/95.;w+=exp(-x*x)*exp(-e*1.1);}
float th=mix(1.36+.1*sin(p.x*.011+p.y*.006+T*.5),.52*sin(p.x*.0075-p.y*.011+T*.55),m)+3.14159*q-gg*1.25*(1.-.55*m)*sign(p.x-P.x+.01)+w*3.1;
float cs_=cos(th),sn=sin(th);vec2 s=vec2(C.x*mix(1.,1.1,m),C.y*mix(.84,1.2,m))*(1.-z0*.55);float z=a.x*s.x*sn;vec2 v=p+vec2(a.x*s.x*cs_,a.y*s.y*(1.+z*.03));
vec3 n=normalize(vec3(sn,a.y*.5,cs_));if(n.z<0.)n=-n;vec3 l=normalize(vec3((P.x-p.x)/R.x*1.4-.3,-.55,.75));float df=max(dot(n,l),0.),sp=pow(max(dot(n,normalize(l+vec3(0,0,1))),0.),22.);
float hot=clamp(gg*1.1+w*1.2+abs(sin(3.14159*q))*.9,0.,1.);vec3 b=mix(c0,c1,m);b=mix(b,c2,hot*.88);b=mix(b,c3,m*(1.-hot)*smoothstep(.1,1.,.5+.5*sin(p.x*.0042+p.y*.005-T*.35))*.55);float se=clamp(mix(.86,.34,m)+df*mix(.2,.78,m),0.,1.);vec3 o=mix(mix(vec3(0),c4,m),b,se)+sp*.42*m+(1.-abs(cs_))*.05;
if(sh>0.){v+=vec2(5.,9.)*(.35+m);o=cs;}
gl_Position=vec4(v/R*vec2(2,-2)+vec2(-1,1),sh>0.?.9:-z*.01,1);c=vec4(o,sh>0.?sh*(.35+.65*m):1.);}`,'in vec4 c;out vec4 o;void main(){o=c;}');
    this.B=this.prog('out vec2 u;void main(){u=vec2(gl_VertexID%2,gl_VertexID/2)*2.;gl_Position=vec4(u*2.-1.,0,1);}',`in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 R;uniform vec3 G[4];uniform float K;uniform vec2 P;
float sm(float a,float b){float h=clamp(.5+.5*(b-a)/K,0.,1.);return mix(b,a,h)-K*h*(1.-h);}
float D(vec2 p){float d=1e5;for(int i=0;i<4;i++)if(G[i].z>1.)d=sm(d,length(p-G[i].xy)-G[i].z);return d;}
void main(){vec2 p=vec2(u.x,1.-u.y)*R;float d=D(p);vec3 c=texture(t,u).rgb;
if(d>0.){float s=D(p-vec2(8.,20.));c*=1.-.2*exp(-max(s,0.)/26.);o=vec4(c,1);return;}
vec2 n=normalize(vec2(D(p+vec2(1,0))-D(p-vec2(1,0)),D(p+vec2(0,1))-D(p-vec2(0,1)))+1e-5);float q=clamp(-d/58.,0.,1.),b=pow(1.-q,2.1);
vec3 e;for(int i=0;i<3;i++){vec2 s=p-n*(b*(66.+float(i)*9.)+(1.-b)*5.);e[i]=texture(t,vec2(s.x,R.y-s.y)/R)[i];}
vec2 l=normalize(vec2(-.5,-.85));float a=dot(n,l),rim=smoothstep(.0,1.,1.-q*7.);
c=mix(e,vec3(1),.07)+rim*(.75*pow(max(a,0.),2.)+.42*pow(max(-a,0.),3.)+.1)+.2*pow(max(a,0.),3.)*pow(1.-q,3.);
c-=.07*b*max(-a,0.);o=vec4(c,1);}`);
    this.va=g.createVertexArray();this.tx=[g.createTexture(),g.createTexture()];}
  bouge(e){this.doigt=true;clearTimeout(this.tl);const r=this.cv.getBoundingClientRect();this.m=[e.clientX-r.left,e.clientY-r.top];if(!this.sur&&this.p[0]<-900)this.p=[...this.m];this.sur=true}
  onde(x,y){this.ondes.unshift([x,y,0]);this.ondes.length=Math.min(4,this.ondes.length);if(DOUX)this.dessine(0)}
  masque(tx,mot){const g=this.g,c=document.createElement('canvas');c.width=this.N[0];c.height=this.N[1];const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';x.fillRect(0,0,c.width,c.height);
    if(mot){const L=this.w/this.h<.9?mot[1]:mot[0],{top,bas}=this.zone(),H=this.h*(bas-top),lh=H/L.length;x.scale(1/this.C[0],1/this.C[1]);x.fillStyle='#fff';x.textBaseline='alphabetic';
      L.forEach((s,i)=>{x.save();x.font='1000 200px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif';const q=x.measureText(s),gw=q.actualBoundingBoxRight+q.actualBoundingBoxLeft,gh=q.actualBoundingBoxAscent+q.actualBoundingBoxDescent,W=this.w*(L.length>1?.9:.93),sx=W/gw,sy=Math.min(lh*.93/gh,sx*2.1);x.translate((this.w-W)/2,this.h*top+lh*i+(lh-gh*sy)/2);x.scale(sx,sy);x.fillText(s,q.actualBoundingBoxLeft,q.actualBoundingBoxAscent);x.restore()})}
    g.bindTexture(g.TEXTURE_2D,tx);g.pixelStorei(g.UNPACK_ALIGNMENT,1);const D=x.getImageData(0,0,c.width,c.height).data,R=new Uint8Array(c.width*c.height);for(let i=0;i<R.length;i++)R[i]=D[i*4];g.texImage2D(g.TEXTURE_2D,0,g.R8,c.width,c.height,0,g.RED,g.UNSIGNED_BYTE,R);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.NEAREST)}
  prete(){const g=this.g;if(this.W0!==this.w||this.H0!==this.h){this.W0=this.w;this.H0=this.h;this.grille()}
    for(const k of['fb','fr'])if(this[k])g.deleteFramebuffer(this[k]);if(this.rb)g.deleteRenderbuffer(this.rb);if(this.rd)g.deleteRenderbuffer(this.rd);if(this.ct)g.deleteTexture(this.ct);
    const W=this.cv.width,H=this.cv.height,s=Math.min(TACT?2:4,g.getParameter(g.MAX_SAMPLES));this.fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);this.rb=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,this.rb);g.renderbufferStorageMultisample(g.RENDERBUFFER,s,g.RGBA8,W,H);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,this.rb);this.rd=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,this.rd);g.renderbufferStorageMultisample(g.RENDERBUFFER,s,g.DEPTH_COMPONENT16,W,H);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,this.rd);
    this.fr=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fr);this.ct=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.ct);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,W,H,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const a of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,a,g.LINEAR);for(const a of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,a,g.CLAMP_TO_EDGE);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.ct,0);g.bindFramebuffer(g.FRAMEBUFFER,null)}
  /* place libre pour le mot, entre la barre et la carte */
  zone(){const c=this.o.carte;return{top:Math.max(this.o.haut??.13,(this.h<520?62:84)/this.h),bas:c&&c.offsetTop>this.h*.3?(c.offsetTop-14)/this.h:this.o.bas??.72}}
  /* il faut au moins 13 lames dans la hauteur d'une lettre pour la lire */
  grille(){const z=this.zone(),lh=this.h*(z.bas-z.top)/(this.w/this.h<.9?2:1),cw=Math.max(3.9,Math.min(this.w<700?7.2:Math.max(9.5,this.w/140),lh/27));this.N=[Math.ceil(this.w/cw),Math.ceil(this.h/(cw*2.05))];this.C=[this.w/this.N[0],this.h/this.N[1]];const m=this.ouvert?this.mots[this.i]:null;this.masque(this.tx[0],m);this.masque(this.tx[1],m)}
  recale(){this.W0=0;this.taille()}
  mot(i){if(!this.w){this.i=i;this.ouvert=true;return}this.masque(this.tx[0],this.ouvert?this.mots[this.i]:null);this.ouvert=true;this.i=i;this.masque(this.tx[1],this.mots[i]);this.k=DOUX?1:0;this.o.change?.(i);if(DOUX)this.dessine(0)}
  dessine(dt){const g=this.g,o=this.o,T=(performance.now()-this.t0)/1000,{A,B}=this,W=this.w,H=this.h;if(TACT&&!DOUX&&!this.doigt){this.sur=true;this.m=[W*(.5+.38*Math.sin(T*.55)),H*(.33+.2*Math.sin(T*.83+1))];if(this.p[0]<-900)this.p=[...this.m]}this.repos=this.k===1&&!this.doigt&&!(this.ondes[0]?.[2]<2.4);this.k=Math.min(1,this.k+dt/1.7);this.f+=((this.sur?(TACT&&!this.doigt?.42:1):0)-this.f)*Math.min(1,dt*5);for(const i of[0,1])this.p[i]+=(this.m[i]-this.p[i])*Math.min(1,dt*9);this.ondes.forEach(e=>e[2]+=dt);
    g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,this.cv.width,this.cv.height);g.clearColor(...o.fond,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(A.p);g.bindVertexArray(this.va);
    g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tx[0]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.tx[1]);g.uniform1i(A.u.ta,0);g.uniform1i(A.u.tb,1);g.uniform2f(A.u.R,W,H);g.uniform2f(A.u.C,...this.C);g.uniform2i(A.u.N,...this.N);g.uniform1f(A.u.k,this.k);g.uniform1f(A.u.T,DOUX?0:T);g.uniform1f(A.u.F,this.f);g.uniform1f(A.u.cl,this.ferme);g.uniform2f(A.u.P,...this.p);
    const w=new Float32Array(16);for(let i=0;i<4;i++){const e=this.ondes[i];w.set(e?[...e,0]:[0,0,-1,0],i*4)}g.uniform4fv(A.u['on[0]'],w);g.uniform3f(A.u.c0,...o.repos);g.uniform3f(A.u.c1,...o.mot);g.uniform3f(A.u.c2,...o.chaud);g.uniform3f(A.u.cs,...o.ombre);g.uniform3f(A.u.c3,...o.second);g.uniform3f(A.u.c4,...o.creux);
    const n=this.N[0]*this.N[1];g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);g.uniform1f(A.u.sh,o.force??.3);g.drawArraysInstanced(g.TRIANGLES,0,12,n);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.uniform1f(A.u.sh,0);g.drawArraysInstanced(g.TRIANGLES,0,12,n);g.disable(g.DEPTH_TEST);
    g.bindFramebuffer(g.READ_FRAMEBUFFER,this.fb);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,this.fr);g.blitFramebuffer(0,0,this.cv.width,this.cv.height,0,0,this.cv.width,this.cv.height,g.COLOR_BUFFER_BIT,g.NEAREST);g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_ATTACHMENT]);g.bindFramebuffer(g.FRAMEBUFFER,null);
    const u=W<700?Math.max(330,W*.88):Math.max(560,Math.min(W,H*1.3)),s=DOUX?4:T*.32,G=[[this.p[0],this.p[1],(TACT&&!this.doigt?0:this.f)*u*.075],[W*(.72+.13*Math.cos(s)),H*(.36+.17*Math.sin(s*1.3)),u*.088],[W*(.74+.12*Math.cos(s*1.1+2.1)),H*(.4+.2*Math.sin(s*.9+1.4)),u*.052],[W*(.25+.1*Math.sin(s*.8)),H*(.62+.1*Math.cos(s*1.2)),u*.045]].map((e,i)=>i?[e[0],e[1],e[2]*Math.max(0,1-this.ferme*1.4)*(this.gt=Math.min(1,(this.gt||0)+dt*.25))]:e);
    g.useProgram(B.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.ct);g.uniform1i(B.u.t,0);g.uniform2f(B.u.R,W,H);g.uniform1f(B.u.K,u*.075);g.uniform3fv(B.u['G[0]'],new Float32Array(G.flat()));g.drawArrays(g.TRIANGLES,0,3)}
}

/* ---------- 3. Vitrine : fondu entre deux images à travers des lames de verre ---------- */
class Vitrine extends Toile{
  constructor(cv,src){super(cv);Toile.all.push(this);this.src=src;this.T=[];this.pos=0;this.vu=0;this.m=[.5,.5];this.s=[.5,.5];this.f=0;this.init();
    cv.parentNode.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=cv.getBoundingClientRect();this.m=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];this.sur=1});cv.parentNode.addEventListener('pointerleave',()=>{this.sur=0});this.taille()}
  init(){this.A=this.prog('out vec2 u;void main(){u=vec2(gl_VertexID%2,gl_VertexID/2)*2.;gl_Position=vec4(u*2.-1.,0,1);u.y=1.-u.y;}',`in vec2 u;out vec4 o;uniform sampler2D a,b;uniform vec2 R,A,M;uniform float p,F,N;
vec3 im(sampler2D t,vec2 v,float r,float z){float c=R.x/R.y;vec2 s=c>r?vec2(1.,r/c):vec2(c/r,1.);v=(v-.5)*s/z+.5;v+=(M-.5)*vec2(-.022,-.016);return textureLod(t,clamp(v,.002,.998),0.).rgb;}
void main(){float x=u.x*N,i=floor(x),w=fract(x)*2.-1.;float q=clamp(p*1.9-(i/N)*.9,0.,1.);q=q*q*(3.-2.*q);
float h=exp(-pow((u.x-M.x)*4.6,2.))*F,g=max(sin(q*3.14159),h*.55);
float k=w*abs(w)*1.15*g/N;vec2 v=vec2(u.x-k,u.y);
vec3 e;vec2 d=vec2(w*g*.0045,0.);float n=step(w*.5+.5,q*1.02-.01);
vec3 ca=vec3(im(a,v+d-vec2(q*.12,0),A.x,1.07+q*.1).r,im(a,v-vec2(q*.12,0),A.x,1.07+q*.1).g,im(a,v-d-vec2(q*.12,0),A.x,1.07+q*.1).b),cb=vec3(im(b,v+d+vec2((1.-q)*.12,0),A.y,1.07+(1.-q)*.1).r,im(b,v+vec2((1.-q)*.12,0),A.y,1.07+(1.-q)*.1).g,im(b,v-d+vec2((1.-q)*.12,0),A.y,1.07+(1.-q)*.1).b);
e=mix(ca,cb,n);e*=1.-.32*g*w*w*step(w,0.);e+=g*(.34*pow(max(w,0.),9.)+.16*pow(max(-w,0.),14.)+.05*(1.-abs(w)));
float s=smoothstep(.38,1.,u.y);e*=1.-.62*s*s;e*=1.-.28*smoothstep(.22,0.,u.y);o=vec4(e,1);}`);
    this.vide=this.tex();this.images(this.src)}
  images(src){this.src=src;const n=this.T;this.T=src.map(()=>({t:null,r:1.6}));if(!this.perdu)n.forEach(e=>e.t&&this.g.deleteTexture(e.t));const i=Math.floor(this.vu);this.charge(i);this.charge(i+1);this.sale=true}
  fige(){return Math.abs(this.pos-this.vu)<4e-4&&Math.abs((this.sur?1:0)-this.f)<.004&&(!this.sur||Math.abs(this.m[0]-this.s[0])+Math.abs(this.m[1]-this.s[1])<.002)}
  tex(im){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);if(im)g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);else g.texImage2D(g.TEXTURE_2D,0,g.RGB,1,1,0,g.RGB,g.UNSIGNED_BYTE,new Uint8Array([11,8,32]));for(const a of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,a,g.LINEAR);for(const a of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,a,g.CLAMP_TO_EDGE);return t}
  charge(i){const e=this.T[i];if(!e||e.c)return;e.c=1;const m=new Image;m.onload=()=>{if(this.T[i]!==e)return;e.t=this.tex(m);e.r=m.width/m.height;this.sale=true;if(DOUX)this.dessine(0)};m.src=this.src[i]}
  prete(){}
  dessine(dt){const g=this.g,{A}=this,n=this.src.length;this.vu+=(this.pos-this.vu)*(DOUX?1:Math.min(1,dt*7));const i=Math.min(n-2,Math.max(0,Math.floor(this.vu))),p=Math.min(1,Math.max(0,(this.vu-i-.22)/.56));for(let k=i-1;k<i+3;k++)this.charge(k);
    for(const j of[0,1])this.s[j]+=((this.sur?this.m[j]:j?.5:this.s[0])-this.s[j])*Math.min(1,dt*5);this.f+=((this.sur?1:0)-this.f)*Math.min(1,dt*3);
    g.viewport(0,0,this.cv.width,this.cv.height);g.useProgram(A.p);[i,i+1].forEach((k,j)=>{g.activeTexture(g.TEXTURE0+j);g.bindTexture(g.TEXTURE_2D,this.T[k].t||this.vide)});g.uniform1i(A.u.a,0);g.uniform1i(A.u.b,1);g.uniform2f(A.u.R,this.w,this.h);g.uniform2f(A.u.A,this.T[i].r,this.T[i+1].r);g.uniform2f(A.u.M,...this.s);g.uniform1f(A.u.p,p);g.uniform1f(A.u.F,DOUX?0:this.f);g.uniform1f(A.u.N,this.w<700?7:15);g.drawArrays(g.TRIANGLES,0,3);this.apres?.(p>.5?i+1:i,p)}
}

/* ---------- 4. Spirale de lames ---------- */
class Spirale extends Toile{
  constructor(cv){super(cv,{aa:true,alpha:true});Toile.all.push(this);this.pos=0;this.vu=0;this.m=0;this.mm=0;this.init();if(!DOUX&&!TACT)addEventListener('pointermove',e=>this.m=e.clientX/innerWidth*2-1,{passive:true});this.taille()}
  fige(){return Math.abs(this.pos-this.vu)<4e-4&&Math.abs(this.m-this.mm)<.002}
  init(){this.A=this.prog(`uniform vec2 R;uniform float s,m;out vec3 c;const int n=64;
const vec3 V[8]=vec3[8](vec3(-1,-1,-1),vec3(1,-1,-1),vec3(1,1,-1),vec3(-1,1,-1),vec3(-1,-1,1),vec3(1,-1,1),vec3(1,1,1),vec3(-1,1,1));
const int I[36]=int[36](0,2,1,0,3,2,4,5,6,4,6,7,0,1,5,0,5,4,3,7,6,3,6,2,1,2,6,1,6,5,0,4,7,0,7,3);const vec3 M[6]=vec3[6](vec3(0,0,-1),vec3(0,0,1),vec3(0,-1,0),vec3(0,1,0),vec3(1,0,0),vec3(-1,0,0));
void main(){float u=float(gl_InstanceID)/float(n-1);vec3 v=V[I[gl_VertexID]],nn=M[gl_VertexID/6];float L=1.02*(.42+.62*sin(3.14159*(u*.86+.1)));v*=vec3(L,.021,.13);v.y+=(u-.5)*3.5;
float a=-(u*3.6)+s*4.2+m*.7*sin(u*3.14159),C=cos(a),S=sin(a);v.xz=mat2(C,S,-S,C)*v.xz;nn.xz=mat2(C,S,-S,C)*nn.xz;
float t=.3,ct=cos(t),st=sin(t);v.yz=mat2(ct,st,-st,ct)*v.yz;nn.yz=mat2(ct,st,-st,ct)*nn.yz;float z=5.6-v.z,f=2.75;
vec3 l=normalize(vec3(.5,.7,.6)),l2=normalize(vec3(-.9,.05,.35));float d=max(dot(nn,l),0.),d2=max(dot(nn,l2),0.),fr=pow(1.-abs(nn.z),2.);
vec3 b=gl_InstanceID%8==5?vec3(1.,.72,.85):vec3(.9,.92,.96);c=b*(.1+.8*d)+vec3(1.,.45,.76)*d2*.8+vec3(.42,.36,1.)*(.42+.3*fr)*(1.-d)+pow(max(dot(nn,normalize(l+vec3(0,0,1))),0.),40.)*.6;
float e_=min(1.,R.x*1.35/R.y);gl_Position=vec4(v.x*f*e_*R.y/R.x,v.y*f*mix(1.,e_,.55),(z-5.6)*.2*z,z);}`,'in vec3 c;out vec4 o;void main(){o=vec4(c,1);}');this.va=this.g.createVertexArray()}
  dessine(dt){const g=this.g,{A}=this;this.vu+=(this.pos-this.vu)*(DOUX?1:Math.min(1,dt*6));this.mm+=(this.m-this.mm)*Math.min(1,dt*3);g.viewport(0,0,this.cv.width,this.cv.height);g.clearColor(0,0,0,0);g.enable(g.DEPTH_TEST);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.useProgram(A.p);g.bindVertexArray(this.va);g.uniform2f(A.u.R,this.w,this.h);g.uniform1f(A.u.s,this.vu);g.uniform1f(A.u.m,this.mm);g.drawArraysInstanced(g.TRIANGLES,0,36,64)}
}
