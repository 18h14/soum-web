/* Le moteur du site. Les projets sont dans projets.js, le verre et la 3D dans verre.js. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=DOUX,fine=matchMedia('(hover:hover) and (pointer:fine)').matches,root=document.documentElement,home=$('#home'),fiche=$('#fiche');root.classList.toggle('h',fine);
/* petit écran tenu à la verticale ; image verticale si le projet en a une */
const mob=()=>innerWidth<860&&innerHeight>520,vert=matchMedia('(max-aspect-ratio:4/5)'),imgDe=p=>vert.matches&&p.imageMobile||p.image,pic=(p,a='')=>`<picture>${p.imageMobile?`<source media="(max-aspect-ratio:4/5)" srcset="${p.imageMobile}">`:''}<img src="${p.image}" ${a}></picture>`;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),pad=n=>String(n).padStart(2,'0'),fmt=m=>{m=(Math.round(m)%1440+1440)%1440;return pad(Math.floor(m/60))+'h'+pad(m%60)};
const NE='<svg class="ic ne" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18L18 6M8 6h10v10"/></svg>',DR='<svg class="ic dr" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>',NT='<span class="sr">, nouvel onglet</span>';
const typ=s=>s.replace(/([A-Za-zÀ-ÿ])'([A-Za-zÀ-ÿ])/g,'$1’$2');
const nb=v=>typeof v==='string'?(/^(https?:|#|img)/.test(v)?v:typ(v).replace(/ ([?!:;])/g,'\u00a0$1')):Array.isArray(v)?v.map(nb):v;[...PROJETS,...SERVICES,...ETAPES].forEach(p=>{for(const k in p)p[k]=nb(p[k])});
const clair=h=>{const c=rgb(h);return c[0]*.3+c[1]*.59+c[2]*.11>.5},encre=h=>clair(h)?'#0b0820':'#ffffff';
/* sur une couleur vive : l'encre ou le blanc, selon ce qui se lit vraiment le mieux */
const lisible=h=>{const c=rgb(h).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]>.18?'#0b0820':'#ffffff'};
let lenis=null;try{history.scrollRestoration='manual'}catch{}
const SEC=[['accueil','Accueil',1094],['a-propos','Moi',1180],['da','Ma patte',1290],['projets','Projets',1380],['competences','Savoir-faire',1830],['boutique','Boutique',2160],['avis','Avis',2340],['coin','Histoires',2430],['contact','Contact',2534]];

/* ---------- petits outils ---------- */
let tt;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2300)};
const copie=async(v,ok)=>{try{await navigator.clipboard.writeText(v);toast(ok)}catch{toast('Copie impossible ici. À noter\u00a0: '+v.slice(0,60))}};
/* découpe en lettres ; le texte entier reste lisible par les lecteurs d'écran */
function lettres(e,txt=e.dataset.tx||e.textContent){e.dataset.tx=txt;e.innerHTML=`<span class="sr">${txt}</span>`+txt.split(' ').map(w=>`<span class="m" aria-hidden="true">${[...w].map(c=>`<span class="c">${c}</span>`).join('')}</span>`).join(' ');return $$('.c',e)}
const ouvre=(L,d=0,s=28)=>calm||L.forEach((c,i)=>c.animate([{transform:'perspective(700px) rotateY(-92deg) translateY(18%)',opacity:0},{opacity:1,offset:.25},{transform:'none',opacity:1}],{duration:950,delay:d+i*s,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}));
function change(e,txt,s=16){if(e.dataset.x===txt)return;e.dataset.x=txt;ouvre(lettres(e,txt),0,s)}
/* règle la taille d'un nom pour qu'il tienne toujours dans la largeur */
const RX=document.createElement('canvas').getContext('2d'),taille_=(n,h,l=92)=>{RX.font='900 100px "Sofia Sans Extra Condensed","Arial Narrow",sans-serif';return`min(${h}vh,${(l/(RX.measureText(n.toUpperCase()).width/100)).toFixed(2)}vw)`},cale=(e,n,h,l)=>e.style.fontSize=taille_(n,h,l),large=()=>mob()?92:Math.max(34,(innerWidth*.9-(innerHeight<520?330:400))/innerWidth*100);
/* vague de graisse : les lettres proches du curseur s'épaississent */
function onde(e){if(calm||!fine||e._o)return;e._o=1;const w0=+getComputedStyle(e).fontWeight,to=w0>600?200:1000,L=$$('.c',e).length?$$('.c',e):lettres(e);L.forEach(c=>c.style.transition='font-weight .35s cubic-bezier(.16,1,.3,1)');let q=0,x=0;
  e.addEventListener('pointermove',v=>{x=v.clientX;if(!q)q=requestAnimationFrame(()=>{q=0;const R=L.map(c=>{const r=c.getBoundingClientRect();return r.left+r.width/2}),W=e.getBoundingClientRect().height*.55;L.forEach((c,i)=>{const g=Math.exp(-(((x-R[i])/W)**2));c.style.fontWeight=Math.round(w0+(to-w0)*g)})})});e.addEventListener('pointerleave',()=>L.forEach(c=>c.style.fontWeight=w0))}
/* sélecteur en verre : la pastille glisse et s'étire */
function pastille(box,g,b,saut){if(!b)return;const l=b.offsetLeft,w=b.offsetWidth,o=+g.dataset.l||l,ow=+g.dataset.w||w;g.dataset.l=l;g.dataset.w=w;if(calm||saut||!g.dataset.p){g.dataset.p=1;g.style.left=l+'px';g.style.width=w+'px';return}
  const a=Math.min(l,o),z=Math.max(l+w,o+ow);g.style.left=l+'px';g.style.width=w+'px';g.animate([{left:o+'px',width:ow+'px'},{left:a+'px',width:z-a+'px',offset:.38,transform:'scaleY(.88)'},{left:l+'px',width:w+'px',transform:'none'}],{duration:620,easing:'cubic-bezier(.3,.9,.3,1)'})}
function segment(box,noms,cb){box.innerHTML='<i class="g"></i>'+noms.map((n,i)=>`<button aria-pressed="${!i}">${n}</button>`).join('');const B=$$('button',box),g=$('.g',box),sel=(i,s)=>{B.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));pastille(box,g,B[i],s);cb(i)};B.forEach((b,i)=>b.onclick=()=>sel(i));new ResizeObserver(()=>pastille(box,g,B.find(b=>b.getAttribute('aria-pressed')==='true'),1)).observe(box);cb(0)}
$$('.lz').forEach(l=>l.innerHTML='<i></i>'.repeat(innerWidth<700?8:14));
$('#an').textContent=new Date().getFullYear();const ici=()=>{const d=new Date,m=d.getHours()*60+d.getMinutes();$('#ici').textContent=m===1094?'Chez toi, il est 18h14. Parfait.':`Chez toi, il est ${fmt(m)}.`};ici();setInterval(ici,20000);

/* ---------- contacts et fenêtre ---------- */
const res=SITE.reseaux.filter(r=>r.lien||r.copie).map(r=>r.lien?`<a href="${r.lien}" target="_blank" rel="noopener">${r.nom}${NE}${NT}</a>`:`<button type="button" data-pseudo="${r.copie}" data-rs="${r.nom}">${r.nom}<small>${r.copie}</small><span class="sr">, copier ce pseudo</span></button>`);document.addEventListener('click',e=>{const b=e.target.closest('[data-pseudo]');if(b)copie(b.dataset.pseudo,`Pseudo ${b.dataset.rs} copié`)});if(SITE.mail)res.unshift(`<a href="mailto:${SITE.mail}">Mail</a>`);$$('[data-res]').forEach(e=>{e.classList.add('res');e.innerHTML=e.dataset.res==='li'?res.map(l=>`<li>${l}</li>`).join(''):res.join('')});
const dlg=$('#msg');$('#quoi').innerHTML=['Un site','Une appli','Un serveur de jeu','Une identité'].map((t,i)=>`<label><input type="radio" name="q" id="q${i}" value="${t}"${i?'':' checked'}><span>${t}</span></label>`).join('');
$('#envoi').hidden=!SITE.mail;$('#envoi').innerHTML='Ouvrir mon mail'+DR;$('#mi').innerHTML=SITE.mail?`Ton message part vers <button type="button" class="mel" id="adr">${SITE.mail}</button>.`:'Copie le message et envoie-le-moi. Mon pseudo\u00a0: 18h14.';if(SITE.mail){$('#adr').onclick=()=>copie(SITE.mail,'Adresse copiée');$('#mel').innerHTML=`<a class="mel" href="mailto:${SITE.mail}">${SITE.mail}</a>`}else $('#mel').remove();
const modale=(d,h)=>{const o=$('dialog[open]');if(o===d)return;o?.close();lenis?.stop();if(!lenis)root.style.overflow='hidden';d.showModal();if(h){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}Verre(d);document.body.append($('#toast'));d.append($('#cur'),$('#toast'))};
$$('dialog').forEach(d=>{d.addEventListener('close',()=>{if($('dialog[open]'))return;lenis?.start();root.style.overflow='';document.body.append($('#cur'),$('#toast'))});d.addEventListener('click',e=>{if(e.target.closest('[data-ferme]')){e.preventDefault();return d.close()}if(e.target.closest('a[href^="#"]'))return d.close();if(e.target===d&&e.clientY){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
$('#ecrire').onclick=()=>modale(dlg,$('#mh'));
const messager=()=>{const q=$('input[name=q]:checked').value,a=$('#amb').value.trim();return[q,`Salut Soum, je veux créer\u00a0: ${q.toLowerCase()}.${a?`\nL’ambiance que j’ai en tête\u00a0: ${a}`:''}`]};
/* le lien garde son adresse à jour, comme ça l'appli Mail d'iOS ou Gmail sur Android s'ouvre d'un seul geste */
const lienMail=()=>{const[q,m]=messager();$('#envoi').href=`mailto:${SITE.mail}?subject=${encodeURIComponent('Projet : '+q)}&body=${encodeURIComponent(m)}`};if(SITE.mail){lienMail();dlg.addEventListener('input',lienMail)}$('#copiem').onclick=()=>copie(messager()[1],'Message copié');

/* ---------- moi : trois phrases ---------- */
const GO=[['J’aime','Paris la nuit, le relief, les gros titres, les objets qui réagissent.'],['J’évite','Le déjà-vu, les pages surchargées, les effets qui ne servent à rien.'],['Je veux','Qu’on reconnaisse un projet au premier regard, et qu’on y revienne.']];
segment($('#gs'),GO.map(g=>g[0]),i=>change($('#gt'),GO[i][1],7));

/* ---------- ma patte : les lames de couleur ---------- */
const AMB=[['18h14','La palette de ce site. Un bleu électrique qui mène, un glacier pour respirer, un rose qui réchauffe.',[['#2417ff',3.4],['#0b0820',1.3],['#6a5cff',1.4],['#ffb8d9',2.2],['#e6ebf1',1.3],['#e4ff4f',.4],['#ffffff',.6]],'#ffb8d9','#ffffff'],
['Braise','Noir et un seul rouge. Tendu, direct, fait pour des chiffres qu’on lit vite. C’est Pyrix.',[['#0b0405',3],['#e4001b',2.6],['#8f0a12',1.2],['#1f080c',1],['#d9d2cf',.4],['#ff4a55',.5],['#0b0405',1]],'#0b0405','#ffffff'],
['Douceur','Os, noir chaud et une pointe de corail. Accueillant sans être sage. C’est Soloo.',[['#f1e4dc',2.6],['#0c0b0a',2],['#d9cfc8',1.6],['#ff6b4a',.6],['#ffc857',.35],['#2a211d',1.2],['#ffffff',.8]],'#f1e4dc','#ff6b4a'],
['Sous-sol','Bordeaux, violet et des éclats de boule à facettes. Ce sont Les Planches.',[['#7a0d30',2.4],['#1a0310',1.6],['#8a3bff',1.3],['#ff9fc6',.5],['#4a0720',1.6],['#ff2a62',.7],['#c79bff',.4]],'#2b0518','#ffd3e4']];
const lam=$('#lames');lam.innerHTML=AMB[0][2].map((_,k)=>`<button style="--k:${k}" data-cur="Copier"><span></span></button>`).join('');
segment($('#ds'),AMB.map(a=>a[0]),i=>{const a=AMB[i];$$('button',lam).forEach((b,k)=>{const[c,f]=a[2][k];b.style.setProperty('--f',f);b.style.background=c;b.dataset.hex=c;b.setAttribute('aria-label','Copier '+c);const s=$('span',b);s.textContent=c;s.style.color=encre(c)});$('#da').style.setProperty('--bg',a[3]);$('#mt').style.setProperty('--mt',a[4]);cale($('#mt'),a[0],56);change($('#mt'),a[0],40);$('#dt').textContent=a[1]});
lam.onclick=e=>{const b=e.target.closest('button');if(b)copie(b.dataset.hex,b.dataset.hex+' copié')};

/* ---------- savoir-faire ---------- */
const S=[['Direction artistique','Trouver l’ambiance d’un projet et la tenir partout\u00a0: couleurs, lumière, typo, images.','Canva, ChatGPT, planches de références',['pyrix','soloo','planches'],'rivoli'],['Web design','Dessiner des sites vitrines qui marquent, sur grand écran comme sur téléphone.','HTML, CSS, Claude, GitHub',['pyrix','soloo'],'pyrix'],['Univers de jeu','Donner un lieu, un nom et une âme à un serveur ou à un jeu.','FiveM, Roblox Studio, Discord',['odeon','rivoli','planches'],'planches'],['Interfaces','Ranger beaucoup d’informations sans jamais noyer la personne.','Prototypes interactifs, cahiers des charges',['kaizen','smart'],'smart'],['Création avec l’IA','Formuler une idée assez clairement pour la voir exister, puis corriger jusqu’au bon résultat.','Claude, Claude Code, ChatGPT',['soloo','kaizen','planches'],'kaizen']];
const par=id=>PROJETS.find(p=>p.id===id);
$('#sk').innerHTML=S.map((s,i)=>`<div class="sk${i?'':' on'}"><img src="${par(s[4])?.image2||PROJETS[i%PROJETS.length].image}" alt="" loading="lazy"><button aria-expanded="${!i}" aria-controls="sk${i}" data-cur="Ouvrir"><span class="T">${s[0]}</span></button><div class="ct v nuit" id="sk${i}" data-flou="7"><h3 class="T">${s[0]}</h3><p>${s[1]}</p><p>Mes outils\u00a0: ${s[2]}.</p><div class="rg">${s[3].map(par).filter(Boolean).map(p=>`<a href="#projet-${p.id}">${p.nom}</a>`).join('')}</div></div></div>`).join('');
$$('.sk').forEach(k=>$('button',k).onclick=()=>$$('.sk').forEach(o=>{const m=o===k;o.classList.toggle('on',m);$('button',o).setAttribute('aria-expanded',m)}));

/* ---------- projets : vitrine et index ---------- */
let vit=null,mur=null,mur2=null,spi=null,ici_=-1;

function montre(i){if(i===ici_)return;ici_=i;const p=PROJETS[i];cale($('#vt'),p.nom,mob()?30:42,large());change($('#vt'),p.nom,30);$('#vk').textContent=p.categorie;$('#ve').textContent=p.etat;$('#vp').textContent=p.phrase;$('#vo').href='#projet-'+p.id;$$('#pas button').forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
$('#pas').innerHTML=PROJETS.map(p=>`<button aria-label="${p.nom}"></button>`).join('');$('#vit').style.height=`calc(var(--ecran) + ${(PROJETS.length-1)*(TACT?72:85)}vh)`;const pasV=()=>{const v=$('#vit');return(v.offsetHeight-$('.fix',v).offsetHeight)/(PROJETS.length-1)},allerA=i=>glisse($('#vit').getBoundingClientRect().top+scrollY+clamp(i,0,PROJETS.length-1)*pasV());
$$('#pas button').forEach((b,i)=>b.onclick=()=>allerA(i));
montre(0);
/* au doigt : glisser à gauche ou à droite change de projet */
{let sx=0,sy=0;const z=$('#vit .fix');z.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});z.addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.6)allerA(ici_+(dx<0?1:-1))},{passive:true})}
let cat='Tout';const cats=['Tout',...new Set(PROJETS.map(p=>p.categorie))],dd=$('#dd');
$('#pan').innerHTML=cats.map(c=>`<button aria-pressed="${c==='Tout'}" data-c="${c}"><span>${c}</span><span>${c==='Tout'?PROJETS.length:PROJETS.filter(p=>p.categorie===c).length}</span></button>`).join('');
const plie=o=>{dd.classList.toggle('on',o);$('button',dd).setAttribute('aria-expanded',o)};
function liste(){const L=PROJETS.filter(p=>cat==='Tout'||p.categorie===cat);$('#liste').innerHTML=L.map(p=>`<li><a href="#projet-${p.id}" data-id="${p.id}" data-cur="rien"><b>${p.nom}</b><span>${p.type}</span><span>${p.etat}</span>${DR}</a></li>`).join('');if(!calm)$$('#liste li').forEach((l,i)=>l.animate([{transform:'perspective(900px) rotateX(-70deg)',opacity:0},{transform:'none',opacity:1}],{duration:800,delay:i*60,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))}
$('button',dd).onclick=e=>{e.stopPropagation();plie(!dd.classList.contains('on'))};$('#pan').onclick=e=>{const b=e.target.closest('button');if(!b)return;cat=b.dataset.c;$$('#pan button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('button span',dd).textContent=cat;plie(false);$('button',dd).focus({preventScroll:true});liste();window.ScrollTrigger?.refresh()};
document.addEventListener('click',e=>{if(!dd.contains(e.target))plie(false)});dd.addEventListener('keydown',e=>{if(e.key==='Escape'){plie(false);$('button',dd).focus()}});liste();
/* aperçu qui suit la souris */
const ap=$('#apercu');ap.innerHTML=PROJETS.map(p=>`<img data-id="${p.id}" alt="">`).join('');let ax=0,ay=0,vx=0,vy=0,aq=0;
if(fine&&!calm){const boucle=()=>{aq=0;const dx=ax-vx,dy=ay-vy;vx+=dx*.13;vy+=dy*.13;ap.style.transform=`translate(${vx-200}px,${vy-145}px) rotate(${clamp(dx*.06,-9,9)}deg)`;if(ap.classList.contains('on')||Math.abs(dx)>.5)aq=requestAnimationFrame(boucle)};
  $('#liste').addEventListener('pointermove',e=>{ax=e.clientX+(e.clientX>innerWidth*.62?-250:250);ay=e.clientY;const a=e.target.closest('a');if(a){if(!ap.classList.contains('on')){vx=ax;vy=ay;ap.classList.add('on')}$$('img',ap).forEach(i=>{const o=i.dataset.id===a.dataset.id;if(o&&!i.src)i.src=par(a.dataset.id).image;i.classList.toggle('on',o)})}if(!aq)aq=requestAnimationFrame(boucle)});$('#liste').addEventListener('pointerleave',()=>ap.classList.remove('on'))}

/* ---------- murs et spirale ---------- */
const echec=e=>{console.warn(e);root.classList.add('sansgl')};
/* chaque scène 3D ne démarre que lorsqu'on s'en approche */
const bientot=(el,f)=>new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();if(!root.classList.contains('sansgl'))try{f();tic()}catch(x){echec(x)}}},{rootMargin:'110% 0px'}).observe(el);
try{mur=new Mur($('#mur'),{carte:$('#carteA'),mots:[[['SOUM'],['SO','UM']],[['18H14'],['18H','14']],[['SALUT'],['SA','LUT']]],haut:.125,bas:.755,fond:rgb('#e6ebf1'),repos:rgb('#b4c0d4'),mot:rgb('#2417ff'),chaud:rgb('#ff8fc4'),second:rgb('#7a5cff'),creux:rgb('#0d0670'),ombre:rgb('#7c8bb0'),force:.34});$('#indic').onclick=()=>{mur.onde(mur.w*.5,mur.h*.45);setTimeout(()=>mur.mot((mur.i+1)%3),180)}}catch(e){echec(e)}
bientot($('#spi'),()=>spi=new Spirale($('#spi')));
bientot($('#vit'),()=>{vit=new Vitrine($('#cv'),PROJETS.map(imgDe));vit.apres=i=>montre(i);vert.addEventListener('change',()=>vit.images(PROJETS.map(imgDe)))});
bientot($('#mur2'),()=>{mur2=new Mur($('#mur2'),{carte:$('#carteC'),mots:[[['SALUT'],['SA','LUT']],[['À TOI'],['À','TOI']],[['18H14'],['18H','14']]],haut:.12,bas:.66,fond:rgb('#2417ff'),repos:rgb('#4a40ff'),mot:rgb('#ffb8d9'),chaud:rgb('#f4f7ff'),second:rgb('#ffffff'),creux:rgb('#8f3df5'),ombre:rgb('#0d0690'),force:.4});new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){mur2.mot(0);o.disconnect()}},{threshold:.35}).observe($('#mur2'))});

/* ---------- menu ---------- */
const menu=$('#menu'),bur=$('#burger'),bar=$('#bar');$('.lm',menu).innerHTML=Array.from({length:8},(_,k)=>`<i style="--k:${k}"></i>`).join('');
$('#liens').innerHTML=SEC.map((s,i)=>`<li><a href="#${s[0]}" style="--k:${i}" data-cur="lien"><span>${fmt(s[2])}</span><b>${s[1]}</b></a></li>`).join('');$('#fl').innerHTML=SEC.slice(1).map(s=>`<li><a href="#${s[0]}">${s[1]}</a></li>`).join('');
const MI={'a-propos':'smart',da:'rivoli',projets:'pyrix',competences:'kaizen',boutique:'rivoli',avis:'soloo',coin:'west-studio',contact:'planches',accueil:'odeon'},vue=$('.vue',menu);vue.insertAdjacentHTML('afterbegin',SEC.map(s=>`<img data-s="${s[0]}" alt="">`).join(''));
const aig=(svg,m)=>{$('.h',svg).style.setProperty('--r',m/2+'deg');$('.n',svg).style.setProperty('--r',m*6%360+'deg')};
const mire=i=>{const s=SEC[i];$$('img',vue).forEach(m=>m.classList.toggle('on',m.dataset.s===s[0]));aig($('.mk',vue),s[2])};$$('#liens a').forEach((a,i)=>a.onpointerenter=a.onfocus=()=>mire(i));
function bascule(o){if(o)$$('img',vue).forEach(m=>{if(!m.src)m.src=(par(MI[m.dataset.s])||PROJETS[0]).image2});menu.classList.toggle('on',o);bur.setAttribute('aria-expanded',o);$('span',bur).textContent=o?'Fermer':'Menu';bar.classList.toggle('ouvert',o);for(const e of[home,fiche,$('footer'),$('#haut'),$('#onglets'),$('.duo')])e.inert=o;o?lenis?.stop():lenis?.start();root.style.overflow=o&&!lenis?'hidden':'';ton();if(o){mire(Math.max(0,SEC.findIndex(s=>s[0]===cur)));setTimeout(()=>$('#liens a').focus({preventScroll:true}),80)}}
bur.onclick=()=>bascule(!menu.classList.contains('on'));
addEventListener('keydown',e=>{if(!menu.classList.contains('on'))return;if(e.key==='Escape'){bascule(false);bur.focus()}if(e.key==='Tab'){const f=[$('#heure'),bur,...$$('a',menu)],i=f.indexOf(document.activeElement);if(e.shiftKey&&i===0){e.preventDefault();f.at(-1).focus()}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus()}}});

/* ---------- défilement ---------- */
const saute=y=>lenis?lenis.scrollTo(y,{immediate:true,force:true}):scrollTo({top:y,behavior:'instant'});
const glisse=t=>{const y=typeof t==='number'?t:t.getBoundingClientRect().top+scrollY;lenis?lenis.scrollTo(y,{duration:1.5,force:true}):scrollTo({top:y,behavior:calm?'auto':'smooth'})};
$$('[data-haut]').forEach(b=>b.onclick=()=>{glisse(0);if(!home.hidden&&location.hash)history.replaceState(null,'',location.pathname+location.search)});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.defaultPrevented)return;const id=a.hash.slice(1),t=SEC.some(s=>s[0]===id)&&document.getElementById(id);origine=a;if(menu.classList.contains('on'))bascule(false);ap.classList.remove('on');
  if(t&&!home.hidden){e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);glisse(id==='accueil'?0:t);t.tabIndex=-1;t.style.outline='none';t.focus({preventScroll:true})}else if(a.hash===location.hash)e.preventDefault()});

/* ---------- études de cas et pages ---------- */
let origine=null,garde=0,trig=[],homeT=[];
const PAGES={...PAGES_INFO,
perdu:{t:'Page introuvable',c:'#2417ff',i:'#ffffff',fait(r){const z=r.querySelector('.mc');if(z)K.vie.pose(z)},h:`<div class="nf"><h1 class="T" style="color:var(--drag)">04h04</h1><p style="font-size:1.4rem;max-width:24ch">L'heure des pages perdues. Cette page n'existe pas, ou plus. Mao la cherche encore.</p><div class="mc" data-etat="pense" data-cur="cache" aria-hidden="true"></div><div class="rg"><a class="b v" href="#accueil">Revenir à 18h14</a><a class="b v" href="#projets">Voir les projets</a></div></div>`}};
/* l'écran d'une appli, découpé en cartes. Une seule image, chaque carte n'en montre que son morceau. */
const morceau=(z,[x,y,w,h],k,plus='')=>{const[W,H]=z.taille,p=(a,b)=>b>0?(a/b*100).toFixed(3)+'%':'0%',r=29;return`<i style="--k:${k};background-image:url(${z.image});background-size:${(W/w*100).toFixed(3)}% auto;background-position:${p(x,W-w)} ${p(y,H-h)};border-radius:${(r/w*100).toFixed(2)}%/${(r/h*100).toFixed(2)}%;${plus}"></i>`};
const casse=z=>{const[W,H]=z.taille,c=v=>(v*100).toFixed(3)+'%';return`<section class="pzs" style="--l1:${z.lueurs[0]};--l2:${z.lueurs[1]};--l3:${z.lueurs[2]}"><figure role="group"><div class="pz grand" role="img" aria-label="${z.dit}" style="--r:${W/H};aspect-ratio:${W}/${H}">${z.cartes.map((q,k)=>morceau(z,q,k,`left:${c(q[0]/W)};top:${c(q[1]/H)};width:${c(q[2]/W)};height:${c(q[3]/H)}`)).join('')}</div><div class="pz petit" role="img" aria-label="${z.dit}">${z.petites.map((q,k)=>morceau(z,q,k,`aspect-ratio:${q[2]}/${q[3]};${q[2]>300?'grid-column:span 2':''}`)).join('')}</div><figcaption>${z.texte}</figcaption></figure></section>`};
function etude(p){const x=PROJETS[(PROJETS.indexOf(p)+1)%PROJETS.length];return`<div class="ouv">${pic(p,`alt="Image 3D du projet ${p.nom}"`)}<h1 class="T" data-nom="${p.nom}" data-h="54" style="font-size:${taille_(p.nom,54)}">${p.nom}</h1><div class="inf v nuit" data-flou="6"><dl><dt>Projet</dt><dd>${p.type}</dd></dl>${p.role?`<dl><dt>Mon rôle</dt><dd>${p.role}</dd></dl>`:''}<dl><dt>État</dt><dd>${p.etat}</dd></dl>${p.lien?`<a class="b v plein" data-mag href="${p.lien}" target="_blank" rel="noopener">${p.lienTexte||'Voir le site'}${NE}${NT}</a>`:''}</div></div>
${p.annonce?`<section class="ann" style="--f:${p.palette[0]};--t:${lisible(p.palette[0])}" aria-label="Où en est le projet"><p class="svq"><i></i>${p.etat}</p><p class="ant">${p.annonce}</p></section>`:''}<section class="e1"><p class="T" data-t>${p.phrase}</p><div><h2>Le contexte</h2><p>${p.contexte}</p></div></section>
${p.puzzle?casse(p.puzzle):''}<section class="e2"><figure><img src="${p.image2||p.image}" alt="Détail du projet ${p.nom}" loading="lazy"></figure><div class="v nuit" data-flou="6"><h2>Les objectifs</h2><ul>${p.objectifs.map(o=>`<li>${o}</li>`).join('')}</ul></div></section>
<section class="e3"><h2>Le processus</h2><ol>${p.etapes.map(s=>`<li><h3 class="T" data-onde>${s[0]}</h3><p>${s[1]}</p></li>`).join('')}</ol></section>
${p.captures?`<section class="cps">${p.captures.map(c=>`<figure><picture><source media="(max-width:700px)" srcset="${c[1]}"><img src="${c[0]}" alt="Capture de ${p.nom}" loading="lazy"></picture><figcaption>${c[2]}</figcaption></figure>`).join('')}</section>`:''}${p.ecran?`<section class="e4"><figure><img src="${p.ecran}" alt="Écran du projet ${p.nom}" loading="lazy"><figcaption>${p.legende||''}</figcaption></figure></section>`:''}
<div class="e5">${p.palette.map(c=>`<button data-hex="${c}" data-cur="Copier" style="background:${c}" aria-label="Copier ${c}"><span style="color:${encre(c)}">${c}</span></button>`).join('')}</div>
<section class="e6"><div><h2>Le résultat</h2><p class="gr">${p.resultat}</p>${p.brouillon?'<p style="margin-top:18px">Texte de départ, à compléter.</p>':''}</div><div><h2>Les outils</h2><ul>${p.outils.map(o=>`<li>${o}</li>`).join('')}</ul></div></section>
<a class="nx" href="#projet-${x.id}" data-cur="Suivant">${pic(x,`alt="" loading="lazy"`)}<p>Projet suivant</p><span class="T" data-nom="${x.nom}" data-h="50" style="font-size:${taille_(x.nom,50)}">${x.nom}</span></a>`}
fiche.addEventListener('click',e=>{const b=e.target.closest('[data-hex]');if(b)copie(b.dataset.hex,b.dataset.hex+' copié')});
/* au doigt, le verre du projet suivant s'éclaircit quand il arrive à l'écran */
const net=new IntersectionObserver(e=>e.forEach(x=>x.target.classList.toggle('vu',x.isIntersecting)),{threshold:.55});
/* espace insécable devant ? ! : ; dans le texte, sans toucher aux balises */
const nbh=h=>h.replace(/>[^<]+/g,t=>t.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0'));
const page=()=>{const h=decodeURIComponent(location.hash.slice(1));if(!h||SEC.some(s=>s[0]===h)||/^comment-/.test(h))return null;const p=PROJETS.find(q=>'projet-'+q.id===h);if(p)return{p,c:p.fond,i:p.texte,t:p.nom};const g=PAGES[Object.keys(PAGES).includes(h)?h:/^suivi-/.test(h)?'suivi':/^histoire-/.test(h)?'histoire':'perdu'];return{...g,h:nbh(typ(g.h)),g}};
function pose(){const v=page();trig.forEach(t=>t.kill());trig=[];fiche._h=0;const cu=$('#cur');cu.dataset.s='';
  if(v){if(!home.hidden)garde=scrollY;fiche.style.cssText=`--c:${v.c};--i:${v.i}`;fiche.classList.toggle('clair',clair(v.c));fiche.innerHTML=v.g?v.h:etude(v.p);homeT.forEach(t=>t.disable(false));home.hidden=true;fiche.hidden=false;lenis?.resize();saute(0);fiche.focus({preventScroll:true});document.title=v.t+', portfolio de Soum';entre()
    /* un projet peut avoir sa scène animée : scene: "west" dans projets.js, le code est dans west.js */
    if(v.p?.scene){const p=v.p,f=()=>{if(!fiche.hidden&&page()?.p===p)window.scenes?.[p.scene]?.(fiche)};document.readyState==='loading'?addEventListener('DOMContentLoaded',f,{once:true}):f()}}
  else{const was=home.hidden;fiche.hidden=true;fiche.innerHTML='';home.hidden=false;document.title='Soum, portfolio 18h14';if(was){lenis?.resize();homeT.forEach(t=>t.enable(false,false));window.ScrollTrigger?.refresh();const h=location.hash.slice(1),t=h&&document.getElementById(h);saute(h==='projets'&&garde?garde:t&&h!=='accueil'?t.getBoundingClientRect().top+scrollY:h?0:garde);Toile.all.forEach(t=>t.boucle())}}
  if(v?.g?.fait){const f=()=>{if(!fiche.hidden&&page()?.g===v.g){v.g.fait(fiche);Verre(fiche);aimants();tic()}};/* ouverte directement, la page attend que tous les scripts soient là */document.readyState==='loading'?addEventListener('DOMContentLoaded',f,{once:true}):f()}Verre();Purge();aimants();tic()}
function entre(){$$('[data-onde]',fiche).forEach(onde);if(TACT)$$('.nx',fiche).forEach(n=>net.observe(n));const h=$('h1',fiche),nf=$('.inf',fiche),ca=()=>{if(nf?.isConnected)h.style.bottom=nf.parentNode.offsetHeight-nf.offsetTop+18+'px'};if(nf){ca();setTimeout(ca,400)}if(h)ouvre(lettres(h),120,34);if(calm||!window.ScrollTrigger)return;const g=gsap,T=(a)=>trig.push(a.scrollTrigger?a:a);
  $$('[data-t]',fiche).forEach(e=>T(titre(e)));const o=$('.ouv img',fiche);if(o)T(g.fromTo(o,{scale:1.02,yPercent:0},{scale:1.16,yPercent:10,ease:'none',scrollTrigger:{trigger:'.ouv',start:'top top',end:'bottom top',scrub:true}}));
  const d=$('.e2 figure',fiche);if(d){T(g.fromTo(d,{clipPath:'inset(0 0 0 100% round 44px)'},{clipPath:'inset(0 0 0 0% round 44px 0 0 44px)',duration:1.4,ease:'power4.inOut',scrollTrigger:{trigger:d,start:'top 78%'}}));T(g.fromTo(d.firstChild,{yPercent:-13},{yPercent:0,ease:'none',scrollTrigger:{trigger:d,start:'top bottom',end:'bottom top',scrub:true}}));T(g.fromTo('.e2 .v',{y:140},{y:-60,ease:'none',scrollTrigger:{trigger:d,start:'top bottom',end:'bottom top',scrub:.5}}))}
  $$('.e3 li',fiche).forEach(l=>T(g.from(l,{rotationX:-60,opacity:0,transformPerspective:900,transformOrigin:'50% 0',duration:1,ease:'power3.out',scrollTrigger:{trigger:l,start:'top 90%'}})));
  /* les cartes : éparpillées en tournesol sur tout l'écran, puis chacune retrouve sa place */
  $$('.pz',fiche).forEach(z=>{if(!z.clientWidth)return;const C=$$('i',z),sec=z.closest('.pzs'),fixe=getComputedStyle($('figure',sec)).position==='sticky',R=z.getBoundingClientRect(),W=innerWidth,H=innerHeight,n=C.length;
    const pos=C.map((c,i)=>{const r=c.getBoundingClientRect(),x=r.left+r.width/2-R.left-R.width/2,y=r.top+r.height/2-R.top-R.height/2,s=i%2?1:-1;
      if(!fixe)return{x:s*W*(.12+.05*(i%3)),y:70+(i%3)*44,z:(i%3-1)*120,rotationX:-12+i%3*8,rotationY:s*(16+i%3*6),rotationZ:s*(5+i%3*3)};
      const large=r.width>R.width*.7,a=i*2.39996+2.2,k=Math.sqrt((i+.4)/n);return{x:Math.cos(a)*k*W*.44-x,y:Math.sin(a)*k*H*.44-y,z:large?-760:-160+(i*137)%380,rotationX:Math.sin(a*1.7)*22,rotationY:Math.cos(a*1.3)*(large?20:34),rotationZ:Math.sin(a*2.3)*13}});
    const t=g.timeline({scrollTrigger:fixe?{trigger:sec,start:'top 55%',end:'bottom 140%',scrub:.7}:{trigger:z,start:'top 96%',end:'bottom 88%',scrub:.5}});
    C.forEach((c,i)=>t.fromTo(c,pos[i],{x:0,y:0,z:0,rotationX:0,rotationY:0,rotationZ:0,duration:1,ease:fixe?'power3.inOut':'power2.out'},fixe?.25+i*.07:i*.3));T(t);
    if(fixe)T(g.from($('figcaption',sec),{opacity:0,y:20,ease:'none',scrollTrigger:{trigger:sec,start:'bottom 165%',end:'bottom 140%',scrub:.4}}));
    if(fixe&&fine){const x=g.quickTo(z,'rotationY',{duration:.9,ease:'power3'}),y=g.quickTo(z,'rotationX',{duration:.9,ease:'power3'});sec.addEventListener('pointermove',e=>{x((e.clientX/innerWidth-.5)*9);y((.5-e.clientY/innerHeight)*7)});sec.addEventListener('pointerleave',()=>{x(0);y(0)})}});
  $$('.cps figure',fiche).forEach((f,i)=>T(g.fromTo($('picture',f),{rotationY:i%2?-24:24,rotationX:10,scale:.86,y:70,transformOrigin:i%2?'100% 50%':'0% 50%'},{rotationY:0,rotationX:0,scale:1,y:0,ease:'none',scrollTrigger:{trigger:f,start:'top 96%',end:'top 34%',scrub:.5}})));
  const s=$('.e4 figure',fiche);if(s)T(g.fromTo(s,{rotationX:42,scale:.84,y:60},{rotationX:0,scale:1,y:0,ease:'none',scrollTrigger:{trigger:s,start:'top 98%',end:'top 22%',scrub:.4}}));
  if($('.e5',fiche))T(g.from('.e5 button',{scaleY:0,transformOrigin:'50% 100%',duration:1.1,stagger:.08,ease:'power4.out',scrollTrigger:{trigger:'.e5',start:'top 82%'}}));ScrollTrigger.refresh()}
let tw;const apres=(f,t)=>{clearTimeout(tw);tw=setTimeout(f,t)},ST=$('#stores');
function route(first){const v=page(),o=origine;origine=null;if(!v&&!home.hidden){if(!first){const t=document.getElementById(location.hash.slice(1));glisse(t&&t.id!=='accueil'?t:0)}return}
  if(first||calm)return pose();$('#fly')?.remove();lenis?.stop();
  if(v?.p&&o?.id==='vo'&&vit){ /* depuis la vitrine : l'image reste en place, la page se construit dessus */
    const f=document.createElement('div');f.id='fly';f.innerHTML=`<img src="${imgDe(v.p)}" alt="">`;f.style.opacity=0;document.body.append(f);[$('#vt'),$('#vc'),$('#pas')].forEach(e=>e.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(40px)'}],{duration:420,easing:'ease-in',fill:'forwards'}));
    f.animate([{opacity:0},{opacity:1}],{duration:480,delay:140,fill:'both'});f.firstChild.animate([{transform:'scale(1.07)'},{transform:'scale(1.02)'}],{duration:900,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'});
    apres(()=>{pose();lenis?.start();[$('#vt'),$('#vc'),$('#pas')].forEach(e=>e.getAnimations().forEach(a=>a.cancel()));setTimeout(()=>f.remove(),120)},680);return}
  /* ailleurs : des lames se referment, et portent déjà l'image d'arrivée */
  const n=innerWidth<700?6:11;ST.innerHTML='<i></i>'.repeat(n);ST.style.visibility='visible';const L=[...ST.children],W=ST.clientWidth,H=ST.clientHeight;
  const img=v?.p&&Object.assign(new Image,{src:imgDe(v.p)});const jouer=()=>{const k=img&&img.naturalWidth?Math.max(W/img.naturalWidth,H/img.naturalHeight)*1.02:0;
    L.forEach((l,i)=>{if(k){const w=img.naturalWidth*k,h=img.naturalHeight*k;l.style.backgroundImage=`url("${imgDe(v.p)}")`;l.style.backgroundSize=`${w}px ${h}px`;l.style.backgroundPosition=`${(W-w)/2-i*W/n}px ${(H-h)/2}px`}l.style.backgroundColor=v?v.c:'#2417ff';
      l.animate([{transform:`perspective(1200px) translateY(${i%2?104:-104}%) rotateY(70deg)`},{transform:'none'}],{duration:820,delay:i*34,easing:'cubic-bezier(.76,0,.18,1)',fill:'both'})});
    apres(()=>{pose();lenis?.start();if(k){ST.style.visibility='hidden';return}L.forEach((l,i)=>l.animate([{transform:'none'},{transform:'scaleX(0)'}],{duration:620,delay:i*30,easing:'cubic-bezier(.76,0,.18,1)',fill:'both'}));apres(()=>ST.style.visibility='hidden',620+n*30)},820+n*34)};
  img&&!img.complete?Promise.race([img.decode().catch(()=>{}),new Promise(r=>setTimeout(r,700))]).then(jouer):jouer()}
addEventListener('hashchange',()=>route());

/* ---------- à chaque défilement ---------- */
let cur='',q=0,dy=0;const hz=$('#heure'),ong=$$('#onglets a'),gou=$('#goutte'),an=$('.an circle');
function ton(){if(menu.classList.contains('on')){bar.classList.add('sombre');return}let s=null;if(!home.hidden)for(const e of $$('#home>section'))if(e.getBoundingClientRect().top<=44)s=e;const f=$('footer').getBoundingClientRect().top<=44;let d=f||(s?s.dataset.ton==='sombre':false);
  if(!f&&s?.id==='projets'){const r=$('#vit').getBoundingClientRect();if(r.bottom>44&&PROJETS[ici_])d=true}if(!f&&s?.id==='da')d=$('#ds [aria-pressed=true]')?.textContent!=='Douceur';if(!f&&!fiche.hidden){const sv=$('.sv,.svv',fiche);d=sv&&sv.getBoundingClientRect().bottom>44?!sv.classList.contains('clair'):!fiche.classList.contains('clair')||($('.ouv',fiche)?.getBoundingClientRect().bottom>44)}bar.classList.toggle('sombre',d)}
function tic(){q=0;const y=scrollY,fin=Math.max(1,root.scrollHeight-innerHeight),p=clamp(y/fin);an.style.strokeDashoffset=1-p;ton();
  let c='',m=1380;if(!home.hidden){const T=SEC.map(([id,,m],i)=>{const o=document.getElementById(id).getBoundingClientRect().top+y;return[i===SEC.length-1?Math.min(fin,o):o,m,id]});let k=0;while(k<T.length-1&&y>=T[k+1][0]-2)k++;const a=T[k],b=T[k+1];m=b?a[1]+(b[1]-a[1])*clamp((y-a[0])/(b[0]-a[0]||1)):a[1];c='accueil';for(const t of T)if(y+innerHeight*.4>=t[0])c=t[2];
    if(mur){const r=$('#accueil'),e=clamp(y/(r.offsetHeight-innerHeight));mur.ferme=clamp((e-.12)/.75)}
    if(spi)spi.pos=clamp((y-$('.un').getBoundingClientRect().top-y+innerHeight*.6)/($('.un').offsetHeight+innerHeight*.4),-.2,1.4);
    if(vit){const r=$('#vit').getBoundingClientRect();vit.pos=clamp(-r.top/(r.height-$('#vit .fix').offsetHeight))*(PROJETS.length-1)}
  }else{const v=page();c=v?.p?'projets':'';if(v?.t==='Page introuvable')m=1684;if(fiche._h)m=fiche._h}
  $('span',hz).textContent=fmt(m);aig(hz,m);
  const saut_=c==='da'||c==='projets'&&!home.hidden&&$('#vit').getBoundingClientRect().bottom>innerHeight*.6||c==='boutique'&&!home.hidden&&$('#etal').getBoundingClientRect().bottom>innerHeight*.4;$('#haut').classList.toggle('on',y>innerHeight&&(fine||y<dy||y>fin-80)&&!saut_);if(Math.abs(y-dy)>4)dy=y;
  if(c!==cur){cur=c;const tc=home.hidden?page()?.c:{accueil:'#e6ebf1','a-propos':'#2417ff',da:$('#da').style.getPropertyValue('--bg'),projets:'#0b0820',competences:'#e6ebf1',boutique:$('#boutique').style.getPropertyValue('--bg'),avis:'#e4ff4f',coin:'#0b0820',contact:'#2417ff'}[c];if(tc)$('meta[name=theme-color]').content=tc;const i=ong.findIndex(a=>a.hash==='#'+c);ong.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));gou.style.opacity=i<0?0:1;pastille(null,gou,ong[i]);$$('#liens a').forEach((l,k)=>SEC[k][0]===c?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'))}}
addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(tic)},{passive:true});addEventListener('resize',()=>{tic();if(ici_>=0){const i=ici_;cale($('#vt'),PROJETS[i].nom,mob()?30:42,large())}});
new ResizeObserver(()=>pastille(null,gou,ong.find(a=>a.getAttribute('aria-current')),1)).observe($('#onglets'));

/* ---------- mouvement ---------- */
function aimants(){if(!window.gsap||!fine||calm)return;$$('[data-mag]').forEach(b=>{if(b._m)return;b._m=1;const x=gsap.quickTo(b,'x',{duration:.7,ease:'elastic.out(1,.5)'}),y=gsap.quickTo(b,'y',{duration:.7,ease:'elastic.out(1,.5)'});b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();x((e.clientX-r.left-r.width/2)*.24);y((e.clientY-r.top-r.height/2)*.3)});b.addEventListener('pointerleave',()=>{x(0);y(0)})})}
const titre=e=>{const L=$$('.c',e).length?$$('.c',e):lettres(e);return gsap.from(L,{rotationY:-92,yPercent:16,opacity:0,transformPerspective:800,duration:1.1,ease:'expo.out',stagger:{each:.022},scrollTrigger:{trigger:e,start:'top 86%'}})};
function mouvement(){const g=window.gsap;if(!g||!window.ScrollTrigger)return;g.registerPlugin(ScrollTrigger);
  if(window.Lenis&&fine){lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);g.ticker.add(t=>lenis.raf(t*1000));g.ticker.lagSmoothing(0)}
  $$('#home [data-t]').forEach(titre);
  $$('.lz').forEach(l=>g.fromTo($$('i',l),{'--y':0},{'--y':1,ease:'none',duration:.5,stagger:{each:.05,from:'random'},scrollTrigger:{trigger:l.parentNode,start:'top bottom',end:'top 8%',scrub:.3}}));
  g.fromTo('#carteA',{y:0},{y:()=>-innerHeight*.35,ease:'none',scrollTrigger:{trigger:'#accueil',start:'top top',end:'bottom top',scrub:true}});
  g.fromTo('#l1',{xPercent:-7},{xPercent:4,ease:'none',scrollTrigger:{trigger:'.un',start:'top bottom',end:'bottom top',scrub:.5}});g.fromTo('#l2',{xPercent:9},{xPercent:-2,ease:'none',scrollTrigger:{trigger:'.un',start:'top bottom',end:'bottom top',scrub:.5}});
  $$('.meth li').forEach((l,i)=>g.from(l.children[0],{xPercent:i%2?22:-22,opacity:0,ease:'none',scrollTrigger:{trigger:l,start:'top 100%',end:'top 55%',scrub:.4}}));
  g.from('#lames button',{scaleY:0,transformOrigin:i=>i%2?'50% 0':'50% 100%',ease:'none',stagger:.06,duration:.6,scrollTrigger:{trigger:'#da',start:'top 60%',end:'top 5%',scrub:.4}});
  g.from('.sk',{yPercent:i=>22+i*9,ease:'none',scrollTrigger:{trigger:'#sk',start:'top bottom',end:'top 30%',scrub:.5}});
  g.from('#fb .c',{yPercent:100,ease:'none',stagger:.08,scrollTrigger:{trigger:'#fb',start:'top bottom',end:'bottom bottom',scrub:.4}});
  $$('#sig path').forEach((p,i)=>{p.setAttribute('pathLength',1);p.style.visibility='hidden';g.fromTo(p,{strokeDasharray:1.02,strokeDashoffset:1.02},{strokeDashoffset:0,duration:[.7,2][i],delay:[0,.6][i],ease:'power1.inOut',onStart:()=>p.style.visibility='',scrollTrigger:{trigger:'#sig',start:'top 92%'}})});
  homeT=ScrollTrigger.getAll().filter(t=>t.trigger.id!=='sig'&&t.trigger.id!=='fb');if(home.hidden)homeT.forEach(t=>t.disable(false));aimants();
  if(fine){const cu=$('#cur'),lo=$('#loupe'),mo=$('#mot'),pt=$('b',cu),X=g.quickTo([lo,mo],'x',{duration:.42,ease:'power3'}),Y=g.quickTo([lo,mo],'y',{duration:.42,ease:'power3'});let vu=false;g.set(mo,{xPercent:0});
    addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(!vu){vu=true;root.classList.add('cu');g.set([lo,mo],{x:e.clientX,y:e.clientY})}g.set(pt,{x:e.clientX,y:e.clientY});X(e.clientX);Y(e.clientY);const t=e.target.closest?.('[data-cur]')?.dataset.cur,l=e.target.closest?.('a,button,label,textarea');
      const s=t==='cache'?'rien':t&&t!=='rien'&&t!=='lien'&&!e.target.closest('.v:not(.pan)')?'mot':l?'lien':t==='rien'?'rien':'';if(s==='mot')mo.textContent=t;cu.dataset.s=s});root.addEventListener('pointerleave',()=>{root.classList.remove('cu');vu=false})}
}
$$('[data-onde]').forEach(onde);if(!$$('#fb .c').length)lettres($('#fb'));Verre();
window.K={$,$$,calm,fine,mob,encre,clair,nb,typ,toast,copie,lettres,ouvre,change,cale,pastille,modale,DR,NT,tic,seconde:()=>lenis};
route(true);tic();
window.demarrer=anim=>{setTimeout(()=>K.demarre?.(),0);if(ici_>=0)cale($('#vt'),PROJETS[ici_].nom,mob()?30:42,large());cale($('#mt'),AMB[0][0],56);$$('[data-nom]',fiche).forEach(e=>cale(e,e.dataset.nom,+e.dataset.h));window.boutiqueCale?.();window.avisCale?.();if(anim)mouvement();mur?.recale();mur?.mot(0);if(!home.hidden&&location.hash){const t=document.getElementById(location.hash.slice(1));if(t&&t.id!=='accueil')saute(t.getBoundingClientRect().top+scrollY)}else if(anim&&!fiche.hidden)entre();tic()};
dispatchEvent(new Event('page-prete'));
}
