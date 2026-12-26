/* Le choix des cookies. Rien de facultatif n'est écrit avant un accord, et un refus efface ce qui existait. */
{
const{$,$$,calm,toast}=K,MOIS6=1000*60*60*24*182,CLES={mao:['mao'],gouts:['gouts']};
let choix=null,force=false;try{const c=JSON.parse(localStorage.getItem('soum.choix'));if(c&&Date.now()-c.date<MOIS6)choix=c}catch{}
const box=$('#ck'),ok=k=>!!choix?.[k];
function garde(mao,gouts){choix={v:1,date:Date.now(),mao,gouts};try{localStorage.setItem('soum.choix',JSON.stringify(choix));for(const k in CLES)if(!choix[k])CLES[k].forEach(c=>localStorage.removeItem('soum.'+c))}catch{}
  $('#fiche')._maj?.();dispatchEvent(new CustomEvent('choix'))}
const sw=(k,t,x)=>`<label class="sw"><input type="checkbox" role="switch" ${k?`value="${k}"${ok(k)?' checked':''}`:'checked disabled'}><span><b>${t}</b><small>${x}</small></span><i aria-hidden="true"></i></label>`;
function dessine(detail){box.classList.toggle('dt',detail);
  box.innerHTML=`<div class="co" aria-hidden="true"><img src="img/cookie.webp" alt="" width="190" height="190"></div><h2 class="T" tabindex="-1">Un cookie\u00a0?</h2><p>Les indispensables gardent ton panier et ton compte. Deux autres sont facultatifs\u00a0: la mémoire de Mao et tes préférences. Zéro pub, zéro pistage. <a href="#cookies">En savoir plus</a></p>${detail?sw('','Indispensables','Panier, compte et ce choix. Toujours actifs.')+sw('mao','Mémoire de Mao','Retrouver ta discussion à la prochaine visite.')+sw('gouts','Préférences','Rouvrir la boutique là où tu étais.'):''}<div class="rg"><button class="b v" data-r="non">Tout refuser</button><button class="b v" data-r="oui">Tout accepter</button><button class="b v" data-r="${detail?'ok':'plus'}">${detail?'Enregistrer mes choix':'Choisir'}</button></div>`;Verre(box);K.mao?.place()}
function ouvre(detail){force=true;dessine(detail);box.hidden=false;requestAnimationFrame(()=>box.classList.add('on'));K.mao?.place()}
function ferme(){box.classList.remove('on');setTimeout(()=>{box.hidden=true;K.mao?.place()},calm?0:620)}
box.addEventListener('click',e=>{if(e.target.closest('a'))return;const r=e.target.closest('[data-r]')?.dataset.r;if(!r)return;if(r==='plus'){dessine(true);$('h2',box).focus({preventScroll:true});return}
  const v=k=>r==='oui'||r==='ok'&&$(`[value=${k}]`,box).checked;garde(v('mao'),v('gouts'));const c=$('.co img',box);
  /* accepté : une bouchée ; refusé : le cookie s'en va en roulant */
  if(!calm)c.animate(ok('mao')||ok('gouts')?[{transform:'none'},{transform:'scale(1.16) rotate(-8deg)',offset:.3},{transform:'scale(0) rotate(40deg)'}]:[{transform:'none'},{transform:'translateX(-340px) rotate(-420deg)'}],{duration:560,easing:'cubic-bezier(.5,0,.6,1)',fill:'forwards'});
  setTimeout(ferme,calm?0:360);toast('Choix enregistré')});
box.addEventListener('keydown',e=>{if(e.key==='Escape'&&choix)ferme()});
document.addEventListener('click',e=>{if(e.target.closest('[data-cookies]')){ouvre(true);$('h2',box).focus({preventScroll:true})}});
window.CHOIX={ok,ouvre,fait:()=>!!choix};
K.cookies=()=>{if(!choix&&!force)ouvre(false)};
}
