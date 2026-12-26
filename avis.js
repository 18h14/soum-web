/* Les avis : cinq étoiles géantes à toucher, un formulaire, la liste des vrais avis.
   Un avis part par mail et s'affiche quand Soum l'a validé dans son atelier. Aucun avis n'est inventé. */
{
const{$,$$,calm,mob,toast,copie,modale,change,cale,DR,esc,champ,verifie,val,mem,titreD,neuve}=K,{auj,dit,sv,base,lireRef,DATE}=K.suivi;
const MOTS=['Aïe','Bof','Correct','Très bien','Parfait'],TETE=['oups','oups','repos','content','etoile'],REPOS='Ta note\u00a0?',nbE=n=>n+' étoile'+(n>1?'s':'');
const MOIS=/^\d{4}-(0[1-9]|1[0-2])$/,moisDit=m=>{const[a,b]=m.split('-');return new Date(+a,+b-1,15).toLocaleDateString('fr-FR',{month:'long',year:'numeric'})};

/* ---------- une étoile : 12 angles dans une seule image, et un léger pivot pour lisser d'un angle à l'autre.
   Éteinte, on la voit par la tranche. Allumée, elle se tourne vers toi. ---------- */
const marche=new Set;let rq=0,tp=0;
function pas(n){let k=Math.min(8,Math.max(1,Math.round((n-tp)/6)));tp=n;while(k--)for(const s of marche){s.v=(s.v+(s.b-s.a)*.0082)*.905;s.a+=s.v}
  for(const s of marche){if(Math.abs(s.b-s.a)<.12&&Math.abs(s.v)<.04){s.a=s.b;s.v=0;marche.delete(s)}s.pose()}rq=marche.size?requestAnimationFrame(pas):0}
class Etoile{
  constructor(z){z.innerHTML='<b></b><i></i>';this.i=z.lastChild;this.a=this.b=90;this.v=0;this.on=false;this.pose()}
  va(on,tour=0,d=0){clearTimeout(this.t);const f=()=>{if(on===this.on&&!tour)return;if(on)this.b=(this.on?this.b:Math.floor(this.b/180)*180+180)+180*tour;else this.b-=90;this.on=on;this.i.parentNode.classList.toggle('on',on);
    if(calm){this.a=this.b;this.pose()}else{marche.add(this);if(!rq){tp=performance.now();rq=requestAnimationFrame(pas)}}};calm||!d?f():this.t=setTimeout(f,d)}
  pose(){const k=Math.round(this.a/15),s=this.i.style;s.backgroundPositionX=(k%12+12)%12/11*100+'%';s.transform=`perspective(900px) rotateY(${(this.a-k*15).toFixed(2)}deg)`}
}
const lot=Z=>{const S=Z.map(z=>new Etoile(z));let n=0;return{S,allume(k,tour=0){S.forEach((s,i)=>{const on=i<k;s.va(on,on?tour:0,on?Math.max(0,tour?i:i-n)*55:Math.max(0,n-1-i)*35)});n=k}}};
/* la même, en tout petit et sans mouvement, pour les listes */
const etoiles=n=>`<span class="et" role="img" aria-label="${nbE(n)} sur 5">${MOTS.map((_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')}</span>`;

/* ---------- la section : on survole pour essayer, on touche pour noter ---------- */
const sec=$('#avis'),ets=$('#ets'),mot=$('#etm');let note=0,tete=null,dedans=false;
ets.innerHTML=MOTS.map((m,i)=>`<button aria-label="Donner ${nbE(i+1)} sur 5, ${m.toLowerCase()}" aria-pressed="false"><span class="eto"></span></button>`).join('');
const B=$$('button',ets),G=lot(B.map(b=>b.firstChild)),montre=(n,tour)=>{G.allume(n,tour);change(mot,n?MOTS[n-1]:REPOS,14);tete?.mets(n?TETE[n-1]:'repos')};
change(mot,REPOS);
B.forEach((b,i)=>{b.onpointerenter=e=>{if(e.pointerType==='mouse'){dedans=true;montre(i+1)}};b.onfocus=()=>{if(b.matches(':focus-visible')){dedans=true;montre(i+1)}};
  b.onclick=()=>{note=i+1;dedans=true;B.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));montre(note,1);setTimeout(()=>ouvreA(note),calm?0:760)}});
ets.onpointerleave=()=>montre(note);ets.onfocusout=e=>{if(!ets.contains(e.relatedTarget))montre(note)};$('#avgo').onclick=()=>ouvreA(note);
/* à l'arrivée, une vague : chaque étoile se montre une seconde, puis se remet de profil */
if(!calm)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(!dedans&&!note){G.S.forEach((s,i)=>s.va(true,0,150+i*110));setTimeout(()=>{if(!dedans&&!note)G.S.forEach((s,i)=>s.va(false,0,i*90))},1750)}}},{threshold:.7}).observe(ets);
const h2=$('.avh h2'),taille=()=>{if(mob())h2.style.fontSize='';else cale(h2,'Alors, c’était comment\u00a0?',40,92)};window.avisCale=taille;taille();addEventListener('resize',taille);
addEventListener('DOMContentLoaded',()=>{if(K.Tete)tete=new K.Tete($('#avma'))});

/* ---------- les avis publiés : la base du site, plus la liste AVIS de projets.js ---------- */
const propre=o=>({prenom:String(o?.prenom||'').trim().slice(0,40)||'Anonyme',note:Math.max(1,Math.min(5,Math.round(+o?.note)||1)),service:sv(o?.service)?o.service:'',texte:String(o?.texte||'').trim().slice(0,700),date:DATE.test(o?.date)?o.date:auj(),exp:MOIS.test(o?.exp)?o.exp:'',verifie:o?.verifie===true,rep:String(o?.rep||'').trim().slice(0,500)});
let DB=new Map,mien=mem.lit('avis',null);if(!mien||typeof mien.id!=='string'||!DATE.test(mien.date)||Date.now()-new Date(mien.date)>30*864e5)mien=null;
/* du plus récent au plus ancien ; après trois ans, un avis ne s'affiche plus */
const tous=()=>{const M=new Map(AVIS.map(a=>[a.id,propre(a)]));for(const[k,v]of DB)M.set(k,v);const d=new Date;d.setFullYear(d.getFullYear()-3);const min=auj(d);return[...M].map(([id,a])=>({id,...a})).filter(a=>a.date>=min).sort((a,b)=>b.date.localeCompare(a.date))};
const moyenne=()=>{const T=tous();return T.length?T.reduce((a,b)=>a+b.note,0)/T.length:0},moyDite=()=>moyenne().toLocaleString('fr-FR',{maximumFractionDigits:1});
const carte=(a,att)=>`<div class="avc">${etoiles(a.note)}<p class="avt">${esc(a.texte)}</p><p class="avq"><b>${esc(a.prenom)}</b>${a.service?`<span>${sv(a.service).titre}</span>`:''}</p><p class="ava">${att?'En attente. Pour l’instant, toi seul le vois.':`Publié le ${dit(a.date,1)}.${a.exp?` Projet de ${moisDit(a.exp)}.`:''}`}${a.verifie?'<b>Achat vérifié</b>':''}</p>${att?'<button class="ot" data-renvoi>Envoyer ou supprimer mon avis</button>':''}${a.rep?`<div class="avr"><b>Soum répond</b><p>${esc(a.rep)}</p></div>`:''}</div>`;
const AVL=$('#avl');let vuL='';
function rendL(){const T=tous(),m=mien&&!T.some(a=>a.id===mien.id)?mien:null,h=`${T.length?`<div class="avn"><p class="T">${moyDite()}<small>sur 5</small></p><p>${T.length} avis, du plus récent au plus ancien.</p><div class="avf_"><button class="b v rond" aria-label="Avis précédents"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4M11 5l-7 7 7 7"/></svg></button><button class="b v rond" aria-label="Avis suivants"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg></button></div></div>`:''}${T.length||m?`<ul class="avs${T.length+(m?1:0)===1?' seul':''}" tabindex="0" aria-label="Avis">${(m?[`<li>${carte(propre(m),1)}</li>`]:[]).concat(T.map(a=>`<li>${carte(a)}</li>`)).join('')}</ul>`:''}${T.length?'':`<p class="av0">${m?'Merci. Dès que je l’ai lu, il s’affiche pour tout le monde.':'Pas encore d’avis. Je n’en invente pas\u00a0: le premier sera peut-être le tien.'}</p>`}`;
  if(h===vuL)return;vuL=h;AVL.innerHTML=h;const u=$('.avs',AVL),f=$('.avf_',AVL);if(f){const[p,s]=$$('button',f),et=()=>{f.hidden=u.scrollWidth<=u.clientWidth+4;p.disabled=u.scrollLeft<8;s.disabled=u.scrollLeft>u.scrollWidth-u.clientWidth-8},va=d=>u.scrollBy({left:d*u.clientWidth*.8,behavior:calm?'auto':'smooth'});p.onclick=()=>va(-1);s.onclick=()=>va(1);u.addEventListener('scroll',et,{passive:true});new ResizeObserver(et).observe(u);et()}
  Verre(AVL);window.ScrollTrigger?.refresh()}
rendL();
base.then(b=>{if(b)b.collection('avis').orderBy('date','desc').limit(200).onSnapshot(s=>{DB=new Map(s.docs.map(d=>[d.id,propre(d.data())]));rendL()},()=>{})});
AVL.addEventListener('click',e=>{if(e.target.closest('[data-renvoi]')){pretA=mien;rendPret();modale(dA,$('h2',TA))}});

/* ---------- le formulaire ---------- */
const dA=$('#avd'),TA=$('.tr',dA);let F={},pretA=null,GF=null,tf=null;
const mois12=()=>Array.from({length:12},(_,i)=>{const d=new Date;d.setDate(1);d.setMonth(d.getMonth()-i);return auj(d).slice(0,7)});
/* un texte toujours rangé pareil : l'atelier le relit tout seul */
const texteA=a=>`Salut Soum, voici mon avis ${a.id}.\n\nNote\u00a0: ${a.note} sur 5\nPrénom\u00a0: ${a.prenom}${a.service?`\nProjet\u00a0: ${sv(a.service).titre}`:''}\nC’était en\u00a0: ${moisDit(a.exp)}${a.ref?`\nCommande\u00a0: ${a.ref}`:''}\n\nMon avis\u00a0:\n${a.texte}\n\nJ’accepte que ma note, mon prénom et mon texte s’affichent sur ton site.`;
const mailA=a=>`mailto:${SITE.mail}?subject=${encodeURIComponent(`Avis ${a.id}, ${a.note} sur 5`)}&body=${encodeURIComponent(texteA(a))}`;
const noteF=(n,tour)=>{F.n=n;GF.allume(n,tour);change($('#avw'),n?MOTS[n-1]:REPOS,14);tf?.mets(n?TETE[n-1]:'ecoute');if(n)$('#avn-e').hidden=true};
function rendA(){const M=mois12();if(!M.includes(F.q))M.push(F.q);
  TA.innerHTML=`<div class="avp"><canvas aria-hidden="true"></canvas><h2 class="T">Ton avis</h2><fieldset class="e5_"><legend class="sr">Ta note sur 5</legend>${MOTS.map((m,i)=>`<label><input type="radio" name="avn" value="${i+1}"${F.n===i+1?' checked':''}><span class="eto" aria-hidden="true"></span><span class="sr">${nbE(i+1)}, ${m.toLowerCase()}</span></label>`).join('')}</fieldset><p class="T" id="avw" aria-hidden="true"></p><p class="er" id="avn-e" hidden>Choisis d’abord une note.</p></div>
${champ('avis-p','Ton prénom',{v:F.p,ac:'given-name',aide:'Il s’affiche à côté de ton avis.'})}<fieldset class="avg"><legend>Ton projet</legend><div class="chx">${SERVICES.map(s=>`<label><input type="radio" name="avs" value="${s.id}"${F.s===s.id?' checked':''}><span>${s.nom}</span></label>`).join('')}</div><p class="er" id="avs-e" hidden>Choisis ce que j’ai fait pour toi.</p></fieldset><div class="ch"><label for="avis-q">C’était quand\u00a0?</label><select id="avis-q">${M.map(m=>`<option value="${m}"${m===F.q?' selected':''}>${moisDit(m)}</option>`).join('')}</select></div>
${champ('avis-x','Raconte en quelques mots',{v:F.x,zone:1,ph:'Ce qui t’a plu, ce qui pourrait être mieux.'})}${champ('avis-r','Ton numéro de commande',{v:F.r,aide:'Facultatif. Si je retrouve ta commande, ton avis affiche «\u00a0Achat vérifié\u00a0».'})}<div class="ch"><label class="sw"><input type="checkbox" role="switch" id="avis-ok"><span>J’accepte que ma note, mon prénom et mon texte s’affichent sur ce site</span><i aria-hidden="true"></i></label><p class="er" id="avis-ok-e" hidden></p></div><button class="b v plein" id="avis-go">Préparer mon avis${DR}</button><p class="ai">Je lis chaque avis avant de l’afficher, et je ne change jamais tes mots. <a href="#confidentialite">Confidentialité</a></p>`;
  GF=lot($$('.e5_ .eto',TA));tf=K.Tete?new K.Tete($('canvas',TA)):null;const L=$$('.e5_ label',TA);noteF(F.n||0);
  L.forEach((l,i)=>l.onpointerenter=e=>{if(e.pointerType==='mouse'){GF.allume(i+1);change($('#avw'),MOTS[i],14);tf?.mets(TETE[i])}});$('.e5_',TA).onpointerleave=()=>noteF(F.n||0);
  TA.onchange=e=>{const t=e.target;if(t.name==='avn')noteF(+t.value,1);if(t.name==='avs'){F.s=t.value;$('#avs-e').hidden=true}};TA.oninput=e=>{const t=e.target,er=$('#'+(t.id||'x')+'-e');if(er)er.hidden=true;for(const k of'pqxr')F[k]=$('#avis-'+k).value};
  $('#avis-go').onclick=()=>{$('#avn-e').hidden=!!F.n;$('#avs-e').hidden=!!F.s;if(!F.n){const r=$('.e5_ input',TA);r.focus();TA.scrollTo({top:0,behavior:calm?'auto':'smooth'});return}
    if(!F.s){$('.avg input',TA).focus();return}
    if(!verifie([['avis-p',v=>v.length>0,'Écris ton prénom.'],['avis-x',v=>v.length>=10,'Écris au moins une phrase.'],['avis-r',v=>!v||lireRef(v),'Ce numéro n’est pas complet. Exemple\u00a0: 1814-K7MP'],['avis-ok',()=>$('#avis-ok').checked,'J’ai besoin de ton accord pour l’afficher.']]))return;
    pretA={id:'AV-'+neuve().slice(5),note:F.n,prenom:val('avis-p').slice(0,40),service:F.s,exp:val('avis-q'),texte:val('avis-x'),ref:lireRef(val('avis-r'))||'',date:auj()};mien=pretA;mem.ecrit('avis',mien);F={};note=0;B.forEach(b=>b.setAttribute('aria-pressed',false));montre(0);rendL();rendPret();titreD('',TA)}}
function rendPret(){const a=pretA;TA.onchange=TA.oninput=null;TA.innerHTML=`<h2 class="T">Dernier geste</h2><p class="gd">Envoie-moi ton avis par mail. Je le lis, puis il s’affiche sur le site sous 7 jours.</p><div class="avx">${carte({...propre(a),date:a.date},1).replace(/<button.*?<\/button>/,'')}</div><div class="col"><a class="b v plein" href="${esc(mailA(a))}">Envoyer par mail${DR}</a><button class="b v" id="avis-cop">Copier mon avis</button></div><p class="ai">Ton appli mail ne s’ouvre pas\u00a0? Copie ton avis et envoie-le à <button class="mel" id="avis-adr">${SITE.mail}</button>.</p><button class="rt ot" id="avis-sup">Supprimer mon avis</button>`;
  $('#avis-cop').onclick=()=>copie(texteA(a),'Avis copié');$('#avis-adr').onclick=()=>copie(SITE.mail,'Adresse copiée');$('#avis-sup').onclick=()=>{mien=null;mem.ecrit('avis',null);rendL();dA.close();toast('Avis supprimé de cet appareil')};Verre(TA)}
function ouvreA(n=0,ref=''){const x=ref&&K.suivi.liste().find(y=>y.ref===ref);F={n:n||F.n||0,p:F.p||K.compte()?.prenom||'',s:x?.s?.[0]||F.s||'',q:(x?.m||F.q||auj()).slice(0,7),x:F.x||'',r:ref||F.r||''};pretA=null;rendA();modale(dA,$('h2',TA));TA.scrollTop=0}
K.avis={ouvre:ouvreA,liste:tous,moyDite,etoiles,lot,MOTS,TETE,moisDit,MOIS,texteA};
}
