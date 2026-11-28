(() => {
const root=document.documentElement, button=document.querySelector('[data-theme-toggle]'), zh=root.lang==='zh-TW';
let choice; try {choice=localStorage.getItem('nextbite.theme');} catch {}
const system=matchMedia('(prefers-color-scheme: dark)');
function apply(){const dark=choice?choice==='dark':system.matches;root.dataset.theme=dark?'dark':'light';button?.setAttribute('aria-pressed',String(dark));button?.setAttribute('aria-label',zh?(dark?'切換為淺色模式':'切換為深色模式'):(dark?'Switch to light mode':'Switch to dark mode'));}
apply();system.addEventListener('change',apply);
button?.addEventListener('click',()=>{choice=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('nextbite.theme',choice);}catch{}apply();});
const email=window.NEXTBITE_CONFIG?.supportEmail;
if(typeof email==='string'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))document.querySelectorAll('[data-support-contact]').forEach(el=>{const a=document.createElement('a');a.href='mailto:'+email;a.textContent=email;el.replaceChildren(a);});
})();