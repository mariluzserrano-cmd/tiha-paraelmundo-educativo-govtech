(() => {
const btn=document.getElementById('installApp'), box=document.getElementById('installBox'), help=document.getElementById('installHelp'), expand=document.getElementById('expand'), stage=document.getElementById('stage'), word=document.getElementById('word');
let deferred=null,requested=false,lockedOrientation=false;
const installed=()=>navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(mode=>matchMedia('(display-mode: '+mode+')').matches);
function update(){if(installed()){box.classList.add('hide');help.classList.add('hide');}}
update();
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e;btn.textContent='Instalar app';});
window.addEventListener('appinstalled',()=>{deferred=null;box.classList.add('hide');help.classList.add('hide');});
btn.addEventListener('click',async()=>{
 if(deferred){const p=deferred;deferred=null;try{await p.prompt();const choice=await p.userChoice;if(choice.outcome==='accepted')return;}catch{}}
 help.classList.toggle('hide');
 if(/iPad|iPhone|iPod/i.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)help.textContent='En Safari, toca Compartir, luego “Añadir a pantalla de inicio” y, si aparece, activa “Abrir como app web”.';
 else help.textContent='En Chrome o Samsung Internet, abre el menú ⋮ y elige “Instalar aplicación” o “Añadir a pantalla de inicio”. Si estás dentro de otra app, abre el enlace primero en tu navegador.';
});
async function full(){
 if(document.fullscreenElement||document.webkitFullscreenElement||installed())return;
 const request=stage.requestFullscreen||stage.webkitRequestFullscreen;
 if(!request)return;
 try{await request.call(stage);requested=true;try{if(screen.orientation&&screen.orientation.lock){await screen.orientation.lock('landscape');lockedOrientation=true;}}catch{}}catch{}
}
function exit(){
 if(lockedOrientation){try{screen.orientation.unlock();}catch{}lockedOrientation=false;}
 if(requested&&(document.fullscreenElement||document.webkitFullscreenElement)){try{const fn=document.exitFullscreen||document.webkitExitFullscreen;Promise.resolve(fn.call(document)).catch(()=>{});}catch{}}
 requested=false;
}
expand.addEventListener('click',full);
document.getElementById('ready').addEventListener('click',full);
const fit=()=>{if(stage.classList.contains('hide'))return;word.style.fontSize='';const center=word.parentElement;let px=parseFloat(getComputedStyle(word).fontSize);const other=[...center.children].filter(e=>e!==word).reduce((n,e)=>n+(e.offsetHeight||0),0);const room=Math.max(18,center.clientHeight-other-24);while(px>16&&(word.scrollWidth>word.clientWidth+2||word.offsetHeight>room)){px-=2;word.style.fontSize=px+'px';}};
let frame=0;function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(fit);}
new MutationObserver(()=>{if(stage.classList.contains('hide'))exit();else schedule();}).observe(stage,{attributes:true,attributeFilter:['class']});
new MutationObserver(schedule).observe(word,{childList:true,characterData:true,subtree:true});
new MutationObserver(schedule).observe(document.getElementById('voiceIndicator'),{childList:true,attributes:true,characterData:true,subtree:true});
window.addEventListener('resize',schedule);
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
