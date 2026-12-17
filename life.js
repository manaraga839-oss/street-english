// Five encounters per district. Either opening leads to a different listening task.
const encounters=`Прокат на пляже|Board or kayak today?|Доска или каяк?|I'll take the board.|Grab a leash before you go.|Перед выходом возьми лиш для доски.|Where can I get a leash?|A kayak, please.|Life jackets are by the dock.|Спасательные жилеты у причала.|I'll grab a jacket there.
Пропал рюкзак|Where did you leave your bag?|Где ты оставил сумку?|By the showers.|Check the lost and found.|Загляни в бюро находок.|Where's the lost and found?|At the café.|The barista put it behind the counter.|Бариста убрал её за стойку.|I'll ask the barista.
Урок сёрфинга|Have you surfed before?|Ты уже занимался сёрфингом?|It's my first time.|Let's practice on the sand.|Давай потренируемся на песке.|Can you show me how to stand up?|I've been surfing for years.|The big waves are past the pier.|Большие волны за пирсом.|I'll paddle past the pier.
Фруктовый лёд|What flavor are you after?|Какой вкус хочешь?|Mango, please.|We're out of mango. Peach instead?|Манго закончилось. Может, персик?|Peach works for me.|Anything without sugar?|Try our sugar-free lime pops.|Попробуй наш лаймовый лёд без сахара.|I'll take a lime one.
Закат в кадре|Want me to take a picture?|Хочешь, я тебя сфотографирую?|Sure, use my phone.|Could you unlock it first?|Можешь сначала разблокировать телефон?|Sure, it's unlocked now.|Let's get one together.|Set the timer for ten seconds.|Поставь таймер на десять секунд.|Ten seconds should be enough.
Последний автобус|Where are you headed?|Куда направляешься?|Downtown.|The express just left. Take the local.|Экспресс только что уехал. Сядь на обычный автобус.|How often does the local run?|To the airport.|The airport shuttle stops across the street.|Шаттл в аэропорт останавливается через дорогу.|I'll cross at the lights.
Опоздание в офис|What's holding you up?|Что тебя задерживает?|I'm stuck in traffic.|Call in from your car once you've parked.|Подключись из машины, когда припаркуешься.|I'll call once I park.|The elevator broke down.|Use the stairs next to reception.|Воспользуйся лестницей рядом со стойкой регистрации.|Which floor do I need?
Номер в отеле|Anything wrong with your room?|Что-то не так с номером?|It's way too loud.|We can move you to a quieter floor.|Можем переселить вас на более тихий этаж.|I'd like to switch rooms.|The AC isn't working.|I'll send someone to fix it.|Я пришлю мастера для ремонта.|How soon can they fix it?
Кофе с собой|For here or to go?|Здесь или с собой?|To go, please.|Careful, the lid is loose.|Осторожно, крышка плохо держится.|Can I have another lid?|I'll stay.|Take a seat and we'll bring it over.|Присаживайтесь, мы всё принесём.|I'll sit by the window.
Посылка|Are you picking up or sending a package?|Забираете или отправляете посылку?|Picking one up.|I need to see your tracking number.|Мне нужен ваш номер отслеживания.|It's in my email.|I'd like to send this.|Put the box on the scale.|Поставьте коробку на весы.|How much does it weigh?
У входа в клуб|Are you on the list?|Ты в списке?|Yes, under Alex.|Show me your ID, please.|Покажи удостоверение личности.|Here's my driver's license.|No, can I still get in?|There are a few tickets left.|Ещё осталось несколько билетов.|How much is a ticket?
Заказ песни|Got any requests?|Есть музыкальные пожелания?|Play something upbeat.|I'll put on a dance track next.|Следующим поставлю танцевальный трек.|Let's hit the dance floor.|Can you slow it down?|I've got a ballad lined up.|У меня на очереди баллада.|A ballad sounds perfect.
Встреча с друзьями|Where should we meet?|Где встретимся?|By the stage.|Look for the red spotlight.|Ищи красный прожектор.|I can see the red light.|Outside the club.|I'll wait under the neon sign.|Подожду под неоновой вывеской.|I'll head outside.
Гардероб|What did you check in?|Что ты сдал в гардероб?|A denim jacket.|What's your ticket number?|Какой у тебя номерок?|Number forty-two.|A backpack.|Can you describe the bag?|Можешь описать сумку?|It's black with yellow straps.
После концерта|How are you getting home?|Как доберёшься домой?|I'll grab a cab.|The taxi stand is around the corner.|Стоянка такси за углом.|I'll walk around the corner.|My friend's picking me up.|Tell them the main road is closed.|Предупреди, что главная дорога закрыта.|I'll text them a detour.
Прогулка на лодке|Have you ever been on an airboat?|Ты уже катался на аэролодке?|No, never.|Put your ear protection on first.|Сначала надень защитные наушники.|Are these the earmuffs?|Lots of times.|Want the front row again?|Снова хочешь в первый ряд?|Yes, right up front!
Развилка|Which trail should we take?|По какой тропе пойдём?|The short one.|Follow the blue markers.|Следуй за синими метками.|I see a blue arrow.|Let's take the scenic route.|It's a two-hour hike.|Идти два часа.|Do we have time for two hours?
Наблюдаем за птицами|What are you looking for?|Что ты ищешь?|A heron.|There's one by the reeds.|Одна цапля у камышей.|I'll zoom in on the reeds.|My binoculars.|You left them on the bench.|Ты оставил бинокль на скамейке.|I'll go back to the bench.
Ливень|Is that thunder?|Это гром?|Yes, let's head back.|The visitor center is still open.|Центр для посетителей ещё открыт.|Let's wait inside the center.|No, that's an engine.|It must be the tour boat.|Наверное, это экскурсионный катер.|Let's watch it dock.
Ночёвка|Do you have a reservation?|У тебя есть бронь?|Yes, for two nights.|You're at campsite seven.|Вам досталась площадка номер семь.|How do I get to site seven?|No, any spots left?|Only the cabins are available.|Остались только домики.|What's the nightly rate for a cabin?
Потерянный телефон|What did you lose at the fair?|Что ты потерял на ярмарке?|My phone.|Try calling it from my phone.|Попробуй позвонить на него с моего телефона.|Thanks, I’ll dial my number.|My keys, too.|Someone turned in a key ring.|Кто-то сдал связку ключей.|Can I see the keys?
Колесо обозрения|When do you want to ride?|Когда хочешь прокатиться?|Right now.|The wait is about forty minutes.|Ждать примерно сорок минут.|That's a long line!|After dark.|The last ride starts at nine.|Последний сеанс начинается в девять.|We'll be back by nine.
Бросок кольца|Which prize do you want?|Какой приз ты хочешь?|The stuffed gator.|You'll need two more points.|Тебе нужно ещё два очка.|I'll try for those points.|The tiny keychain.|You've got enough tickets for that.|На него тебе хватает талонов.|Here are my tickets.
Сломанный автомат|What happened to the machine?|Что случилось с автоматом?|It ate my dollar.|I can give you a refund.|Могу вернуть деньги.|I'd like my dollar back.|The screen went dark.|I'll reboot it now.|Сейчас перезагружу его.|How long does a restart take?
На ярмарке|What smells so good?|Что так вкусно пахнет?|Fresh popcorn.|They sell it by the bucket.|Его продают в вёдрах.|Let's share a bucket.|Cinnamon rolls.|The next batch is still in the oven.|Следующая партия ещё в духовке.|When will they be ready?
На заправке|Filling up or just grabbing a drink?|Заправляешься или зашёл за напитком?|Filling up.|Which pump are you at?|У какой ты колонки?|Pump number four.|Just a drink.|The coolers are in the back.|Холодильники в глубине магазина.|I'll check the coolers.
Паром|One way or round trip?|В одну сторону или туда и обратно?|One way.|Your boarding pass is on your phone.|Посадочный талон у тебя в телефоне.|I'll open the app.|Round trip, please.|The last ferry back leaves at six.|Последний обратный паром уходит в шесть.|I'll catch the six o'clock ferry.
Рынок у причала|What can I get you?|Что вам предложить?|Some shrimp.|How many pounds do you need?|Сколько фунтов вам нужно?|Half a pound, please.|A whole fish.|Would you like it cleaned?|Почистить рыбу?|Yes, please remove the scales.
Аренда велосипеда|How long will you need it?|На сколько времени он тебе нужен?|Just an hour.|Bring it back by noon.|Верни его к полудню.|I'll be back before twelve.|All day.|Use this lock when you park.|Когда припаркуешься, используй этот замок.|What's the combination?
Маяк|Are you here for the tour?|Ты здесь на экскурсию?|Yes, with the group.|Meet your guide at the gate.|Встреться с гидом у ворот.|Is that our guide by the gate?|I'm just here for the view.|The best lookout is up the hill.|Лучшая смотровая площадка на холме.|Let's climb the hill.`.split('\n').map(r=>r.split('|'))

const slang=`I'm down.|Я за.|I'm willing to join.|Друзья|Pizza tonight? I'm down.
Hit me up.|Напиши или позвони мне.|Contact me.|Друзья|Hit me up after work.
My bad.|Моя ошибка.|That was my fault.|Друзья|My bad. I forgot the keys.
No worries.|Ничего страшного.|That's all right.|Неформально|No worries. Take your time.
Hang on.|Подожди.|Please wait.|Неформально|Hang on a second.
I'm beat.|Я вымотался.|I'm exhausted.|Друзья|I'm beat after that hike.
I gotta go.|Мне пора.|I have to leave.|Сокращения|I gotta go. My bus is here.
Wanna grab lunch?|Хочешь пообедать?|Do you want to get lunch?|Сокращения|Wanna grab lunch at noon?
I'm gonna head out.|Я собираюсь уходить.|I'm going to leave.|Сокращения|I'm gonna head out soon.
Kinda busy.|Немного занят.|Somewhat busy.|Сокращения|I'm kinda busy right now.
Gimme a minute.|Дай мне минуту.|Give me a minute.|Сокращения|Gimme a minute to think.
Lemme know.|Дай знать.|Let me know.|Сокращения|Lemme know when you're free.
What's up?|Как дела?|How are you doing?|Друзья|Hey, what's up?
That's dope!|Вот это круто!|That's excellent!|Сленг|That new track is dope!
I'm broke.|Я на мели.|I have no money.|Сленг|I'm broke until Friday.
It's on me.|Я угощаю.|I'll pay for it.|Неформально|Put your wallet away. It's on me.
Sounds good.|Отлично, договорились.|That works for me.|Неформально|Six o'clock sounds good.
Let's bounce.|Погнали отсюда.|Let's leave.|Сленг|It's getting late. Let's bounce.
Cut it out!|Прекрати!|Stop doing that!|Резко|Cut it out! That's annoying.
Back off!|Отстань!|Give me some space!|Резко|Back off! I need space.
BRB|Скоро вернусь.|Be right back.|Переписка|BRB, someone's at the door.
BTW|Кстати.|By the way.|Переписка|BTW, I found your bag.
IDK|Я не знаю.|I don't know.|Переписка|IDK what happened.
TBH|Если честно.|To be honest.|Переписка|TBH, I liked the first one.
FYI|К твоему сведению.|For your information.|Переписка|FYI, the shop is closed.
On my way.|Я уже в пути.|I'm on my way.|Неформально|I'm on my way to the pier.
Count me in.|Я с вами.|Include me in your plans.|Друзья|Beach trip? Count me in.
I'm all set.|У меня всё готово.|I'm ready.|Неформально|I'm all set for tomorrow.
Catch you later.|Увидимся позже.|See you later.|Друзья|Catch you later, Alex.
Take it easy.|Не напрягайся.|Relax.|Друзья|Take it easy this weekend.`.split('\n').map(s=>s.split('|'))
const themes=['Vice Sunset','Miami Night','Ocean Drive','Everglades','Neon Pink'],prices=[0,50,150,300,600],gates=[0,50,100,150,200,250]
const num=n=>Number.isSafeInteger(n)&&n>=0?n:0
function cleanLife(l={}){
 l=l||{}
 return {theme:num(l.theme)%5,paths:encounters.map((_,i)=>num(l.paths?.[i])%4),
 exams:Array.isArray(l.exams)?l.exams.filter(e=>e&&num(e.at)&&num(e.score)===e.score&&e.score<=20):[],
 days:Array.isArray(l.days)?l.days.filter(x=>typeof x==='string'&&/^\d{4}-\d+-\d+$/.test(x)):[],
 saved:Array.isArray(l.saved)?l.saved.filter(x=>typeof x==='string'):[],
 dict:num(l.dict),order:num(l.order),spoken:num(l.spoken),best:num(l.best),high:num(l.high)}
}
const state12=()=>cleanLife(data.life)
function day(at){const d=new Date(at);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function rank12(l=state12()){
 const classic=cityState(data.city).filter(Boolean).length
 const xp=mission12().bonus+data.log.length*10+data.practice.length*5+(classic+l.paths.filter(Boolean).length)*50+5*(l.dict+l.order+l.spoken)+l.exams.reduce((a,e)=>a+e.score*2,0)
 const days=new Set([...l.days,...data.log.concat(data.practice,data.academy?.history||[]).map(e=>day(e.time||e.at)),...cityState(data.city).filter(Boolean).map(day)])
 const date=new Date();let streak=0
 if(!days.has(day(date)))date.setDate(date.getDate()-1)
 while(days.has(day(date))){streak++;date.setDate(date.getDate()-1)}
 let record=0
 for(const key of days){
 const [y,m,v]=key.split('-').map(Number),d=new Date(y,m-1,v)
 d.setDate(d.getDate()-1)
 if(days.has(day(d)))continue
 let len=0;d.setDate(d.getDate()+1)
 while(days.has(day(d))){len++;d.setDate(d.getDate()+1)}
 record=Math.max(record,len)
 }
 return {xp,streak,record,level:1+Math.floor(xp/250),open:Math.max(xp,l.high)}
}
function saveLife(l,then,active=true,changes={}){
 if(active&&!l.days.includes(day(Date.now())))l.days.push(day(Date.now()))
 const r=rank12(l);l.high=r.open;l.best=Math.max(l.best,r.record)
 return commit({...changes,life:l},then)
}
function awardList(l,r){
 const n=l.paths.filter(Boolean).length,visits=l.paths.filter(x=>x===3).length,top=Math.max(0,...l.exams.map(x=>x.score))
 const rows=[['Первые шаги',data.log.length,1],['В ритме',data.log.length,25],['Сотня',data.log.length,100],['На связи',Math.max(l.best,r.record),3],['Неделя',Math.max(l.best,r.record),7],['Первая сцена',n,1],['Свой в городе',n,5],['Полпути',n,15],['Все районы',n,30],['Другой путь',visits,1],['Обе стороны',visits,30],['Слух',l.dict,1],['Диктор',l.dict,10],['Стенограф',l.dict,50],['Конструктор',l.order,5],['Свободная речь',l.spoken,10],['Первый экзамен',l.exams.length,1],['Сессия',l.exams.length,5],['Зачёт',top,16],['Без ошибок',top,20],['Глаголы',data.practice.filter(e=>e.kind==='verbs'&&e.known).length,10],['Ночной город',r.open,50],['Побережье',r.open,150],['Заповедник',r.open,300],['Неон',r.open,600]]
 const units=rows.map((_,i)=>i<3?'оценок':i<5?'дней подряд':i<9?'историй':i<11?'историй с обеими ветками':i<14?'верных фраз в диктанте':i===14?'собранных фраз':i===15?'ответов в Real English':i<18?'экзаменов':i<20?'баллов за экзамен':i===20?'верных ответов по глаголам':'XP')
 return rows.map(([name,value,goal],i)=>({name,value,goal,unit:units[i],won:value>=goal,icon:[...'★◆♜☼☽✦✈◐♛↺∞♫♬✎▦☏⚑♟♦♕✓☾≈♧♥'][i]}))
}
function profile12(){
 const l=state12(),r=rank12(l),list=awardList(l,r)
 view.insertAdjacentHTML('afterbegin',`<div class="passport"><div class="tag">УРОВЕНЬ ${r.level} · ${r.xp} XP</div><h2>${['Tourist','Local','Street Smart','Hustler','Vice Legend','City Icon'][[5,10,20,30,50].filter(t=>r.level>=t).length]}</h2>Серия · ${r.streak} дн. · Рекорд ${r.record} &nbsp; / &nbsp; Награды · ${list.filter(a=>a.won).length}/25<progress value="${r.xp%250}" max="250"></progress></div>
 <details class="panel"><summary>Достижения · 25</summary><div class="trophies">${list.map(a=>`<div class="${a.won?'won':''}"><b>${a.icon}</b>${a.name}<small>${a.won?'✓ '+a.goal:a.value+' / '+a.goal} ${a.unit}</small></div>`).join('')}</div><small>Считаются оценки, дни подряд, пройденные сюжеты, обе ветки, верные ответы, экзамены и XP.</small></details>
 <details id="themes" class="panel"><summary>Оформление · ${themes[l.theme]}</summary>${themes.map((name,i)=>`<button class="full skin" data-theme="${i}" data-skin="${i}" ${r.open<prices[i]?'disabled':''}>${name} · ${r.open<prices[i]?prices[i]+' XP':l.theme===i?'✓':'Выбрать'}</button>`).join('')}</details>`)
 all('[data-skin]',b=>b.onclick=()=>{l.theme=+b.dataset.skin;saveLife(l,()=>{render();$('#themes').open=true},false)})
}
function openZone(i,open=rank12().open){
 return open>=gates[i]||cityState(data.city)[i]||state12().paths.slice(i*5,i*5+5).some(Boolean)
}
function mapMenu(){
 const l=state12(),r=rank12(l)
 all('[data-zone]',b=>{
 const i=+b.dataset.zone,count=l.paths.slice(i*5,i*5+5).filter(Boolean).length
 b.querySelector('b').textContent=openZone(i,r.open)?(count===5?'✓':count+'/5'):'◇'
 })
 const card=$('.map').nextElementSibling
 if(!openZone(zone,r.open)){
 card.innerHTML=`<h2>${stories[zone][0]}</h2>До открытия ещё ${gates[zone]-r.open} XP.<progress max="${gates[zone]}" value="${r.open}"></progress><p>За первый финал каждой истории даётся 50 XP.</p><button class="sun full" data-go="study">Тренировка</button>`;links();return
 }
 card.insertAdjacentHTML('beforebegin',`<div class="daily"><h3>${stories[zone][0]}</h3><span>${r.xp} XP</span></div>${encounters.slice(zone*5,zone*5+5).map((s,i)=>`<button data-ep="${zone*5+i}" class="full episode"><b>0${i+1} &nbsp; ${s[0]}</b><small>${['+50 XP','✓ 1/2','✓ 1/2','✓ 2/2'][l.paths[zone*5+i]]}</small></button>`).join('')}<h3>Классический диалог</h3>`)
 all('[data-ep]',b=>b.onclick=()=>{scene={ep:+b.dataset.ep};city();scrollTo(0,0)})
}
function addPhrase(b,en,ru,collectionName,explanation='',context=''){
 const c=normalize({english:en,russian:ru,explanation,context},collectionName)
 const done=()=>{b.disabled=true;b.textContent='✓ В словаре'}
 if(data.cards.some(x=>key(x)===key(c)))done()
 else commit({cards:[...data.cards,c]},done)
}
function episode(){
 const d=scene,s=encounters[d.ep],l=state12(),route=d.route,k=route?7:3
 view.innerHTML=`<button id="leave">‹ Карта</button><div class="panel"><div class="tag">${stories[zone][0]} / ${s[0]}</div><h2>${s[1]}</h2><details><summary>Перевод</summary>${s[2]}</details><button data-sound="${esc(s[1])}">▷ Слушать</button>
 ${route===undefined?`<p>Выбери, как продолжить разговор</p>${[0,1].map(i=>`<button class="full" data-path="${i}">${s[i?7:3]} ${l.paths[d.ep]&(1<<i)?'✓':''}</button>`).join('')}`:`<p class="bubble">${s[k]}</p><h2>${s[k+1]}</h2><button data-sound="${esc(s[k+1])}">▷ Слушать</button><button id="saveLine">＋ В словарь</button>
 <div id="task"></div>`}</div>`
 sounds();$('#leave').onclick=()=>{if(!busy){scene=null;city()}}
 if(route===undefined){all('[data-path]',b=>b.onclick=()=>{d.route=+b.dataset.path;episode()});return}
 $('#saveLine').onclick=e=>addPhrase(e.currentTarget,s[k+1],s[k+2],'Street Stories')
 const ask=step=>{
 const off=step?3:2
 $('#task').innerHTML=`<p>${step?'Как ответить по смыслу?':'Что сказал собеседник?'}</p>${shuffled([3,7]).map(i=>`<button class="full" data-choice="${i}">${s[i+off]}</button>`).join('')}<p id="feedback"></p>`
 all('[data-choice]',b=>b.onclick=()=>{
 if(+b.dataset.choice!==k){b.classList.add('wrong');b.disabled=true;$('#feedback').textContent='Попробуй ещё раз. Обрати внимание на «'+s[k+1]+'».';return}
 if(!step){ask(1);return}
 const first=!l.paths[d.ep];l.paths[d.ep]|=1<<route
 saveLife(l,()=>{$('#task').innerHTML=`<p>${s[k+2]}</p><b>${s[k+3]}</b><h2>Пройдено ${first?'+50 XP':'✓'}</h2><button id="returnCity" class="sun full">К карте</button>`;$('#returnCity').onclick=()=>{scene=null;city();scrollTo(0,0)}})
 })
 }
 ask(0)
}
let round12=null,recorder12=null,clip12=null,recordToken=0
function stopRecording(){
 recordToken++
 if(recorder12){if(recorder12.state!=='inactive')recorder12.stop();recorder12.stream.getTracks().forEach(t=>t.stop());recorder12=null}
 if(clip12){URL.revokeObjectURL(clip12);clip12=null}
}
function recordButton(){
 const b=$('#record12')
 b.onclick=async()=>{
 if(recorder12?.state==='recording'){recorder12.stop();return}
 stopRecording()
 const token=recordToken
 b.disabled=true
 let stream
 try{
 stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(token!==recordToken){stream.getTracks().forEach(t=>t.stop());return}
 const rec=recorder12=new MediaRecorder(stream),chunks=[]
 rec.ondataavailable=e=>chunks.push(e.data)
 rec.onstop=()=>{
 stream.getTracks().forEach(t=>t.stop())
 if(token!==recordToken)return
 clip12=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}))
 $('#play12').src=clip12;$('#play12').hidden=false;b.textContent='Записать ещё раз'
 }
 rec.start();b.disabled=false;b.textContent='■ Остановить'
 setTimeout(()=>{if(rec.state==='recording')rec.stop()},15000)
 }catch{stream?.getTracks().forEach(t=>t.stop());b.disabled=false;if(token===recordToken)speechMsg('Для записи нужен доступ к микрофону и поддержка MediaRecorder.')}
 }
}
function realEnglish(){
 const filters=[...new Set(slang.map(s=>s[3]))]
 view.innerHTML=`<h2>Real English</h2><p class="muted">Сравни разговорную и нейтральную фразы. Резкие выражения могут прозвучать грубо. Сокращения из переписки лучше оставить для чатов.</p><button class="full sun" id="talk">Проверить себя · 10</button><select id="style12" aria-label="Стиль речи"><option value="">Все выражения</option>${filters.map(x=>`<option>${x}</option>`).join('')}</select><div id="words12"></div>`
 function draw(){
 $('#words12').innerHTML=slang.map(([en,ru,plain,t,e],i)=>$('#style12').value&&$('#style12').value!==t?'':`<div class="panel"><div class="tag">${t}</div><h2>${en}</h2>${ru}<p class="muted">Нейтрально · ${plain}</p><p>${e}</p><button data-sound="${esc(e)}">▷ Пример</button> <button data-add="${i}">＋ В словарь</button></div>`).join('')
 sounds();all('[data-add]',b=>b.onclick=()=>{const [en,ru,plain,t,e]=slang[b.dataset.add];addPhrase(b,en,ru,'Real English',t+' · '+plain,e)})
 }
 $('#style12').onchange=draw;draw()
 $('#talk').onclick=()=>start12('spoken',shuffled(slang).slice(0,10).map(a=>choice12(a,slang,0,1,'Разговорная речь')))
}
function choice12(row,pool,front,back,label){
 const prompt=row[front],answer=row[back],wrong=shuffled([...new Set(pool.filter(a=>a[front]!==prompt).map(a=>a[back]).filter(x=>x!==answer))]).slice(0,3)
 return {prompt,answer,label,options:shuffled([answer,...wrong]),tip:row[2]||''}
}
function exam12(){
 const l=state12()
 view.innerHTML=`<h2>Экзамен</h2><div class="panel"><div class="tag">20 заданий · зачёт от 16</div><p>10 переводов, 5 разговорных фраз и 5 заданий по диалогам. Разбор после завершения. Расписание карточек не меняется.</p><button class="sun full" id="begin12">Начать экзамен</button></div><h3>Последние попытки</h3>${l.exams.slice(-10).reverse().map(e=>`<p>${new Date(e.at).toLocaleDateString('ru')} · ${e.score} / 20 · ${e.score*5}%</p>`).join('')||'<p>Пока нет результатов</p>'}`
 $('#begin12').onclick=()=>{
 const pairs=shuffled(data.cards.map(c=>[c.english,c.russian,c.explanation]))
 const unique=[],en=new Set(),ru=new Set()
 for(const a of [...pairs,...shuffled(slang)]){
 if(en.has(a[0].toLowerCase())||ru.has(a[1].toLowerCase()))continue
 unique.push(a);en.add(a[0].toLowerCase());ru.add(a[1].toLowerCase())
 }
 const lines=encounters.map(s=>[s[1],s[2],s[0]])
 const qs=unique.slice(0,10).map((a,i)=>choice12(a,unique,i%2,1-i%2,'Перевод'))
 const casual=shuffled(slang.filter(a=>!unique.slice(0,10).some(v=>v[0]===a[0])))
 const dialog=shuffled(lines.filter(a=>!unique.slice(0,10).some(v=>v[0]===a[0])))
 start12('exam',shuffled([...qs,...casual.slice(0,5).map(a=>choice12(a,slang,2,0,'Как сказать разговорно?')),...dialog.slice(0,5).map(a=>choice12(a,lines,0,1,'В городе'))]))
 }
}
const normalize12=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim().split(/\s+/).filter(Boolean)
function diff12(value,target){
 const a=normalize12(value),b=normalize12(target),m=a.length,n=b.length
 const d=Array.from({length:m+1},()=>new Uint16Array(n+1))
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)d[i][j]=a[i]===b[j]?1+d[i+1][j+1]:Math.max(d[i+1][j],d[i][j+1])
 let i=0,j=0,out=[]
 while(i<m||j<n){
 if(i<m&&j<n&&a[i]===b[j]){out.push(esc(a[i++]));j++}
 else if(i<m&&(j===n||d[i+1][j]>=d[i][j+1]))out.push('<del>'+esc(a[i++])+'</del>')
 else out.push('<ins>'+esc(b[j++])+'</ins>')
 }
 return {ok:m===n&&d[0][0]===m,html:out.join(' ')}
}
function writing12(){
 const dict=tab==='dict'
 const lists=[encounters.flatMap(s=>[[s[1],s[2]],[s[4],s[5]],[s[8],s[9]]]),slang.filter(s=>s[3]!=='Переписка').map(s=>[s[0],s[1]]),data.cards.map(c=>[c.english,c.russian]),data.cards.flatMap(c=>c.examples.map(e=>[e.english,e.russian]))].map(list=>list.filter(([a])=>a.length<201&&normalize12(a).length>=(dict?1:2)))
 view.innerHTML=`<h2>${dict?'Диктант':'Собери предложение'}</h2><div class="panel"><p>${dict?'Прослушай и запиши фразу. Регистр и знаки препинания можно пропустить. Апострофы в сокращениях важны.':'Нажимай на слова по порядку. Повторное нажатие сверху возвращает слово. Восстанови исходную фразу.'}</p><p class="muted">До 10 заданий · 5 XP за верный ответ</p>${lists.map((a,i)=>`<button class="full" data-pack="${i}" ${a.length?'':'disabled'}>${['Городские диалоги','Real English','Мой словарь','Примеры из словаря'][i]} · ${a.length}</button>`).join('')}</div>`
 all('[data-pack]',b=>b.onclick=()=>start12(tab,shuffled(lists[b.dataset.pack]).slice(0,10).map(([answer,tip])=>({answer,tip}))))
}
function start12(kind,items){
 round12={kind,items,answers:[],i:0};question12()
}
function question12(){
 stopRecording();scrollTo(0,0)
 const r=round12,q=r.items[r.i],exam=r.kind==='exam',dict=r.kind==='dict'
 if(!q)return finish12()
 const heading={exam:'Экзамен',dict:'Диктант',order:'Собери предложение',spoken:'Real English'}[r.kind]
 view.innerHTML=`<div class="daily"><h2>${heading}</h2><span>${r.i+1} / ${r.items.length}</span></div><progress max="${r.items.length}" value="${r.i}"></progress><div class="panel">
 ${q.options?`<div class="tag">${q.label}</div><h2>${esc(q.prompt)}</h2>${q.options.map((o,i)=>`<button class="full" data-answer="${i}">${esc(o)}</button>`).join('')}`:dict?`<button id="say12">▷ Слушать</button> <button id="slow12">×0.65 Медленно</button><form id="form12"><input id="typed12" placeholder="Напиши по-английски" aria-label="Твой ответ" lang="en" maxlength="240" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"><button class="sun full">Проверить</button></form><button class="full" id="skip12">Не знаю</button>`:`<h3>${esc(q.tip||'Восстанови фразу')}</h3><div id="picked"></div><div id="bank"></div><button id="check12" class="sun full">Проверить</button>`}
 <div id="mark12"></div><p class="muted" id="msg"></p></div>`
 function check(value){
 if(r.answers.length>r.i||busy)return
 const result=q.options?{ok:value===q.answer}:diff12(value,q.answer)
 r.answers.push({...q,value,ok:result.ok})
 if(exam){r.i++;question12();return}
 all('.panel button,.panel input',b=>b.disabled=true)
 $('#mark12').innerHTML=`<h3>${result.ok?'Верно!':'Правильный ответ'}</h3><b>${esc(q.answer)}</b><p>${esc(q.tip)}</p>${!result.ok&&result.html?`<p>${result.html}</p>`:''}<button id="listen12">▷ Эталон</button>${dict?' <button id="record12">Записать себя</button><audio id="play12" controls hidden></audio><p class="muted">До 15 секунд. Запись остаётся на устройстве до смены задания.</p>':''}<button id="next12" class="sun full">Дальше →</button>`
 $('#listen12').onclick=()=>speak(q.options?q.prompt:q.answer)
 if(dict)recordButton()
 $('#next12').onclick=()=>{r.i++;question12()}
 }
 if(q.options)all('[data-answer]',b=>b.onclick=()=>check(q.options[b.dataset.answer]))
 else if(dict){
 $('#say12').onclick=()=>speak(q.answer)
 $('#slow12').onclick=()=>speak(q.answer,false,.65)
 $('#form12').onsubmit=e=>{e.preventDefault();if(text($('#typed12').value))check($('#typed12').value)}
 $('#skip12').onclick=()=>check('')
 }else{
 const words=normalize12(q.answer),pool=shuffled(words.map((_,i)=>i)),chosen=[]
 const chip=i=>`<button data-chip="${i}">${esc(words[i])}</button>`
 function rebuild(){
 $('#picked').innerHTML=chosen.map(chip).join('')||'…';$('#bank').innerHTML=pool.filter(i=>!chosen.includes(i)).map(chip).join('')
 $('#check12').disabled=chosen.length!==words.length
 all('[data-chip]',b=>b.onclick=()=>{const i=+b.dataset.chip;if(chosen.includes(i))chosen.splice(chosen.indexOf(i),1);else chosen.push(i);rebuild()})
 }
 rebuild();$('#check12').onclick=()=>check(chosen.map(i=>words[i]).join(' '))
 }
}
function finish12(){
 const r=round12,l=state12(),miss=r.answers.filter(a=>!a.ok),score=r.items.length-miss.length,exam=r.kind==='exam'
 if(exam)l.exams.push({at:Date.now(),score})
 else l[r.kind]+=score
 view.innerHTML='<button id="retrySave">Сохранить результат</button>'
 const save=()=>saveLife(l,()=>{
 round12=null
 view.innerHTML=`<div class="passport"><div class="tag">${exam?(score>=16?'ЗАЧЁТ':'НУЖНО 16 ИЗ 20'):'ИТОГ'} · +${score*(exam?2:5)} XP</div><h2>${score} / ${r.items.length} · ${Math.round(score/r.items.length*100)}%</h2></div>
 <button class="sun full" id="repeat12">Ещё раз</button>${miss.length?'<h3>Разбор ошибок</h3>':'<p>Всё правильно!</p>'}${miss.map(a=>`<div class="panel"><b>${esc(a.prompt)}</b><p><del>${esc(a.value||'Пропуск')}</del></p><ins>${esc(a.answer)}</ins><p>${esc(a.tip)}</p></div>`).join('')}`
 $('#repeat12').onclick=()=>{render();scrollTo(0,0)}
 })
 $('#retrySave').onclick=save;save()
}
function mission12(){
 const counts=new Map(),seen=new Set(),now=day(Date.now())
 const row=t=>{const k=day(t);if(!counts.has(k))counts.set(k,[0,0,0,0]);return counts.get(k)}
 for(const e of data.log){
 const line=row(e.time)
 line[0]++
 if(!seen.has(e.id))line[1]++
 seen.add(e.id)
 }
 for(const e of data.practice){
 if(e.kind==='listen')row(e.time)[2]++
 if(e.kind==='verbs')row(e.time)[3]++
 }
 const goals=[10,5,5,5],gifts=[50,100,75,50],labels=['Оценить карточки','Изучить новые слова','Аудирование','Неправильные глаголы']
 const score=a=>goals.map((v,i)=>a[i]>=v)
 const current=counts.get(now)||[0,0,0,0],won=score(current),n=won.filter(Boolean).length
 let bonus=0
 for(const line of counts.values()){
 const flags=score(line)
 bonus+=gifts.reduce((a,g,i)=>a+(flags[i]?g:0),0)+(flags.every(Boolean)?100:0)
 }
 return {bonus,html:`<details class="missions"><summary>Миссии дня · ${n}/4</summary>${labels.map((v,i)=>`<button class="full episode" data-go="${['study','study','listen','verbs'][i]}"><b>${v} · ${Math.min(current[i],goals[i])}/${goals[i]}</b><small>${won[i]?'✓ ':''}+${gifts[i]} XP</small></button>`).join('')}<small>Ещё 100 XP за все четыре. Новым считается слово при первой оценке. Бонусы считаются по сохранённой истории.</small></details>`}
}
