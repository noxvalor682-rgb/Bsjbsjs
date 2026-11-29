'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {WebSocketServer}=require('ws');
const BANK={"فوتبال":["لیونل مسی","کریستیانو رونالدو","کیلیان امباپه","ارلینگ هالند","محمد صلاح","نیمار","لوکا مودریچ","زین‌الدین زیدان","پله","مارادونا","رئال مادرید","بارسلونا","منچستریونایتد","لیورپول","بایرن مونیخ","اینتر میلان","جام جهانی","لیگ قهرمانان","پنالتی","آفساید","دروازه‌بان","کاپیتان","VAR","دربی","هت‌تریک","ضربه آزاد","کرنر","کارت قرمز","توپ طلا","ورزشگاه آزادی","تیم ملی ایران","استقلال","پرسپولیس","سپاهان","فوتسال","داور","مربی","دریبل"],"فلسفه":["افلاطون","ارسطو","سقراط","نیچه","کانت","دکارت","ابن‌سینا","فارابی","خیام","مولانا","وجود","آزادی","عدالت","اخلاق","آگاهی","اراده","شک‌گرایی","منطق","پارادوکس","معرفت","حقیقت","جبر","اختیار","رواقی‌گری","آرمان‌شهر","فلسفه ذهن","هستی‌شناسی","زیبایی‌شناسی","تفکر انتقادی","معنای زندگی"],"درس و کتاب":["ریاضی","فیزیک","شیمی","زیست‌شناسی","تاریخ","جغرافیا","ادبیات فارسی","هندسه","معادله","مثلث","سلول","اتم","مولکول","نیرو","انرژی","قانون نیوتن","جدول تناوبی","شاهنامه","گلستان سعدی","مثنوی معنوی","دیوان حافظ","کلیله و دمنه","بوف کور","شازده کوچولو","دنیای سوفی","آزمایشگاه","امتحان نهایی","کتابخانه","معلم"],"وسایل نقلیه":["پراید","پژو ۲۰۶","سمند","دنا پلاس","تویوتا لندکروزر","مرسدس بنز","بی‌ام‌و","لامبورگینی","فراری","بوگاتی","تسلا","موتورسیکلت","دوچرخه","اتوبوس","کامیون","قطار سریع‌السیر","مترو","تراموا","هواپیما","هلیکوپتر","کشتی باری","زیردریایی","قایق موتوری","تاکسی","آمبولانس","ماشین آتش‌نشانی","بالون","تراکتور","ماشین مسابقه","خودروی برقی"],"یوتیوبر ایرانی":["آریا کئوکسر","فرشاد سایلنت","میا پلیز","پوتک","کیمیا روانگر","آریا ری‌اکت","سوگنگ","امیر فلیکس","نیکا فلاحی","رها","تاکسیک گرل","ایکس مستر","عرفان علیرضایی","امیر پارس","دانیال پایدار"],"یوتیوبر خارجی":["MrBeast","PewDiePie","Markiplier","Jacksepticeye","Dude Perfect","Dream","Ninja","Ryan Trahan","Marques Brownlee","Emma Chamberlain","KSI","Logan Paul","LazarBeam","Valkyrae","IShowSpeed"],"سلبریتی ایرانی":["نوید محمدزاده","ترانه علیدوستی","شهاب حسینی","الناز شاکردوست","پیمان معادی","رضا عطاران","پریناز ایزدیار","هوتن شکیبا","گلشیفته فراهانی","لیلا حاتمی","رامبد جوان","مهران مدیری","عادل فردوسی‌پور","محمدرضا گلزار","باران کوثری"],"سلبریتی خارجی":["تام کروز","لئوناردو دی‌کاپریو","جانی دپ","آنجلینا جولی","برد پیت","اما واتسون","رابرت داونی جونیور","کیانو ریوز","جکی چان","زندایا","کریستوفر نولان","دنزل واشینگتن","اسکارلت جوهانسون","ویل اسمیت","مارگو رابی"],"خواننده ایرانی":["محسن چاوشی","همایون شجریان","ابی","داریوش","گوگوش","شادمهر عقیلی","یاس","هیچکس","رضا پیشرو","ساسی","محسن یگانه","فرزاد فرزین","بهنام بانی","علیرضا قربانی","سالار عقیلی","محسن نامجو","حامیم","رضا صادقی"],"خواننده خارجی":["The Weeknd","Eminem","Taylor Swift","Rihanna","Adele","Ed Sheeran","Bruno Mars","Billie Eilish","Michael Jackson","Beyoncé","Drake","Dua Lipa","Shakira","Lady Gaga","Justin Bieber","Sia","Kendrick Lamar","Freddie Mercury"],"فیلم و سریال":["پدرخوانده","تایتانیک","شوالیه تاریکی","اینترستلار","تلقین","ماتریکس","بریکینگ بد","بازی تاج‌وتخت","فرندز","شرلوک","دارک","جوکر","گلادیاتور","ارباب حلقه‌ها","هری پاتر","آواتار","ویچر","فرار از زندان","خانه کاغذی","چرنوبیل"],"بازی و گیم":["ماینکرفت","GTA V","رد دد ردمپشن","فورتنایت","کال آو دیوتی","کانتر استرایک","پابجی","فری فایر","فیفا","الدن رینگ","دارک سولز","سکیرو","اساسینز کرید","سایبرپانک","تتریکس","سونی پلی‌استیشن","ایکس‌باکس","نینتندو","ماریو","سونیک"],"تکنولوژی":["هوش مصنوعی","ربات","پردازنده","کارت گرافیک","مادربرد","رم","حافظه SSD","گوشی هوشمند","نمایشگر","واقعیت مجازی","اینترنت","شبکه وای‌فای","بلوتوث","ماهواره","فضاپیما","پهپاد","چاپگر سه‌بعدی","ابررایانه","رمزنگاری","باتری"],"غذا":["قرمه‌سبزی","قیمه","کباب کوبیده","جوجه‌کباب","آبگوشت","زرشک‌پلو","فسنجان","ماکارونی","پیتزا","همبرگر","سوشی","لازانیا","فلافل","شاورما","آش رشته","بستنی","کیک شکلاتی","دلمه","ته‌چین","عدس‌پلو"],"حیوانات":["شیر","ببر","پلنگ","یوزپلنگ","گرگ","روباه","خرس قطبی","فیل","زرافه","پنگوئن","دلفین","نهنگ","کوسه","عقاب","شاهین","جغد","طاووس","لاک‌پشت","تمساح","اختاپوس"],"کشورها و شهرها":["ایران","ژاپن","آلمان","فرانسه","برزیل","آرژانتین","کانادا","استرالیا","مصر","ترکیه","آذربایجان","تهران","تبریز","شیراز","اصفهان","باکو","توکیو","پاریس","لندن","نیویورک"],"شغل‌ها":["پزشک","مهندس","معلم","وکیل","معمار","آشپز","خلبان","فضانورد","برنامه‌نویس","بازیگر","کارگردان","خبرنگار","آتش‌نشان","نجار","برق‌کار","دامپزشک","باستان‌شناس","مترجم","نقاش","عکاس"],"طبیعت":["آبشار","جنگل","بیابان","کوهستان","غار","آتشفشان","یخچال طبیعی","اقیانوس","رودخانه","دریاچه","جزیره","صخره مرجانی","شفق قطبی","رعدوبرق","رنگین‌کمان","زلزله","سونامی","گردباد","باران","برف"],"اشیای روزمره":["کلید","چتر","عینک","ساعت مچی","چراغ‌قوه","کیف پول","چمدان","قفل","آینه","قیچی","چکش","پیچ‌گوشتی","فنجان","قوری","بالش","پتو","مسواک","هدفون","ریموت کنترل","پنکه"],"ورزش":["بسکتبال","والیبال","تنیس","شنا","بوکس","کشتی","جودو","کاراته","دوومیدانی","اسکی","اسکیت","دوچرخه‌سواری","شطرنج","بدمینتون","هندبال","راگبی","گلف","وزنه‌برداری","کوهنوردی","تیراندازی"],"اسطوره و تاریخ":["کوروش بزرگ","داریوش بزرگ","اسکندر","ژولیوس سزار","کلئوپاترا","ناپلئون","آشیل","هرکول","زئوس","آتنا","اودین","ثور","رستم","سهراب","آرش کمانگیر","سیمرغ","تخت جمشید","دیوار چین","اهرام مصر","جاده ابریشم"]};
const PORT=process.env.PORT||3000,PUB=path.join(__dirname,'public');
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
const MAXP=12,MINP=3,TIMES=[45,60,90,120,180],VOTE_MS=60000,GUESS_MS=45000;

/* ---------- HTTP (فایل‌های استاتیک) ---------- */
const server=http.createServer((req,res)=>{
  if(req.url==='/health'){res.writeHead(200);return res.end('ok')}
  let p;try{p=decodeURIComponent(req.url.split('?')[0])}catch(_){res.writeHead(400);return res.end()}
  if(p==='/')p='/index.html';
  const f=path.normalize(path.join(PUB,p));
  if(!f.startsWith(PUB)){res.writeHead(403);return res.end()}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('404')}
    res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'});res.end(d)});
});

/* ---------- منطق بازی ---------- */
const shuffle=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const norm=s=>String(s||'').toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[ۀة]/g,'ه').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[\s\u200c\u200f_ـ.,،!؟?\-]/g,'');
const spyCount=(n,m)=>{const w=m==='auto'?(n<=5?1:n<=8?2:3):Number(m);return Math.max(1,Math.min(w,n-1))};
function pickWord(cats,used){
  const ok=cats.filter(c=>BANK[c]&&BANK[c].some(w=>!used.has(w)));
  if(!ok.length){used.clear();return pickWord(cats,used)}
  const c=ok[Math.random()*ok.length|0],pool=BANK[c].filter(w=>!used.has(w)),w=pool[Math.random()*pool.length|0];
  used.add(w);return{category:c,word:w};
}
// امتیاز: فرار=۳ جاسوس | گرفتار+حدس درست=۲ جاسوس | گرفتار+حدس غلط=۲ عادی | حدس وسط بحث درست=۳ جاسوس، غلط=۲ عادی
const award=(kind,ok)=>kind==='escaped'?{w:'spy',pts:3}:kind==='caught'?(ok?{w:'spy',pts:2}:{w:'normal',pts:2}):(ok?{w:'spy',pts:3}:{w:'normal',pts:2});

/* ---------- اتاق‌ها ---------- */
const rooms=new Map();
const rid=()=>crypto.randomBytes(12).toString('hex');
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ';let c;do{c=Array.from({length:4},()=>A[crypto.randomInt(A.length)]).join('')}while(rooms.has(c));return c}
const cleanName=s=>String(s||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,20);
const defCats=()=>{const p=["فوتبال", "فیلم و سریال", "بازی و گیم", "غذا", "حیوانات"].filter(c=>BANK[c]);return p.length?p:Object.keys(BANK).slice(0,3)};
function newRoom(){const r={code:newCode(),players:[],phase:'lobby',settings:{cats:defCats(),spies:'auto',time:60,turn:20,laps:2},used:new Set(),round:0,word:'',category:'',spyIds:[],ver:0,starter:null,order:[],turnIdx:0,votes:{},counts:null,caughtId:null,result:null,endAt:0,total:0,timer:null,expire:0,notice:''};rooms.set(r.code,r);return r}
function newPlayer(name,host){return{id:rid().slice(0,8),token:rid(),name,ws:null,connected:false,score:0,host,rm:null}}
const send=(ws,o)=>{if(ws&&ws.readyState===1)try{ws.send(JSON.stringify(o))}catch(_){}};
const byId=(r,id)=>r.players.find(p=>p.id===id);
function setT(r,ms,fn){clearTimeout(r.timer);r.timer=null;if(ms>0){r.endAt=Date.now()+ms;r.total=ms;r.timer=setTimeout(fn,ms)}else{r.endAt=0;r.total=0}}
function ensureHost(r){if(!r.players.some(p=>p.host&&p.connected)){const n=r.players.find(p=>p.connected);if(n){r.players.forEach(p=>p.host=false);n.host=true}}}

function view(r,p){
  const v={ver:r.ver,code:r.code,phase:r.phase,me:p.id,round:r.round,settings:r.settings,notice:r.notice,
    players:r.players.map(q=>({id:q.id,name:q.name,host:q.host,on:q.connected,score:q.score,voted:r.phase==='vote'?(q.id in r.votes):undefined})),
    left:r.endAt?Math.max(0,r.endAt-Date.now()):null,total:r.total};
  if(r.phase==='turns')v.turn={speaker:curSpeaker(r),order:r.order,lap:Math.floor(r.turnIdx/r.order.length)+1,laps:r.settings.laps};
  if(r.phase!=='lobby'){ // نقش فقط برای خود بازیکن؛ کلمه فقط برای عادی‌ها
    const spy=r.spyIds.includes(p.id);
    v.role=spy?{spy:true}:{spy:false,word:r.word,category:r.category};
    v.starter=r.starter;
  }
  if(r.phase==='tie'||r.phase==='guess'||r.phase==='result')v.counts=r.counts;
  if(r.phase==='guess'){v.caughtId=r.caughtId}
  if(r.phase==='result')v.result=r.result;
  return v;
}
function bcast(r){r.ver++;r.players.forEach(p=>{if(p.connected)send(p.ws,{t:'state',s:view(r,p)})})}

function startRound(r){
  r.players=r.players.filter(p=>p.connected);
  if(r.players.length<MINP){r.notice='حداقل ۳ بازیکن آنلاین لازم است';r.phase='lobby';return}
  const {category,word}=pickWord(r.settings.cats,r.used);
  r.round++;r.word=word;r.category=category;r.notice='';
  r.spyIds=shuffle(r.players.map(p=>p.id)).slice(0,spyCount(r.players.length,r.settings.spies));
  r.starter=r.players[Math.random()*r.players.length|0].id;
  r.votes={};r.counts=null;r.caughtId=null;r.result=null;r.phase='reveal';setT(r,0);
}
const curSpeaker=r=>r.order[r.turnIdx%r.order.length];
function startTurns(r){ // نوبت‌ها: از نفر اول، به ترتیب دور میز
  const i=Math.max(0,r.players.findIndex(p=>p.id===r.starter));
  r.order=r.players.slice(i).concat(r.players.slice(0,i)).map(p=>p.id);r.turnIdx=-1;nextTurn(r);
}
function nextTurn(r){
  const max=r.order.length*r.settings.laps;
  do{r.turnIdx++}while(r.turnIdx<max&&!(byId(r,r.order[r.turnIdx%r.order.length])||{}).connected);
  if(r.turnIdx>=max)return startDiscuss(r);
  r.phase='turns';setT(r,r.settings.turn*1000,()=>{nextTurn(r);bcast(r)});
}
function startDiscuss(r){r.phase='discuss';setT(r,r.settings.time*1000,()=>goVote(r))}
function goVote(r){r.phase='vote';r.votes={};r.counts=null;setT(r,VOTE_MS,()=>resolveVote(r));bcast(r)}
function allVoted(r){const e=r.players.filter(p=>p.connected);return e.length>0&&e.every(p=>p.id in r.votes)}
function resolveVote(r){
  if(r.phase!=='vote')return;
  const c={};r.players.forEach(p=>c[p.id]=0);
  Object.entries(r.votes).forEach(([v,t])=>{if(c[t]!==undefined&&byId(r,v))c[t]++});
  r.counts=c;const m=Math.max(...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===m);
  if(m===0||top.length!==1){r.phase='tie';setT(r,0)}
  else if(r.spyIds.includes(top[0])){r.phase='guess';r.caughtId=top[0];setT(r,GUESS_MS,()=>{settle(r,'caught',false);bcast(r)})}
  else{r.caughtId=top[0];settle(r,'escaped',false)}
  bcast(r);
}
function settle(r,kind,ok){
  const a=award(kind,ok);setT(r,0);
  r.players.forEach(p=>{if(r.spyIds.includes(p.id)===(a.w==='spy'))p.score+=a.pts});
  const caught=r.caughtId?byId(r,r.caughtId):null;
  r.result={kind,ok,winner:a.w,pts:a.pts,word:r.word,category:r.category,spies:r.spyIds.map(id=>(byId(r,id)||{}).name).filter(Boolean),
    innocent:kind==='escaped'&&caught?caught.name:null,
    title:kind==='escaped'?'جاسوس فرار کرد':ok?'جاسوس کلمه را پیدا کرد':'حدس اشتباه بود'};
  r.phase='result';
}
function toLobby(r,note){setT(r,0);r.phase='lobby';r.notice=note||'';r.votes={};r.counts=null;r.caughtId=null;r.result=null}
function integrity(r){ // اگر بازیکن خارج شد و راند معنی ندارد
  if(r.phase==='lobby'||r.phase==='result')return;
  if(r.players.length<MINP||!r.spyIds.some(id=>byId(r,id)))toLobby(r,'راند لغو شد چون بازیکنی خارج شد');
}
function removePlayer(r,p){
  const wasSpeaker=r.phase==='turns'&&curSpeaker(r)===p.id;
  r.players=r.players.filter(x=>x!==p);clearTimeout(p.rm);
  if(!r.players.length){clearTimeout(r.timer);rooms.delete(r.code);return}
  ensureHost(r);integrity(r);if(wasSpeaker&&r.phase==='turns')nextTurn(r);if(r.phase==='vote'&&allVoted(r))return resolveVote(r);bcast(r);
}

/* ---------- پیام‌ها ---------- */
function attach(ws,r,p){
  if(p.ws&&p.ws!==ws){const o=p.ws;o.ctx=null;try{o.close()}catch(_){}}
  p.ws=ws;p.connected=true;clearTimeout(p.rm);r.expire=0;ws.ctx={room:r,player:p};
  ensureHost(r);send(ws,{t:'joined',token:p.token,code:r.code});bcast(r);
}
function entry(ws,m){
  if(m.t==='resume'){
    const r=rooms.get(String(m.code||'').toUpperCase()),p=r&&r.players.find(x=>x.token===m.token);
    if(!p)return send(ws,{t:'nores'});return attach(ws,r,p);
  }
  const name=cleanName(m.name);if(!name)return send(ws,{t:'error',msg:'اسم را وارد کن'});
  if(m.t==='create'){if(rooms.size>500)return send(ws,{t:'error',msg:'سرور شلوغ است'});
    const r=newRoom(),p=newPlayer(name,true);r.players.push(p);return attach(ws,r,p)}
  const r=rooms.get(String(m.code||'').trim().toUpperCase());
  if(!r)return send(ws,{t:'error',msg:'اتاقی با این کد پیدا نشد'});
  if(r.phase!=='lobby')return send(ws,{t:'error',msg:'بازی در این اتاق شروع شده؛ بعد از پایان راند دوباره امتحان کن'});
  if(r.players.length>=MAXP)return send(ws,{t:'error',msg:'اتاق پر است'});
  let n=name,i=2;while(r.players.some(p=>p.name===n))n=name+' '+(i++);
  const p=newPlayer(n,false);r.players.push(p);attach(ws,r,p);
}
function handle(ws,m){
  if(!m||typeof m.t!=='string')return;
  if(m.t==='ping'){send(ws,{t:'pong'});const k=ws.ctx;if(k&&Number(m.ver)!==k.room.ver)send(ws,{t:'state',s:view(k.room,k.player)});return}
  if(m.t==='create'||m.t==='join'||m.t==='resume')return entry(ws,m);
  const c=ws.ctx;if(!c)return;const r=c.room,p=c.player,H=p.host;
  switch(m.t){
    case'settings':if(!H||r.phase!=='lobby')return;
      const cats=(Array.isArray(m.cats)?m.cats:[]).filter(x=>BANK[x]);
      if(cats.length)r.settings.cats=[...new Set(cats)];
      if(['auto','1','2','3'].includes(String(m.spies)))r.settings.spies=String(m.spies);
      if(TIMES.includes(Number(m.time)))r.settings.time=Number(m.time);
      if([15,20,30,45].includes(Number(m.turn)))r.settings.turn=Number(m.turn);
      if([1,2,3].includes(Number(m.laps)))r.settings.laps=Number(m.laps);break;
    case'start':if(!H||(r.phase!=='lobby'&&r.phase!=='result'))return;startRound(r);break;
    case'begin':if(!H||r.phase!=='reveal')return;startTurns(r);break;
    case'next_turn':if(r.phase!=='turns'||!H)return;nextTurn(r);break;
    case'react':{ // واکنش زنده؛ وضعیت بازی را تغییر نمی‌دهد
      if(r.phase!=='turns'&&r.phase!=='discuss')return;const id=Number(m.id),now=Date.now();
      if(!(id>=0&&id<50)||now-(p.lastReact||0)<300)return;p.lastReact=now;
      const to=r.phase==='turns'?curSpeaker(r):null;
      r.players.forEach(q=>{if(q.connected)send(q.ws,{t:'react',id,from:p.id,to})});return}
    case'vote_now':if(!H||(r.phase!=='discuss'&&r.phase!=='turns'))return;return goVote(r);
    case'vote':if(r.phase!=='vote'||!byId(r,m.target)||m.target===p.id)return;r.votes[p.id]=m.target;if(allVoted(r))return resolveVote(r);break;
    case'revote':if(!H||r.phase!=='tie')return;return goVote(r);
    case'rediscuss':if(!H||r.phase!=='tie')return;r.phase='discuss';setT(r,Math.max(30,r.settings.time/2)*1000,()=>goVote(r));break;
    case'guess':if(!r.spyIds.includes(p.id)||(r.phase!=='guess'&&r.phase!=='discuss'&&r.phase!=='turns'))return;
      const g=norm(String(m.text||'').slice(0,80));settle(r,r.phase==='guess'?'caught':'emergency',g!==''&&g===norm(r.word));break;
    case'lobby':if(!H)return;toLobby(r);break;
    case'kick':if(!H||r.phase!=='lobby'||m.id===p.id)return;const k=byId(r,m.id);if(!k)return;send(k.ws,{t:'nores'});if(k.ws)k.ws.ctx=null;return removePlayer(r,k);
    case'leave':ws.ctx=null;send(ws,{t:'nores'});return removePlayer(r,p);
    default:return;
  }
  bcast(r);
}
function onClose(ws){
  const c=ws.ctx;if(!c||c.player.ws!==ws)return;const{room:r,player:p}=c;
  p.connected=false;p.ws=null;ensureHost(r);
  if(r.phase==='turns'&&curSpeaker(r)===p.id)nextTurn(r);
  if(r.phase==='lobby')p.rm=setTimeout(()=>{if(!p.connected)removePlayer(r,p)},45000);
  if(!r.players.some(x=>x.connected))r.expire=Date.now()+10*60000;
  else if(r.phase==='vote'&&allVoted(r))return resolveVote(r);
  bcast(r);
}

const wss=new WebSocketServer({server,maxPayload:4096});
wss.on('connection',ws=>{
  ws.alive=true;ws.on('pong',()=>{ws.alive=true});ws.msgs=0;
  send(ws,{t:'meta',cats:Object.keys(BANK)});
  ws.on('message',raw=>{if(++ws.msgs>40)return;let m;try{m=JSON.parse(raw)}catch(_){return}try{handle(ws,m)}catch(e){console.error(e)}});
  ws.on('close',()=>onClose(ws));ws.on('error',()=>{});
});
setInterval(()=>{wss.clients.forEach(ws=>{ws.msgs=0;if(!ws.alive)return ws.terminate();ws.alive=false;try{ws.ping()}catch(_){}})},10000);
setInterval(()=>{const n=Date.now();rooms.forEach((r,k)=>{if(r.expire&&n>r.expire){clearTimeout(r.timer);rooms.delete(k)}})},60000);
server.listen(PORT,'0.0.0.0',()=>console.log('Jasoos listening on '+PORT));
                      
