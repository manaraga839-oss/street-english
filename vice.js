let scene=null,drill=null,verbIndex=0,zone=0
const all=(sel,fn)=>view.querySelectorAll(sel).forEach(fn)
function tile(t,l,d){return `<button class="home-tile" data-go="${t}"><b>${l}</b><small>${d}</small></button>`}
function links(){all('[data-go]',b=>b.onclick=()=>go(b.dataset.go))}
function cityState(c){return stories.map((s,i)=>Number.isFinite(c?.[i])?c[i]:0)}
function home(){
 const a=reviewLists(),n=scoped().filter(c=>!srs(c)).length,done=state12().paths.filter(Boolean).length
 const {xp,streak}=rank12()
 view.innerHTML=`<div class="poster"><div class="badge">СЕРИЯ · ${streak} ДН. &nbsp; / &nbsp; УР. ${1+Math.floor(xp/250)} · ${xp} XP</div>
 <h2>Street<br><i>Stories</i></h2><button class="sun" data-go="city">Карта города · ${done}/30 →</button></div>
 ${mission12().html}
 <button class="sun full" data-go="${a.late.length||n?'study':'recall'}">${a.late.length?'Тренировка · повторить '+a.late.length:n?'Тренировка · новые слова ('+n+')':'Вспомнить всё'} →</button>
 <div class="daily"><h3>Практика</h3>${modeSelect()}</div>
 <button data-go="questions" class="full qEntry"><b>Вопросы</b><small>Строить · понимать · отвечать →</small></button><div class="home-actions">${tile('dict','Диктант','Слушай и пиши')+tile('real','Real English','30 живых фраз')+tile('exam','Экзамен','20 вопросов')+tile('order','Собери фразу','Порядок слов')+tile('verbs','Неправильные глаголы','По 5 за раз')+tile('guide','English Academy','Шпаргалка и тесты')+tile('recall','Вспомнить всё','До 15 карточек')+tile('review','Повтор',a.soon.length+' в ближайшие сутки')}</div>
 <details class="panel"><summary>Ещё упражнения</summary><div class="home-actions">${tile('learn','Новые слова',n+' без оценки')+tile('listen','Аудирование','Узнай на слух')+tile('cloze','Заполни пропуск','По контексту')+tile('hard','Сложные слова','Работа над ошибками')+tile('audio','Аудиорежим','Слушай подряд')}</div></details>
 <button class="full" data-go="groups">Наборы · ${collections().length} &nbsp; / &nbsp; Объединить</button>`
 links()
}
function viceRender(){if(tab==='questions')Questions.menu();if(tab==='guide')showGuide();
 document.body.dataset.theme=state12().theme
 if(tab==='real')realEnglish()
 if(tab==='exam')exam12()
 if(['dict','order'].includes(tab))writing12()
 
 document.body.classList.toggle('profile',tab==='profile')
 if(tab==='profile'){
 view.innerHTML=`<h2>Профиль</h2><div class="home-actions">${tile('stats','Прогресс',data.cards.length+' карточек')+tile('groups','Наборы','Изменить или объединить')+tile('import','Импорт','Резервная копия')+tile('settings','Озвучка','Голос и скорость')+tile('reminders','Напоминания','Расписание')}</div><p class="muted">10 XP за оценку, 5 за дополнительную практику или верный ответ в Street Life, 2 за верный ответ на экзамене и 50 за первый финал истории. Новый уровень каждые 250 XP.</p><p class="tag">Street English 1.5 · Mission Passed</p>`;links();profile12()
 }
 if(tab==='city')city()
 if(tab==='groups'&&manageGroup===null)mergePanel()
 if(tab==='academy'&&!data.academy.pack&&academyPage==='index')starter()
}
async function commit(change,next){
 if(busy)return
 busy=true
 const prev=data
 try{data={...data,...change};await write()}
 catch(e){data=prev;speechMsg('Не удалось сохранить. Проверь свободное место.');return}
 finally{busy=false}
 next()
}
function validUndo(u){
 return u&&text(u.target)&&Array.isArray(u.rows)&&u.rows.every(r=>Array.isArray(r)&&text(r[0])&&text(r[1]))&&Array.isArray(u.names)?{rows:u.rows,target:u.target,names:cleanGroups(u.names)}:null
}
function mergePanel(){
 const names=collections(),u=validUndo(data.mergeUndo)
 view.insertAdjacentHTML('afterbegin',`<details class="panel" id="combine"><summary>Объединить наборы</summary>${names.length<2?'<p>Нужно хотя бы два набора.</p>':names.map((n,i)=>`<label class="tick"><input type="checkbox" value="${i}">${esc(n)} · ${data.cards.filter(c=>c.collection===n).length}</label>`).join('')+`<label>Название общего набора<input id="dest" maxlength="100" placeholder="Новое или одно из выбранных"></label><p class="muted" id="estimate"></p><button class="sun full" id="join">Объединить</button>`}</details>${u?`<button class="full" id="unjoin">Отменить объединение «${esc(u.target)}»</button>`:''}`)
 if(u)$('#unjoin').onclick=()=>{
 const m=new Map(u.rows),back=data.cards.filter(c=>m.has(c.id)&&c.collection===u.target)
 if(!confirm(`Вернуть карточки в прежние наборы (${back.length})? Карточки, перенесённые вручную в другие наборы, останутся там.`))return
 const cards=data.cards.map(c=>m.has(c.id)&&c.collection===u.target?{...c,collection:m.get(c.id)}:c)
 commit({cards,groups:cleanGroups([...collections().filter(n=>n!==u.target||cards.some(c=>c.collection===n)),...u.names]),mergeUndo:null},render)
 }
 if(names.length<2)return
 function preview(){
 const selected=[...view.querySelectorAll('#combine :checked')].map(e=>names[e.value]),target=text($('#dest').value)
 const rows=data.cards.filter(c=>selected.includes(c.collection)).map(c=>[c.id,c.collection])
 const conflict=names.includes(target)&&!selected.includes(target)
 $('#estimate').textContent=conflict?'Выбери также существующий целевой набор.':`Наборов: ${selected.length} · карточек: ${rows.length}. Одинаковые карточки сохранятся вместе с оценками. Можно отменить последнее объединение.`
 $('#join').disabled=selected.length<2||!target||conflict
 $('#join').onclick=()=>{
 if(!confirm(`Заменить ${selected.length} набора одним «${target}»? Карточек: ${rows.length}.${u?' Предыдущее объединение уже нельзя будет отменить.':''}`))return
 commit({mergeUndo:{names:selected,rows,target},cards:data.cards.map(c=>selected.includes(c.collection)?{...c,collection:target}:c),groups:[...names.filter(n=>!selected.includes(n)),target]},()=>{navTrail=[];collection='';render()})
 }
 }
 $('#combine').oninput=preview;preview()
}
function verbDesk(){
 const verbs=data.cards.filter(c=>c.verb)
 if(drill)return quizVerb()
 verbIndex=Math.min(verbIndex,Math.max(0,verbs.length-1))
 const c=verbs[verbIndex],start=Math.floor(verbIndex/5)*5,batch=verbs.slice(start,start+5)
 view.innerHTML=`<h2>Неправильные глаголы</h2>${c?`<select aria-label="Урок" id="lesson">${verbs.map((v,i)=>i%5?'':`<option value="${i}" ${i===start?'selected':''}>Урок ${i/5+1} · ${esc(verbs.slice(i,i+5).map(a=>a.verb.base).join(', '))}</option>`).join('')}</select>
 <div class="daily">${batch.map((v,i)=>`<button class="pill ${v===c?'chosen':''}" data-pos="${start+i}">${esc(v.verb.base)}</button>`).join('')}</div>
 <div class="panel"><div class="tag">${esc(c.russian)}</div>
 ${[c.verb.base,c.verb.past,c.verb.participle].map((form,i)=>{
 const e=c.tags.includes('irregular-verb')?c.examples[i]:null
 return `<div class="vform"><button class="hear" aria-label="Слушать ${esc(form)}" data-sound="${esc(e?.english||form)}">▷</button><small>${['V1 · Базовая форма','V2 · Прошедшее время','V3 · После have / has / had'][i]}</small><h2>${esc(form)}</h2>${e?esc(e.english)+'<br><small>'+esc(e.russian)+'</small>':''}</div>`
 }).join('')}${c.verb.note?`<small>${esc(c.verb.note)}</small>`:''}</div>
 <button class="sun full" id="check5">Проверить урок · ${batch.length}</button>
 <button class="full" id="mixed">Все уроки · до 15 заданий</button>`:'<p>Начни с пяти частых глаголов. Все 50 уже в приложении, отдельный файл не нужен.</p>'}
 <button class="full" id="verbGuide">Как выбирать форму?</button>
 <button class="full" id="loadVerbs">＋ Добавить встроенный набор</button><button class="full" data-go="home">На главную</button><p id="msg"></p>`
 links()
 $('#verbGuide').onclick=()=>{verbGuideOpen=true;render()}
 $('#loadVerbs').onclick=async()=>{
 if(busy)return
 busy=true
 try{
 const incoming=parseImport(await (await fetch('./verbs.json')).text()),cards=data.cards.slice()
 let count=0
 for(const item of incoming){
 const found=cards.findIndex(v=>key(v)===key(item))
 if(found<0){cards.push(item);count++}
 else if(!cards[found].verb){cards[found]={...cards[found],verb:item.verb,examples:cards[found].examples.length?cards[found].examples:item.examples};count++}
 }
 busy=false
 await commit({cards},()=>{render();speechMsg('Добавлено или дополнено: '+count)})
 }catch{speechMsg('Не удалось открыть встроенный набор.')}finally{busy=false}
 }
 if(!c)return
 $('#lesson').onchange=e=>{verbIndex=+e.target.value;render()}
 all('[data-pos]',b=>b.onclick=()=>{verbIndex=+b.dataset.pos;render()})
 sounds()
 $('#check5').onclick=()=>beginQuiz(batch)
 $('#mixed').onclick=()=>beginQuiz(shuffled(verbs).slice(0,15))
}
function sounds(){all('[data-sound]',b=>b.onclick=()=>speak(b.dataset.sound))}
function beginQuiz(list){
 drill={list:shuffled(list),i:0,miss:[]};render();scrollTo(0,0)
}
function quizVerb(){
 const d=drill,c=d.list[d.i]
 if(!c){
 view.innerHTML=`<h2>Верно ${d.i-d.miss.length} из ${d.i}</h2>${d.miss.map(v=>`<p>${esc([v.verb.base,v.verb.past,v.verb.participle].join(' → '))}</p>`).join('')}${d.miss.length?'<button class="sun full" id="again">Повторить ошибки</button>':''}<button class="full" id="finish">К урокам</button>`
 if($('#again'))$('#again').onclick=()=>beginQuiz(d.miss)
 $('#finish').onclick=()=>{drill=null;render()};return
 }
 const v=c.verb,forms=[v.base,v.past,v.participle]
 let item=null
 for(const i of shuffled([1,2,0])){
 const e=c.examples[i]
 if(!e||!c.tags.includes('irregular-verb'))continue
 for(const f of (i===0&&v.base==='be'?'am/is/are':forms[i]).split('/')){
 const m=maskExample(e.english,f.trim())
 if(m){item={...m,e,i};break}
 }
 if(item)break
 }
 const x=item||{prompt:'V2 · '+v.base,answer:v.past,i:1}
 const options=shuffled([x.answer,...shuffled([...new Set([...forms,'take','made','go','see'])].filter(f=>!f.split('/').some(z=>z.trim().toLowerCase()===x.answer.toLowerCase()))).slice(0,2)])
 view.innerHTML=`<div class="tag">ПРОВЕРКА · ${d.i+1} / ${d.list.length}</div><div class="panel"><small>${esc(v.base)} · ${esc(c.russian)} · ${["Present Simple","Past Simple","Present Perfect"][x.i]}</small><h2>${esc(x.prompt)}</h2>${options.map((f,i)=>`<button class="full" data-opt="${i}">${esc(f)}</button>`).join('')}<div id="result"></div></div><button id="finish">К урокам</button>`
 $('#finish').onclick=()=>{if(!busy){drill=null;render()}}
 all('[data-opt]',b=>b.onclick=()=>{
 const known=options[b.dataset.opt]===x.answer
 commit({practice:[...data.practice,{kind:'verbs',known,id:c.id,time:Date.now()}]},()=>{
 if(!known)d.miss.push(c)
 all('[data-opt]',el=>{el.disabled=true;if(options[el.dataset.opt]===x.answer)el.classList.add('right');else if(el===b)el.classList.add('wrong')})
 $('#result').innerHTML=`<p>${known?'Верно!':'Правильный ответ — '+esc(x.answer)} · ${['Настоящее время','V2 для Past Simple','V3 для Perfect'][x.i]}</p><b>${esc(x.e?.english||v.past)}</b><p>${esc(x.e?.russian)}</p><button class="sun full" id="next">Дальше →</button>`
 $('#next').onclick=()=>{d.i++;render()}
 })
 })
}
const stories=[
['Ocean Beach','Прокат на пляже','Майя',23,20,
["How long do you need the board for?","На сколько тебе нужна доска?","Just for an hour.","In an hour.","For — длительность. In an hour — через час."],
["Want a locker for your things?","Нужен шкафчик для вещей?","Yes, please. How much is it?","Yes, how many is it?","How much спрашивает о цене."],
["Five bucks. Cash or card?","Пять баксов. Наличные или карта?","I'll pay by card.","I'll pay on card.","By card — картой. In cash — наличными."]],
['Downtown','Последний автобус','Лео',54,34,
["Where are you headed?","Куда направляешься?","I'm heading downtown.","I got here yesterday.","Head downtown — ехать в центр."],
["The express just left. Can you wait?","Экспресс только что уехал. Можешь подождать?","Sure. When's the next one?","No, I left yesterday.","The next one заменяет the next bus."],
["In ten minutes. Do you need a ticket?","Через десять минут. Нужен билет?","No, I've got a pass.","No, I am a pass.","I've got — у меня есть. A pass — проездной."]],
['Neon Mile','У входа в клуб','Джей',81,17,
["Are you on the list?","Ты в списке?","Yes, under Alex.","Yes, beneath the table.","Under Alex — на имя Алекс."],
["Can I see your ID?","Покажешь удостоверение личности?","Sure, here you go.","Sure, I saw yours.","Here you go говорят, когда что-то передают."],
["Your friends are upstairs. Enjoy the show!","Друзья наверху. Хорошего концерта!","Thanks, I'll head up.","Thanks, I'll go downstairs.","Head up — подняться. Downstairs — вниз."]],
['Wetlands','Прогулка на лодке','Рэй',19,65,
["Have you ever been on an airboat?","Ты когда-нибудь катался на аэролодке?","No, it's my first time.","No, I'm first time.","It's my first time — я впервые."],
["Put your life jacket on, please.","Надень спасательный жилет, пожалуйста.","How do I fasten it?","How do I faster it?","Fasten — застегнуть. Faster — быстрее."],
["Like this. Ready to go?","Вот так. Готов отправляться?","All set!","All day long!","All set — всё готово."]],
['Gellhorn','Потерянный телефон','Руби',49,81,
["What did you lose at the fair?","Что ты потерял на ярмарке?","I lost my phone.","I lose it yesterday.","Lost — прошедшая форма lose."],
["Where did you last see it?","Где ты видел его в последний раз?","By the Ferris wheel.","During the Ferris wheel.","By здесь означает рядом с."],
["Is this yours?","Это твоё?","Yes, that's mine!","Yes, that's my!","Mine употребляется самостоятельно, my — перед существительным."]],
['Marina','На заправке','Сэм',80,59,
["Filling up or just grabbing a drink?","Заправляешься или просто зашёл за напитком?","Just a drink, thanks.","I drank it yesterday.","Grab a drink — взять что-нибудь попить."],
["We're out of cola. How about iced tea?","Кола закончилась. Как насчёт холодного чая?","Sounds good. How much?","Sounds good. How old?","We're out of — у нас закончилось."],
["Two dollars. Need a receipt?","Два доллара. Нужен чек?","No, thanks. Keep the change.","No, thanks. Stay the change.","Keep the change — сдачи не надо."]]]
function city(){if(scene?.ep!==undefined)return episode();
 const scores=cityState(data.city),s=stories[zone]
 if(!scene){
 view.innerHTML=`<div class="daily"><h2>Street Stories</h2><span>${state12().paths.filter(Boolean).length} / 30</span></div>
 <div class="map"><svg viewBox="0 0 360 280" preserveAspectRatio="none" aria-hidden="true">
 <defs><pattern id="grid" width="23" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)"><rect width="23" height="13" fill="#373055" stroke="#67507b" stroke-width="1"/></pattern></defs>
 <path fill="url(#grid)" stroke="#ff927d" stroke-width="2" d="M-5 0H224L215 41 240 72 211 135 151 148 126 197 91 208 81 280H-5Z M113 280L154 170 222 155 243 192 219 281Z M275 -3L251 61 277 105 249 158 283 209 316 184 307 127 342 67 328 -5Z"/>
 <path fill="none" stroke="#f8b88b" stroke-width="3" d="M0 140Q90 135 85 60T200 96L288 46 279 150Q288 192 177 226L46 171 38 281M189 0L191 99 68 180"/>
 <path fill="none" stroke="#69ecdb" stroke-dasharray="4 5" d="M124 280Q122 136 230 142T231 0M350 269L322 149 360 85"/></svg>
 ${stories.map(([name,,,x,y],i)=>`<button aria-pressed="${zone===i}" data-zone="${i}" style="left:${x}%;top:${y}%"><b>${scores[i]?'✓':'0'+(i+1)}</b><small>${name}</small></button>`).join('')}</div>
 <div class="panel"><div class="tag">${s[0]} · ${s[2]}</div><h2>${s[1]}</h2><p>${scores[zone]?'История пройдена':'3 реплики · +50 XP за первое прохождение'}</p><button class="full sun" id="startStory">${scores[zone]?'Сыграть снова':'Начать диалог'} →</button></div>`
 mapMenu();all('[data-zone]',b=>b.onclick=()=>{zone=+b.dataset.zone;city()})
 $('#startStory').onclick=()=>{scene={i:0,errors:0};city()};return
 }
 const q=s[5+scene.i]
 view.innerHTML=`<button id="leave">‹ Карта</button><div class="panel"><div class="tag">${s[0]} / ${s[2]} · ${scene.i+1} из 3</div><h2>${q[0]}</h2><button data-sound="${esc(q[0])}">▷ Слушать</button><details><summary>Перевод</summary>${q[1]}</details>${shuffled([2,3]).map(i=>`<button class="full" data-reply="${i}">${q[i]}</button>`).join('')}<div id="reply"></div></div>`
 sounds()
 $('#leave').onclick=()=>{if(!busy){scene=null;city()}}
 all('[data-reply]',b=>b.onclick=()=>{
 if(b.dataset.reply==='3'){b.disabled=true;b.classList.add('wrong');scene.errors++;$('#reply').textContent='Попробуй ещё раз. '+q[4];return}
 all('[data-reply]',a=>a.disabled=true);b.classList.add('right')
 $('#reply').innerHTML=`<p>${q[4]}</p><button class="full" id="savePhrase">＋ В словарь</button><button class="sun full" id="more">${scene.i===2?'Завершить':'Дальше →'}</button>`
 $('#savePhrase').onclick=()=>{
 const c=normalize({english:q[0],russian:q[1],explanation:q[4],examples:[{english:q[2],russian:translations[zone][scene.i]}]},'Street Stories')
 const saved=()=>{$('#savePhrase').textContent='✓ В словаре';$('#savePhrase').disabled=true}
 if(data.cards.some(a=>key(a)===key(c)))saved();else commit({cards:[...data.cards,c]},saved)
 }
 $('#more').onclick=()=>{
 if(busy)return
 if(scene.i<2){scene.i++;city();return}
 const fresh=!scores[zone];scores[zone]=Date.now()
 commit({city:scores},()=>{view.innerHTML=`<div class="panel"><div class="tag">${s[0]}</div><h2>Миссия выполнена ${fresh?'+50 XP':'✓'}</h2><p>С первой попытки · ${3-scene.errors} из 3</p><button class="sun full" id="mapReturn">К карте</button></div>`
 $('#mapReturn').onclick=()=>{scene=null;zone=(zone+1)%6;city()}})
 }
 })
}
const translations=[['Всего на час.','Да, пожалуйста. Сколько стоит?','Я заплачу картой.'],['Еду в центр.','Конечно. Когда следующий?','Нет, у меня проездной.'],['Да, на имя Алекс.','Конечно, вот.','Спасибо, я поднимусь.'],['Нет, я впервые.','Как его застегнуть?','Всё готово!'],['Я потерял телефон.','У колеса обозрения.','Да, это моё!'],['Только напиток, спасибо.','Отлично. Сколько стоит?','Нет, спасибо. Сдачи не надо.']]
function starter(){
 view.insertAdjacentHTML('afterbegin','<button class="full sun" id="starter">Начать мини-курс · 3 урока</button>')
 $('#starter').onclick=()=>{
 const lessons=[
 ['Привычки','Для регулярных действий используй Present Simple. С he, she, it добавляй -s или -es.','I work / She works','She works here every day.','Она работает здесь каждый день.','She ___ here every day.','works','work'],
 ['Вчера','Для законченного действия в прошлом используй Past Simple. У неправильных глаголов нужна вторая форма.','I went / Did you go?','We went to the beach yesterday.','Вчера мы ходили на пляж.','We ___ there yesterday.','went','gone'],
 ['Опыт','Когда важно, был ли такой опыт к настоящему моменту, используй Present Perfect.','have / has + V3','Have you ever seen a shark?','Ты когда-нибудь видел акулу?','Have you ever ___ a shark?','seen','saw']
 ].map(([title,rule,formula,en,ru,prompt,a,b],i)=>({id:'vice'+i,title,rule,formula,group:'Времена',pages:'Street English',examples:[{en,ru}],questions:[{prompt,options:i===1?[b,a]:[a,b],correct:i===1?1:0,feedback:rule}]}))
 commit({academy:cleanAcademy({pack:{academy_version:1,id:'vice-start',title:'Три времени',lessons}})},render)
 }
}
