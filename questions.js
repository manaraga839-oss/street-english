// Local question practice. No dictionary entries or review scheduling.
const Questions=(()=>{
 const people=['I','you','he','she','we','they'],ru=['я','ты','он','она','мы','они']
 const role=['Ты спрашиваешь друга о себе','Ты спрашиваешь друга о нём самом','Ты спрашиваешь подругу о Максе','Ты спрашиваешь друга об Анне','Ты спрашиваешь друга о вас двоих','Ты спрашиваешь друга о соседях']
 const aux={
 be:['am','are','is','is','are','are'],past:['was','were','was','was','were','were'],
 do:['do','do','does','does','do','do'],have:['have','have','has','has','have','have']}
 const topics=['Состояние и место · be','Привычки · do / does','Прошлое · did','Сейчас · am / is / are + ing','В процессе тогда · was / were','Будущее · will','Планы · going to','Опыт · Have you (ever) been…?','Результат · have / has + V3','Длительность · have been + ing','Умение и совет · can / should','Кто или кого · who','Уточнения · what, where, when…','Вежливые вопросы','Раньше другого события · had']
 const modes={mix:'Всё вперемешку',build:'Собрать вопрос',type:'Написать вопрос',gap:'Вставить слово',meaning:'Понять вопрос',hear:'На слух',turn:'Переспросить собеседника',reply:'Ответить за собеседника',been:'Been · различить смысл'}
 const bank=[],cap=s=>s[0].toUpperCase()+s.slice(1),pick=xs=>xs[Math.floor(Math.random()*xs.length)]
 const verbs=`work works worked worked working|работаю работаешь работает работаем работают работал|at home|дома
study studies studied studied studying|учусь учишься учится учимся учатся учился|at the library|в библиотеке
train trains trained trained training|тренируюсь тренируешься тренируется тренируемся тренируются тренировался|at the gym|в спортзале
swim swims swam swum swimming|плаваю плаваешь плавает плаваем плавают плавал|in the pool|в бассейне
run runs ran run running|бегаю бегаешь бегает бегаем бегают бегал|in the park|в парке
play plays played played playing|играю играешь играет играем играют играл|tennis|в теннис
cook cooks cooked cooked cooking|готовлю готовишь готовит готовим готовят готовил|dinner|ужин
read reads read read reading|читаю читаешь читает читаем читают читал|the news|новости
watch watches watched watched watching|смотрю смотришь смотрит смотрим смотрят смотрел|TV|телевизор
clean cleans cleaned cleaned cleaning|убираю убираешь убирает убираем убирают убирал|the kitchen|кухню
practice practices practiced practiced practicing|практикую практикуешь практикует практикуем практикуют практиковал|English|английский
dance dances danced danced dancing|танцую танцуешь танцует танцуем танцуют танцевал|at the club|в клубе
shop shops shopped shopped shopping|покупаю покупаешь покупает покупаем покупают покупал|online|товары онлайн
walk walks walked walked walking|гуляю гуляешь гуляет гуляем гуляют гулял|by the river|у реки
drive drives drove driven driving|езжу ездишь ездит ездим ездят ездил|around town|по городу на машине
listen listens listened listened listening|слушаю слушаешь слушает слушаем слушают слушал|to music|музыку`.split('\n').map(s=>s.split('|'))
 const places=`Miami|Майами
London|Лондоне
New York|Нью-Йорке
Paris|Париже
Rome|Риме
Tokyo|Токио
Chicago|Чикаго
Los Angeles|Лос-Анджелесе
Florida|Флориде
Canada|Канаде
Spain|Испании
Mexico|Мексике
this museum|этом музее
that restaurant|том ресторане
this hotel|этом отеле
the new stadium|новом стадионе`.split('\n').map(x=>x.split('|'))
 const jobs=`finish finished|the report|закончил|отчёт
send sent|the email|отправил|письмо
buy bought|the tickets|купил|билеты
find found|the keys|нашёл|ключи
book booked|a room|забронировал|номер
pay paid|the bill|оплатил|счёт
see seen|this movie|посмотрел|этот фильм
close closed|the window|закрыл|окно
call called|the driver|вызвал|водителя
write written|the address down|записал|адрес
pack packed|the bags|собрал|сумки
take taken|a photo|сделал|фотографию
check checked|the price|проверил|цену
choose chosen|a seat|выбрал|место
lock locked|the door|запер|дверь
make made|a decision|принял|решение`.split('\n').map(x=>x.split('|'))
 const pastRu=(v,i)=>{
 if(i<3)return v
 const end=i===3?'а':'и'
 if(v==='помог')return 'помогл'+end
 if(v==='нашёл')return 'нашл'+end
 if(v==='запер')return 'заперл'+end
 if(v.endsWith('лся'))return v.slice(0,-2)+end+'сь'
 return v+end}
 function put(group,i,ask,meaning,base,help,slot=0,reply=''){
 bank.push({id:bank.length,group,i,q:cap(ask)+'?',ru:cap(meaning)+'?',base:base?cap(base)+'.':'',help,slot,reply})
 }
 for(const [i,p] of people.entries()){
 const u=ru[i],b=aux.be[i],was=aux.past[i],doV=aux.do[i],h=aux.have[i],did=pastRu('был',i),future=['буду','будешь','будет','будет','будем','будут'][i]
 const placeVerb=['нахожусь','находишься','находится','находится','находимся','находятся'][i]
 for(const [en,r] of places){
 const loc=(r==='Флориде'?'во ':'в ')+r
 put(0,i,b+' '+p+' in '+en+' now',u+' сейчас '+loc,p+' '+b+' in '+en+' now','Для места сейчас вынеси '+b+' перед '+p+'. Do не нужен.')
 put(0,i,was+' '+p+' in '+en+' last year',u+' '+did+' '+loc+' в прошлом году',p+' '+was+' in '+en+' last year','Last year задаёт прошлое. Для '+p+' нужна форма '+was+'.')
 for(const ever of [true,false]){
 put(7,i,h+' '+p+(ever?' ever':'')+' been to '+en,u+(ever?' когда-нибудь ':' уже ')+did+' '+loc,p+' '+h+' been to '+en,'Опыт до настоящего момента. '+cap(h)+' ставим перед '+p+', been — третья форма be. '+(ever?'Ever значит «когда-нибудь».':'Без ever вопрос тоже возможен. Контекст определяет период.'),0,'No, '+['you','I','he','she','we','they'][i]+' '+h+' never been to '+en+'.')
 }
 put(9,i,'how long '+h+' '+p+' been in '+en,'как долго '+u+' '+placeVerb+' '+loc,'','Been in описывает пребывание. How long спрашивает о длительности. В этой фразе нет действия с -ing.',2)
 }
 for(const [forms,rus,tail,rt] of verbs){
 const [v,vs,v2,v3,ing]=forms.split(' '),r=rus.split(' '),now=r[[0,1,2,2,3,4][i]],past=pastRu(r[5],i),plain=(doV==='does'?vs:v),inf=['работать','учиться','тренироваться','плавать','бегать','играть','готовить','читать','смотреть','убирать','практиковать','танцевать','покупать','гулять','ездить','слушать'][verbs.findIndex(a=>a[0]===forms)]
 const nowText=now+' '+rt,stem=p+' '+ing+' '+tail,plan=['собираюсь','собираешься','собирается','собирается','собираемся','собираются'][i]
 put(1,i,doV+' '+p+' '+v+' '+tail+' every week',u+' '+nowText+' каждую неделю',p+' '+plain+' '+tail+' every week','Привычка. Для '+p+' выбери '+doV+'. После него базовая форма '+v+', даже с he и she.')
 put(2,i,'did '+p+' '+v+' '+tail+' yesterday',u+' '+past+' '+rt+' вчера',p+' '+v2+' '+tail+' yesterday','Вчера — законченный период. Прошлое уже передаёт did, поэтому дальше '+v+'.')
 put(3,i,b+' '+stem+' right now',u+' сейчас '+nowText,p+' '+b+' '+ing+' '+tail+' right now','Процесс сейчас. Перенеси '+b+' в начало, оставь '+ing+' после '+p+'.')
 put(4,i,was+' '+stem+' at six yesterday',u+' '+past+' '+rt+' вчера в шесть',p+' '+was+' '+ing+' '+tail+' at six yesterday','Процесс в определённый момент прошлого. '+cap(was)+' + '+p+' + '+ing+'.')
 put(5,i,'will '+p+' '+v+' '+tail+' tomorrow',u+' '+future+' '+inf+' '+rt+' завтра',p+' will '+v+' '+tail+' tomorrow','Will одинаково для всех лиц. После подлежащего нужна V1 — '+v+'.')
 put(6,i,b+' '+p+' going to '+v+' '+tail+' tomorrow',u+' '+plan+' '+inf+' '+rt+' завтра',p+' '+b+' going to '+v+' '+tail+' tomorrow','План. Перед '+p+' ставим '+b+', затем going to и базовую форму.')
 put(9,i,'how long '+h+' '+p+' been '+ing+' '+tail,'как давно '+u+' '+nowText,'','How long + '+h+' + '+p+' + been + '+ing+'. Спрашиваем, как долго продолжается действие.',2)
 put(10,i,'can '+p+' '+v+' '+tail,['могу','можешь','может','может','можем','могут'][i]+' ли '+u+' '+inf+' '+rt,p+' can '+v+' '+tail,'Can уже выполняет роль помощника. Ставь его перед подлежащим, дальше V1.')
 put(10,i,'should '+p+' '+v+' '+tail,'стоит ли '+['мне','тебе','ему','ей','нам','им'][i]+' '+inf+' '+rt,p+' should '+v+' '+tail,'Вопрос о совете. Should + подлежащее + глагол без to.')
 put(12,i,'how often '+doV+' '+p+' '+v+' '+tail,'как часто '+u+' '+nowText,'','How often уточняет частоту. За ним идёт обычный вопрос с '+doV+'.',2)
 put(12,i,'why '+was+' '+stem,'почему '+u+' '+past+' '+rt+' в тот момент','','Why уточняет причину. Далее '+was+' и подлежащее, затем форма -ing.',1)
 put(12,i,'when did '+p+' last '+v+' '+tail,'когда '+u+' в последний раз '+past+' '+rt,'','When спрашивает о времени. После did и подлежащего ставь last и V1.',1)
 }
 for(const [forms,tail,r,rt] of jobs){
 const [v,v3]=forms.split(' '),result=pastRu(r,i)+' '+rt
 put(8,i,h+' '+p+' '+v3+' '+tail+' yet',u+' уже '+result,p+' '+h+' '+v3+' '+tail,'Важен результат к настоящему моменту. '+cap(h)+' + '+p+' + '+v3+'. В вопросе yet означает «уже».')
 put(14,i,'had '+p+' '+v3+' '+tail+' by noon yesterday',u+' уже '+result+' к полудню вчера',p+' had '+v3+' '+tail+' by noon yesterday','Результат к моменту в прошлом. Для всех лиц используем had + подлежащее + V3.')
 put(13,i,'do you know if '+p+' will '+v+' '+tail,'ты знаешь, '+['собираюсь','собираешься','собирается','собирается','собираемся','собираются'][i]+' ли '+u+' '+({finish:'закончить',send:'отправить',buy:'купить',find:'найти',book:'забронировать',pay:'оплатить',see:'посмотреть',close:'закрыть',call:'вызвать',write:'записать',pack:'собрать',take:'сделать',check:'проверить',choose:'выбрать',lock:'запереть',make:'принять'})[v]+' '+rt,'','Вопрос уже задан словами Do you know. После if оставь прямой порядок слов — '+p+' will '+v+'.',3)
 }
 }
 const pairs=`call called|позвонил|звонил|кому|мне тебе ему ей нам им
help helped|помог|помог|кому|мне тебе ему ей нам им
invite invited|пригласил|пригласил|кого|меня тебя его её нас их
meet met|встретил|встретил|кого|меня тебя его её нас их
see saw|видел|видел|кого|меня тебя его её нас их
text texted|написал|написал|кому|мне тебе ему ей нам им
thank thanked|поблагодарил|поблагодарил|кого|меня тебя его её нас их
ask asked|спросил|спросил|кого|меня тебя его её нас их`.split('\n')
 for(const line of pairs){
 const [forms,a,b,w,pron]=line.split('|'),[v,old]=forms.split(' ')
 people.forEach((p,i)=>{
 put(11,i,'who '+old+' '+['me','you','him','her','us','them'][i],'кто '+a+' '+pron.split(' ')[i],'','Who само выполняет действие. Для нейтрального вопроса в прошлом оставляем V2 без did.',1)
 put(11,i,'who did '+p+' '+v,w+' '+ru[i]+' '+pastRu(b,i),'','Действует '+p+'. Спрашиваем о другом человеке, поэтому who + did + '+p+' + '+v+'.',1)
 })
 }
 const add=`0|is it cold outside|на улице холодно|It is cold outside|Когда говорим о погоде, нужно it.
0|is it far from here|это далеко отсюда|It is far from here|С it используется is.
1|does it work offline|это работает без интернета|It works offline|Does забирает окончание -s у works.
2|did it rain yesterday|вчера шёл дождь|It rained yesterday|После did нужна базовая форма rain.
3|is it raining now|сейчас идёт дождь|It is raining now|С it используем is и глагол с -ing.
5|will it be warm tomorrow|завтра будет тепло|It will be warm tomorrow|После will оставь be.
7|has it ever been this hot here|здесь когда-нибудь было так жарко|It has been this hot here|Has + it + ever + been. Здесь been описывает состояние.
8|has it stopped raining|дождь перестал идти|It has stopped raining|Важен результат сейчас.
12|what time does the train leave|во сколько отправляется поезд||What time уточняет время по расписанию.
12|how much does it cost|сколько это стоит||How much — вопрос о цене.
12|how many tickets do we need|сколько билетов нам нужно||How many ставится перед исчисляемым существительным во множественном числе.
12|which bus goes downtown|какой автобус идёт в центр||Which bus — подлежащее. Вспомогательный глагол не нужен.
12|whose phone is this|чей это телефон||Whose спрашивает о принадлежности.
12|what did you buy|что ты купил||Покупатель известен, вопрос о покупке. Did + you + buy.
12|what happened here|что здесь произошло||What — подлежащее. После него сразу глагол в прошлом.
12|how do I get to the station|как мне добраться до вокзала||How помогает уточнить способ.
12|where are you going|куда ты идёшь||Движение сейчас. Where + are + you + going.
13|could you tell me where the station is|не подскажете, где вокзал||Внутри косвенного вопроса ставь the station перед is.
13|do you know what time it is|ты знаешь, который час||Сравни What time is it? и Do you know what time it is?
13|could you tell me when the bus leaves|не подскажете, когда отправляется автобус||Внутри вопроса вместо does the bus leave нужно the bus leaves.
13|do you know whether the shop is open|ты знаешь, открыт ли магазин||Whether означает «ли». Сохраняем порядок the shop is open.
7|have you never been abroad|неужели ты никогда не был за границей||Never в вопросе обычно передаёт удивление. Для нейтрального вопроса лучше ever.
7|haven't you been here before|разве ты здесь раньше не был||Отрицательный вопрос часто означает, что говорящий ожидал ответа «да».
9|how long have you been here|как давно ты здесь||Have been здесь обозначает пребывание, а не поездку туда и обратно.
9|how long has she been a doctor|как давно она работает врачом||После been стоит профессия. Это состояние, продолжающееся до сих пор.`
 for(const line of add.split('\n')){
 const [k,en,r,base,help]=line.split('|')
 put(+k,/^(is it|does it|did it|will it|has it)/.test(en)?6:7,en,r,base,help,/^(how long|what time|how much)/.test(en)?2:0)
 }
 const been=`Have you been to London?|Ты бывал в Лондоне?|Вопрос об опыте. Слово ever необязательно.|Ты сейчас в Лондоне?|Ты едешь в Лондон?
Have you ever been to London?|Ты когда-нибудь был в Лондоне?|Ever расширяет вопрос до опыта за весь рассматриваемый период.|Ты никогда не был в Лондоне.|Когда ты был в Лондоне?
I've been to London twice.|Я дважды бывал в Лондоне.|Twice указывает число поездок. I've = I have.|Я нахожусь в Лондоне два дня.|Я ни разу не был в Лондоне.
I've never been to London.|Я ни разу не был в Лондоне.|Never само даёт отрицание. Не добавляй not.|Я больше не живу в Лондоне.|Я не был в Лондоне вчера.
I've never been there.|Я там никогда не был.|Перед there, here и abroad предлог to не ставится.|Я никогда туда не поеду.|Меня там сейчас нет.
Have you never been here before?|Неужели ты здесь никогда не был?|Оттенок удивления. Нейтральный вариант — Have you ever been here before?|Когда ты здесь был?|Ты надолго здесь?
How long have you been here?|Как давно ты здесь?|Спрашивают о длительности текущего пребывания.|Сколько раз ты здесь бывал?|Когда ты уедешь?
She's been in Rome since May.|Она в Риме с мая.|She's здесь означает she has. Since задаёт начало периода.|Она съездила в Рим в мае и вернулась.|В мае она не была в Риме.
He's gone to the store.|Он ушёл в магазин и ещё не вернулся.|Gone to обычно означает, что человек пока отсутствует.|Он уже вернулся из магазина.|Он никогда не ходил в магазин.
He's been to the store.|Он уже сходил в магазин.|Been to обычно описывает завершённое посещение.|Он направляется в магазин.|Он работает в магазине.
Have you been waiting long?|Ты давно ждёшь?|Been + waiting передаёт процесс, который длится до настоящего момента или только что закончился.|Ты ждал вчера?|Тебе придётся долго ждать?
Have you been running?|Ты только что бегал?|Вопрос о недавней активности, например при виде запыхавшегося человека.|Ты когда-нибудь участвовал в марафоне?|Ты побежишь завтра?
I've been busy lately.|В последнее время я занят.|После been стоит прилагательное, а не глагол с -ing.|Я никогда не занят.|Я буду занят на следующей неделе.
Has she ever been late?|Она когда-нибудь опаздывала?|С she ставим has, late описывает состояние.|Она сейчас опаздывает?|Она никогда не опаздывала.
She's never been late.|Она ещё ни разу не опаздывала.|Never ставим между has и been.|Она уже опаздывает.|Она опоздала вчера.
Were you in Miami last year?|Ты был в Майами в прошлом году?|Закончившийся период last year требует Past Simple.|Ты когда-нибудь был в Майами?|Ты уже год в Майами?
Had you ever been there before that trip?|До той поездки ты там когда-нибудь бывал?|Had переносит точку отсчёта в прошлое.|Сколько продлится поездка?|Ты сейчас там?
I've never seen snow.|Я никогда не видел снега.|Never работает с любым V3. Здесь seen, поэтому been не нужен.|Я видел снег лишь раз.|Вчера не было снега.
Have you been there yet?|Ты там уже побывал?|Yet в конце вопроса часто означает «уже».|Когда ты туда поедешь?|Ты там ещё живёшь?
I haven't been there yet.|Я там пока не был.|Not yet подчёркивает ожидание, что это ещё может произойти.|Я никогда туда не поеду.|Я уже там был.
Have you ever been on a plane?|Ты когда-нибудь летал на самолёте?|On a plane — на борту самолёта. Речь об опыте.|Ты сейчас в самолёте?|Когда прибывает самолёт?
How many times have you been to Spain?|Сколько раз ты был в Испании?|How many times спрашивает о числе посещений.|Сколько времени ты живёшь в Испании?|Во сколько ты приехал в Испанию?
Has he been working all day?|Он весь день работает?|Has + been + working — длительный процесс.|Он когда-нибудь работал?|Он завтра работает весь день?
Have you ever been told that before?|Тебе когда-нибудь раньше это говорили?|Been + V3 здесь образует пассив. Действие направлено на собеседника.|Ты кому-нибудь уже это говорил?|Ты собираешься это рассказать?`.split('\n').map(s=>s.split('|'))
 const beenFill={1:'ever|never|yet|still',2:'been|went|be|going',3:'never|ever|not never|yet',4:'there|to there|at there|in there',6:'been|be|being|went',7:'since|for|during|at',8:'gone|been|go|went',9:'been|gone|went|was',10:'waiting|wait|waited|waits',13:'Has|Have|Did|Does',14:'never|ever|not never|did',15:'Were|Have|Are|Did',16:'Had|Did|Do|Will',17:'seen|saw|been|see',19:'yet|ever|never|since',22:'been|be|is|has',23:'told|telling|tell|saying'}
 const state=raw=>{
 const ids=a=>Array.isArray(a)?[...new Set(a.filter(n=>Number.isInteger(n)&&bank[n]))]:[]
 return {seen:ids(raw?.seen),miss:ids(raw?.miss),total:num(raw?.total),right:num(raw?.right),beenMiss:(Array.isArray(raw?.beenMiss)?raw.beenMiss:[]).filter(i=>Number.isInteger(i)&&been[i])}
 }
 let session=null,mode='mix',group=-1,person=-1,count=10,last=[]
 const stat=()=>state(data.questions)
 const buttons=(arr,selected)=>arr.map(([k,s])=>`<option value="${k}" ${String(selected)===String(k)?'selected':''}>${s}</option>`).join('')
 const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]/g,' ').trim().replace(/ +/g,' ')
 const swaps=new Map()
 const personPairs=new Map()
 for(const a of bank){
 if(a.i>5||!a.base||a.group===7&&a.q.includes(' ever '))continue
 const key=a.i+'|'+a.group
 const list=personPairs.get(key)||[]
 list.push(a)
 personPairs.set(key,list)
 }
 for(const [key,list] of personPairs){
 const [i,g]=key.split('|').map(Number)
 const from=[1,0,2,3,4,5][i]
 const before=personPairs.get(from+'|'+g)
 list.forEach((a,j)=>{
 const line=before[j]
 if(!line)return
 swaps.set(a.id,{said:line.base,role:['Макс говорит о тебе','Макс говорит о себе','Макс говорит о своём брате','Макс говорит об Анне','Макс говорит о вас двоих','Макс говорит о друзьях'][i],why:['Макс обращается к тебе. Его you меняется на I.','Макс говорит I о себе. Обращаясь к нему, скажи you.','Вы оба говорите о третьем лице. Оставь he.','Вы оба говорите об Анне. Оставь she.','Вы оба входите в группу. Оставь we.','Вы оба говорите о друзьях. Оставь they.'][i]})
 })
 }
 function pool(){
 return bank.filter(a=>(mode!=='turn'||swaps.has(a.id))&&(group===-1||a.group===group)&&(person===-1||person===a.i)&&(mode!=='reply'||a.i<6&&a.group!==13&&/^(Am|Is|Are|Was|Were|Have|Has|Had|Do|Does|Did|Can|Should|Will) /.test(a.q)))
 }
 function manual(){
 return `<details class="qhelp"><summary>Have been, ever или never?</summary>
 <p><b>Have / has been</b> — форма Present Perfect глагола be. Never добавляет смысл «ни разу». Оба слова могут быть в одной фразе.</p>
 ${[0,1,2,3,5,6,8,9,10,15].map(i=>`<div class="gaEx"><button data-sound="${esc(been[i][0])}">▷</button><b>${been[i][0]}</b><small>${been[i][1]} ${been[i][2]}</small></div>`).join('')}
 <p>Have you ever been to London? — No, I haven't. / No, I've never been there.</p><button id="qBeen" class="sun full">Отработать разницу</button></details>
 <details class="qhelp"><summary>Кто спрашивает и кто отвечает?</summary><p>Подлежащее определяет форму глагола. Когда ты спрашиваешь о друге напрямую, это you. Когда о нём говоришь с другим человеком — he.</p>
 <p>Ты → Макс <b>Are you ready?</b><br>Макс → ты <b>Yes, I am.</b></p><p>Ты → Анна <b>Is he ready?</b><br>Анна → ты <b>Yes, he is.</b></p>
 <p>Ты спрашиваешь о себе <b>Am I late?</b><br>Друг отвечает <b>No, you aren't.</b></p>
 <p>Когда we включает обоих собеседников, в ответе остаётся we. Для «я» и «ты» в русском переводе прошедшего времени выбран мужской род.</p></details>
 <details class="qhelp"><summary>Как собрать вопрос за три шага?</summary>
 <p>1. Уточни, что хочешь узнать. Where — где, when — когда, why — почему, how often — как часто. Для «да / нет» пропусти этот шаг.</p><p>2. Если есть be, can, will или have в Perfect, вынеси первый вспомогательный глагол перед подлежащим. В Simple с обычным глаголом добавь do, does или did.</p><p>3. После do, does, did верни глагол в базовую форму. <b>She went home → When did she go home?</b></p>
 <p><b>Who called you?</b> Кто тебе звонил? Само who совершает действие. <b>Who did you call?</b> Кому ты звонил? Действуешь ты.</p><p>Have в значении владения обычно требует do. <b>Do you have a car?</b> Для опыта <b>Have you ever had a car?</b></p></details>`
 }
 function menu(){
 const s=stat()
 view.innerHTML=`<div class="tag">STREET ENGLISH / QUESTION LAB</div><h2>Вопросы</h2>
 <div class="qintro"><b>Have you <em>ever</em> been to Miami?</b><br>Ты когда-нибудь был в Майами?<p>No, I've <em>never</em> been there.<br><small>Нет, я там ни разу не был.</small></p>
 <button id="quickBeen">Разобрать been →</button></div>
 <div class="qstats"><span>Вопросов пройдено <b>${s.seen.length} / ${bank.length}</b></span><span>Верно <b>${s.right} / ${s.total}</b></span></div>
 <label>Что тренируем<select id="qMode">${buttons(Object.entries(modes),mode)}</select></label>
 <div id="qFilters"><label>Время или конструкция<select id="qTopic">${buttons([[-1,'Все темы'],...topics.map((v,i)=>[i,v])],group)}</select></label>
 <label>О ком вопрос<select id="qPerson">${buttons([[-1,'Все лица'],...['I · о себе','you · о собеседнике','he · о нём','she · о ней','we · о нас','they · о них','it · о предмете или погоде','Другие конструкции'].map((v,i)=>[i,v])],person)}</select></label></div>
 <div class="qline"><select id="qCount" aria-label="Размер серии">${buttons([5,10,20,50].map(n=>[n,n+' заданий']),count)}</select><button class="sun" id="qStart">Начать →</button></div><small id="qSize"></small><details class="qhelp" id="qCompare"><summary>Одна фраза в разных временах</summary><div id="qTimes"></div></details>
 <button class="full" id="qMiss" ${s.miss.length+s.beenMiss.length?'':'disabled'}>Повторить ошибки · ${s.miss.length+s.beenMiss.length}</button>
 <h3>Под рукой</h3>${manual()}<button data-go="guide" class="full">Шпаргалка по грамматике</button>`
 links();sounds()
 function sync(){
 mode=$('#qMode').value;group=+$('#qTopic').value;person=+$('#qPerson').value;count=+$('#qCount').value
 const special=mode==='been',n=special?been.length:pool().length
 $('#qFilters').hidden=special;$('#qStart').disabled=!n
 $('#qSize').textContent=n?'В подборке '+n+' · в серии '+Math.min(count,n)+' без повторов':'Нет заданий для этого сочетания. Выбери все темы или все лица.'
 }
 for(const id of ['qMode','qTopic','qPerson','qCount'])$('#'+id).onchange=sync
 let pi=1,vi=0
 function compare(){
 const list=bank.filter(a=>a.i===pi)
 $('#qTimes').innerHTML='<label>Подлежащее<select id="qP">'+buttons(people.map((p,i)=>[i,p+' · '+ru[i]]),pi)+'</select></label><label>Действие<select id="qV">'+buttons(verbs.map((a,i)=>[i,a[0].split(' ')[0]+' '+a[2]]),vi)+'</select></label>'+[1,3,2,4,5,6,9,10].map(g=>{
 const a=list.filter(x=>x.group===g)[g===9?places.length+vi:g===10?2*vi:vi]
 return '<div class="gaEx"><button data-sound="'+esc(a.q)+'">▷</button><small>'+topics[g]+'</small><b>'+esc(a.q)+'</b><small>'+esc(a.ru)+'</small></div>'
 }).join('')
 $('#qP').onchange=e=>{pi=+e.target.value;compare()}
 $('#qV').onchange=e=>{vi=+e.target.value;compare()}
 sounds()
 }
 compare();sync();$('#qStart').onclick=()=>start();$('#qMiss').onclick=()=>start(true)
 $('#quickBeen').onclick=()=>{const el=$('.qhelp');el.open=true;el.scrollIntoView({block:'start'})}
 $('#qBeen').onclick=()=>{$('#qMode').value='been';sync();start()}
 }
 function start(weak=false){
 const s=stat()
 let tasks=weak?[...s.miss.map(id=>({id,kind:'build'})),...s.beenMiss.map(id=>({id,kind:'been'}))]:mode==='been'?been.map((_,id)=>({id,kind:'been'})):pool().map(a=>({id:a.id,kind:mode}))
 if(!tasks.length)return
 const order=t=>last.includes(t.kind+':'+t.id)?3:t.kind==='been'?0:s.miss.includes(t.id)?0:s.seen.includes(t.id)?2:1
 tasks=shuffled(tasks).sort((a,b)=>order(a)-order(b)).slice(0,count)
 last=tasks.map(t=>t.kind+':'+t.id)
 const cycle=shuffled(['build','meaning','gap','hear','type'])
 tasks.forEach((t,i)=>{if(t.kind==='mix')t.kind=cycle[i%cycle.length]})
 session={tasks,index:0,results:[],weak};draw()
 }
 function response(a){
 const i=a.i,j=[1,0,2,3,4,5][i],p=people[j],first=a.q.split(' ')[0].toLowerCase()
 const set=Object.values(aux).find(v=>v.includes(first)),v=set?set[j]:first
 const yes=Math.random()<.5,answer=(pron,verb)=>yes?'Yes, '+pron+' '+verb+'.':'No, '+pron+' '+verb+' not.'
 const other=i===j?(i===2?3:2):i
 const out=answer(p,v),others=[answer(people[other],set?set[other]:first),answer(p,v===aux.do[j]?aux.have[j]:aux.do[j]),answer(p,v===aux.past[j]?aux.be[j]:aux.past[j])]
 return {answer:out,options:[out,...new Set(others.filter(x=>x!==out))],label:yes?'Ответь утвердительно':'Ответь отрицательно',help:'Отвечай от лица собеседника. '+people[i]+' → '+p+'. В кратком ответе нужен '+v+'.'}
 }
 function draw(){
 scrollTo(0,0)
 const r=session
 if(r.index===r.tasks.length)return finish()
 const {kind,id}=r.tasks[r.index],special=kind==='been',a=special?null:bank[id],words=a?.q.slice(0,-1).split(' ')
 const line=special?been[id][0]:a.q
 let answer=line,options=[],why=special?been[id][2]:a.help,label=modes[kind],prompt=line
 if(special){
 const drill=beenFill[id]
 if(drill){
 const [word,...wrong]=drill.split('|')
 answer=word;options=[word,...wrong];prompt=been[id][1];label='Как выразить этот смысл?'
 }else{answer=been[id][1];options=[answer,...been[id].slice(3)];label='Что это значит?'}
 }
 if(kind==='reply'){const x=response(a);answer=x.answer;options=x.options;why=x.help;label=x.label}
 if(kind==='gap'){
 answer=words[a.slot];prompt=words.map((v,i)=>i===a.slot?'_____':v).join(' ')+'?'
 const sets=[['do','does','did','will'],['am','is','are','be'],['was','were','did','had'],['have','has','had','did'],['can','should','will','do'],['who','what','which','where'],['if','that','because','what']]
 const set=a.group===11&&a.slot===1&&answer!=='did'?[answer,...['call','help','invite','meet','see','text','thank','ask'].filter(v=>answer===v+'ed'||answer===v+'d'||(v==='meet'&&answer==='met')||(v==='see'&&answer==='saw')),'did','does']:sets.find(v=>v.includes(answer.toLowerCase()))||['did','does','has','will']
 options=[answer,...shuffled(set.filter(v=>v!==answer.toLowerCase())).slice(0,3).map(v=>a.slot?v:cap(v))]
 }
 if(['meaning','hear'].includes(kind)){
 answer=a.ru
 const same=bank.filter(v=>v.i===a.i&&v.group===a.group&&v.ru!==answer)
 const contrast=bank.filter(v=>v.i===a.i&&v.group!==a.group&&v.ru!==answer&&v.q.split(' ').some(w=>w.length>4&&a.q.split(' ').includes(w)&&!['every','right','yesterday','tomorrow','often','going','should','never','there','about','Have','before','already'].includes(w)))
 const others=shuffled([...new Set([...shuffled(contrast).slice(0,2).map(v=>v.ru),...shuffled(same).map(v=>v.ru),...shuffled(bank.filter(v=>v.i===a.i&&v.group!==a.group)).map(v=>v.ru)].filter(t=>t!==answer))].slice(0,3))
 options=[answer,...others];label='Какой вопрос прозвучал?'
 if(kind==='meaning')label='Что именно спросили?'
 }
 const turn=kind==='turn',change=turn?swaps.get(id):null
 const write=['build','type','turn'].includes(kind)
 if(write||kind==='gap')prompt=a.ru
 if(turn){prompt='«'+change.said+'»';why=change.why+' '+why;label='Переспроси Макса · собери вопрос'}
 const tokens=words?.slice()
 if(turn){
 const v=change.said.split(' ')[0]
 if(v.toLowerCase()!==words[1])tokens.push(v==='I'?v:v.toLowerCase())
 else tokens.push(a.i===2?'she':'he')
 const pair=Object.values(aux).find(row=>row.includes(words[0].toLowerCase()))
 if(pair)tokens.push(pair.find(x=>x!==words[0].toLowerCase()))
 else tokens.push('does')
 }
 const pieces=[],indices=write?shuffled(tokens.map((_,i)=>i)):[]
 if(write&&indices.every((v,i)=>v===i))indices.reverse()
 let locked=false,hinted=false
 const roleText=turn?change.role:!special&&a.i<6&&a.group!==13?(a.group===11?'В разговоре упоминается '+['говорящий','собеседник','Макс','Анна','ваша компания','группа друзей'][a.i]:role[a.i]):''
 view.innerHTML=`<div class="daily"><button id="exitQ">‹ Вопросы</button><span>${r.index+1} / ${r.tasks.length}</span></div><progress max="${r.tasks.length}" value="${r.index}"></progress>
 <div class="panel qbox"><div class="tag">${label}</div>${roleText&&kind!=='hear'?`<small>${roleText}</small>`:''}
 ${kind==='hear'?'<button class="sun full" id="qListen">▷ Прослушать вопрос</button><button id="qSlow">Медленно</button> <button id="qShow">Показать текст</button><h3 id="transcript"></h3>':`<h2>${esc(prompt)}</h2>`}
 ${special&&beenFill[id]?'<h3>'+esc(line.replace(answer,'_____'))+'</h3>':''}
 ${write||kind==='gap'?`<small>${topics[a.group]}</small>${a.base&&!turn?`<p class="qbase">${esc(a.base)}</p>`:''}`:''}
 ${kind==='gap'?`<h3>${words.map((v,i)=>i===a.slot?'_____':esc(v)).join(' ')}?</h3>`:''}
 ${kind==='build'||turn?'<div id="qChosen"></div><div id="qBank"></div>'+(turn?'<small>Два слова лишние. Нажми на выбранное слово, чтобы вернуть его.</small>':'')+'<button class="sun full" id="qCheck">Проверить</button>':kind==='type'?'<form id="qForm"><textarea id="qInput" lang="en" rows="2" spellcheck="false" autocorrect="off" autocomplete="off" placeholder="Напиши вопрос по-английски"></textarea><small>Проверяется точная конструкция из задания. Регистр и знак вопроса не важны. У фразы могут быть и другие верные переводы.</small><button class="sun full">Проверить</button></form>':shuffled(options.map((_,i)=>i)).map(i=>`<button class="full" data-qopt="${i}">${esc(options[i])}</button>`).join('')}
 <div id="qTools">${write?'<button id="qHint">Подсказка</button> ':''}<button id="qSkip">Не знаю</button></div><div id="qFeedback"></div><div id="msg" class="muted"></div></div>`
 $('#exitQ').onclick=()=>{if(!busy){session=null;menu();scrollTo(0,0)}}
 if(kind==='hear'){
 $('#qListen').onclick=()=>speak(line);$('#qSlow').onclick=()=>speak(line,false,.65)
 $('#qShow').onclick=()=>{$('#transcript').textContent=line}
 }
 if(write)$('#qHint').onclick=()=>{if(!hinted){hinted=true;$('#qTools').insertAdjacentHTML('beforeend',`<p>Начни с «${esc(words[0])}». ${esc(why)}</p>`)}}
 if(kind==='build'||turn){
 const chip=i=>`<button data-piece="${i}">${esc(tokens[i]==='I'?'I':i===0?tokens[i].toLowerCase():tokens[i])}</button>`
 const rebuild=()=>{
 $('#qChosen').innerHTML=pieces.map(chip).join('')+' ?'
 $('#qBank').innerHTML=indices.filter(i=>!pieces.includes(i)).map(chip).join('')
 $('#qCheck').disabled=pieces.length!==words.length
 all('[data-piece]',b=>b.onclick=()=>{if(locked)return;const i=+b.dataset.piece;if(pieces.includes(i))pieces.splice(pieces.indexOf(i),1);else pieces.push(i);rebuild()})
 }
 rebuild();$('#qCheck').onclick=()=>check(pieces.map(i=>tokens[i]).join(' '))
 }
 if(kind==='type')$('#qForm').onsubmit=e=>{e.preventDefault();const v=$('#qInput').value;if(v.trim())check(v)}
 all('[data-qopt]',b=>b.onclick=()=>check(options[b.dataset.qopt]))
 $('#qSkip').onclick=()=>check('')
 function check(value){
 if(locked||busy)return
 const ok=write?norm(value)===norm(answer):value===answer
 const s=stat(),key=special?'beenMiss':'miss'
 s.total++;if(ok)s.right++
 if(!special&&!s.seen.includes(id))s.seen.push(id)
 s[key]=s[key].filter(n=>n!==id)
 if(!ok)s[key].push(id)
 saveLife(state12(),()=>{
 locked=true;r.results.push({ok,line,answer:special?been[id][1]:answer,value})
 all('.qbox button,.qbox textarea',b=>b.disabled=true)
 all('[data-qopt]',b=>{if(options[b.dataset.qopt]===answer)b.classList.add('right');else if(options[b.dataset.qopt]===value)b.classList.add('wrong')})
 $('#qTools').hidden=true
 const translation=special?been[id][1]:a.ru
 $('#qFeedback').innerHTML=`<div class="gaRule"><b>${ok?'Верно!':value&&write?'Сравни с образцом':'Разберём ответ'}</b><h3>${esc(line)}</h3>${esc(translation)}${kind==='reply'?`<p>${esc(answer)}</p>`:''}</div>${write&&!ok&&value?`<p>${diff12(value,answer).html}</p>`:''}<p>${esc(why)}</p>${a?.reply?`<p class="bubble">${esc(a.reply)}</p>`:''}<button data-sound="${esc(line)}">▷ Слушать</button> <button class="sun" id="qNext">${r.index+1===r.tasks.length?'Результат':'Дальше →'}</button>`
 sounds();$('#qNext').onclick=()=>{r.index++;draw()}
 $('#qFeedback').scrollIntoView({block:'nearest'})
 },true,{questions:s})
 }
 }
 function finish(){
 const r=session,miss=r.results.filter(x=>!x.ok)
 view.innerHTML=`<div class="passport"><div class="tag">ВОПРОСЫ · РЕЗУЛЬТАТ</div><h2>${r.results.length-miss.length} из ${r.results.length}</h2>${miss.length?'Ошибки сохранены для повторения.':'Всё верно!'}</div>
 ${miss.length?'<button id="qAgain" class="sun full">Ещё раз · только ошибки</button>':''}<button id="qMore" class="full">Новая серия</button><button id="qMenu" class="full">К выбору режима</button>
 ${miss.map(v=>`<div class="panel"><b>${esc(v.line)}</b><p><del>${esc(v.value||'Пропуск')}</del></p><ins>${esc(v.answer)}</ins></div>`).join('')}`
 if(miss.length)$('#qAgain').onclick=()=>{r.tasks=r.tasks.filter((_,i)=>!r.results[i].ok);r.index=0;r.results=[];draw()}
 $('#qMore').onclick=()=>start()
 $('#qMenu').onclick=()=>{session=null;menu()}
 }
 function back(){if(tab!=='questions'||!session)return false;session=null;menu();scrollTo(0,0);return true}
 return {menu,back,state,reset(){session=null},bank,been}
})()
