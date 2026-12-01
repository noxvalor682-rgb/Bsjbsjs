'use strict';
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const {Server}=require('socket.io');
const BANK={"فوتبال":["لیونل مسی","کریستیانو رونالدو","کیلیان امباپه","ارلینگ هالند","محمد صلاح","نیمار","لوکا مودریچ","زین‌الدین زیدان","پله","مارادونا","رئال مادرید","بارسلونا","منچستریونایتد","لیورپول","بایرن مونیخ","اینتر میلان","جام جهانی","لیگ قهرمانان","پنالتی","آفساید","دروازه‌بان","کاپیتان","VAR","دربی","هت‌تریک","ضربه آزاد","کرنر","کارت قرمز","توپ طلا","ورزشگاه آزادی","تیم ملی ایران","استقلال","پرسپولیس","سپاهان","فوتسال","داور","مربی","دریبل"],"فلسفه":["افلاطون","ارسطو","سقراط","نیچه","کانت","دکارت","ابن‌سینا","فارابی","خیام","مولانا","وجود","آزادی","عدالت","اخلاق","آگاهی","اراده","شک‌گرایی","منطق","پارادوکس","معرفت","حقیقت","جبر","اختیار","رواقی‌گری","آرمان‌شهر","فلسفه ذهن","هستی‌شناسی","زیبایی‌شناسی","تفکر انتقادی","معنای زندگی"],"درس و کتاب":["ریاضی","فیزیک","شیمی","زیست‌شناسی","تاریخ","جغرافیا","ادبیات فارسی","هندسه","معادله","مثلث","سلول","اتم","مولکول","نیرو","انرژی","قانون نیوتن","جدول تناوبی","شاهنامه","گلستان سعدی","مثنوی معنوی","دیوان حافظ","کلیله و دمنه","بوف کور","شازده کوچولو","دنیای سوفی","آزمایشگاه","امتحان نهایی","کتابخانه","معلم"],"وسایل نقلیه":["پراید","پژو ۲۰۶","سمند","دنا پلاس","تویوتا لندکروزر","مرسدس بنز","بی‌ام‌و","لامبورگینی","فراری","بوگاتی","تسلا","موتورسیکلت","دوچرخه","اتوبوس","کامیون","قطار سریع‌السیر","مترو","تراموا","هواپیما","هلیکوپتر","کشتی باری","زیردریایی","قایق موتوری","تاکسی","آمبولانس","ماشین آتش‌نشانی","بالون","تراکتور","ماشین مسابقه","خودروی برقی"],"یوتیوبر ایرانی":["آریا کئوکسر","فرشاد سایلنت","میا پلیز","پوتک","کیمیا روانگر","آریا ری‌اکت","سوگنگ","امیر فلیکس","نیکا فلاحی","رها","تاکسیک گرل","ایکس مستر","عرفان علیرضایی","امیر پارس","دانیال پایدار"],"یوتیوبر خارجی":["MrBeast","PewDiePie","Markiplier","Jacksepticeye","Dude Perfect","Dream","Ninja","Ryan Trahan","Marques Brownlee","Emma Chamberlain","KSI","Logan Paul","LazarBeam","Valkyrae","IShowSpeed"],"سلبریتی ایرانی":["نوید محمدزاده","ترانه علیدوستی","شهاب حسینی","الناز شاکردوست","پیمان معادی","رضا عطاران","پریناز ایزدیار","هوتن شکیبا","گلشیفته فراهانی","لیلا حاتمی","رامبد جوان","مهران مدیری","عادل فردوسی‌پور","محمدرضا گلزار","باران کوثری"],"سلبریتی خارجی":["تام کروز","لئوناردو دی‌کاپریو","جانی دپ","آنجلینا جولی","برد پیت","اما واتسون","رابرت داونی جونیور","کیانو ریوز","جکی چان","زندایا","کریستوفر نولان","دنزل واشینگتن","اسکارلت جوهانسون","ویل اسمیت","مارگو رابی"],"خواننده ایرانی":["محسن چاوشی","همایون شجریان","ابی","داریوش","گوگوش","شادمهر عقیلی","یاس","هیچکس","رضا پیشرو","ساسی","محسن یگانه","فرزاد فرزین","بهنام بانی","علیرضا قربانی","سالار عقیلی","محسن نامجو","حامیم","رضا صادقی"],"خواننده خارجی":["The Weeknd","Eminem","Taylor Swift","Rihanna","Adele","Ed Sheeran","Bruno Mars","Billie Eilish","Michael Jackson","Beyoncé","Drake","Dua Lipa","Shakira","Lady Gaga","Justin Bieber","Sia","Kendrick Lamar","Freddie Mercury"],"فیلم و سریال":["پدرخوانده","تایتانیک","شوالیه تاریکی","اینترستلار","تلقین","ماتریکس","بریکینگ بد","بازی تاج‌وتخت","فرندز","شرلوک","دارک","جوکر","گلادیاتور","ارباب حلقه‌ها","هری پاتر","آواتار","ویچر","فرار از زندان","خانه کاغذی","چرنوبیل"],"بازی و گیم":["ماینکرفت","GTA V","رد دد ردمپشن","فورتنایت","کال آو دیوتی","کانتر استرایک","پابجی","فری فایر","فیفا","الدن رینگ","دارک سولز","سکیرو","اساسینز کرید","سایبرپانک","تتریکس","سونی پلی‌استیشن","ایکس‌باکس","نینتندو","ماریو","سونیک"],"تکنولوژی":["هوش مصنوعی","ربات","پردازنده","کارت گرافیک","مادربرد","رم","حافظه SSD","گوشی هوشمند","نمایشگر","واقعیت مجازی","اینترنت","شبکه وای‌فای","بلوتوث","ماهواره","فضاپیما","پهپاد","چاپگر سه‌بعدی","ابررایانه","رمزنگاری","باتری"],"غذا":["قرمه‌سبزی","قیمه","کباب کوبیده","جوجه‌کباب","آبگوشت","زرشک‌پلو","فسنجان","ماکارونی","پیتزا","همبرگر","سوشی","لازانیا","فلافل","شاورما","آش رشته","بستنی","کیک شکلاتی","دلمه","ته‌چین","عدس‌پلو"],"حیوانات":["شیر","ببر","پلنگ","یوزپلنگ","گرگ","روباه","خرس قطبی","فیل","زرافه","پنگوئن","دلفین","نهنگ","کوسه","عقاب","شاهین","جغد","طاووس","لاک‌پشت","تمساح","اختاپوس"],"کشورها و شهرها":["ایران","ژاپن","آلمان","فرانسه","برزیل","آرژانتین","کانادا","استرالیا","مصر","ترکیه","آذربایجان","تهران","تبریز","شیراز","اصفهان","باکو","توکیو","پاریس","لندن","نیویورک"],"شغل‌ها":["پزشک","مهندس","وکیل","معمار","آشپز","خلبان","فضانورد","برنامه‌نویس","بازیگر","کارگردان","خبرنگار","آتش‌نشان","نجار","برق‌کار","دامپزشک","باستان‌شناس","مترجم","نقاش","عکاس"],"طبیعت":["آبشار","جنگل","بیابان","کوهستان","غار","آتشفشان","یخچال طبیعی","اقیانوس","رودخانه","دریاچه","جزیره","صخره مرجانی","شفق قطبی","رعدوبرق","رنگین‌کمان","زلزله","سونامی","گردباد","باران","برف"],"اشیای روزمره":["کلید","چتر","عینک","ساعت مچی","چراغ‌قوه","کیف پول","چمدان","قفل","آینه","قیچی","چکش","پیچ‌گوشتی","فنجان","قوری","بالش","پتو","مسواک","هدفون","ریموت کنترل","پنکه"],"ورزش":["بسکتبال","والیبال","تنیس","شنا","بوکس","کشتی","جودو","کاراته","دوومیدانی","اسکی","اسکیت","دوچرخه‌سواری","شطرنج","بدمینتون","هندبال","راگبی","گلف","وزنه‌برداری","کوهنوردی","تیراندازی"],"اسطوره و تاریخ":["کوروش بزرگ","داریوش بزرگ","اسکندر","ژولیوس سزار","کلئوپاترا","ناپلئون","آشیل","هرکول","زئوس","آتنا","اودین","ثور","رستم","سهراب","آرش کمانگیر","سیمرغ","تخت جمشید","دیوار چین","اهرام مصر","جاده ابریشم"],"🔥 مفاهیم و احساسات":["نوستالژی","حسادت","شانس","تنهایی","امید","وجدان","غرور","دلتنگی","اعتماد","سکوت","خیانت","رقابت","شجاعت","پشیمانی","شرم","آرامش","تعصب","خوشبختی"],"🔥 علم و پدیده‌ها":["سیاه‌چاله","گرانش","فتوسنتز","کوانتوم","تکامل","لیزر","ابررسانا","کسوف","جزر و مد","اثر گلخانه‌ای","سراب","موج صوتی","ایمنی بدن","اشعه ایکس","ماده تاریک"],"🔥 جامعه و اقتصاد":["تورم","مالیات","بورس","ارز دیجیتال","بلاک‌چین","انتخابات","دموکراسی","تحریم","بیمه","وام","سهام","مهاجرت","شهروندی","قانون اساسی","استارتاپ","حراج","قاچاق","مزایده","یارانه","بازنشستگی"],"🔥 مکان‌های خاص":["فرودگاه","زندان","بیمارستان","قبرستان","موزه","سیرک","شهربازی","آسانسور","پمپ بنزین","گمرک","رصدخانه","کارخانه","بندر","معدن","سد","فانوس دریایی","دادگاه"],"🔥 رویدادها و تجربه‌ها":["عروسی","کنکور","سربازی","چهارشنبه‌سوری","المپیک","قرنطینه","مصاحبه استخدام","اسباب‌کشی","جشن تولد","اردو","ترافیک","قطعی برق","صف نانوایی","نمایشگاه کتاب","مسافرت","مهمانی سورپرایز","بیداری شب","تعطیلات","انتظار"],"🔥 تاریخ و اختراع":["چاپخانه","ماشین بخار","تلگراف","اهرام ثلاثه","جنگ جهانی","انقلاب صنعتی","کشف آمریکا","کتیبه بیستون","امپراتوری","رنسانس","اختراع چرخ","باروت","کاغذ","قطب‌نما","تلسکوپ","پنی‌سیلین","انقلاب مشروطه"],"🔥 فناوری و وسایل":["پرینتر سه‌بعدی","سنسور","ماینر","جاروبرقی رباتیک","هدفون بی‌سیم","کارت حافظه","مودم","ماشین لباسشویی","ساعت هوشمند","دوربین مداربسته","شارژر","پاوربانک","میکروسکوپ","جی‌پی‌اس","وای‌فای","اسکنر","رمز عبور"]};
const PORT=process.env.PORT||3000,PUB=path.join(__dirname,'public');
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml'};
const MAXP=12,MINP=3,TIMES=[45,60,90,120,180],TURNS=[15,20,30,45],VOTE_MS=60000,GUESS_MS=45000,TIE_MS=25000,REVEAL_MS=60000,HOST_GRACE=15000,LOBBY_GRACE=45000;

/* ---------- HTTP: فقط فایل‌های پوشه public ---------- */
const server=http.createServer((req,res)=>{
  const H={'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
  if(req.url==='/health'){res.writeHead(200,H);return res.end('ok')}
  let p;try{p=decodeURIComponent(req.url.split('?')[0])}catch(_){res.writeHead(400,H);return res.end()}
  if(p==='/')p='/index.html';
  const f=path.normalize(path.join(PUB,p));
  if(!f.startsWith(PUB+path.sep)){res.writeHead(403,H);return res.end()}
  fs.readFile(f,(e,d)=>{if(e){res.writeHead(404,H);return res.end('404')}
    res.writeHead(200,Object.assign({'Content-Type':MIME[path.extname(f)]||'application/octet-stream','Cache-Control':'no-cache'},H));res.end(d)});
});

/* ---------- منطق بازی ---------- */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=crypto.randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s||'').toLowerCase().replace(/[يى]/g,'ی').replace(/[ئ]/g,'ی').replace(/[ؤ]/g,'و').replace(/[آأإ]/g,'ا').replace(/ك/g,'ک').replace(/[ۀة]/g,'ه').replace(/[\u064B-\u065F\u0670]/g,'').replace(/[\s\u200c\u200f_ـ.,،!؟?\-]/g,'');
/* تطبیق نرم حدس: عیناً درست | غلط تایپی کوچک | بخشی از اسم (مثلاً «مسی» برای «لیونل مسی») */
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const tol=l=>l<4?0:l<=7?1:l<=12?2:3;
function matches(guess,word){
  const g=norm(guess),w=norm(word);if(g.length<2||!w)return false;
  if(g===w||lev(g,w)<=tol(w.length))return true;
  const toks=String(word).split(/\s+/).map(norm).filter(Boolean);if(toks.length<2)return false;
  for(let i=0;i<toks.length;i++)for(let j=i;j<toks.length;j++){
    const part=toks.slice(i,j+1).join(''),single=i===j;
    if(single&&part.length<3)continue;
    if(g===part||lev(g,part)<=(single?Math.min(1,tol(part.length)):tol(part.length)))return true;
  }
  return false;
}
// جاسوس‌ها هیچ‌وقت نصف یا بیشتر از بازیکن‌ها نمی‌شوند
const spyCount=(n,m)=>{const w=m==='auto'?(n<=5?1:n<=8?2:3):Number(m);return Math.max(1,Math.min(w,Math.floor((n-1)/2)))};
function pickWord(cats,used){
  const ok=cats.filter(c=>BANK[c]&&BANK[c].some(w=>!used.has(w)));
  if(!ok.length){used.clear();return pickWord(cats,used)}
  const c=ok[crypto.randomInt(ok.length)],pool=BANK[c].filter(w=>!used.has(w)),w=pool[crypto.randomInt(pool.length)];
  used.add(w);return{category:c,word:w};
}

/* ---------- اتاق‌ها ---------- */
const AVS=['🦊','🐼','🐯','🐸','🐵','🦁','🐙','🦄','🐧','🐨','🐰','🦉','🐲','🦖','🐢','🦋','🐝','🐳','🦈','🐺','🦅','🐱','🐶','🐹'];
const pickAv=r=>{const used=new Set(r.players.map(p=>p.av)),free=AVS.filter(a=>!used.has(a)),L=free.length?free:AVS;return L[crypto.randomInt(L.length)]};
const rooms=new Map();
const rid=()=>crypto.randomBytes(12).toString('hex');
function newCode(){const A='ABCDEFGHJKLMNPQRSTUVWXYZ';let c;do{c=Array.from({length:4},()=>A[crypto.randomInt(A.length)]).join('')}while(rooms.has(c));return c}
const cleanName=s=>String(s||'').replace(/[\u0000-\u001f<>&"']/g,'').replace(/\s+/g,' ').trim().slice(0,20);
const defCats=()=>{const p=["فوتبال","فیلم و سریال","🔥 مفاهیم و احساسات","🔥 علم و پدیده‌ها","غذا"].filter(c=>BANK[c]);return p.length?p:Object.keys(BANK).slice(0,3)};
function newRoom(){const r={code:newCode(),players:[],phase:'lobby',settings:{cats:defCats(),spies:'auto',time:60,turn:20,laps:2},used:new Set(),round:0,word:'',category:'',spyIds:[],inRound:new Set(),seen:new Set(),ver:0,starter:null,order:[],turnIdx:0,votes:{},counts:null,ties:0,caughtId:null,result:null,showScores:false,final:null,endAt:0,total:0,timer:null,expire:0,notice:''};rooms.set(r.code,r);return r}
const newPlayer=(name,host)=>({id:rid().slice(0,8),token:rid(),name,ws:null,connected:false,score:0,av:'',host,rm:null,hostT:null,lastReact:0,st:{spyWins:0,spyRounds:0,votesRight:0}});
const send=(ws,o)=>{if(ws&&ws.readyState===1)try{ws.send(JSON.stringify(o))}catch(_){}};
const byId=(r,id)=>r.players.find(p=>p.id===id);
const online=r=>r.players.filter(p=>p.connected);
function setT(r,ms,fn){clearTimeout(r.timer);r.timer=null;if(ms>0){r.endAt=Date.now()+ms;r.total=ms;r.timer=setTimeout(()=>{try{fn()}catch(e){console.error(e)}},ms)}else{r.endAt=0;r.total=0}}
function ensureHost(r){ // اگر میزبانِ آنلاین نداریم، اولین بازیکن آنلاین میزبان می‌شود
  if(r.players.some(p=>p.host&&p.connected))return;
  const n=online(r)[0];if(n){r.players.forEach(p=>p.host=false);n.host=true}
}

/* هر بازیکن فقط «نمای» خودش را می‌گیرد: نقش و کلمه‌ی دیگران هرگز از سرور خارج نمی‌شود */
function view(r,p){
  const res=r.phase==='result'?r.result:null;
  const v={ver:r.ver,code:r.code,phase:r.phase,me:p.id,round:r.round,settings:r.settings,notice:r.notice,
    players:r.players.map(q=>{const d=res?(res.deltas[q.id]||0):0;
      return{id:q.id,name:q.name,av:q.av,seen:r.phase==='reveal'?r.seen.has(q.id):undefined,host:q.host,on:q.connected,score:res&&!r.showScores?q.score-d:q.score,
      voted:r.phase==='vote'?(q.id in r.votes):undefined,delta:res&&r.showScores?d:undefined}}),
    left:r.endAt?Math.max(0,r.endAt-Date.now()):null,total:r.total};
  if(r.phase!=='lobby'){
    v.starter=r.starter;v.spyN=r.spyIds.length;
    if(r.inRound.has(p.id)){const spy=r.spyIds.includes(p.id);v.role=spy?{spy:true}:{spy:false,word:r.word,category:r.category}}
  }
  if(r.phase==='turns')v.turn={speaker:curSpeaker(r),order:r.order.filter(id=>byId(r,id)),lap:Math.floor(r.turnIdx/r.order.length)+1,laps:r.settings.laps};
  if(r.phase==='vote')v.myVote=r.votes[p.id]||null;
  if(r.phase==='tie'||r.phase==='guess'||res)v.counts=r.counts;
  if(r.phase==='guess')v.caughtId=r.caughtId;
  if(res){v.result=res;v.showScores=r.showScores}
  if(r.phase==='final')v.final=r.final;
  return v;
}
function bcast(r){r.ver++;online(r).forEach(p=>send(p.ws,{t:'state',s:view(r,p)}))}

function startRound(r){
  r.players=r.players.filter(p=>p.connected);
  if(r.players.length<MINP){r.notice='حداقل ۳ بازیکن آنلاین لازم است';toLobby(r,r.notice);return}
  const {category,word}=pickWord(r.settings.cats,r.used);
  r.round++;r.word=word;r.category=category;r.notice='';r.ties=0;
  r.spyIds=shuffle(r.players.map(p=>p.id)).slice(0,spyCount(r.players.length,r.settings.spies));
  r.inRound=new Set(r.players.map(p=>p.id));r.seen=new Set();
  r.starter=r.players[crypto.randomInt(r.players.length)].id;
  r.votes={};r.counts=null;r.caughtId=null;r.result=null;r.showScores=false;r.phase='reveal';
  setT(r,REVEAL_MS,()=>{if(r.phase==='reveal'){startTurns(r);bcast(r)}}); // اگر میزبان نبود، بازی گیر نمی‌کند
}
const curSpeaker=r=>r.order[r.turnIdx%r.order.length];
function startTurns(r){
  const i=Math.max(0,r.players.findIndex(p=>p.id===r.starter));
  r.order=r.players.slice(i).concat(r.players.slice(0,i)).map(p=>p.id);r.turnIdx=-1;nextTurn(r);
}
function nextTurn(r){
  const max=r.order.length*r.settings.laps;
  do{r.turnIdx++}while(r.turnIdx<max&&!(byId(r,r.order[r.turnIdx%r.order.length])||{}).connected);
  if(r.turnIdx>=max)return startDiscuss(r);
  r.phase='turns';setT(r,r.settings.turn*1000,()=>{nextTurn(r);bcast(r)});
}
function startDiscuss(r){r.phase='discuss';setT(r,r.settings.time*1000,()=>{goVote(r)})}
function goVote(r){r.phase='vote';r.votes={};r.counts=null;setT(r,VOTE_MS,()=>resolveVote(r));bcast(r)}
function allVoted(r){const e=online(r);return e.length>0&&e.every(p=>p.id in r.votes)}
function resolveVote(r){
  if(r.phase!=='vote')return;
  const c={};r.players.forEach(p=>c[p.id]=0);
  Object.entries(r.votes).forEach(([v,t])=>{if(c[t]!==undefined&&byId(r,v))c[t]++});
  r.counts=c;const m=Math.max(0,...Object.values(c)),top=Object.keys(c).filter(k=>c[k]===m);
  if(m===0||top.length!==1){
    if(++r.ties>=2)settle(r,'escaped',false,'',true); // دو بار تساوی: جاسوس فرار می‌کند
    else{r.phase='tie';setT(r,TIE_MS,()=>{if(r.phase==='tie')goVote(r)})}
  }else if(r.spyIds.includes(top[0])){r.phase='guess';r.caughtId=top[0];setT(r,GUESS_MS,()=>{settle(r,'caught',false,'');bcast(r)})}
  else{r.caughtId=top[0];settle(r,'escaped',false,'')}
  bcast(r);
}
/* امتیاز: جاسوس فراری ۳ | جاسوسِ گرفتار که کلمه را درست بگوید ۲ | عادی‌ها وقتی جاسوس برنده نشود: رأی درست ۲، بقیه ۱ (حدس وسط بحث: همه ۲) */
function settle(r,kind,ok,guess,tie){
  setT(r,0);const sp=r.spyIds,d={};r.players.forEach(p=>d[p.id]=0);
  const spyWin=kind==='escaped'||ok;
  r.players.forEach(p=>{
    if(!r.inRound.has(p.id))return;
    if(sp.includes(p.id))d[p.id]=spyWin?(kind==='caught'?2:3):0;
    else if(!spyWin)d[p.id]=(kind==='emergency'||sp.includes(r.votes[p.id]))?2:1;
    p.score+=d[p.id];
    if(sp.includes(p.id)){p.st.spyRounds++;if(spyWin)p.st.spyWins++}
    else if(kind!=='emergency'&&sp.includes(r.votes[p.id]))p.st.votesRight++;
  });
  r.showScores=false;
  const caught=r.caughtId&&kind==='escaped'?byId(r,r.caughtId):null;
  r.result={kind,ok,winner:spyWin?'spy':'normal',word:r.word,category:r.category,guess:guess||'',deltas:d,
    spies:sp.map(id=>(byId(r,id)||{}).name).filter(Boolean),innocent:caught&&!tie?caught.name:null,tie:!!tie,
    title:tie?'رأی‌ها مساوی ماند؛ جاسوس فرار کرد':kind==='escaped'?'جاسوس فرار کرد':ok?'جاسوس کلمه را پیدا کرد':'جاسوس گرفتار شد'};
  r.phase='result';
}
function buildFinal(r){
  const st=[...r.players].sort((a,b)=>b.score-a.score).map(p=>({id:p.id,name:p.name,score:p.score}));
  const best=(k,icon,title)=>{const m=Math.max(0,...r.players.map(p=>p.st[k]));return m>0?{icon,title,names:r.players.filter(p=>p.st[k]===m).map(p=>p.name)}:null};
  const awards=[best('spyWins','🕵️','استاد جاسوسی'),best('votesRight','🔍','کارآگاه برتر')].filter(Boolean);
  if(st.length&&st[0].score>0)awards.unshift({icon:'🏆',title:'قهرمان بازی',names:st.filter(p=>p.score===st[0].score).map(p=>p.name)});
  return{standings:st,awards,rounds:r.round};
}
function toLobby(r,note){setT(r,0);r.phase='lobby';r.notice=note||'';r.votes={};r.counts=null;r.caughtId=null;r.result=null;r.showScores=false;r.final=null;r.inRound=new Set()}
function integrity(r){ // راند بدون جاسوس یا با کمتر از ۳ نفر معنی ندارد
  if(['lobby','result','final'].includes(r.phase))return;
  if(r.players.length<MINP||!r.spyIds.some(id=>byId(r,id)))toLobby(r,'راند لغو شد چون بازیکنی خارج شد');
}
function removePlayer(r,p){
  const wasSpeaker=r.phase==='turns'&&curSpeaker(r)===p.id;
  r.players=r.players.filter(x=>x!==p);clearTimeout(p.rm);clearTimeout(p.hostT);
  if(!r.players.length){clearTimeout(r.timer);rooms.delete(r.code);return}
  if(r.starter===p.id)r.starter=r.players[0].id;
  ensureHost(r);integrity(r);
  if(wasSpeaker&&r.phase==='turns')nextTurn(r);
  if(r.phase==='guess'&&r.caughtId===p.id)settle(r,'caught',false,'');
  else if(r.phase==='vote'&&allVoted(r))return resolveVote(r);
  bcast(r);
}

/* ---------- ارتباط ---------- */
function attach(ws,r,p){
  if(p.ws&&p.ws!==ws){const o=p.ws;o.ctx=null;try{o.close()}catch(_){}}
  p.ws=ws;p.connected=true;clearTimeout(p.rm);clearTimeout(p.hostT);r.expire=0;ws.ctx={room:r,player:p};
  send(ws,{t:'joined',token:p.token,code:r.code});bcast(r);
}
function leaveCurrent(ws){const c=ws.ctx;if(c){ws.ctx=null;removePlayer(c.room,c.player)}}
function fail(ws,msg){ws.fails=(ws.fails||0)+1;send(ws,{t:'error',msg});if(ws.fails>8)try{ws.close()}catch(_){}}
function entry(ws,m){
  if(m.t==='resume'){
    const r=rooms.get(String(m.code||'').toUpperCase()),p=r&&r.players.find(x=>x.token===m.token);
    if(!p)return send(ws,{t:'nores'});
    if(ws.ctx&&ws.ctx.player!==p)leaveCurrent(ws);
    return attach(ws,r,p);
  }
  const name=cleanName(m.name);if(!name)return send(ws,{t:'error',msg:'اسم را وارد کن'});
  if(m.t==='create'){
    if(rooms.size>=500)return send(ws,{t:'error',msg:'سرور شلوغ است؛ کمی بعد امتحان کن'});
    leaveCurrent(ws);const r=newRoom(),p=newPlayer(name,true);p.av=pickAv(r);r.players.push(p);return attach(ws,r,p);
  }
  const r=rooms.get(String(m.code||'').trim().toUpperCase());
  if(!r)return fail(ws,'اتاقی با این کد پیدا نشد');
  if(ws.ctx&&ws.ctx.room===r)return;
  if(r.phase!=='lobby'&&r.phase!=='result')return send(ws,{t:'error',msg:'راند در جریان است؛ بعد از پایان راند دوباره وارد شو'});
  if(r.players.length>=MAXP)return send(ws,{t:'error',msg:'اتاق پر است'});
  leaveCurrent(ws);
  let n=name,i=2;while(r.players.some(p=>p.name===n))n=name+' '+(i++);
  const p=newPlayer(n,false);p.av=pickAv(r);r.players.push(p);attach(ws,r,p);
}
function handle(ws,m){
  if(!m||typeof m.t!=='string')return;
  if(m.t==='ping'){send(ws,{t:'pong'});const k=ws.ctx;if(k&&Number(m.ver)!==k.room.ver)send(ws,{t:'state',s:view(k.room,k.player)});return}
  if(++ws.msgs>100)return;
  if(m.t==='create'||m.t==='join'||m.t==='resume')return entry(ws,m);
  const c=ws.ctx;if(!c)return;const r=c.room,p=c.player,H=p.host,P=r.phase,IN=r.inRound.has(p.id);
  switch(m.t){
    case'settings':{if(!H||P!=='lobby')return;
      const cats=(Array.isArray(m.cats)?m.cats:[]).filter(x=>BANK[x]);if(cats.length)r.settings.cats=[...new Set(cats)];
      if(['auto','1','2','3'].includes(String(m.spies)))r.settings.spies=String(m.spies);
      if(TIMES.includes(Number(m.time)))r.settings.time=Number(m.time);
      if(TURNS.includes(Number(m.turn)))r.settings.turn=Number(m.turn);
      if([1,2,3].includes(Number(m.laps)))r.settings.laps=Number(m.laps);break}
    case'start':if(!H||(P!=='lobby'&&P!=='result'))return;startRound(r);break;
    case'begin':if(!H||P!=='reveal')return;startTurns(r);break;
    case'next_turn':if(!H||P!=='turns')return;nextTurn(r);break;
    case'vote_now':if(!H||(P!=='discuss'&&P!=='turns'))return;return goVote(r);
    case'revote':if(!H||P!=='tie')return;return goVote(r);
    case'rediscuss':if(!H||P!=='tie')return;r.phase='discuss';setT(r,Math.max(30,r.settings.time/2)*1000,()=>{goVote(r)});break;
    case'lobby':if(!H)return;toLobby(r);break;
    case'avatar':{const a=String(m.av||'');if(!AVS.includes(a)||r.players.some(q=>q!==p&&q.av===a))return;p.av=a;break}
    case'seen':if(P!=='reveal'||!IN||r.seen.has(p.id))return;r.seen.add(p.id);break;
    case'end_vote':if(!H||P!=='vote')return;return resolveVote(r);
    case'skip_guess':if(!H||P!=='guess')return;settle(r,'caught',false,'');break;
    case'show_scores':if(!H||P!=='result')return;r.showScores=true;break;
    case'finish':if(!H||P!=='result')return;r.showScores=true;r.final=buildFinal(r);r.phase='final';setT(r,0);break;
    case'newgame':if(!H||P!=='final')return;r.players.forEach(q=>{q.score=0;q.st={spyWins:0,spyRounds:0,votesRight:0}});r.round=0;r.used.clear();toLobby(r);break;
    case'vote':if(P!=='vote'||!IN||m.target===p.id||!byId(r,m.target))return;r.votes[p.id]=m.target;if(allVoted(r))return resolveVote(r);break;
    case'guess':{
      const okPhase=(P==='guess'&&r.caughtId===p.id)||((P==='discuss'||P==='turns')&&IN&&r.spyIds.includes(p.id));
      if(!okPhase)return;const raw=String(m.text||'').replace(/[\u0000-\u001f<>]/g,'').trim().slice(0,60);
      settle(r,P==='guess'?'caught':'emergency',matches(raw,r.word),raw);break}
    case'react':{
      if((P!=='turns'&&P!=='discuss')||!IN)return;const id=Number(m.id),now=Date.now();
      if(!Number.isInteger(id)||id<0||id>=50||now-p.lastReact<300)return;p.lastReact=now;
      const to=P==='turns'?curSpeaker(r):null;online(r).forEach(q=>send(q.ws,{t:'react',id,from:p.id,to}));return}
    case'kick':{if(!H||m.id===p.id)return;const k=byId(r,m.id);if(!k)return;
      send(k.ws,{t:'kicked'});if(k.ws)k.ws.ctx=null;return removePlayer(r,k)}
    case'mkhost':{if(!H||m.id===p.id)return;const n=byId(r,m.id);if(!n||!n.connected)return;
      r.players.forEach(q=>q.host=false);n.host=true;break}
    case'leave':ws.ctx=null;send(ws,{t:'nores'});return removePlayer(r,p);
    default:return;
  }
  bcast(r);
}
function onClose(ws){
  const c=ws.ctx;if(!c||c.player.ws!==ws)return;const{room:r,player:p}=c;
  p.connected=false;p.ws=null;
  if(p.host)p.hostT=setTimeout(()=>{if(!p.connected){ensureHost(r);bcast(r)}},HOST_GRACE); // تحمل قطعی‌های کوتاه
  if(r.phase==='turns'&&curSpeaker(r)===p.id)nextTurn(r);
  if(r.phase==='lobby')p.rm=setTimeout(()=>{if(!p.connected)removePlayer(r,p)},LOBBY_GRACE);
  if(!online(r).length)r.expire=Date.now()+10*60000;
  else if(r.phase==='vote'&&allVoted(r))return resolveVote(r);
  bcast(r);
}

/* ---------- Socket.IO: اول HTTP polling، بعد ارتقا به WebSocket؛ اگر WebSocket بسته باشد با polling هم کار می‌کند ---------- */
const io=new Server(server,{maxHttpBufferSize:4096,pingInterval:10000,pingTimeout:15000,transports:['polling','websocket']});
function wrap(sock){const w={readyState:1,ctx:null,msgs:0,fails:0,send:s=>sock.emit('m',s),close:()=>{w.readyState=3;try{sock.disconnect(true)}catch(_){}}};sock.data.ws=w;return w}
io.on('connection',sock=>{
  const ws=wrap(sock);send(ws,{t:'meta',cats:Object.keys(BANK)});
  sock.on('m',raw=>{let m=raw;if(typeof raw==='string'){try{m=JSON.parse(raw)}catch(_){return}}try{handle(ws,m)}catch(e){console.error(e)}});
  sock.on('disconnect',()=>{ws.readyState=3;onClose(ws)});
});
setInterval(()=>{io.sockets.sockets.forEach(s=>{if(s.data&&s.data.ws)s.data.ws.msgs=0})},10000);
setInterval(()=>{const n=Date.now();rooms.forEach((r,k)=>{if(r.expire&&n>r.expire){clearTimeout(r.timer);rooms.delete(k)}})},60000);
process.on('uncaughtException',e=>console.error('uncaught',e));
server.listen(PORT,'0.0.0.0',()=>console.log('Jasoos listening on '+PORT));
