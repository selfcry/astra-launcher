const host=document.querySelector('#screen');
const notice=document.querySelector('#notice');
const routes={'Главная':13,'Профили':16,'Моды и сборки':17,'Аккаунты':18,'Загрузки':19,'Настройки':21};
let profiles=[],active=null,currentScreen=13;
const invoke=(command,args={})=>window.__TAURI_INTERNALS__?window.__TAURI_INTERNALS__.invoke(command,args):Promise.reject('Функция доступна в desktop-приложении Astra.');
function message(text){notice.textContent=String(text);notice.hidden=false;}
notice.addEventListener('click',()=>notice.hidden=true);
function bind(node,fn){if(!node)return;node.setAttribute('role','button');node.tabIndex=0;node.addEventListener('click',fn);node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fn(e);}});}
function byName(name){return [...host.querySelectorAll('[data-name]')].filter(n=>n.dataset.name===name);}
async function show(n){if(!Number.isInteger(n)||n<13||n>23)throw Error('Неизвестный экран');try{const html=window.ASTRA_SCREENS?.[n];if(!html)throw Error('Экран отсутствует в сборке');host.innerHTML=html;currentScreen=n;wire();}catch(e){message(`Не удалось открыть экран ${n}: ${String(e)}`);throw e;}}
function profile(){return profiles.find(p=>p.id===active)||profiles[0];}
function wire(){
 fit();
 for(const [name,n]of Object.entries(routes))for(const node of byName(name))bind(node,()=>show(n));
 for(const [name,kind]of [['Моды и сборки','mod'],['Ресурспаки','resourcepack'],['Шейдеры','shader']])for(const node of byName(name))bind(node,()=>openCatalog(kind));
 for(const node of byName('Новости'))bind(node,()=>message('Источник новостей GitHub ещё не настроен.'));
 for(const node of host.querySelectorAll('[data-name]')){
  const name=node.dataset.name;
  if(name==='Кнопка / Запуск')bind(node,launch);
  if(name==='Сменить аккаунт')bind(node,()=>show(18));
  if(name==='Сохранить профиль')bind(node,()=>editProfile(profile()));
  if(/Создать профиль|Новый профиль/.test(name))bind(node,()=>editProfile());
  if(name==='Панель окна')node.setAttribute('data-tauri-drag-region','');
 }
 for(const p of host.querySelectorAll('p')){
  if(p.textContent==='Настроить')bind(p.parentElement,()=>editProfile(profile()));
  if(p.textContent==='Сменить профиль')bind(p.parentElement,()=>show(16));
  if(p.textContent==='Показать лог')bind(p.parentElement,async()=>{try{message(await invoke('read_log'));}catch(e){message(e);}});
 }
 const p=profile();if(p){for(const node of host.querySelectorAll('p')){if(node.textContent==='Моё приключение')node.textContent=p.name;if(node.textContent.includes('Minecraft 1.21.1'))node.textContent=`Minecraft ${p.version}`;}}
}
function editProfile(p){
 const dialog=document.createElement('dialog');
 dialog.innerHTML='<form method="dialog"><h2>Настройки профиля</h2><label>Название<input name="name" required maxlength="120"></label><label>Minecraft<input name="version" required maxlength="64"></label><label>Офлайн-ник<input name="nickname" required maxlength="16" pattern="[A-Za-z0-9_]+"></label><label>Java<input name="java" placeholder="Пусто — системная Java"></label><label>RAM, МБ<input name="ram" type="number" min="512" max="65536" step="512" required></label><button value="cancel" formnovalidate>Отмена</button><button value="save">Сохранить</button></form>';
 const form=dialog.querySelector('form');const defaults=p||{name:'Моё приключение',version:'1.20.1',nickname:'Steve',java:'',ram:2048,loader:'vanilla'};
 const loaderLabel=document.createElement('label');loaderLabel.textContent='Загрузчик';const loaderSelect=document.createElement('select');loaderSelect.name='loader';for(const value of ['vanilla','fabric','quilt'])loaderSelect.add(new Option(value,value));loaderSelect.value=defaults.loader||'vanilla';loaderLabel.append(loaderSelect);form.insertBefore(loaderLabel,form.querySelector('button'));
 for(const key of ['name','version','nickname','java','ram'])form.elements[key].value=defaults[key];
 dialog.addEventListener('close',async()=>{if(dialog.returnValue==='save'){const next={id:p?.id||`profile-${Date.now()}`,loader:loaderSelect.value};for(const key of ['name','version','nickname','java'])next[key]=form.elements[key].value.trim();next.ram=Number(form.elements.ram.value);try{const data=profiles.filter(x=>x.id!==next.id).concat(next);await invoke('save_profiles',{profiles:data});profiles=data;active=next.id;message('Профиль сохранён');wire();}catch(e){message(e);}}dialog.remove();});document.body.append(dialog);dialog.showModal();
}
async function launch(){const p=profile();if(!p){editProfile();return;}try{await show(19);message('Проверяем и устанавливаем Minecraft…');const version=await invoke('install_game',{version:p.version,loader:p.loader||'vanilla'});message('Игра запускается…');await invoke('play_game',{profile:{...p,version}});await show(13);message('Minecraft закрыт');}catch(e){await show(20);message(e);}}
invoke('list_profiles').then(data=>{profiles=data;active=data[0]?.id;wire();}).catch(()=>{});
show(Number(location.hash.slice(1))>=13&&Number(location.hash.slice(1))<=23?Number(location.hash.slice(1)):13);
addEventListener('hashchange',()=>{const n=Number(location.hash.slice(1));if(n>=13&&n<=23)show(n);});
window.astra={show,editProfile};
async function openCatalog(kind){
 await show(17);const area=host.querySelector('[data-name="Рабочая область"]');if(!area)return;
 area.replaceChildren();const panel=document.createElement('section');panel.className='live-catalog';area.append(panel);
 const heading=document.createElement('h1');heading.textContent={mod:'Моды',resourcepack:'Ресурспаки',shader:'Шейдеры'}[kind];panel.append(heading);
 const form=document.createElement('form');const input=document.createElement('input');input.placeholder='Поиск на Modrinth';const submit=document.createElement('button');submit.textContent='Найти';form.append(input,submit);panel.append(form);
 const results=document.createElement('div');panel.append(results);
 form.addEventListener('submit',async e=>{e.preventDefault();submit.disabled=true;results.textContent='Ищем…';try{const data=await invoke('search_catalog',{query:input.value,kind});results.replaceChildren();for(const hit of data.hits||data.projects||[]){const card=document.createElement('article');const title=document.createElement('h3');title.textContent=hit.title;const description=document.createElement('p');description.textContent=hit.description;const install=document.createElement('button');install.textContent='Установить';install.addEventListener('click',async()=>{const p=profile();if(!p){editProfile();return;}const loader=kind==='resourcepack'?'minecraft':kind==='shader'?'iris':prompt('Загрузчик профиля (fabric, forge, quilt, neoforge)','fabric');if(!loader)return;install.disabled=true;try{message(await invoke('install_catalog',{profile:p,project:hit.project_id||hit.slug,gameVersion:p.version,loader,kind}));}catch(e){message(e);}finally{install.disabled=false;}});card.append(title,description,install);results.append(card);}}catch(e){results.textContent=String(e);}finally{submit.disabled=false;}});
}
function fit(){const scale=Math.min(innerWidth/1440,innerHeight/900);host.style.width='1440px';host.style.height='900px';host.style.transform=`scale(${scale})`;host.style.transformOrigin='top left';}
addEventListener('resize',fit);
