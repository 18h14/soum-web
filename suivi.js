/* Le suivi des commandes : six étapes, les mêmes partout (page, compte, Mao, atelier).
   L'état vient de la base du site pour un visiteur connecté à Claude, sinon du lien de suivi reçu par mail.
   Les textes des étapes sont dans projets.js, liste ETAPES. */
{
const{$,$$,calm,fine,mob,clair,encre,toast,copie,cale,DR,esc,jour,mem,champ,verifie,val,entree}=K;
const sv=id=>SERVICES.find(s=>s.id===id),DATE=/^\d{4}-\d\d-\d\d$/;
/* toujours la date du visiteur, jamais celle de Londres */
const auj=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dit=(d,an)=>new Date(d+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',...(an||d.slice(0,4)!==auj().slice(0,4)?{year:'numeric'}:{})});

/* ---------- la base du site : elle n'existe que dans Claude, pour un visiteur connecté ---------- */
const prend=n=>(async()=>{try{return await window.claude?.use?.(n)||null}catch{return null}})(),base=prend('db');
const auPlus=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);

/* ---------- ce que l'appareil retient : {numéro: {s services, d commande, e étape, m mise à jour, p livraison prévue, v étape déjà vue}} ---------- */
const propre=o=>({s:(Array.isArray(o?.s)?o.s:[]).filter(i=>sv(i)).slice(0,6),e:+o?.e===9?9:Math.max(0,Math.min(5,Math.floor(+o?.e)||0)),m:DATE.test(o?.m)?o.m:'',p:DATE.test(o?.p)?o.p:''});
const REF=/^1814-[A-Z0-9]{4}$/,lireRef=t=>{const n=String(t).toUpperCase(),m=n.match(/1814[\s\-–—.]*([A-Z0-9]{4})(?![A-Z0-9])/)||n.trim().match(/^([A-Z0-9]{4})$/);return m?'1814-'+m[1]:null};
let L={};{const l=mem.lit('suivi',{});if(l&&typeof l==='object')for(const r in l)if(REF.test(r))L[r]={...propre(l[r]),d:DATE.test(l[r].d)?l[r].d:'',v:Number.isInteger(l[r].v)?l[r].v:0}}
for(const c of K.compte()?.commandes||[])if(REF.test(c.ref)&&!L[c.ref])L[c.ref]={s:(c.lignes||[]).map(l=>l.id).filter(sv),d:auj(new Date(c.date)),e:0,m:'',p:'',v:0};
const garde=()=>mem.ecrit('suivi',Object.keys(L).length?L:null),signale=()=>dispatchEvent(new CustomEvent('suivi'));
const liste=()=>Object.keys(L).map(ref=>({ref,...L[ref]})).sort((a,b)=>(b.d||b.m).localeCompare(a.d||a.m));
function ajoute(c){L[c.ref]={s:c.lignes.map(l=>l.id),d:auj(new Date(c.date)),e:0,m:'',p:'',v:0};garde();signale();ecoute(c.ref)}
/* une carte arrive d'un autre appareil, avec le suivi de ses commandes */
function reprend(l,C){if(l&&typeof l==='object')for(const r of Object.keys(l).slice(0,60))if(REF.test(r))L[r]={...propre(l[r]),d:DATE.test(l[r]?.d)?l[r].d:'',v:Number.isInteger(l[r]?.v)?l[r].v:0};for(const c of C||[])if(!L[c.ref])L[c.ref]={s:c.lignes.map(x=>x.id).filter(sv),d:auj(new Date(c.date)),e:0,m:'',p:'',v:0};garde();signale();Object.keys(L).forEach(r=>ecoute(r))}
function oublie(ref){if(ref)delete L[ref];else L={};garde();signale()}
const point=()=>{const n=liste().some(c=>c.v!==c.e);for(const b of[$('#bcompte'),$('#bmao')])b.classList.toggle('neuf',n)};addEventListener('suivi',point);addEventListener('vu',point);
const vu=ref=>{const c=L[ref];if(c&&c.v!==c.e){c.v=c.e;garde();dispatchEvent(new CustomEvent('vu'))}};
/* une nouvelle étape arrive ; un lien plus ancien que ce qu'on sait déjà est ignoré */
function maj(ref,o,lien){const n=propre(o),a=L[ref];if(lien&&a&&a.m&&n.m<a.m)return;const c={...(a||{d:'',v:-1}),e:n.e,m:n.m,p:n.p,s:n.s.length?n.s:a?.s||[]};if(a&&['e','m','p'].every(k=>a[k]===c[k])&&a.s.join()===c.s.join())return;L[ref]=c;garde();signale()}
const oreilles=new Set;async function ecoute(ref){const b=await base;if(!b||oreilles.has(ref)||oreilles.size>11)return;oreilles.add(ref);b.doc('suivi/'+ref).onSnapshot(s=>{if(!s.exists||!L[ref])return;const avant=L[ref].v;maj(ref,s.data());if(L[ref].e!==avant)K.mao?.annonce?.(ref)},()=>{})}
point();liste().slice(0,10).forEach(c=>ecoute(c.ref));
async function cherche(ref){const b=await auPlus(base,2500);if(b){try{const s=await auPlus(b.doc('suivi/'+ref).get(),8000);if(s?.exists){maj(ref,s.data());ecoute(ref)}}catch{}}return L[ref]?{ref,...L[ref]}:null}

/* ---------- le lien de suivi : tout l'état tient dedans, il marche sans compte et sans base ---------- */
const jj=d=>d?d.slice(2).replace(/-/g,''):'0',dd=t=>/^\d{6}$/.test(t)?`20${t.slice(0,2)}-${t.slice(2,4)}-${t.slice(4)}`:'';
const lien=(ref,o)=>`${SITE.adresse||location.href.split('#')[0]}#suivi-${ref.toLowerCase()}-${o.s.map(i=>i.slice(0,2)).join('')||'x'}-${o.e}-${jj(o.m)}-${jj(o.p)}`;
function lis(h){const m=h.match(/^suivi-1814-?([a-z0-9]{4})(?:-([a-z]+)-(\d)-(\d{6}|0)-(\d{6}|0))?$/i);if(!m)return null;return{ref:'1814-'+m[1].toUpperCase(),o:m[2]?{s:(m[2].match(/../g)||[]).map(c=>SERVICES.find(s=>s.id.startsWith(c.toLowerCase()))?.id).filter(Boolean),e:+m[3],m:dd(m[4]),p:dd(m[5])}:null}}

/* ---------- dessins : l'objet se remplit lame par lame, la piste aussi ---------- */
const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]},lisible=(f,m)=>{const a=lum(f),b=lum(m);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=3?m:'#2417ff'};
const PART=[.09,.26,.46,.68,.87,1],lames=(s,e,n)=>{const k0=e===9?0:Math.max(1,Math.round(PART[e]*n));return`<div class="li" style="--n:${n};--img:url(${s.image})" aria-hidden="true">${Array.from({length:n},(_,k)=>`<i style="--k:${k}"${k<k0?' class="on"':''}></i>`).join('')}</div>`};
const piste=(e,n)=>`<div class="pst" role="img" aria-label="${e===9?'Commande annulée':`Étape ${e+1} sur ${ETAPES.length}`}">${ETAPES.map((x,i)=>`<span class="${e===9?'':i<e||e===5?'ok':i===e?'ici':''}">${Array.from({length:n},(_,k)=>`<i style="--k:${i*n+k}"></i>`).join('')}</span>`).join('')}</div>`;
const nomE=e=>e===9?'Annulée':ETAPES[e].nom,ditE=e=>e===9?'Cette commande est annulée. Une question\u00a0? Écris-moi.':ETAPES[e].dit,noms=c=>c.s.map(i=>sv(i).titre).join(', ')||'Commande';
function remplit(d){const c=L[d.dataset.suivi];if(!c){d.remove();return}const s=sv(c.s[0])||SERVICES[0];d.classList.toggle('sombre',!clair(s.fond));d.innerHTML=`<span class="mi_" style="background:${s.fond}">${lames(s,c.e,9)}</span><div><b>${nomE(c.e)}</b><small>${d.dataset.suivi}, ${esc(noms(c))}</small>${piste(c.e,3)}</div>`}
function mini(ref){if(!L[ref])return null;const d=document.createElement('div');d.className='svm';d.dataset.suivi=ref;remplit(d);vu(ref);return d}
addEventListener('suivi',()=>$$('[data-suivi]').forEach(remplit));

/* ---------- la page ---------- */
let zone=null,ouverte='',tete=null;
/* une seule action mise en avant, celle qui fait avancer la commande */
function action(ref,c){const mail=(o,t)=>`mailto:${SITE.mail}?subject=${encodeURIComponent(`Commande ${ref}, ${o}`)}&body=${encodeURIComponent(t)}`,com=K.commande?.(ref);
  if(c.e===0)return com?`<a class="b v plein" href="${esc(K.mailCom(com))}">Renvoyer mon mail</a>`:'';
  if(c.e===1&&com&&K.payer(com))return`<a class="b v plein" href="${K.payer(com)}" target="_blank" rel="noopener">Payer avec PayPal${K.NT}</a>`;
  if(c.e===1&&K.QR)return`<button class="b v plein" data-payer="${ref}">Payer${com?' '+K.eur(com.total):''} avec PayPal</button>`;
  if(c.e===2)return`<a class="b v plein" href="${mail('mes contenus','Salut Soum, voici mes textes, mes images et mes accès\u00a0:\n\n')}">Envoyer mes contenus</a>`;
  if(c.e===4)return`<a class="b v plein" href="${mail('mes retours','Salut Soum, voici ce que je voudrais changer\u00a0:\n\n- ')}">Donner mes retours</a>`;
  if(c.e===5)return`<button class="b v plein" data-avis="${ref}">Laisser un avis${DR}</button>`;return''}
function scene(ref){const c=L[ref],s=sv(c.s[0])||SERVICES[0],x=ETAPES[c.e],lignes=[c.d&&`Commandée le ${dit(c.d)}`,c.m&&`Mise à jour le ${dit(c.m)}`,c.p&&c.e<5&&`Livraison prévue vers le ${dit(c.p)}`].filter(Boolean);
  return`<section class="sv${clair(s.fond)?' clair':s.fond==='#2417ff'?' el':''}" style="--f:${s.fond};--t:${encre(s.fond)};--a:${lisible(s.fond,s.mot)};--e:${c.e===9?0:c.e}" aria-label="Commande ${ref}"><div class="svt_"><p class="svr"><b>${ref}</b><span>${esc(noms(c))}</span></p><h2 class="T" tabindex="-1">${nomE(c.e)}</h2><p class="svd">${ditE(c.e)}</p>${x?.tour?`<p class="svq"><i></i>${x.tour==='toi'?'C’est à toi de jouer':'C’est à moi de jouer'}</p>`:''}<ul class="svl">${lignes.map(l=>`<li>${l}</li>`).join('')}</ul><div class="rg">${action(ref,c)}<button class="b v" data-mao>Demander à Mao</button></div></div>
<div class="svi">${lames(s,c.e,mob()?16:22)}</div><div class="svp_"><canvas aria-hidden="true"></canvas>${piste(c.e,mob()?4:7)}<ol aria-hidden="true">${ETAPES.map((e,i)=>`<li${i===c.e?' class="ici"':''}>${e.nom}</li>`).join('')}</ol>${x?`<p class="sve">Étape ${c.e+1} sur ${ETAPES.length}${ETAPES[c.e+1]?`. Ensuite\u00a0: ${ETAPES[c.e+1].nom.toLowerCase()}.`:'. C’est fini.'}</p>`:''}</div></section>`}
function formulaire(autre){return`<div class="svf"><div class="ch"><label for="sn">${autre?'Suivre une autre commande':'Ton numéro de commande'}</label><div class="svn"><input id="sn" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="1814-"><button class="b v plein" id="sok">Suivre${DR}</button></div><p class="ai">Il commence par 1814. Tu le trouves dans ton mail de commande.</p><p class="er" id="sn-e" hidden></p></div></div>`}
function dessine(ref,entre){if(!zone?.isConnected)return;ouverte=ref&&L[ref]?ref:'';const e_=L[ouverte]?.e;$('#fiche')._h=e_===undefined?0:e_===9?1684:720+374*e_/5;const autres=liste().filter(c=>c.ref!==ouverte);
  if(ouverte){zone.innerHTML=`<h1 class="sr">Suivi de la commande ${ouverte}</h1>${scene(ouverte)}${autres.length?`<div class="svo"><h2>Tes autres commandes</h2><div>${autres.map(c=>`<button data-voir="${c.ref}" aria-label="Voir la commande ${c.ref}"></button>`).join('')}</div></div>`:''}<div class="svx">${formulaire(true)}<div><h2>Comment ça marche</h2><p>Je mets cette page à jour à la main, à chaque étape, et je t’envoie un mail avec un lien. Garde ce lien, il ouvre toujours la bonne commande.</p>${K.commande?.(ouverte)?'':`<button class="ot" data-oubli="${ouverte}">Retirer cette commande de cet appareil</button>`}</div></div>`;
    $$('[data-voir]',zone).forEach(b=>b.append(mini(b.dataset.voir)));vu(ouverte);const h=$('.sv h2',zone);taille();if(entre&&!calm)K.ouvre(K.lettres(h),160,26);$('.sv',zone).classList.toggle('entre',!!entre&&!calm)}
  else {zone.innerHTML=`<div class="svv clair"><h1 class="T">Où en est ta\u00a0commande\u00a0?</h1><div class="svb"><div class="svk" aria-hidden="true"><canvas></canvas></div><div class="svk" aria-hidden="true"><img src="img/mao-patte.webp" alt=""><img src="img/mao-patte.webp" alt=""></div>${formulaire()}</div></div>`}
  const cv=$('canvas',zone);if(cv&&K.Tete){tete=new K.Tete(cv);const e=L[ouverte]?.e;tete.mets(e===5?'etoile':e===9?'dort':e===3?'pense':'repos')}
  $('#sok').onclick=async e=>{const b=e.currentTarget;if(!verifie([['sn',v=>lireRef(v),'Ce numéro n’est pas complet. Exemple\u00a0: 1814-K7MP']]))return;const r=lireRef(val('sn'));b.disabled=true;b.firstChild.textContent='Je cherche';tete?.mets('pense');const c=await cherche(r);if(!b.isConnected)return;if(c){history.replaceState(null,'','#suivi-'+r.toLowerCase());dessine(r,true);scrollTo({top:0,behavior:calm?'auto':'smooth'});K.seconde()?.scrollTo(0,{duration:1,force:true});return}
    b.disabled=false;b.firstChild.textContent='Suivre';tete?.mets('oups');const er=$('#sn-e');er.hidden=false;er.textContent=await auPlus(base,10)?`Je ne trouve pas la commande ${r}. Vérifie le numéro, ou ouvre le lien de suivi reçu par mail.`:`Ouvre le lien de suivi que je t’ai envoyé par mail\u00a0: il affiche la commande ${r} à jour. Pas de lien\u00a0? Écris-moi.`};
  $('#sn').oninput=()=>{$('#sn-e').hidden=true;tete?.mets('ecoute');clearTimeout(zone._t);zone._t=setTimeout(()=>tete?.etat==='ecoute'&&tete.mets('repos'),900)};entree(zone,$('#sok'));Verre(zone);K.tic()}
function taille(){const h=zone&&$('.sv h2',zone);if(h)cale(h,nomE(L[ouverte].e),mob()?15:30,($('.svt_',zone).clientWidth||zone.clientWidth*.9)/innerWidth*100*.98)}
addEventListener('resize',taille);addEventListener('suivi',()=>{if(zone?.isConnected&&ouverte&&!zone.contains(document.activeElement?.closest('input')))dessine(ouverte)});
document.addEventListener('click',e=>{const v=e.target.closest('[data-voir]'),o=e.target.closest('[data-oubli]'),a=e.target.closest('[data-avis]');if(v){history.replaceState(null,'','#suivi-'+v.dataset.voir.toLowerCase());dessine(v.dataset.voir,true);K.seconde()?.scrollTo(0,{duration:1,force:true})||scrollTo({top:0,behavior:calm?'auto':'smooth'})}if(o){oublie(o.dataset.oubli);toast('Commande retirée');history.replaceState(null,'','#suivi');dessine(liste()[0]?.ref)}if(a)K.avis.ouvre(0,a.dataset.avis)});
async function page(r){zone=$('#svp',r);const h=decodeURIComponent(location.hash.slice(1)),l=lis(h);if(l?.o)maj(l.ref,l.o,true);const ref=l?.ref||liste()[0]?.ref;dessine(ref,true);
  /* un numéro jamais vu ici : on demande à la base, puis on l'écrit dans le champ si elle ne répond pas */
  if(l&&!L[l.ref]){$('#sn').value=l.ref;$('#sok').click()}else if(ref)cherche(ref)}

/* ---------- pour Mao ---------- */
async function pourMao(ref){const C=ref?[await cherche(ref)].filter(Boolean):liste().slice(0,3);
  if(!C.length)return ref?{t:await auPlus(base,10)?`Je ne trouve pas la commande ${ref}. Vérifie le numéro, ou ouvre le lien de suivi que Soum t’a envoyé par mail.`:`Je ne vois pas la commande ${ref} d’ici. Ouvre le lien de suivi que Soum t’a envoyé par mail, et je la reconnaîtrai.`,b:['ecrire'],num:true}:{t:'Donne-moi ton numéro de commande, il commence par 1814. Tu le trouves dans ton mail de commande.',b:['suivi'],num:true};
  if(!ref)await Promise.all(C.map(c=>cherche(c.ref)));const N=C.map(c=>({ref:c.ref,...L[c.ref]})),c=N[0],refs=N.map(x=>x.ref);refs.forEach(vu);
  if(N.length>1)return{t:'Voilà où en sont tes commandes. La plus récente\u00a0: '+nomE(c.e).toLowerCase()+'.',vue:'suivi',refs,b:['suivi']};
  /* Soum parle à la première personne dans les étapes ; Mao le dit à sa façon */
  const M=['Soum n’a pas encore confirmé. Si tu n’as pas envoyé le mail, tu peux le renvoyer depuis la page de suivi.',K.QR?'Soum a confirmé. Il ne reste plus qu’à payer avec PayPal, et c’est parti.':'Soum a confirmé. Accepte la demande PayPal quand elle arrive, et c’est parti.','Le paiement est reçu. Soum attend tes textes, tes images et tes accès.','Soum est en train de dessiner. Rien à faire de ton côté.','La première version est dans tes mails. Dis à Soum ce que tu veux changer.','C’est livré. Tu peux laisser un avis, ça l’aide beaucoup.'][c.e]||'Cette commande est annulée.';
  return{t:`${nomE(c.e)}. ${M}${c.p&&c.e<5?` Livraison prévue vers le ${dit(c.p)}.`:''}`,vue:'suivi',refs,b:c.e===5?['donner','suivi']:c.e===1&&K.QR?['payer','suivi']:['suivi']}}
K.suivi={liste,ajoute,reprend,oublie,mini,page,pourMao,lireRef,lien,lames,piste,nomE,auj,dit,base,prend,auPlus,REF,DATE,sv};
}
