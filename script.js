const STUDENTS = [
  // Мальчики (1–13)
  { id: 1, name: 'Азметов Руслан', gender: 'm', photo: 'photos/1.jpg' },
  { id: 2, name: 'Артонкин Артем', gender: 'm', photo: 'photos/2.jpg' },
  { id: 3, name: 'Баракин Арсений', gender: 'm', photo: 'photos/3.jpg' },
  { id: 4, name: 'Афанасьев Павел', gender: 'm', photo: 'photos/4.jpg' },
  { id: 5, name: 'Смирнов Серафим', gender: 'm', photo: 'photos/5.jpg' },
  { id: 6, name: 'Фитисов Леонид', gender: 'm', photo: 'photos/6.jpg' },
  { id: 7, name: 'Желтов Стас', gender: 'm', photo: 'photos/7.jpg' },
  { id: 8, name: 'Казаченко Тимофей', gender: 'm', photo: 'photos/8.jpg' },
  { id: 9, name: 'Можавьев Артемий', gender: 'm', photo: 'photos/9.jpg' },
  { id: 10, name: 'Карницкий Ян', gender: 'm', photo: 'photos/10.jpg' },
  { id: 11, name: 'Чубара Матвей', gender: 'm', photo: 'photos/11.jpg' },
  { id: 12, name: 'Ерошкин Тимофей', gender: 'm', photo: 'photos/12.jpg' },
  { id: 13, name: 'Дайбов Григорий', gender: 'm', photo: 'photos/13.jpg' },
  // Девочки (14–24)
  { id: 14, name: 'Азметова Лиля', gender: 'f', photo: 'photos/14.jpg' },
  { id: 15, name: 'Сапожникова Анастасия', gender: 'f', photo: 'photos/15.jpg' },
  { id: 16, name: 'Кузьмина Мария', gender: 'f', photo: 'photos/16.jpg' },
  { id: 17, name: 'Павлова Василиса', gender: 'f', photo: 'photos/17.jpg' },
  { id: 18, name: 'Рябова Алиса', gender: 'f', photo: 'photos/18.jpg' },
  { id: 19, name: 'Власова Дарья', gender: 'f', photo: 'photos/19.jpg' },
  { id: 20, name: 'Литвиненко Кира', gender: 'f', photo: 'photos/20.jpg' },
  { id: 21, name: 'Файзулина Дарья', gender: 'f', photo: 'photos/21.jpg' },
  { id: 22, name: 'Лисовая Анастасия', gender: 'f', photo: 'photos/22.jpg' },
  { id: 23, name: 'Масленкова Мария', gender: 'f', photo: 'photos/23.jpg' },
  { id: 24, name: 'Веркаускас Мария', gender: 'f', photo: 'photos/24.jpg' }
];
// IDs must stay stable once voting begins; update titles and covers freely.
// Имена четвёртой и пятой пары заполните здесь.
const DUOS = [
 {id:825,name:'Серафим и Тимофей',photo:'photos/duo1.jpg'},
 {id:826,name:'Алиса и Настя',photo:'photos/duo2.jpg'},
 {id:827,name:'Василиса и Даша',photo:'photos/duo3.jpg'},
 {id:828,name:'Тимофей и Арсений',photo:'photos/duo4.jpg'},
 {id:829,name:'Руслан и Артём',photo:'photos/duo5.jpg'}
];
const TRACKS = [
 {id:1425,title:'Туса Медуза',subtitle:'5opka, Вова Сладков, MellSher',cover:'photos/track1.jpg',audio:''},
 {id:1426,title:'ДИНАСТИЯ',subtitle:'VILLIAN, madk1d',cover:'photos/track2.jpg',audio:''},
 {id:1427,title:'67 (Six Seven)',subtitle:'Gazan',cover:'photos/track3.jpg',audio:''},
 {id:1428,title:'КУПЕР',subtitle:'SQWOZ BAB',cover:'photos/track4.jpg',audio:''}
];
const MOMENTS = [
 {id:1525,title:'Химическая реакция',subtitle:'',cover:'photos/moment1.jpg'},
 {id:1526,title:'Триумф 9 байт',subtitle:'',cover:'photos/moment2.jpg'},
 {id:1527,title:'Школьный дрифт',subtitle:'',cover:'photos/moment3.jpg'},
 {id:1528,title:'Королевский выход',subtitle:'',cover:'photos/moment4.jpg'}
];
const CONFIG = {
 mode:'live', SUPABASE_URL:'https://hxrksadhfhkasxdopdil.supabase.co', SUPABASE_ANON_KEY:'sb_publishable_Jjs58okX8AJYL1OP9IRwNg_49qyw2nE',
 nominations:[
 ['Shine King','Главный парень года','Титул для главного парня нашего 9 класса в этом году. Голосуем за того, кто задавал тон движухе, держал марку и заслужил авторитет среди всего класса.'],
 ['Shine Queen','Главная девчонка года','Главная героиня нашего 9 класса. Отдаём голос той, чья энергия, харизма и стиль сделали этот учебный год по-настоящему ярким.'],
 ['Shine Meme','Главный мем класса','Человек, без которого наши переписки и перемены были бы в два раза скучнее. Голосуем за главного генератора локальных рофлов, цитат и легендарных реакций.'],
 ['Shine AFK','Мастер чилла и невидимка','Легенда, чьё появление в школе воспринимается как редкое событие. Голосуем за того, кто умудряется оставаться в курсе всех дел, почти не выходя из режима AFK.'],
 ['Shine Two Pizzas','Специальная номинация','Особая локальная награда класса за самую легендарную историю, связанную с теми самыми двумя пиццами, щедростью или эпичным застольем года.'],
 ['Shine Aura','Максимальный вайб года','Награда за мощнейшую энергетику и харизму. Голосуем за человека, которому достаточно просто зайти в кабинет, чтобы атмосфера вокруг сразу поменялась.'],
 ['Shine Late','Опоздание года','Для кого расписание звонков — просто рекомендация. Отдаём голос за самые артистичные, регулярные и невозмутимые опоздания на уроки.'],
 ['Shine Duo','Неразлучный дуэт года','Два человека, которые весь год работали как единый механизм: одна парта, общие приколы и синхронные реакции. Голосуем за ключевого участника этого тандема.'],
 ['Shine MVP','Главный двигатель класса','Самый ценный игрок нашей команды. Голосуем за того, кто разруливает сложные вопросы, помогает остальным и реально тащит общие дела класса.'],
 ['Shine Chill','Абсолютное спокойствие','Воплощение полного дзена и железных нервов. Отдаём голос тому, кому абсолютно всё равно на панику вокруг ОГЭ, внезапные контрольные и любую суету.'],
 ['Shine Drip','Икона стиля года','Титул для того, кто превращает школьный коридор в подиум. Голосуем за самые продуманные образы, чувство вкуса и внимание к деталям.'],
 ['Shine Mystery','Главная загадка класса','Человек-интрига, о жизни которого за пределами школы мы знаем меньше всего. Голосуем за самого закрытого и непредсказуемого участника нашего класса.'],
 ['Shine Chess','Лучший шахматист','Главный гроссмейстер нашего 9 класса. Отдаём голос тому, кто просчитывает ходы наперёд, ставит красивые маты на переменах и держит всю доску в напряжении.'],
 ['Shine Track','Трек и вайб года','Выбери трек, который стал музыкальным символом нашего года и задавал настроение классу.'],
 ['Shine Moment','Момент и завоз года','Выбери историю или событие, которое весь класс будет вспоминать с улыбкой.']
 ].map(([title,shortDescription,fullDescription],i)=>({id:i+1,title,shortDescription,fullDescription,candidates:i===7?DUOS:i>=13?(i===13?TRACKS:MOMENTS).map(c=>({...c,name:c.title})):STUDENTS
 .filter(s=>i===0||i===12?s.gender==='m':i===1?s.gender==='f':true)
 .map(s=>({...s,studentId:s.id,id:(i+1)*100+s.id}))}))
};
const chessNotice='⚠️ ВАЖНО: между кандидатами пройдёт официальный турнир на Lichess!';
const $=id=>document.getElementById(id),live=CONFIG.mode==='live';
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
const scope=live?CONFIG.SUPABASE_URL:'preview',ballotKey='shine-portal-v3-'+scope,sentKey=ballotKey+'-sent';
let ballot={},activeIndex=0,busy=false,sent=store.get(sentKey)==='1',opener=null;
try{const saved=JSON.parse(store.get(ballotKey)||'{}');CONFIG.nominations.forEach(n=>{if(n.candidates.some(c=>c.id===saved?.[n.id]))ballot[n.id]=saved[n.id]})}catch{}
function node(tag,className,text){const e=document.createElement(tag);if(className)e.className=className;if(text!==undefined)e.textContent=text;return e}
function photo(c,mini=false){
 if(c.cover){
  const holder=node('span',mini?'mini-avatar':'media-placeholder',mini?'✦':(c.id<1500?'♫':'✦')+'  '+String(c.id%100-24).padStart(2,'0'));
  if(!mini)holder.append(node('span','cover-path',c.cover));
  const img=new Image();img.alt='';img.loading='lazy';let triedPng=false;
  img.onerror=()=>{if(!triedPng&&/\.jpg$/i.test(c.cover)){triedPng=true;img.src=c.cover.replace(/\.jpg$/i,'.png')}else img.remove()};img.src=c.cover;
  if(mini)holder.append(img);return {holder,img};
 }
 if(c.id>=825&&c.id<=829){const holder=node('span',mini?'mini-avatar':'portrait');const img=new Image();img.alt='';img.loading='lazy';img.src=c.photo;img.onerror=()=>img.remove();if(mini)holder.append(img);return {holder,img}}
 const holder=node('span',mini?'mini-avatar':'portrait');
 if(mini){holder.textContent=String(c.studentId).padStart(2,'0')}
 else{holder.append(node('span','slot-number',String(c.studentId).padStart(2,'0')),node('span','photo-path',c.photo))}
 const img=new Image();img.alt='';img.loading='lazy';img.src=c.photo;img.onerror=()=>img.remove();
 if(mini)holder.append(img);return {holder,img};
}
function render(){
 const count=Object.keys(ballot).length;
 $('progress-label').textContent=sent?'Бюллетень принят':'Выбрано: '+count+' из 15 номинаций';
 $('progress-meter').value=count;
 $('mode-label').textContent=live?'ГОЛОСОВАНИЕ КЛАССА':'ПРЕДПРОСМОТР • БЕЗ ОТПРАВКИ В БАЗУ';
 $('send').disabled=sent||busy||count!==15;
 $('send').textContent=sent?'ГОЛОСА ПРИНЯТЫ ✓':'ОТПРАВИТЬ ГОЛОСА ↗';
 const cards=CONFIG.nominations.map((n,i)=>{
 const card=node('article','nomination-card');
 if(i<2){const icon=node('span','royal-crown');icon.setAttribute('aria-hidden','true');icon.innerHTML=i===0?'<svg viewBox="0 0 120 120"><defs><linearGradient id="king-gold" x2="0" y2="1"><stop stop-color="#ffe2a2"/><stop offset=".45" stop-color="#ff9b12"/><stop offset="1" stop-color="#713008"/></linearGradient></defs><g fill="url(#king-gold)" stroke="#ffd38a" stroke-width="2"><path d="M56 6h8v9h9v8h-9v10h-8V23h-9v-8h9z"/><path d="M25 83C25 59 30 41 47 35l13 22 13-22c17 6 22 24 22 48z"/><path d="M18 82h84v13H18zM23 97h74v10H23z"/></g><path d="M60 58v24M38 50l11 32M82 50 71 82" fill="none" stroke="#6d2a06" stroke-width="4"/></svg>':'<svg viewBox="0 0 120 120"><defs><linearGradient id="queen-gold" x2="0" y2="1"><stop stop-color="#fff1b5"/><stop offset=".5" stop-color="#ffac16"/><stop offset="1" stop-color="#783207"/></linearGradient></defs><path d="M16 42 34 66 43 29 60 60 77 29 86 66 104 42 94 91H26z" fill="url(#queen-gold)" stroke="#ffd99a" stroke-width="3"/><path d="M24 94h72v10H24z" fill="url(#queen-gold)" stroke="#ffe3ac" stroke-width="2"/><g fill="#ff5317" stroke="#ffe1a0" stroke-width="2"><circle cx="43" cy="29" r="4"/><circle cx="77" cy="29" r="4"/><path d="m60 70 6 7-6 7-6-7z"/></g></svg>';card.append(icon)}
 card.append(node('span','number',String(n.id).padStart(2,'0')+' / '+n.candidates.length+' '+(n.id>=14?'варианта':n.id===2?'кандидаток':'кандидатов')),node('h3','',n.title.toUpperCase()),node('p','description',n.shortDescription));
 if(n.id===13)card.append(node('p','chess-notice',chessNotice));
 const c=n.candidates.find(c=>c.id===ballot[n.id]),status=node('div','selection'+(c?' has-vote':''));
 if(c){status.append(photo(c,true).holder,node('span','','✓ '+c.name))}else status.append(node('span','','Не выбрано'));
 const button=node('button','button '+(i<2?'orange':''),sent?'Посмотреть выбор':i<2?'ВЫБРАТЬ КАНДИДАТА':'ГОЛОСОВАТЬ');
 button.type='button';button.onclick=()=>openNomination(i,button);
 card.append(status,button);return card;
 });
 $('royals').replaceChildren(...cards.slice(0,2));$('carousel').replaceChildren(...cards.slice(2));
 $('thanks').hidden=!sent;
 $('thanks-description').textContent=live?'Спасибо. Все 15 голосов сохранены.':'Это пробный бюллетень. Реальные голоса в базу не отправлялись.';
}
function openNomination(i,trigger){
 activeIndex=i;opener=trigger||opener;
 renderCandidates();
 if(!$('candidate-dialog').open){$('candidate-dialog').showModal();document.body.classList.add('modal-open')}
 $('candidate-dialog').scrollTop=0;
}
function renderCandidates(){
 const n=CONFIG.nominations[activeIndex];
 $('modal-number').textContent=String(n.id).padStart(2,'0')+' / 15 • '+n.candidates.length+(n.id>=14?' варианта':' участников');
 $('modal-title').textContent=n.title;$('modal-description').textContent=n.fullDescription;
 $('chess-notice').textContent=n.id===13?chessNotice:'';$('chess-notice').hidden=n.id!==13;
 $('candidates').classList.toggle('media-candidates',n.id>=14);
 $('candidates').classList.toggle('duo-candidates',n.id===8);
 $('candidates').replaceChildren(...n.candidates.map(c=>{
 const b=node('button','candidate'+(ballot[n.id]===c.id?' selected':''));
 b.type='button';b.setAttribute('aria-label',c.name+(c.subtitle?' — '+c.subtitle:''));b.setAttribute('aria-pressed',String(ballot[n.id]===c.id));b.disabled=sent||(n.id===8&&!c.name);if(n.id===8&&!c.name)b.setAttribute('aria-label','Пара будет добавлена позже');
 const p=photo(c),label=node('span','candidate-name');label.append(node('span','candidate-title',c.name));if(c.subtitle)label.append(node('span','candidate-subtitle',c.subtitle));b.append(p.holder,p.img,label);
 b.onclick=()=>{if(sent)return;ballot[n.id]=c.id;store.set(ballotKey,JSON.stringify(ballot));
 $('candidates').querySelectorAll('.candidate').forEach(el=>{const selected=el===b;el.classList.toggle('selected',selected);el.setAttribute('aria-pressed',String(selected))});
 updateSelection();render();};
 return b;
 }));updateSelection();
}
function updateSelection(){
 const n=CONFIG.nominations[activeIndex],c=n.candidates.find(c=>c.id===ballot[n.id]);
 $('selection-label').textContent=c?'Твой выбор: '+c.name:'Выбери одного кандидата';
 $('save-next').disabled=!c;
 $('save-next').textContent=activeIndex===14?'Сохранить и закрыть ✓':'Сохранить и перейти к следующей номинации →';
}
function closeCandidates(){$('candidate-dialog').close()}
$('close-candidates').onclick=closeCandidates;
$('candidate-dialog').addEventListener('close',()=>{document.body.classList.remove('modal-open');const replacement=$('royals').querySelectorAll('button')[activeIndex];if(opener?.isConnected)opener.focus();else if(replacement)replacement.focus();else $('send').focus()});
$('save-next').onclick=()=>{if(!ballot[CONFIG.nominations[activeIndex].id])return;if(activeIndex<14)openNomination(activeIndex+1);else closeCandidates()};
for(const id of ['candidate-dialog','submit-dialog'])$(id).addEventListener('click',e=>{if(e.target!==$(id))return;const r=$(id).getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$(id).close()});
$('carousel-prev').onclick=()=>$('carousel').scrollBy({left:-$('carousel').clientWidth*.8,behavior:'smooth'});
$('carousel-next').onclick=()=>$('carousel').scrollBy({left:$('carousel').clientWidth*.8,behavior:'smooth'});
$('carousel').addEventListener('wheel',e=>{const track=$('carousel');if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.shiftKey)return;e.preventDefault();track.scrollLeft+=e.deltaY},{passive:false});
$('send').onclick=()=>{if(sent||busy||Object.keys(ballot).length!==15)return;if(live){$('submit-error').textContent='';$('submit-dialog').showModal();document.body.classList.add('modal-open');$('vote-code').focus()}else submitBallot('')};
$('close-submit').onclick=()=>$('submit-dialog').close();
$('submit-dialog').addEventListener('close',()=>{document.body.classList.remove('modal-open');$('send').focus()});
STUDENTS.forEach(s=>{const o=document.createElement('option');o.value=s.id;o.textContent=s.name;$('voter').append(o)});
async function deviceFingerprint(){
 let token=store.get('shine-device-token');if(!token){const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);token=Array.from(bytes,x=>x.toString(16).padStart(2,'0')).join('');store.set('shine-device-token',token)}
 const c=document.createElement('canvas');c.width=240;c.height=60;const ctx=c.getContext('2d');ctx.font='18px sans-serif';ctx.fillText('SHINE fingerprint ✦',3,25);
 let renderer='unavailable';try{const gl=document.createElement('canvas').getContext('webgl');const ext=gl&&gl.getExtension('WEBGL_debug_renderer_info');if(ext)renderer=gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)}catch{}
 const raw=[token,c.toDataURL(),renderer,screen.width,screen.height,navigator.platform,Intl.DateTimeFormat().resolvedOptions().timeZone].join('|');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(raw));return Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join('');
}
$('submit-form').onsubmit=e=>{e.preventDefault();submitBallot($('vote-code').value.trim())};
async function submitBallot(code){
 if(busy||sent)return;
 if(!CONFIG.nominations.every(n=>n.candidates.some(c=>c.id===ballot[n.id]))){$('status').textContent='Выбери кандидата во всех 15 номинациях.';return}
 busy=true;render();$('confirm-send').disabled=true;$('close-submit').disabled=true;
 try{
 if(live){
 if(!CONFIG.SUPABASE_URL||!CONFIG.SUPABASE_ANON_KEY)throw Error('Организатору нужно заполнить настройки Supabase в CONFIG.');
 if(!code)throw Error('Введи одноразовый код.');
 const response=await fetch(CONFIG.SUPABASE_URL.replace(/\/$/,'')+'/rest/v1/rpc/shine_submit',{method:'POST',headers:{apikey:CONFIG.SUPABASE_ANON_KEY,Authorization:'Bearer '+CONFIG.SUPABASE_ANON_KEY,'Content-Type':'application/json'},body:JSON.stringify({invite_code:code,voter_id:Number($('voter').value),pin:$('pin').value,device_hash:await deviceFingerprint(),ballot})});
 if(!response.ok)throw Error('Код недействителен или уже использован. Проверь код и подключение.');
 if(await response.json()!==true)throw Error('База не подтвердила приём. Обратись к организатору.');
 }
 sent=true;store.set(sentKey,'1');$('submit-dialog').close();$('status').textContent=live?'Все голоса приняты.':'Пробный бюллетень принят. Отправки в базу не было.';
 render();$('thanks').scrollIntoView({behavior:'smooth',block:'center'});$('thanks').focus({preventScroll:true});
 }catch(e){const text=e.message||'Не удалось отправить. Проверь подключение и повтори.';$('submit-error').textContent=text;$('status').textContent=text}
 finally{busy=false;$('confirm-send').disabled=false;$('close-submit').disabled=false;render()}
}
$('submit-dialog').addEventListener('cancel',e=>{if(busy)e.preventDefault()});
render();

// Decorative copper sculpture. No external dependency is required for voting.
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pointer={x:0,y:0};
document.addEventListener('pointermove',e=>{pointer.x=e.clientX/innerWidth-.5;pointer.y=e.clientY/innerHeight-.5},{passive:true});
let webgl=null;
function startThree(){
 if(webgl||!window.THREE)return;
 let renderer;
 try{
 const T=window.THREE,host=$('trophy');
 renderer=new T.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.3;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(34,1,.1,100);camera.position.set(0,.4,7.7);
 // Procedural studio environment: large bright panels create real metal reflections.
 const studio=new T.Scene();studio.background=new T.Color(0x120c0b);
 const panelMaterial=new T.MeshBasicMaterial({color:0xffbc7b});
 [[-3,2,0,2,6],[3,1,-1,1,7],[0,4,1,6,1]].forEach(([x,y,z,w,h])=>{const mesh=new T.Mesh(new T.PlaneGeometry(w,h),panelMaterial);mesh.position.set(x,y,z);mesh.lookAt(0,0,0);studio.add(mesh)});
 const pmrem=new T.PMREMGenerator(renderer),environment=pmrem.fromScene(studio,.08);scene.environment=environment.texture;pmrem.dispose();
 scene.add(new T.HemisphereLight(0xffc69b,0x16121d,2));
 [[0xff5e00,4,2,3,60],[0xffcc9e,-3,4,3,75],[0xff8800,0,-1,-3,70]].forEach(([color,x,y,z,intensity])=>{const light=new T.PointLight(color,intensity);light.position.set(x,y,z);scene.add(light)});
 const group=new T.Group();scene.add(group);
 const copper=new T.MeshPhysicalMaterial({color:0xe68139,metalness:1,roughness:.19,clearcoat:1,clearcoatRoughness:.16,envMapIntensity:1.8});
 const darkCopper=new T.MeshStandardMaterial({color:0x4a1c0b,metalness:.92,roughness:.24});
 const coreMat=new T.MeshStandardMaterial({color:0xff8800,emissive:0xff5e00,emissiveIntensity:3,metalness:.2,roughness:.2});
 const base=new T.Mesh(new T.CylinderGeometry(1.04,1.13,.32,8),darkCopper);base.position.y=-1.9;group.add(base);
 const tier=new T.Mesh(new T.CylinderGeometry(.78,.95,.24,8),copper);tier.position.y=-1.63;group.add(tier);
 const column=new T.Mesh(new T.CylinderGeometry(.32,.63,2.25,8),copper);column.position.y=-.41;group.add(column);
 for(let i=0;i<8;i++){const rib=new T.Mesh(new T.CylinderGeometry(.025,.045,2.1,8),darkCopper);const a=i*Math.PI/4;rib.position.set(.42*Math.cos(a),-.42,.42*Math.sin(a));group.add(rib)}
 const core=new T.Mesh(new T.OctahedronGeometry(.55,0),coreMat);core.scale.y=1.4;core.position.y=1.22;group.add(core);
 const ring=new T.Mesh(new T.TorusGeometry(.95,.065,16,120),copper);ring.rotation.set(.8,.35,.35);ring.position.y=1.22;group.add(ring);
 host.append(renderer.domElement);$('fallback').hidden=true;
 webgl={renderer,scene,camera,group,core,host};
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer.domElement.remove();webgl=null;$('fallback').hidden=false});
 }catch{if(renderer)renderer.dispose();$('fallback').hidden=false}
}
window.addEventListener('three-ready',startThree);startThree();
const fallback=$('fallback'),fc=fallback.getContext('2d'),embers=$('embers'),ec=embers.getContext('2d');
function size(canvas,w,h,d){const x=Math.round(w*d),y=Math.round(h*d);if(canvas.width!==x||canvas.height!==y){canvas.width=x;canvas.height=y}}
let last=0;
function animate(t){
 requestAnimationFrame(animate);if(document.hidden||t-last<32)return;last=t;
 const time=reduced?0:t,d=Math.min(devicePixelRatio,1.5),w=innerWidth,h=innerHeight;
 size(embers,w,h,d);ec.setTransform(d,0,0,d,0,0);ec.clearRect(0,0,w,h);
 const glow=ec.createRadialGradient(w*.72,h*.35,0,w*.72,h*.35,w*.65);glow.addColorStop(0,'rgba(255,94,0,.09)');glow.addColorStop(1,'transparent');ec.fillStyle=glow;ec.fillRect(0,0,w,h);
 for(let i=0;i<65;i++){const x=(i*137.508+Math.sin(time/4500+i)*22)%w,y=(h-((i*83+time*(.012+(i%4)*.004))%h));ec.fillStyle=i%3?'#ff880090':'#ffbd7299';ec.shadowColor='#ff5e00';ec.shadowBlur=6;ec.beginPath();ec.arc(x,y, i%3===0?1.4:.7,0,Math.PI*2);ec.fill()}ec.shadowBlur=0;
 if(webgl){const {renderer,scene,camera,group,core,host}=webgl;const tw=host.clientWidth,th=host.clientHeight;if(renderer.domElement.width!==Math.round(tw*renderer.getPixelRatio())||renderer.domElement.height!==Math.round(th*renderer.getPixelRatio())){renderer.setSize(tw,th);camera.aspect=tw/th;camera.updateProjectionMatrix()}group.rotation.y=time/6500+pointer.x*.35;group.rotation.z=Math.sin(time/3500)*.05;group.position.y=Math.sin(time/1800)*.08;core.material.emissiveIntensity=2.5+Math.sin(time/1500)*.5;renderer.render(scene,camera)}
 else{const tw=fallback.clientWidth,th=fallback.clientHeight;size(fallback,tw,th,d);fc.setTransform(d,0,0,d,0,0);fc.clearRect(0,0,tw,th);fc.save();fc.translate(tw/2,th/2);fc.rotate(-.12+Math.sin(time/3500)*.06);const g=fc.createLinearGradient(-tw*.18,0,tw*.18,0);g.addColorStop(0,'#4a1c00');g.addColorStop(.35,'#b85518');g.addColorStop(.49,'#ffc783');g.addColorStop(.53,'#ff8800');g.addColorStop(.8,'#8a3006');g.addColorStop(1,'#ffad57');fc.shadowBlur=35;fc.shadowColor='#ff5e0070';fc.fillStyle=g;fc.beginPath();fc.moveTo(0,-th*.34);fc.lineTo(tw*.15,th*.1);fc.lineTo(0,th*.31);fc.lineTo(-tw*.15,th*.1);fc.closePath();fc.fill();fc.shadowBlur=0;fc.strokeStyle='#f98a35';fc.lineWidth=2;for(let i=0;i<2;i++){fc.beginPath();fc.ellipse(0,0,tw*.28,th*.12,.4+i*.5,0,Math.PI*2);fc.stroke()}fc.restore()}
}
requestAnimationFrame(animate);
