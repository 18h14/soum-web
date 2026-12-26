/* Mes infos légales : le vendeur les remplit dans son atelier, la page légale et les conditions se complètent toutes seules.
   Elles sont publiques, c'est la loi qui le demande. Rien n'est inventé : un numéro impossible est refusé. */
{
const{$,$$,champ,esc,toast,DR}=K,{base}=K.suivi,L={},depart={...SITE.vendeur};
const nets=t=>String(t||'').replace(/\s+/g,' ').trim(),chiffres=t=>String(t||'').replace(/\D/g,'');
/* clé de Luhn : un vrai SIRET la respecte toujours */
const luhn=n=>[...n].reverse().reduce((s,c,i)=>{let v=+c;if(i%2){v*=2;if(v>9)v-=9}return s+v},0)%10===0;
const TEL=t=>{const n=t.replace(/[\s.\-()]/g,'').replace(/^(\+33|0033)0?/,'0');return/^0[1-79]\d{8}$/.test(n)?n.replace(/(\d{2})(?=\d)/g,'$1 '):''};
const F=[
 ['nom','Ton prénom et ton nom',{ac:'name',aide:'Les vrais, comme sur tes papiers. «\u00a0Soum West\u00a0» reste affiché comme nom commercial, et la mention EI s’ajoute seule.'},v=>/^\p{L}[\p{L}'’\- ]+ [\p{L}'’\- ]+$/u.test(v)&&!/soum|west/i.test(v)?v:null,'Il faut ton prénom et ton nom, pas le nom commercial.'],
 ['adresse','L’adresse de ton activité',{ac:'street-address',aide:'Celle qui est déclarée. Tu ne veux pas afficher ton domicile\u00a0? Une adresse de domiciliation marche aussi.'},v=>v.length>11&&/\b\d{5}\b/.test(v)?v:null,'Il manque la rue, le code postal ou la ville.'],
 ['telephone','Ton téléphone',{type:'tel',ac:'tel',aide:'Un numéro normal, pas un numéro surtaxé.'},v=>TEL(v)||null,'Ce numéro n’est pas complet. Exemple\u00a0: 06 12 34 56 78.'],
 ['immatriculation','Ton SIRET',{aide:'14 chiffres. Tu le reçois quand ton activité est enregistrée.'},v=>{const n=chiffres(v);return n.length===14&&!/^0+$/.test(n)&&luhn(n)?n:null},'Ce numéro n’existe pas. Un vrai SIRET a 14 chiffres, il est sur ton avis d’inscription.'],
 ['registre','Ton registre',{aide:'Facultatif. Si tu es commerçant\u00a0: «\u00a0RCS Paris\u00a0», par exemple. Sinon, laisse vide.'},v=>v,''],
 ['tva','Ta TVA',{aide:'Micro-entreprise sans TVA\u00a0: écris «\u00a0TVA non applicable, article 293 B du CGI\u00a0». Sinon, ton numéro.'},v=>v,''],
 ['mediateur','Ton médiateur de la consommation',{aide:'Tu adhères d’abord à son service, puis tu mets son nom ici.'},v=>v.length>2?v:null,'Écris le nom complet du médiateur.'],
 ['mediateurAdresse','L’adresse du médiateur',{},v=>/\b\d{5}\b/.test(v)?v:null,'Il manque le code postal ou la ville.'],
 ['mediateurSite','Le site du médiateur',{type:'url'},v=>{const u=/^https?:\/\//i.test(v)?v:'https://'+v;try{const h=new URL(u);return h.hostname.includes('.')?h.href.replace(/\/$/,''):null}catch{return null}},'Cette adresse de site n’est pas complète.']];
const propre=o=>{const r={};for(const[k,,,ok]of F){const v=nets(o?.[k]).slice(0,200);if(v){const x=ok(v);if(x)r[k]=x}}return r};
function applique(o){Object.keys(L).forEach(k=>delete L[k]);Object.assign(L,propre(o));SITE.vendeur={...depart,...L};dispatchEvent(new CustomEvent('vendeur'))}
base.then(b=>b?.doc('site/vendeur').onSnapshot(s=>applique(s.exists?s.data():{}),()=>{}));
const manque=()=>LEGAL.OBLIGE.filter(o=>!SITE.vendeur?.[o[0]]).map(o=>o[1]),dit=()=>{const m=manque();return m.length?`Avant ta première vente, il manque\u00a0: ${m.join(', ')}.`:'Tout y est. Ta page légale est complète.'};
/* le formulaire, dans l'atelier */
function pose(z){const v=SITE.vendeur||{},m=manque();z.innerHTML=`<details class="don lgf"${m.length?'':''}><summary><span>Mes infos légales</span><b class="lgn">${5-m.length} sur 5</b></summary><div class="lgz"><p>${dit()} Elles s’affichent sur la page <a href="#mentions">Mentions légales</a>, que tout le monde peut lire. C’est la loi qui le demande.</p>${F.map(([k,l,o])=>champ('lg-'+k,l,{...o,v:v[k]||''})).join('')}<div class="rg"><button class="b v plein" id="lgok">Enregistrer${DR}</button><a class="b v" href="#mentions">Voir la page</a></div></div></details>`;
  z.oninput=e=>{const r=$('#'+CSS.escape(e.target.id+'-e'),z);if(r)r.hidden=true};
  $('#lgok',z).onclick=async e=>{const b=e.currentTarget;let faux=null;const o={};for(const[k,,,ok,msg]of F){const i=$('#lg-'+k,z),r=$('#lg-'+k+'-e',z),t=nets(i.value);if(!t){r.hidden=true;i.removeAttribute('aria-invalid');continue}const x=ok(t);r.hidden=!!x;r.textContent=x?'':msg;i.setAttribute('aria-invalid',!x);if(x)o[k]=x;else faux||=i}
    if(faux)return faux.focus();b.disabled=true;try{const d=await base;if(!d)throw 0;await d.doc('site/vendeur').set(o);applique(o);toast('Infos légales enregistrées');const c=$('details',z);pose(z);if(c)$('details',z).open=manque().length>0}catch(x){console.warn(x);toast('Pas enregistré. Réessaie dans un instant.')}finally{b.disabled=false}}}
K.legal={pose,manque,dit,luhn};
}
