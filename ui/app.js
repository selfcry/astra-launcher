const button = document.querySelector('#install');
const play = document.createElement('button');
play.textContent = 'Играть';
button.after(play);
play.addEventListener('click', async () => {
  play.disabled = true;
  const status = document.querySelector('#status');
  status.textContent = 'Minecraft запускается…';
  try { status.textContent = await window.__TAURI_INTERNALS__.invoke('play_game', {profile: readProfile()}); }
  catch (error) { status.textContent = String(error); }
  finally { play.disabled = false; }
});
const article = document.querySelector('article');
const fields = {};
const logButton = document.createElement('button'); logButton.textContent = 'Показать лог'; article.append(logButton);
logButton.addEventListener('click', async () => { try { document.querySelector('#status').textContent = await window.__TAURI_INTERNALS__.invoke('read_log'); } catch (e) { document.querySelector('#status').textContent = String(e); } });
const loader = document.createElement('select');
for (const value of ['vanilla','fabric','quilt']) loader.add(new Option(value, value));
article.append(loader);
for (const [key, label, value, type] of [['name','Название профиля','Мой мир','text'],['nickname','Ник','Steve','text'],['java','Путь к Java (пусто — системная)','','text'],['ram','Память, МБ','2048','number']]) {
  const wrapper = document.createElement('label'); wrapper.textContent = label;
  const input = document.createElement('input'); input.type = type; input.value = value;
  wrapper.append(input); article.append(wrapper); fields[key] = input;
}
let selected = null;
let profiles = [];
const picker = document.createElement('select'); article.prepend(picker);
function readProfile() { return {id: selected || `profile-${Date.now()}`, name: fields.name.value, nickname: fields.nickname.value, java:fields.java.value, ram:Number(fields.ram.value), version:document.querySelector('#version').value.trim()}; }
function refresh() { picker.replaceChildren(new Option('Новый профиль','')); for (const p of profiles) picker.add(new Option(p.name, p.id)); picker.value = selected || ''; }
picker.addEventListener('change', () => { selected = picker.value || null; const p = profiles.find(p => p.id === selected); if (p) { for (const key of Object.keys(fields)) fields[key].value = p[key]; document.querySelector('#version').value = p.version; } });
const save = document.createElement('button'); save.textContent = 'Сохранить профиль'; article.append(save);
save.addEventListener('click', async () => { try { const p = readProfile(); const next = profiles.filter(x => x.id !== p.id).concat(p); await window.__TAURI_INTERNALS__.invoke('save_profiles',{profiles:next}); profiles = next; selected = p.id; refresh(); document.querySelector('#status').textContent = 'Профиль сохранён'; } catch (e) { document.querySelector('#status').textContent = String(e); } });
if (window.__TAURI_INTERNALS__) window.__TAURI_INTERNALS__.invoke('list_profiles').then(data => {profiles=data;refresh();}).catch(e => {document.querySelector('#status').textContent=String(e);});
button.addEventListener('click', async () => {
  const status = document.querySelector('#status');
  button.disabled = true;
  status.textContent = 'Скачиваем игру, библиотеки и ресурсы…';
  try {
    const result = await window.__TAURI_INTERNALS__.invoke('install_game', {version: document.querySelector('#version').value.trim(), loader: loader.value});
    document.querySelector('#version').value = result;
    status.textContent = `Версия ${result} установлена.`;
  } catch (error) { status.textContent = `Ошибка: ${String(error)}`; }
  finally { button.disabled = false; }
});
