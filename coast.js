// Append only. The first 30 IDs belong to the original six districts.
const coastRows=`Чужой зонт|Is this spot taken?|Здесь занято?|Just this chair.|Mind if I set up next to you?|Можно я устроюсь рядом?|Go right ahead.|Yeah, sorry.|How about by the rocks?|А у скал как?|There's room over there.
Пляжный волейбол|Wanna join us?|Хочешь с нами?|I'm in.|We're down a player.|Нам не хватает игрока.|Which side am I on?|I'll sit this one out.|Can you keep score?|Можешь вести счёт?|Sure, what's the score?
У киоска|How do you want your mango?|Тебе как подать манго?|With chili.|It's got a kick.|Оно довольно острое.|I can handle it.|Plain, please.|Want it sliced?|Нарезать?|Just cut it in half.
Ветер с моря|Did you see my hat fly off?|Видел, как у меня шляпу сдуло?|It landed on a towel.|Which towel was it?|На какое полотенце?|The striped one.|It's in the water.|Is it still within reach?|До неё ещё можно дотянуться?|Yeah, I can grab it.
На роликах|How do these feel?|Как тебе в этих роликах?|A little tight.|Try going up a size.|Попробуй на размер больше.|Got a nine?|Pretty good.|They're due back by six.|Их нужно вернуть к шести.|I'll set an alarm.
Уличный музыкант|Any requests?|Что сыграть?|Something upbeat.|Can you clap along?|Можешь хлопать в такт?|I'll try to keep up.|Something mellow.|Know any jazz standards?|Знаешь джазовую классику?|How about Misty?
В очереди за душем|Are you in line?|Ты в очереди?|Yeah, I'm next.|Does it take quarters?|Он принимает монеты по 25 центов?|No, it's free.|No, go ahead.|Can you watch my stuff?|Присмотришь за вещами?|Sure, leave it here.
Забытый крем|Got any sunscreen?|Есть солнцезащитный крем?|Only a spray.|Can I borrow it?|Можно взять ненадолго?|Sure, give it back when you're done.|I'm out.|Is the shop still open?|Магазин ещё открыт?|It closes at eight.
Поиск ракушек|What are you looking for?|Что ищешь?|A pink shell.|I spotted one by the pier.|У пирса я заметил одну.|I'll check there.|My car keys.|Were they on a red strap?|Они были на красном ремешке?|Yes! Did you find them?
Кино на песке|Can you see the screen?|Тебе видно экран?|Barely.|Let's move up a row.|Давай пересядем на ряд ближе.|Grab the blanket.|Perfectly.|Can you read the subtitles?|Субтитры можешь прочитать?|Every word.
Лифт|Going up?|Вверх едешь?|Yeah, to twelve.|This one skips that floor.|Этот лифт пропускает этот этаж.|Which one stops there?|No, down.|The stairs are around the corner.|Лестница за углом.|I'll walk down.
У паркомата|Need a hand with the meter?|Помочь с паркоматом?|My card won't work.|Try tapping it.|Попробуй приложить карту.|That did it!|How long can I stay?|There's a two-hour limit.|Максимум два часа.|I'll be back by noon.
Собеседование|Who are you here to see?|Вы к кому?|Ms. Park.|She's running a bit late.|Она немного задерживается.|I can wait.|The hiring team.|They're in the conference room.|Они в переговорной.|Which door is it?
Химчистка|Picking up or dropping off?|Забираете или сдаёте?|Picking up.|Can I see your ticket?|Покажите квитанцию.|Here it is.|Dropping off a suit.|We can have it ready by Friday.|К пятнице всё будет готово.|Can you rush it?
На фуд-корте|Is anyone sitting here?|Здесь кто-то сидит?|It's all yours.|Want half my fries?|Хочешь половину моей картошки?|Thanks, I'm starving.|I'm saving it.|Is there a free table outside?|Снаружи есть свободный столик?|I saw one by the door.
Цветы на углу|What's the occasion?|По какому поводу?|A first date.|I'd keep it simple.|Я бы выбрала что-то простое.|One rose, then.|An anniversary.|How about a dozen roses?|Может, двенадцать роз?|Can you wrap them?
В коворкинге|Do you need a quiet space?|Тебе нужно тихое место?|I've got a call.|The booth is soundproof.|В кабинке звукоизоляция.|How do I book it?|I like background noise.|The lounge has a live DJ.|В лаунже играет диджей.|Sounds like my kind of place.
Пункт выдачи билетов|Did you book online?|Бронировали онлайн?|Yeah, last night.|Pull up the confirmation email.|Откройте письмо с подтверждением.|Let me check my inbox.|No, we just walked in.|Only balcony seats are left.|Остались места только на балконе.|We'll take two.
Уличная выставка|Which print caught your eye?|Какая работа привлекла внимание?|The skyline.|It's a limited edition.|Это ограниченный тираж.|How many did you print?|The portrait.|That's actually a self-portrait.|Вообще-то это автопортрет.|You painted yourself?
Смена маршрута|Is the bridge still closed?|Мост всё ещё закрыт?|As far as I know.|Let's take a detour.|Давай поедем в объезд.|I'll pull up the map.|It just reopened.|That'll save us ten minutes.|Так мы сэкономим десять минут.|Great, we won't be late.
Караоке|Are you up next?|Ты следующий?|That's me.|The mic is yours.|Микрофон твой.|Can you turn it up?|I gave up my spot.|Who took your place?|Кто занял твоё место?|The guy in blue.
Фотобудка|How many copies do we need?|Сколько копий нам нужно?|Just one.|Let's stick it on the fridge.|Давай прилепим её на холодильник.|I've got a magnet.|One each.|That'll cost extra.|За это придётся доплатить.|Let's split the cost.
Шумный бар|Can you hear me?|Ты меня слышишь?|Not really.|Let's step outside.|Давай выйдем на улицу.|I'll grab my jacket.|Loud and clear.|Then why are you yelling?|Тогда зачем ты кричишь?|Sorry, I got carried away.
На крыше|Want a better view?|Хочешь получше всё рассмотреть?|Absolutely.|There's a terrace upstairs.|Наверху есть терраса.|Lead the way.|I'm afraid of heights.|Let's head back down.|Давай спустимся обратно.|Where's the elevator?
Виниловая лавка|What are you into?|Что тебе нравится?|Old-school funk.|Check the dollar bin.|Загляни в ящик с пластинками по доллару.|Any hidden gems?|Local bands.|They play here on Thursdays.|По четвергам они выступают здесь.|What time do they start?
Такси после шоу|Did you call a ride?|Ты вызвал машину?|It's two minutes away.|What color is the car?|Какого цвета машина?|It's silver.|My phone died.|Want to use mine?|Хочешь воспользоваться моим?|Thanks, let me call a cab.
Браслет на входе|Are you coming back tonight?|Сегодня вернёшься?|In an hour.|Keep your wristband on.|Не снимай браслет.|Can I get back in here?|I'm done for the night.|The exit is to your left.|Выход слева от тебя.|Is that the way to the street?
Стендап|How was my set?|Как тебе моё выступление?|You killed it!|Which joke got the biggest laugh?|Над какой шуткой смеялись громче всего?|The one about your dog.|You lost me halfway through.|Was I talking too fast?|Я слишком быстро говорил?|A little. Slow down.
За кулисами|Can you help me load out?|Поможешь вынести аппаратуру?|I'll take the cables.|Roll them up first.|Сначала смотай их.|Where are the ties?|I'll move the speakers.|Use the dolly.|Возьми грузовую тележку.|Is it by the van?
Ночная пицца|By the slice or a whole pie?|По кусочкам или целую пиццу?|Just a slice.|Want it heated up?|Тебе разогреть?|Yes, nice and crispy.|A whole pie.|Give us twenty minutes.|Дай нам двадцать минут.|I'll come back at midnight.
Следы в грязи|See those tracks?|Видишь эти следы?|They look fresh.|It just passed through.|Зверь только что здесь прошёл.|Which way did it go?|Where exactly?|Right by your boot.|Прямо у твоего ботинка.|Oh, now I see them.
Севший фонарик|Is your flashlight working?|Твой фонарик работает?|It's flickering.|The batteries are low.|Батарейки садятся.|Got any spares?|It's fine.|Shine it on the map.|Посвети на карту.|Can you read it now?
На настиле|What's holding everyone up?|Что всех задерживает?|A turtle crossing.|Let's give it some space.|Давай дадим ей побольше места.|I'll step back.|A photo shoot.|Can we squeeze past?|Можем протиснуться мимо?|There's room on the left.
В дельте|Which way is the current going?|Куда идёт течение?|Toward the bay.|We'll drift that way.|Нас снесёт в ту сторону.|Let's paddle back.|I can't tell.|Watch that floating leaf.|Понаблюдай за тем листом на воде.|It's moving east.
Экскурсия на рассвете|Are you an early bird?|Ты жаворонок?|Always have been.|Meet me at first light.|Встретимся на рассвете.|I'll bring coffee.|I'm a night owl.|There's a sunset tour too.|Есть ещё экскурсия на закате.|That works better for me.
Комары|Are the bugs bothering you?|Тебе насекомые мешают?|They're eating me alive.|I've got some bug spray.|У меня есть спрей от насекомых.|Can I use some?|Not so far.|You're lucky.|Тебе везёт.|Let's hope it lasts.
Запись звуков|Did you catch that sound?|Уловил этот звук?|I got it on tape.|Play it back.|Включи запись.|Here, put these headphones on.|I missed it.|Wait for the next call.|Подожди следующего крика.|I'll keep quiet.
Родник|How much water do we have left?|Сколько воды у нас осталось?|Half a bottle.|Let's refill at the visitor center.|Давай наберём воды в визит-центре.|Is it far from here?|Two full bottles.|That should last till lunch.|До обеда должно хватить.|We'll refill after we eat.
Грязные кроссовки|How deep is that mud?|Там глубоко в грязи?|Ankle-deep.|My shoes are ruined.|Мои кроссовки испорчены.|You can wash them off.|Just a thin layer.|We can walk around it.|Мы можем обойти грязь.|Let's take the dry path.
Возвращение с тропы|Did everyone make it back?|Все вернулись?|We're all here.|Let's do a head count.|Давай всех пересчитаем.|I count twelve.|We're missing two.|I'll radio the guide.|Свяжусь с гидом по рации.|Tell her who we're missing.
Ретроавто|Is this your first car show?|Впервые на автошоу?|Yeah, it is.|Voting ends at noon.|Голосование заканчивается в полдень.|Where do I vote?|I come every year.|Remember last year's winner?|Помнишь прошлогоднего победителя?|Was it the red convertible?
В закусочной|How do you like your eggs?|Какие яйца тебе приготовить?|Sunny-side up.|Want toast with that?|К этому тост будешь?|White bread, please.|Scrambled.|We can mix in some cheese.|Можем добавить сыра.|Cheddar would be great.
Дворовая распродажа|What'll you give me for it?|Сколько за это дашь?|How about ten bucks?|Make it fifteen.|Давай пятнадцать.|Meet me halfway?|I'll pay full price.|I'll throw in the case.|Чехол дам в придачу.|Does it fit inside?
Ремонт колеса|What's wrong with the tire?|Что с шиной?|It's flat.|There's a nail in it.|В ней гвоздь.|Can you patch it?|It looks worn.|You'll need a replacement.|Придётся её заменить.|Do you have one in stock?
Мотель|How many nights?|На сколько ночей?|Just tonight.|Checkout is at eleven.|Выселение в одиннадцать.|Can I get a late checkout?|All week.|We offer a weekly rate.|У нас есть тариф на неделю.|How much would I save?
Боулинг|Need shoes?|Обувь нужна?|Size ten, please.|Leave your ID here.|Оставь здесь удостоверение.|Is a driver's license OK?|I brought my own.|You're on lane four.|У вас четвёртая дорожка.|Where are the balls?
На почте|How soon does it need to get there?|Как быстро это нужно доставить?|By tomorrow.|You'll need overnight shipping.|Понадобится доставка к завтрашнему дню.|What's the cutoff time?|There's no rush.|Ground is the cheapest option.|Наземная доставка дешевле всего.|Let's go with that.
У парикмахера|What are we doing today?|Что сегодня делаем?|Just a trim.|I'll take an inch off.|Уберу один дюйм длины.|Leave the bangs alone.|A buzz cut.|How short on the sides?|Насколько коротко по бокам?|Use a number two.
Кинотеатр под открытым небом|Can you get the audio?|У тебя звук ловится?|All I hear is static.|Tune in to ninety point five.|Настройся на 90,5.|That's much clearer.|It's coming through.|Turn it down a notch.|Сделай чуть потише.|Is that better?
В придорожном кафе|More coffee?|Ещё кофе?|Top me off.|We just brewed a fresh pot.|Мы только что сварили свежий кофе.|Smells great.|I'm good, thanks.|Ready for the check?|Счёт принести?|Yes, we're ready to pay.
Рыбалка|Any luck today?|Как сегодня с уловом?|Caught a big one.|How much did it weigh?|Сколько она весила?|About six pounds.|Not a bite.|Try a different bait.|Попробуй другую наживку.|Do you have any shrimp?
Место у пирса|How long is your boat?|Какой длины ваша лодка?|Twenty feet.|Slip nine is open.|Девятое место свободно.|Can we dock there now?|Almost sixty feet.|We'll need a bigger berth.|Нам понадобится место побольше.|Is there one across the bay?
Устричный бар|Raw or grilled?|Сырые или на гриле?|Raw, please.|They come on ice.|Их подают на льду.|Can I get lemon too?|Grilled.|We brush them with garlic butter.|Мы смазываем их чесночным маслом.|Easy on the garlic, please.
Прогулка под парусом|Have you sailed before?|Ходил раньше под парусом?|A few times.|Want to take the helm?|Хочешь встать за штурвал?|Which way are we headed?|Never.|I'll show you the ropes.|Я покажу тебе, что к чему.|Where do we start?
Сувенирная лавка|Is it a gift?|Это подарок?|It's for my mom.|I can gift-wrap it.|Я могу упаковать это как подарок.|Use the blue paper, please.|It's for me.|Try it on first.|Сначала примерь.|Where's the mirror?
Портовый кран|What's in that crate?|Что в том ящике?|Spare parts.|The mechanic's expecting them.|Механик их ждёт.|I'll take them to the shop.|I have no idea.|Check the label.|Проверь этикетку.|It says glass.
Круиз|Do you get seasick?|Тебя укачивает на море?|Sometimes.|It's pretty choppy today.|Сегодня довольно сильная качка.|I'll go another day.|Almost never.|You'll love the upper deck.|Тебе понравится верхняя палуба.|Are there seats up there?
На набережной|Is that a dolphin?|Это дельфин?|I think so.|It just came up for air.|Он только что всплыл за воздухом.|There it goes again!|It's a buoy.|It fooled me.|А я и поверил.|It looks real from here.
Грузовое такси|How many bags are we talking about?|О скольких сумках речь?|Just this backpack.|You can keep it with you.|Можешь оставить его при себе.|I'll put it on my lap.|Six suitcases.|We'll need a second cart.|Понадобится вторая тележка.|I'll go get one.
Рассвет на причале|What brings you out here so early?|Что привело тебя сюда в такую рань?|I'm taking pictures.|The light's about to change.|Свет вот-вот изменится.|I'll set up my tripod.|I'm waiting for a friend.|The first boat just pulled in.|Первая лодка только что причалила.|I'll meet her at the dock.`.split('\n').map(row=>row.split('|'))
encounters.push(...coastRows)
function districtIds(i){
 return Array.from({length:15},(_,n)=>n<5?5*i+n:30+10*i+n-5)
}
let coastFilter=0
function coastMenu(){
 const l=state12(),r=rank12(l),card=$('.map').nextElementSibling
 all('[data-zone]',b=>{
 const i=+b.dataset.zone,count=districtIds(i).filter(id=>l.paths[id]).length
 b.querySelector('b').textContent=openZone(i,r.open)?(count===15?'✓':count+'/15'):'◇'
 })
 const title=stories[zone][0]
 if(!openZone(zone,r.open)){
 card.innerHTML=`<h2>${title}</h2>До открытия ещё ${gates[zone]-r.open} XP.<progress max="${gates[zone]}" value="${r.open}"></progress><p>За первый финал каждой истории даётся 50 XP.</p><button class="sun full" data-go="study">Тренировка</button>`
 links();return
 }
 const ids=districtIds(zone),left=ids.filter(id=>!l.paths[id]),alt=ids.filter(id=>[1,2].includes(l.paths[id]))
 const list=[ids,left,alt][coastFilter]
 card.insertAdjacentHTML('beforebegin',`<section class="coast"><div class="daily"><h2>${title}</h2><button class="sun" id="ride">⚄ Наугад</button></div>
 <div class="tabs17">${['Все · 15','Новые · '+left.length,'Другая ветка · '+alt.length].map((t,j)=>`<button data-filter17="${j}" aria-pressed="${coastFilter===j}">${t}</button>`).join('')}</div>
 ${list.map(id=>`<button data-ep="${id}" class="full episode"><b>${String(ids.indexOf(id)+1).padStart(2,'0')}　${encounters[id][0]}</b><small>${['+50 XP','✓ 1/2','✓ 1/2','✓ 2/2'][l.paths[id]]}</small></button>`).join('')||'<p>Здесь пока нет историй. Выбери «Все».</p>'}
 <h3>Классический диалог</h3></section>`)
 function launch(ep){scene={ep};city();scrollTo(0,0)}
 all('[data-ep]',b=>b.onclick=()=>launch(+b.dataset.ep))
 all('[data-filter17]',b=>b.onclick=()=>{coastFilter=+b.dataset.filter17;city()})
 $('#ride').onclick=()=>launch(shuffled(list.length?list:ids)[0])
}
