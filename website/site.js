const button=document.querySelector('#language');
const nodes=[...document.querySelectorAll('[data-en]')];
for(const node of nodes)node.dataset.ru=node.innerHTML;
let english=false;
function setLanguage(en){english=en;document.documentElement.lang=en?'en':'ru';button.textContent=en?'RU':'EN';for(const node of nodes)node.innerHTML=en?node.dataset.en:node.dataset.ru;document.title=en?'Astra Launcher — your world begins with a star':'Astra Launcher — твой мир начинается со звезды';}
button.addEventListener('click',()=>setLanguage(!english));
if(new URLSearchParams(location.search).get('lang')==='en')setLanguage(true);
