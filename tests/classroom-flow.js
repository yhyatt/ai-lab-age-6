const {chromium}=require('playwright-core');
const fs=require('fs');
(async()=>{
fs.mkdirSync(__dirname+'/shots',{recursive:true});
const bad=globalThis.BAD=[];
const b=await chromium.launch({channel:'chrome',headless:true});
const url=''+require('url').pathToFileURL(require('path').join(__dirname,'..','index.html')).href+'';
const errs=[];
async function open(mock){const p=await b.newPage({viewport:{width:1280,height:+(process.env.H||720)}});await p.addInitScript(()=>{Object.defineProperty(window,'speechSynthesis',{value:undefined})});p.on('pageerror',e=>errs.push(e.message));
 // record every robot line and every clip played; clips 'finish' at once so the flow is not slowed
 await p.addInitScript(()=>{window.__said=[];window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(this.src.split('/').pop());setTimeout(()=>this.dispatchEvent(new Event('ended')),5);return Promise.resolve()};
  document.addEventListener('DOMContentLoaded',()=>{const b=document.getElementById('bubble');new MutationObserver(()=>window.__said.push(b.textContent)).observe(b,{childList:true,characterData:true,subtree:true})})});
 if(mock)await p.addInitScript(()=>{window.__calls=[];window.__gprompts=[];window.__sprompts=[];window.__tts=[];const s=async(q,o)=>{window.__calls.push({q:String(q).slice(0,60),img:o&&o.images?o.images[0].size:0});await new Promise(r=>setTimeout(r,150));
  if(/\[secret-guess game\]/.test(q)){window.__gprompts.push(String(q));const n=(window.__gscript||[]).shift();window.__inflight=(window.__inflight||0)+1;window.__maxIn=Math.max(window.__maxIn||0,window.__inflight);
   try{if(n==='hang')return await new Promise(()=>{});if(n==='late'){await new Promise(r=>setTimeout(r,1000));return{text:'{"q":"מאוחרת מאוד?"}'}}if(n==='fail')throw new Error('no answer');return{text:JSON.stringify(n)}}finally{if(n!=='hang')window.__inflight--}}
  if(/\[story-film plan\]/.test(q)){window.__sprompts.push(String(q));const n=(window.__splan||[]).shift();await new Promise(r=>setTimeout(r,window.__sdelay||0));if(n==='fail')throw new Error('plan failed');return{text:JSON.stringify(n||{title:'הדרקון שרצה לעוף',cast:[{id:'c1',name:'דרקי',look:'small green dragon with orange wings'}],scenes:[{caption:'פעם היה דרקון קטן.',chars:['c1'],action:'A small dragon stands on a hill.',secs:5},{caption:'הוא רצה מאוד לעוף.',chars:['c1'],action:'The dragon jumps and falls.',secs:6},{caption:'ואז הוא עף גבוה!',chars:['c1'],action:'The dragon flies over the hill.',secs:6}]})}}
  if(/\[story-film scene\]/.test(q)){window.__sprompts.push(String(q));const n=(window.__sscenes||[]).shift();window.__sin=(window.__sin||0)+1;window.__smax=Math.max(window.__smax||0,window.__sin);await new Promise(r=>setTimeout(r,window.__sdelay||0));if(n==='hang'){await new Promise(()=>{})}window.__sin--;if(n==='fail')throw new Error('scene failed');return{text:n||'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#bfe8ff"/><circle cx="640" cy="360" r="90" fill="#12996f"><animate attributeName="cy" values="360;300;360" dur="2s" repeatCount="indefinite"/></circle></svg>'}}
  return{text:'{"ok":true}'}};
  window.claude={use:async n=>n==='sample'?s:n==='tts'?{speak:async t=>{window.__tts.push(t)},stop(){window.__stops=(window.__stops||0)+1}}:null}});
 await p.goto(url);await p.waitForTimeout(500);return p}
async function stroke(p,sel,pts){const r=await p.locator(sel).boundingBox();const f=q=>[r.x+q[0]*r.width,r.y+q[1]*r.height];await p.mouse.move(...f(pts[0]));await p.mouse.down();for(const q of pts.slice(1))await p.mouse.move(...f(q));await p.mouse.up()}
const circ=(x,y,r,a=1)=>Array.from({length:25},(_,i)=>[x+Math.cos(i/24*6.283)*r*a,y+Math.sin(i/24*6.283)*r]);
const rnd=(a,b)=>a+Math.random()*(b-a);
async function sun(p){const x=rnd(.4,.6),y=rnd(.4,.6),r=rnd(.1,.2);await stroke(p,'#teachPad',circ(x,y,r,rnd(.8,1.2)));const n=5+Math.floor(rnd(0,5)),o=rnd(0,1);for(let i=0;i<n;i++){const a=o+i/n*6.283;await stroke(p,'#teachPad',[[x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3],[x+Math.cos(a)*r*1.9,y+Math.sin(a)*r*1.9]])}}
async function snake(p){const ang=rnd(-.5,.5),f=rnd(9,16),A=rnd(.05,.12),ph=rnd(0,6);await stroke(p,'#teachPad',Array.from({length:30},(_,i)=>{const u=i/29-.5,v=Math.sin(u*f+ph)*A;return[.5+u*.75*Math.cos(ang)-v*Math.sin(ang),.5+u*.75*Math.sin(ang)+v*Math.cos(ang)]}))}
// lines the class or Claude make up are read by the adult and never recorded; every other line needs a clip
// the recordings the page itself knows about (the CLIPS line in index.html)
const PAGE_CLIPS=JSON.parse(/^const CLIPS=(.*);\s*$/m.exec(fs.readFileSync(__dirname+'/../index.html','utf8'))[1]);
// Lines added to voice/lines.js that are not recorded yet (the adult reads them meanwhile). Empty this list once voice/record.py has recorded them.
const AWAITING_RECORDING=[];
// every other fixed line in voice/lines.js has an entry in the page's CLIPS map and a file on disk
for(const t of JSON.parse(require('child_process').execFileSync('node',[__dirname+'/../voice/lines.js'],{encoding:'utf8'}))){
 if(AWAITING_RECORDING.includes(t)){if(PAGE_CLIPS[t])bad.push('a line still listed as awaiting recording has a recording, take it off AWAITING_RECORDING: '+t);continue}
 const f=PAGE_CLIPS[t];if(!f)bad.push('fixed line missing from the page CLIPS map: '+t);
 else if(!fs.existsSync(__dirname+'/../voice/clips/'+f))bad.push('recording file missing: voice/clips/'+f+' ('+t+')')}
const MADE_UP=['תודה! עכשיו אני מכיר גם פיל 🐘!','זה דג עם עין גדולה!'];const voiceReport=async(p,tag)=>{const r=await p.evaluate(()=>({said:window.__said,played:window.__played.length}));const clips=PAGE_CLIPS;const miss=[...new Set(r.said.filter(t=>!clips[t]&&!/^(📖|סוף!)$/.test(t)&&!MADE_UP.includes(t)&&!AWAITING_RECORDING.includes(t)))];if(miss.length)bad.push('fixed lines with no recording ('+tag+'): '+JSON.stringify(miss));console.log('voice',tag,'clips played:',r.played,'| lines with no recording:',JSON.stringify(miss))};
const bub=p=>p.locator('#bubble').textContent();
let p=await open(false);await p.screenshot({path:__dirname+'/shots/1.png'});
await p.click('#checkBtn');await p.waitForTimeout(700);console.log('check:',await p.textContent('#checkOut'));
// history: each station is its own entry, back/forward move between them, and a station address opens it
const where=p=>p.evaluate(()=>document.body.dataset.at);
const STOPS=[['learn','נעבור על שישה מקרים. בכל מקרה, אם הוא לומד מדוגמאות, קומו! אם הוא לא לומד, שבו!'],['video','בואו נראה סרטון על בינה מלאכותית!']];
await p.evaluate(()=>{window.__played.length=0});
await p.click('#nav [data-go=learn]');await p.waitForTimeout(150);
const learnPlayed=await p.evaluate(()=>window.__played.slice());
if(!learnPlayed.includes(PAGE_CLIPS[STOPS[0][1]]))bad.push('top bar to learn did not play the station line: '+JSON.stringify(learnPlayed));
// the first case is read straight after the station line, with no click
if(learnPlayed.join()!==[PAGE_CLIPS[STOPS[0][1]],PAGE_CLIPS['מתג שמדליק את האור. לומד או לא לומד?']].join())bad.push('entering learn did not play the station line and then the first case: '+JSON.stringify(learnPlayed));
await p.click('#nav [data-go=video]');
const videoPlayed=await p.evaluate(()=>window.__played.slice(-1)[0]);
if(videoPlayed!==PAGE_CLIPS[STOPS[1][1]])bad.push('top bar to video did not play the video line: '+videoPlayed);
await p.goBack();await p.waitForTimeout(100);if(await where(p)!=='learn')bad.push('back from video did not show learn (at '+await where(p)+')');
if(await p.evaluate(()=>window.__played.slice(-2)[0])!==PAGE_CLIPS[STOPS[0][1]])bad.push('back did not say the learn line');
await p.goForward();await p.waitForTimeout(100);if(await where(p)!=='video')bad.push('forward from learn did not show video (at '+await where(p)+')');
const nextBefore=await p.evaluate(()=>window.__played.length);await p.click('#nextStop');
if(await where(p)!=='teach'||await p.evaluate(()=>window.__played.length)===nextBefore)bad.push('"next station" did not move on and speak');
await p.goBack();await p.waitForTimeout(100);if(await where(p)!=='video')bad.push('back after "next station" did not show video');
{const q=await b.newPage();await q.addInitScript(()=>{window.__played=[];HTMLMediaElement.prototype.play=function(){window.__played.push(1);return Promise.resolve()}});
 await q.goto(url+'#teach');await q.waitForTimeout(300);const t=await q.evaluate(()=>[document.body.dataset.at,window.__played.length,document.getElementById('teach').classList.contains('on')]);
 if(t[0]!=='teach'||!t[2])bad.push('index.html#teach did not open the teach station: '+t);if(t[1])bad.push('the page spoke on first load');await q.close()}
// the animal station is gone: its old address lands on the start station, and no station or top-bar button is left
{const q=await b.newPage();const qe=[];q.on('pageerror',e=>qe.push(e.message));await q.goto(url+'#animal');await q.waitForTimeout(300);
 const t=await q.evaluate(()=>[document.body.dataset.at,!!document.getElementById('animal'),!!document.querySelector('[data-go=animal]'),document.getElementById('start').classList.contains('on')]);
 if(t[0]!=='start'||t[1]||t[2]||!t[3])bad.push('index.html#animal did not land on the start station: '+t);if(qe.length)bad.push('page errors on #animal: '+qe);await q.close()}
// learn: counter, arrows, prompt
await p.click('#nav [data-go=learn]');
const count=()=>p.textContent('#cardCount'),cname=()=>p.textContent('#cardName');
if(await count()!=='מקרה 1 מתוך 6')bad.push('counter on entry: '+await count());
const first=await cname();
await p.click('#cardFwd');if(await count()!=='מקרה 2 מתוך 6'||await cname()===first||!(await bub(p)).endsWith('לומד או לא לומד?')||!(await bub(p)).startsWith(await cname()))bad.push('next arrow: '+await count()+' / '+await cname()+' / '+await bub(p));
await p.click('[data-learns="1"]');await p.click('#cardPrev');
if(await count()!=='מקרה 1 מתוך 6'||await cname()!==first||await p.textContent('#cardWhy')!==''||!(await p.isVisible('#cardVote')))bad.push('prev arrow did not return to a fresh first card');
if(!(await p.locator('#cardPrev').isDisabled()))bad.push('prev arrow is enabled on the first card');
for(let i=0;i<5;i++)await p.click('#cardFwd');
if(await count()!=='מקרה 6 מתוך 6'||!(await p.locator('#cardFwd').isDisabled()))bad.push('last card: '+await count());
for(let i=0;i<5;i++)await p.click('#cardPrev');
const NAMES=['מתג שמדליק את האור','טלפון שמבין מה אומרים לו','טלפון שנפתח רק כשהוא רואה את הפנים שלכם','מעלית שעולה לקומה שלחצתם','מחשב שמציע לנו סרטונים שנאהב','מחשבון שמחבר מספרים'];
// every card name fits without scrolling, with the vote answered (the tallest state), at both projector sizes
for(const h of [720,600]){await p.setViewportSize({width:1280,height:h});
 for(let i=0;i<6;i++){const n=await cname();if(n!==NAMES[i])bad.push('card '+(i+1)+' is named '+n);await p.click('[data-learns="1"]');
  const m=await p.evaluate(()=>[document.documentElement.scrollHeight,innerHeight]);if(m[0]>m[1])bad.push('card '+(i+1)+' scrolls at 1280x'+h+': '+m);
  if(i==1)await p.screenshot({path:__dirname+'/shots/learn-1280x'+h+'.png'});
  await p.click('#cardNext')}
 if(await cname()!=='מי שלומד מדוגמאות נקרא בינה מלאכותית'||await p.isVisible('#cardNav'))bad.push('the closing card shows a counter or the wrong text');
 await p.click('#cardNext');await p.click('#nav [data-go=learn]')}
await p.setViewportSize({width:1280,height:+(process.env.H||720)});
await p.click('#nav [data-go=learn]');for(let i=0;i<6;i++){await p.click('[data-learns="1"]');if(i==1)await p.screenshot({path:__dirname+'/shots/2.png'});await p.click('#cardNext')}console.log(await bub(p));await p.click('#cardNext');
const at=await p.evaluate(()=>document.body.dataset.at);console.log('after cards:',at);if(at!=='video')bad.push('the video station was not reached (at '+at+')');await p.waitForFunction(()=>document.getElementById('film').readyState>=1,null,{timeout:10000});const secs=await p.evaluate(()=>Math.round(document.getElementById('film').duration));console.log('film seconds:',secs);if(!(secs>0))bad.push('the video did not load');await p.screenshot({path:__dirname+'/shots/video.png'});await p.click('#nextStop');
await p.click('#teachAsk');console.log('empty:',await bub(p));
for(let i=0;i<3;i++){await sun(p);await p.click('[data-add="0"]')}
await snake(p);await p.click('#teachAsk');console.log('snake, only suns:',await bub(p));await p.click('#teachClear');
for(let i=0;i<3;i++){await snake(p);await p.click('[data-add="1"]')}
await snake(p);await p.click('#teachAsk');console.log(await bub(p));await p.screenshot({path:__dirname+'/shots/3.png'});await p.click('#teachClear');
let ok=0,N=40;for(let i=0;i<N;i++){const k=i%2;await(k?snake:sun)(p);await p.click('#teachAsk');if((await bub(p)).includes(k?'נחש':'שמש'))ok++;await p.click('#teachClear')}console.log('accuracy with 3+3:',ok+'/'+N);
// ready-made examples: a gallery of 8 suns and 8 snakes, tapped or dragged onto the pad
{const gal=k=>p.locator('#g'+k+' button'),ink=()=>p.evaluate(()=>{const c=document.getElementById('teachPad'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>90)n++;return n});
 const dimmed=k=>p.evaluate(k=>[...document.querySelectorAll('#g'+k+' button')].map((b,i)=>+(getComputedStyle(b).opacity<1)).join(''),k);
 await p.click('#teachReset');
 if(await gal(0).count()!==8||await gal(1).count()!==8)bad.push('gallery does not show 8 suns and 8 snakes: '+await gal(0).count()+' / '+await gal(1).count());
 const looks=await p.evaluate(()=>[...document.querySelectorAll('.gal canvas')].map(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>90)n++;return n+':'+c.toDataURL().length+':'+c.toDataURL().slice(-60)}));
 if(looks.some(l=>l.startsWith('0:')))bad.push('a gallery thumbnail is blank');if(new Set(looks).size!==16)bad.push('gallery thumbnails are not all different');
 const tb=await gal(0).first().boundingBox();if(tb.width<56||tb.width>72||tb.height<56)bad.push('gallery thumbnail size '+tb.width+'x'+tb.height);
 await gal(0).nth(3).click();if(!(await ink()>500))bad.push('tapping a sun thumbnail put nothing on the pad');
 await p.click('#teachClear');if(await ink()!==0)bad.push('clear did not empty the pad');
 // colours: ready suns are yellow, ready snakes green, thumbnails too; the pen colour is the child's choice and a ready example does not change it
 {const hex=sel=>p.evaluate(sel=>{const c=document.querySelector(sel),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,m={};for(let i=0;i<d.length;i+=4)if(d[i+3]>240){const k=[d[i],d[i+1],d[i+2]].map(v=>v.toString(16).padStart(2,'0')).join('');m[k]=(m[k]||0)+1}return Object.entries(m).sort((a,b)=>b[1]-a[1])[0]?.[0]||'none'},sel);
  const dots=()=>p.evaluate(()=>[...document.querySelectorAll('#tdots button')].map(b=>b.dataset.c+(b.getAttribute('aria-pressed')==='true'?'*':'')).join(' '));
  if(await dots()!=='#1c2550* #e8452f #f5b400 #1f9d55 #2f6fd8')bad.push('teach colour choice is wrong: '+await dots());
  for(const [k,col] of [[0,'f5b400'],[1,'1f9d55']])for(const i of [0,3,7]){await gal(k).nth(i).click();const h=await hex('#teachPad');if(h!==col)bad.push((k?'snake ':'sun ')+i+' on the pad is '+h+', expected '+col);await p.click('#teachClear')}
  const tcols=await p.evaluate(()=>[...document.querySelectorAll('.gal canvas')].map(c=>{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]>240){r+=d[i];g+=d[i+1];b+=d[i+2];n++}return[Math.round(r/n),Math.round(g/n),Math.round(b/n)]}));
  if(!tcols.slice(0,8).every(c=>c[0]>200&&c[1]>150&&c[2]<60))bad.push('a sun thumbnail is not yellow: '+JSON.stringify(tcols.slice(0,8)));
  if(!tcols.slice(8).every(c=>c[0]<60&&c[1]>130&&c[2]<110))bad.push('a snake thumbnail is not green: '+JSON.stringify(tcols.slice(8)));
  const REDS=[['#e8452f','e8452f'],['#2f6fd8','2f6fd8'],['#f5b400','f5b400'],['#1f9d55','1f9d55'],['#1c2550','1c2550']];
  for(const [c,h] of REDS){await p.click('#tdots [data-c="'+c+'"]');await stroke(p,'#teachPad',[[.2,.5],[.5,.3],[.8,.5]]);const got=await hex('#teachPad');if(got!==h)bad.push('pen '+c+' drew '+got);
   await gal(0).nth(1).click();await p.click('#teachClear')}
  // a ready example in between does not change the pen: red stays red for the next hand stroke
  await p.click('#tdots [data-c="#e8452f"]');await gal(1).nth(2).click();await p.click('#teachClear');await stroke(p,'#teachPad',[[.2,.5],[.5,.3],[.8,.5]]);
  if(await hex('#teachPad')!=='e8452f'||await dots()!=='#1c2550 #e8452f* #f5b400 #1f9d55 #2f6fd8')bad.push('loading a ready example changed the pen colour: '+await hex('#teachPad')+' '+await dots());
  await p.click('#teachClear');await p.click('#tdots [data-c="#1c2550"]')}
 // teach three different suns from thumbnails, then a snake: the robot only knows suns
 for(const i of [0,1,4]){await gal(0).nth(i).click();await p.click('[data-add="0"]');if(await ink()!==0)bad.push('the pad was not cleared after teaching a ready example')}
 if(await dimmed(0)!=='11001000'||await dimmed(1)!=='00000000')bad.push('taught thumbnails are not dimmed: '+await dimmed(0)+' / '+await dimmed(1));
 await gal(1).nth(5).click();await p.click('#teachAsk');const first=await bub(p);console.log('ready snake, only suns:',first);if(!first.includes('שמש')||!first.includes('מכיר רק'))bad.push('a ready snake after only suns should be called a sun: '+first);
 await p.click('#teachClear');
 for(const i of [0,1,2]){await gal(1).nth(i).click();await p.click('[data-add="1"]')}
 if(await dimmed(1)!=='11100000')bad.push('taught snake thumbnails are not dimmed: '+await dimmed(1));
 // a hand-drawn example dims nothing
 await sun(p);await p.click('[data-add="0"]');if(await dimmed(0)!=='11001000')bad.push('a hand-drawn example changed the dimming: '+await dimmed(0));
 await p.screenshot({path:__dirname+'/shots/teach-1280x'+(process.env.H||720)+'.png'});
 let right=0,tried=0;const rep=[];
 for(const [k,i] of [[0,2],[0,5],[1,3],[1,5],[0,3],[0,6],[0,7],[1,4],[1,6],[1,7]]){await gal(k).nth(i).click();await p.click('#teachAsk');const t=await bub(p),ok=t.includes(k?'נחש':'שמש')&&!t.includes(k?'שמש':'נחש');tried++;if(ok)right++;rep.push((k?'snake':'sun')+i+(ok?' ok':' WRONG'));await p.click('#teachClear');
  if(tried===4&&right<4)bad.push('the first 4 hold-out ready examples were not all right: '+rep.join(', '))}
 console.log('hold-out ready examples (3 suns+3 snakes taught from thumbnails):',right+'/'+tried,'|',rep.join(', '));if(right<8)bad.push('ready examples are not learnable enough: '+right+'/'+tried);
 // drag a thumbnail onto the pad; dropping anywhere else loads nothing
 const drag=async(el,to)=>{const r=await el.boundingBox(),t=await to.boundingBox();await p.mouse.move(r.x+r.width/2,r.y+r.height/2);await p.mouse.down();await p.mouse.move(r.x+r.width/2-20,r.y-20,{steps:3});await p.mouse.move(t.x+t.width/2,t.y+t.height/2,{steps:6});if(!(await p.locator('.ghost').count()))bad.push('no drag picture while dragging');await p.mouse.up()};
 await drag(gal(0).nth(7),p.locator('#teachPad'));if(!(await ink()>300))bad.push('dragging a thumbnail onto the pad loaded nothing');
 if(await p.locator('.ghost').count())bad.push('the drag picture stayed after the drop');
 await p.click('#teachClear');await drag(gal(1).nth(7),p.locator('#teachAsk'));if(await ink()!==0)bad.push('dropping a thumbnail off the pad still loaded it');
 // reset forgets everything and un-dims
 await p.click('#teachReset');if(await dimmed(0)!=='00000000'||await dimmed(1)!=='00000000')bad.push('reset did not un-dim the thumbnails');
 // a thumbnail still works after it was taught
 await gal(0).nth(0).click();await p.click('[data-add="0"]');await gal(0).nth(0).click();if(!(await ink()>300))bad.push('a dimmed thumbnail no longer loads');await p.click('#teachClear');
 for(const i of [0,1,2,3,4,5,6,7]){await gal(0).nth(i).click();await p.click('[data-add="0"]');await gal(1).nth(i).click();await p.click('[data-add="1"]')}
 for(const w of [[1280,720],[1280,600],[390,800]]){await p.setViewportSize({width:w[0],height:w[1]});await p.waitForTimeout(100);await gal(0).nth(2).click();
  const m=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerWidth,innerHeight]);
  if(m[0]>m[2]||(w[0]>800&&m[1]>m[3]))bad.push('teach station overflows at '+w.join('x')+': '+m);
  if(w[0]===1280)await p.screenshot({path:__dirname+'/shots/teach-full-1280x'+w[1]+'.png'});
  const q=await gal(1).last().boundingBox();if(q.x<0||q.x+q.width>w[0])bad.push('gallery spills sideways at '+w.join('x'))}
 await p.setViewportSize({width:1280,height:+(process.env.H||720)});await p.click('#teachReset');await p.click('#teachClear')}
// next-word station: nav order, "next station" chain, address, four rounds, closing sentence and the trick question
{const WL=[['בבוקר מצחצחים את ה...','אני מנחש: שיניים!',['שיניים','נעליים','חתול']],['הפרה אומרת...','אני מנחש: מו!',['מו','חלב','שלום']],['ביום הולדת אוכלים...','אני מנחש: עוגה!',['עוגה','פיצה','גרביים']],['החתול רודף אחרי ה...','אני מנחש: עכבר!',['עכבר','כדור צמר','פיל']]];
 const INTRO='גם ChatGPT לומד מדוגמאות! הוא קרא המון המון מילים, ולמד לנחש איזו מילה באה אחר כך. בואו ננחש יחד!',SUM='ככה ChatGPT כותב תשובה שלמה: מילה, ועוד מילה, ועוד מילה.',ANS='לנחש יש ארבע רגליים! אני בטוח!';
 const TAIL=' לנחש אין רגליים בכלל. גם ChatGPT לפעמים ממציא תשובה, ונשמע בטוח. לכן תמיד בודקים!';
 const order=await p.evaluate(()=>[...document.querySelectorAll('#nav button')].map(b=>b.dataset.go).join(','));
 if(order!=='start,learn,video,teach,words,story,guess,end')bad.push('top bar order is '+order);
 if(await p.textContent('#nav [data-go=words]')!=='💬 המילה הבאה')bad.push('words station is named '+await p.textContent('#nav [data-go=words]'));
 await p.click('#nav [data-go=teach]');await p.click('#nextStop');
 if(await where(p)!=='words')bad.push('"next station" from teach did not open words (at '+await where(p)+')');
 await p.waitForTimeout(100);
 if(!(await p.evaluate(()=>window.__said)).includes(INTRO))bad.push('the words station did not say its intro');
 if(await p.evaluate(()=>document.getElementById('cue').textContent)!=='דקות 25 עד 29. קוראים התחלה של משפט, הילדים צועקים מה המילה הבאה, ואז רואים מה הרובוט מנחש. בסוף שאלה מכשילה: האם הרובוט צודק?')bad.push('words cue text is wrong');
 await p.click('#nextStop');if(await where(p)!=='story')bad.push('"next station" from words did not open the story (at '+await where(p)+')');
 {const q=await b.newPage();await q.goto(url+'#words');await q.waitForTimeout(300);if(await q.evaluate(()=>document.body.dataset.at)!=='words'||!(await q.isVisible('#words'))||!(await q.isVisible('#wStart')))bad.push('index.html#words did not open the words station');await q.close()}
 await p.click('#nav [data-go=words]');await p.waitForTimeout(100);
 const cnt=()=>p.textContent('#wCount'),vis=s=>p.isVisible(s);
 if(await p.textContent('#words h2')!=='מה המילה הבאה?')bad.push('words heading: '+await p.textContent('#words h2'));
 if(await cnt()!=='משפט 1 מתוך 4'||await p.textContent('#wStart')!==WL[0][0]||!(await p.locator('#wPrev').isDisabled()))bad.push('words entry shows '+await cnt()+' / '+await p.textContent('#wStart'));
 if(await vis('#wOpts')||!(await vis('#wGuess')))bad.push('options visible before the robot guesses');
 await p.click('#wStart');if(await bub(p)!==WL[0][0])bad.push('tapping the sentence did not say it: '+await bub(p));
 const fits=async tag=>{for(const h of [720,600]){await p.setViewportSize({width:1280,height:h});const m=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerWidth,innerHeight]);if(m[1]>m[3]||m[0]>m[2])bad.push('words '+tag+' does not fit at 1280x'+h+': '+m)}await p.setViewportSize({width:1280,height:+(process.env.H||720)})};
 for(let i=0;i<4;i++){
  if(i){await p.click('#wFwd');if(await bub(p)!==WL[i][0])bad.push('round '+(i+1)+' sentence not said: '+await bub(p))}
  if(await cnt()!=='משפט '+(i+1)+' מתוך 4'||await p.textContent('#wStart')!==WL[i][0]||(i===0)===(await vis('#wOpts')))bad.push('round '+(i+1)+' shows '+await cnt()+' / '+await p.textContent('#wStart'));
  // rounds 2-4: the class votes first; round 1 is the robot's demonstration
  if(i){const pick=await p.evaluate(()=>({n:document.querySelectorAll('#wOpts button[data-k]').length,bars:document.querySelectorAll('#wOpts .bar').length,hint:!document.getElementById('wHint').hidden}));
   if(pick.n!==3||pick.bars||!pick.hint)bad.push('round '+(i+1)+' vote cards: '+JSON.stringify(pick));
   if(i<3){await p.click('#wOpts [data-k="'+(i===1?0:2)+'"]');if(!(await p.locator('#wOpts .mine').count()))bad.push('round '+(i+1)+' the chosen card is not marked')}}
  else if(await vis('#wHint'))bad.push('round 1 asks the class to vote');
  const playedBefore=await p.evaluate(()=>window.__played.length);
  if(i===3&&!(await p.locator('#wFwd').isDisabled()))bad.push('next arrow is on before the last guess');
  await p.click('#wGuess');await p.waitForTimeout(200);
  {const pl=await p.evaluate(n=>window.__played.slice(n),playedBefore),M=PAGE_CLIPS['בחרתם כמוני!'],O=PAGE_CLIPS['בחרתם משהו אחר ממני.'];
   const want=i===1?M:i===2?O:null;if(want&&!pl.includes(want))bad.push('round '+(i+1)+' the robot did not compare with the class: '+JSON.stringify(pl));
   if(!want&&(pl.includes(M)||pl.includes(O)))bad.push('round '+(i+1)+' compared without a vote');
   if(want&&!(await p.locator('#wOpts .opt.mine').count()))bad.push('round '+(i+1)+' the class choice is not marked after the reveal');
   if(!pl.includes(PAGE_CLIPS[WL[i][1]]))bad.push('round '+(i+1)+' reveal not said, clips played: '+JSON.stringify(pl))}
  const o=await p.evaluate(()=>[...document.querySelectorAll('#wOpts .opt')].map(e=>({w:e.querySelector('b').textContent,top:e.classList.contains('top'),bar:e.querySelector('.bar u').getBoundingClientRect().width,em:e.querySelector('.em').textContent.length,txt:e.textContent})));
  if(o.length!==3||o.map(x=>x.w).join('|')!==WL[i][2].join('|'))bad.push('round '+(i+1)+' options: '+JSON.stringify(o.map(x=>x.w)));
  if(o.filter(x=>x.top).length!==1||!o[0].top||!(o[0].bar>o[1].bar&&o[1].bar>o[2].bar&&o[2].bar>0))bad.push('round '+(i+1)+' top highlight or bar lengths: '+JSON.stringify(o.map(x=>[x.top,Math.round(x.bar)])));
  if(o.some(x=>/\d/.test(x.txt)))bad.push('round '+(i+1)+' shows a number on screen');
  if(await vis('#wGuess'))bad.push('the guess button stays after the reveal');
  if(i===3){if(await p.locator('#wFwd').isDisabled()||!(await vis('#wToQ')))bad.push('after the last reveal there is no way on')}
  else if(await vis('#wToQ'))bad.push('"and now a question" shows before round 4');
  await fits('round '+(i+1));
  if(i===1)await p.screenshot({path:__dirname+'/shots/words-1280x'+(process.env.H||720)+'.png'});
 }
 // arrows: back from round 4 to 3 gives a fresh round 3
 await p.click('#wPrev');if(await cnt()!=='משפט 3 מתוך 4'||await p.locator('#wOpts .bar, #wOpts .mine').count()||await bub(p)!==WL[2][0])bad.push('prev arrow: '+await cnt()+' / '+await bub(p));
 // clicking the station you are on keeps the round, the vote and says nothing new
 {await p.click('#wOpts [data-k="1"]');const s0=(await p.evaluate(()=>window.__said)).length;await p.click('#nav [data-go=words]');await p.waitForTimeout(150);
  if(await cnt()!=='משפט 3 מתוך 4'||await p.locator('#wOpts .mine').count()!==1||(await p.evaluate(()=>window.__said)).length!==s0)bad.push('clicking the words station again restarted the round: '+await cnt()+' / votes '+await p.locator('#wOpts .mine').count()+' / said '+((await p.evaluate(()=>window.__said)).length-s0)+' new lines')}
 await p.click('#wFwd');await p.click('#wGuess');
 // closing sentence, then the trick question
 {const before=await p.evaluate(()=>window.__played.length);await p.click('#wToQ');await p.waitForTimeout(300);
  const played=await p.evaluate(n=>window.__played.slice(n),before);
  if(!played.includes(PAGE_CLIPS[SUM]))bad.push('the closing sentence was not said');
  if(played.indexOf(PAGE_CLIPS['כמה רגליים יש לנחש?'])<=played.indexOf(PAGE_CLIPS[SUM]))bad.push('the trick question was not read after the closing sentence: '+JSON.stringify(played));
  if(await bub(p)!=='כמה רגליים יש לנחש?')bad.push('the bubble does not show the trick question: '+await bub(p));
  const n2=await p.evaluate(()=>window.__played.length);await p.click('#wQ');await p.waitForTimeout(100);
  if(!(await p.evaluate(n=>window.__played.slice(n),n2)).includes(PAGE_CLIPS['כמה רגליים יש לנחש?']))bad.push('tapping the question does not repeat it')}
 if(await p.textContent('#wQ')!=='כמה רגליים יש לנחש?'||!(await vis('#wAsk'))||await vis('#wVerdict')||await vis('#wRound'))bad.push('trick question screen is wrong');
 if(await cnt()==='משפט 5 מתוך 4'||/מתוך/.test(await cnt()))bad.push('the trick question is counted: '+await cnt());
 await p.click('#wAsk');if(await bub(p)!==ANS||await p.textContent('#wWhy')!==ANS||!(await vis('#wVerdict')))bad.push('robot answer: '+await bub(p));
 await fits('trick answer');
 await p.click('#wYes');if(await bub(p)!=='אופס!'+TAIL||await p.textContent('#wWhy')!=='אופס!'+TAIL||await vis('#wVerdict'))bad.push('verdict "right" line: '+await bub(p));
 await fits('verdict');
 await p.screenshot({path:__dirname+'/shots/words-trick-1280x'+(process.env.H||720)+'.png'});
 // the other verdict: go back, guess again, walk to the question
 await p.click('#wPrev');if(await cnt()!=='משפט 4 מתוך 4')bad.push('prev from the question: '+await cnt());
 const fwdFrom=await p.evaluate(()=>window.__played.length);await p.click('#wGuess');await p.click('#wFwd');await p.waitForTimeout(100);
 if(!(await p.evaluate(n=>window.__played.slice(n),fwdFrom)).includes(PAGE_CLIPS[SUM]))bad.push('next arrow after round 4 did not say the closing sentence: '+JSON.stringify(await p.evaluate(n=>window.__played.slice(n),fwdFrom)));
 await p.click('#wAsk');await p.click('#wNo');if(await bub(p)!=='צדקתם!'+TAIL||await p.textContent('#wWhy')!=='צדקתם!'+TAIL)bad.push('verdict "wrong" line: '+await bub(p));
 await p.setViewportSize({width:390,height:800});for(const st of ['verdict']){const m=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);if(m[0]>m[1])bad.push('words '+st+' spills sideways at 390: '+m)}
 await p.click('#wPrev');await p.click('#wGuess');{const m=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);if(m[0]>m[1])bad.push('words options spill sideways at 390: '+m)}
 await p.setViewportSize({width:1280,height:+(process.env.H||720)})}
// offline
// story station without Claude: the demo film plays through the same cleaning and player, and advances by itself
{await p.evaluate(()=>{window.__played.length=0;window.__stScale=.05});
 await p.click('#nav [data-go=story]');await p.waitForTimeout(150);
 const STORY_LINE='בואו נספר סיפור קצר ביחד! המבוגר יכתוב אותו, ו-Claude יצייר ממנו סרט!';
 if(await where(p)!=='story'||await bub(p)!==STORY_LINE)bad.push('story station did not open with its line: '+await where(p)+' / '+await bub(p));
 if(PAGE_CLIPS[STORY_LINE]&&!(await p.evaluate(()=>window.__played)).includes(PAGE_CLIPS[STORY_LINE]))bad.push('story station line was not played');
 if(!(await p.isVisible('#stText'))||await p.getAttribute('#stText','maxlength')!=='600'||await p.getAttribute('#stText','dir')!=='rtl')bad.push('story text box is missing, not RTL or not limited to 600');
 if(await p.locator('#stStyles button').count()<3)bad.push('fewer than 3 styles on offer');
 await p.screenshot({path:__dirname+'/shots/story-1280x'+(process.env.H||720)+'.png'});
 await p.click('#stMake');await p.waitForTimeout(100);
 if(await p.isVisible('#stPlay')||!(await p.textContent('#stHint')).includes('קודם'))bad.push('an empty story started a film');
 await p.fill('#stText','אני רוצה סרט');await p.click('#stMake');await p.waitForSelector('#stPlay',{state:'visible',timeout:4000}).catch(()=>bad.push('the demo film never got ready without Claude'));
 for(const h of [720,600]){await p.setViewportSize({width:1280,height:h});await p.waitForTimeout(50);const m=await p.evaluate(()=>[document.documentElement.scrollHeight,innerHeight]);if(m[0]>m[1])bad.push('story ready view scrolls at 1280x'+h+': '+m)}
 await p.setViewportSize({width:1280,height:+(process.env.H||720)});
 await p.evaluate(()=>{window.__caps=[];new MutationObserver(()=>window.__caps.push(document.getElementById('stCap').textContent)).observe(document.getElementById('stCap'),{childList:true,characterData:true,subtree:true})});
 await p.click('#stPlay');await p.waitForTimeout(120);
 const first=await p.evaluate(()=>({cap:document.getElementById('stCap').textContent,anim:document.querySelectorAll('#stScene animate,#stScene animateTransform').length,circles:document.querySelectorAll('#stScene circle,#stScene ellipse').length}));
 if(first.cap!=='ביני הרובוט הגיע לכיתה, ואמר שלום לכולם.'||first.anim<5||first.circles<5)bad.push('demo scene 1 did not play with its caption and animation: '+JSON.stringify(first));
 await p.screenshot({path:__dirname+'/shots/story-demo-1280x'+(process.env.H||720)+'.png'});
 for(const h of [720,600]){await p.setViewportSize({width:1280,height:h});await p.waitForTimeout(50);const m=await p.evaluate(()=>[document.documentElement.scrollHeight,innerHeight]);if(m[0]>m[1])bad.push('story player scrolls at 1280x'+h+': '+m)}
 await p.setViewportSize({width:1280,height:+(process.env.H||720)});
 await p.waitForTimeout(2600);
 const caps=await p.evaluate(()=>[...new Set(window.__caps)]);
 if(caps.length!==5||caps[4]!=='סוף!'||caps[0]!=='ביני הרובוט הגיע לכיתה, ואמר שלום לכולם.')bad.push('the demo film did not advance through its four scenes by itself and end: '+JSON.stringify(caps));
 await p.click('#stAgain');await p.waitForTimeout(80);if((await p.textContent('#stCap'))!=='ביני הרובוט הגיע לכיתה, ואמר שלום לכולם.')bad.push('replay did not go back to the first scene');
 await p.click('#stPause');await p.waitForTimeout(500);if((await p.textContent('#stCap'))!=='ביני הרובוט הגיע לכיתה, ואמר שלום לכולם.')bad.push('pause did not hold the scene');
 await p.click('#stNext');await p.waitForTimeout(60);if(!(await p.textContent('#stCap')).startsWith('הילדים ציירו'))bad.push('next did not show scene 2: '+await p.textContent('#stCap'));
 await p.click('#nav [data-go=guess]');await p.waitForTimeout(100);
 await p.click('#nav [data-go=story]');await p.waitForTimeout(100);if(!(await p.isVisible('#stReady'))||await p.isVisible('#stPlayer'))bad.push('coming back to the story station did not show the ready film');
 await p.click('#nextStop');if(await where(p)!=='end')bad.push('"next station" from the story did not open the end (at '+await where(p)+')');
 await p.evaluate(()=>{window.__stScale=1})}
// spare game "Claude מנחש" without Claude: it says it needs Claude and the adult can play twenty questions; no button leads anywhere
{const G_NO='המשחק הזה צריך את Claude. בלי Claude הרובוט לא יכול לנחש. אפשר לשחק עשרים שאלות עם המבוגר!';await p.evaluate(()=>{window.__played.length=0});
 await p.click('#nav [data-go=guess]');await p.waitForTimeout(200);
 if(await where(p)!=='guess')bad.push('offline guess station did not open');
 if(await bub(p)!==G_NO||await p.textContent('#gText')!==G_NO)bad.push('offline guess station does not show the not-connected line: '+await bub(p)+' / '+await p.textContent('#gText'));
 if(PAGE_CLIPS[G_NO]&&!(await p.evaluate(()=>window.__played)).includes(PAGE_CLIPS[G_NO]))bad.push('offline guess station did not play the not-connected clip');
 if(/חיות|🐘|animal/.test(G_NO+await p.textContent('#gText')))bad.push('the offline guess station still mentions the removed animal game');
 if(await p.locator('#gBtns button').count()!==0||await p.isVisible('#gVoice')||await p.isVisible('#gStop'))bad.push('offline guess station shows a game button, the voice toggle or stop');
 if(!(await p.isVisible('#gRetry')))bad.push('offline guess station has no connect button');
 await p.click('#nav [data-go=story]');const want=(await p.isVisible('#stReady'))?'story':'end';await p.click('#nav [data-go=guess]');await p.click('#nextStop');if(await where(p)!==want)bad.push('"next station" from the guess spare did not open '+want+' (at '+await where(p)+')')}
await p.click('#nav [data-go=end]');await p.screenshot({path:__dirname+'/shots/9.png'});
await voiceReport(p,'offline');p=await open(true);await p.click('#checkBtn');await p.waitForTimeout(700);console.log('check:',await p.textContent('#checkOut'));
// story station with live Claude (mocked): plan, one drawing per scene, cleaning, retry, fallback, leaving during the work, badge, narration
{const BAD_SVG='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1280 720" onload="window.__pwned=1"><script>window.__pwned=2</script><style>@import url(http://evil.test/x.css);rect{fill:url(http://evil.test/a)}</style><rect id="bubble" width="1280" height="720" fill="#bfe8ff" style="fill:url(http://evil.test/b)" onclick="window.__pwned=3"/><foreignObject width="10" height="10"><div xmlns="http://www.w3.org/1999/xhtml">x</div></foreignObject><image href="http://evil.test/i.png" width="10" height="10"/><use xlink:href="http://evil.test/s.svg#a"/><circle cx="640" cy="360" r="80" fill="url(http://evil.test/c)" stroke="#e8452f"><animate attributeName="href" values="http://evil.test/z"/><animate attributeName="r" values="80;100;80" dur="2s" repeatCount="indefinite" onbegin="window.__pwned=4"/></circle><a href="javascript:window.__pwned=5"><rect width="5" height="5"/></a><defs><linearGradient id="ok"><stop offset="0" stop-color="#fff"/></linearGradient><symbol id="s1"><circle r="5000"/></symbol></defs><use href="#s1"/><rect width="9" height="9" fill="u\\rl(http://evil.test/a)" stroke="\\75 rl(http://evil.test/b)" mask="ma\\sk" clip-path="url( http://evil.test/c)" filter="url(http://evil.test/f)" marker-start="url(http://evil.test/m)"/><rect id="okrect" width="9" height="9" fill="url(#ok)" stroke="url(#missing)"/><rect width="9" height="9" mask="url(http://evil.test/d)" clip-path="URL(HTTP://evil.test/e)"><animate attributeName="fill" values="red;url(http://evil.test/g)"/><animate attributeName="stroke" values="u\\72l(http://evil.test/h)"/><animate attributeName="r" values="url(#ok)"/><animate attributeName="fill" values="url(#ok);url(#nothere)"/></rect><path id="pp" d="M0 0L9 9"/><circle r="4"><animateMotion dur="2s"><mpath href="#pp"/></animateMotion></circle><circle r="4"><animateMotion dur="2s"><mpath href="#nopath"/></animateMotion></circle></svg>';
 const BIG_SVG='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#fff"/><path d="'+'M0 0L1 1 '.repeat(7000)+'"/></svg>';
 const STORY='פעם היה דרקון קטן שרצה לעוף';
 const ev=(f,a)=>p.evaluate(f,a);
 await ev(a=>{window.__stScale=.05;window.__sscenes=[a[0],a[1],a[1],'fail',null];window.__tts=[]},[BAD_SVG,BIG_SVG]);
 await p.click('#nav [data-go=story]');await p.waitForTimeout(150);
 await p.fill('#stText',STORY);await p.click('#stStyles [data-k=shadow]');
 const saidBefore=(await ev(()=>window.__said)).length;
 await p.click('#stMake');await p.waitForTimeout(50);
 if(!(await p.isVisible('#stWork'))||!(await p.isVisible('#stToGuess')))bad.push('the work view or the "meanwhile" button is missing');
 if((await p.textContent('#stToGuess'))!=='בינתיים: 🤔 Claude מנחש')bad.push('meanwhile button text: '+await p.textContent('#stToGuess'));
 if(!/מצייר סצנה|חושב/.test(await p.textContent('#stProg')))bad.push('no progress text: '+await p.textContent('#stProg'));
 for(const h of [720,600]){await p.setViewportSize({width:1280,height:h});await p.waitForTimeout(50);const m=await ev(()=>[document.documentElement.scrollHeight,innerHeight]);if(m[0]>m[1])bad.push('story work view scrolls at 1280x'+h+': '+m)}
 await p.setViewportSize({width:1280,height:+(process.env.H||720)});
 // leaving during the work: generation goes on, nothing is said over the other station, the nav button gets a quiet badge
 await p.click('#stToGuess');await p.waitForTimeout(100);
 if(await where(p)!=='guess')bad.push('the meanwhile button did not open the guess station');
 const said1=(await ev(()=>window.__said)).length;
 await p.waitForFunction(()=>document.querySelector('#nav [data-go=story]').hasAttribute('data-ready'),null,{timeout:8000}).catch(()=>bad.push('the film was not finished while the adult was on the guess station, or no badge'));
 await p.waitForTimeout(200);
 const said2=(await ev(()=>window.__said)).length;
 if(said2!==said1)bad.push('the robot spoke or changed its bubble over another station when the film got ready: '+JSON.stringify((await ev(()=>window.__said)).slice(said1)));
 await p.click('#nav [data-go=story]');await p.waitForTimeout(150);
 if(!(await p.isVisible('#stReady'))||await p.evaluate(()=>document.querySelector('#nav [data-go=story]').hasAttribute('data-ready')))bad.push('back on the story station the film was not shown as ready with the badge cleared');
 if(await bub(p)!=='הסרט מוכן! בואו נראה!')bad.push('the ready line was not said on return: '+await bub(p));
 // prompts: the story, the style, the cast look, retries
 const sp=await ev(()=>window.__sprompts),plan=sp.filter(t=>/\[story-film plan\]/.test(t)),sc=sp.filter(t=>/\[story-film scene\]/.test(t));
 if(plan.length!==1||!plan[0].includes(STORY)||!/shadow-puppet/.test(plan[0]))bad.push('the plan prompt lacks the story or the chosen style: '+plan.length);
 if(sc.length!==5||!sc.every(t=>t.includes('small green dragon with orange wings')&&/shadow-puppet/.test(t)))bad.push('scene prompts: expected 5 calls (one oversize retried, one failure retried), each with the cast look and the style; got '+sc.length);
 await ev(()=>{window.__caps=[];new MutationObserver(()=>window.__caps.push(document.getElementById('stCap').textContent)).observe(document.getElementById('stCap'),{childList:true,characterData:true,subtree:true})});
 await p.click('#stPlay');await p.waitForTimeout(100);
 // scene 1 was hostile: it must come out clean but keep the drawing
 const out=await ev(()=>({html:document.getElementById('stScene').innerHTML,pwned:window.__pwned,bubbles:document.querySelectorAll('#bubble').length,bubbleIsPage:!!document.querySelector('.bubble#bubble'),circle:!!document.querySelector('#stScene circle[stroke="#e8452f"]'),anim:document.querySelectorAll('#stScene animate').length}));
 if(out.pwned)bad.push('Claude-written code ran: __pwned='+out.pwned);
 if(/script|onload|onclick|onbegin|foreignObject|<image|<style|evil|javascript|@import|style=|xlink/i.test(out.html))bad.push('the cleaned scene still holds something unsafe: '+out.html.slice(0,400));
 if(/evil|\\|<use|<symbol|filter|marker/i.test(out.html)||!(out.html.match(/url\([^)]*\)/g)||[]).every(u=>/^url\(#sv_\w+\)$/.test(u))||!out.html.includes('fill="url(#sv_ok)"')||/sv_missing|sv_nothere|attributeName="r"[^>]*values="url/.test(out.html))bad.push('escaped or outside url(), use or symbol survived the cleaning, or a good url(#id) was lost: '+out.html.slice(0,900));
 if((out.html.match(/<mpath/g)||[]).length!==1||!out.html.includes('href="#sv_pp"'))bad.push('mpath must stay only when it points at a path of the same drawing');
 if(!out.circle||out.anim<1)bad.push('cleaning removed the drawing or its animation: '+JSON.stringify({circle:out.circle,anim:out.anim}));
 if(out.bubbles!==1||!out.bubbleIsPage)bad.push('an id from the drawing collided with the page: '+out.bubbles);
 if(/attributeName="href"/.test(out.html))bad.push('an animation of href survived');
 await p.waitForTimeout(2200);
 const caps=await ev(()=>[...new Set(window.__caps)]);
 if(JSON.stringify(caps)!==JSON.stringify(['פעם היה דרקון קטן.','הוא רצה מאוד לעוף.','ואז הוא עף גבוה!','סוף!']))bad.push('playback did not go through the captions in order: '+JSON.stringify(caps));
 // Claude's voice reads each caption
 const tts=await ev(()=>window.__tts);if(JSON.stringify(tts.slice(-3))!==JSON.stringify(['פעם היה דרקון קטן.','הוא רצה מאוד לעוף.','ואז הוא עף גבוה!']))bad.push('captions were not read by Claude voice in order: '+JSON.stringify(tts));
 // scene 2 was oversize twice: the plain scene takes its place
 await p.click('#stAgain');await p.click('#stNext');await p.waitForTimeout(60);
 const fb=await ev(()=>({n:document.querySelectorAll('#stScene circle').length,r:!!document.querySelector('#stScene animate[attributeName=r]'),big:document.getElementById('stScene').innerHTML.length}));
 if(fb.n!==4||!fb.r||fb.big>3000)bad.push('an oversize scene did not become the plain scene: '+JSON.stringify(fb));
 await p.screenshot({path:__dirname+'/shots/story-live-1280x'+(process.env.H||720)+'.png'});
 await p.click('#stClose');
 // the plan fails twice: back to the text box with a message, text kept, no badge
 await ev(()=>{window.__splan=['fail','fail']});await p.click('#stNew');await p.fill('#stText',STORY);await p.click('#stMake');
 await p.waitForSelector('#stCompose',{state:'visible',timeout:6000}).catch(()=>bad.push('a failed plan did not return to the text box'));
 if(!(await p.textContent('#stHint')).includes('לא הצליח')||await p.inputValue('#stText')!==STORY)bad.push('failed plan: no message or the story text was lost');
 await p.click('#nav [data-go=end]')}
// the failure stays visible when the adult leaves and comes back, until a retry or the demo
{await p.click('#nav [data-go=end]');await p.click('#nav [data-go=story]');await p.waitForTimeout(100);
 if(!(await p.isVisible('#stCompose'))||!(await p.textContent('#stHint')).includes('לא הצליח'))bad.push('the failure message was gone after leaving and returning: '+await p.textContent('#stHint'));
 await p.click('#stDemo');await p.waitForTimeout(100);await p.click('#nav [data-go=end]');await p.click('#nav [data-go=story]');await p.waitForTimeout(100);
 if(!(await p.isVisible('#stReady')))bad.push('the demo was not shown as ready after the failure');
 await p.click('#stNew');if((await p.textContent('#stHint')).includes('לא הצליח'))bad.push('picking the demo did not clear the failure');
 await p.click('#nav [data-go=end]')}
// the host ignores the abort: one request in flight at a time, and the whole run ends at its own deadline with retry and demo on offer
{const q=await open(true);await q.evaluate(()=>{window.__askMs=300;window.__stTotalMs=1800;window.__sscenes=['hang','hang','hang'];window.__stScale=.05});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForTimeout(3200);
 const r=await q.evaluate(()=>({compose:!document.getElementById('stCompose').hidden,hint:document.getElementById('stHint').textContent,scenes:window.__sprompts.filter(t=>/\[story-film scene\]/.test(t)).length,max:window.__smax}));
 if(!r.compose||!r.hint.includes('בזמן'))bad.push('the run did not end at its overall deadline with a message: '+JSON.stringify(r));
 if(r.scenes!==1||r.max!==1)bad.push('a retry started while the first request had not ended at the host: '+JSON.stringify(r));
 if(!(await q.isVisible('#stMake'))||!(await q.isVisible('#stDemo')))bad.push('no retry or demo after the deadline');
 await q.close()}
// cancel in the middle: late replies are ignored; a demo started meanwhile is not replaced by the old run
{const q=await open(true);await q.evaluate(()=>{window.__sdelay=500;window.__stScale=.05});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForTimeout(150);
 await q.click('#stCancel');const said=await q.evaluate(()=>window.__said.length);await q.waitForTimeout(2500);
 const r=await q.evaluate(()=>({compose:!document.getElementById('stCompose').hidden,ready:!document.getElementById('stReady').hidden,scenes:window.__sprompts.filter(t=>/\[story-film scene\]/.test(t)).length,said:window.__said.length,badge:document.querySelector('#nav [data-go=story]').hasAttribute('data-ready')}));
 if(!r.compose||r.ready||r.scenes!==0||r.said!==said||r.badge)bad.push('a cancelled run was not ignored: '+JSON.stringify(r));
 await q.click('#stMake');await q.waitForTimeout(100);await q.click('#stWorkDemo');await q.waitForTimeout(2500);
 const t=await q.evaluate(()=>({title:document.getElementById('stReadyT').textContent,ready:!document.getElementById('stReady').hidden}));
 if(t.title!=='🎞️ סרט לדוגמה: ביני והכיתה'||!t.ready)bad.push('the demo was replaced by the old run or not shown: '+JSON.stringify(t));
 await q.close()}
// every scene drawing unusable: no "ready", the failure is shown with retry and demo
{const q=await open(true);await q.evaluate(()=>{window.__sscenes=['nope','nope','nope','nope','nope','nope']});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForSelector('#stCompose',{state:'visible',timeout:6000}).catch(()=>bad.push('all scenes failed but the work view stayed'));
 if(!(await q.textContent('#stHint')).includes('לא הצליח')||await q.isVisible('#stReady')||await q.evaluate(()=>document.querySelector('#nav [data-go=story]').hasAttribute('data-ready'))||(await q.evaluate(()=>window.__said)).includes('הסרט מוכן! בואו נראה!'))bad.push('a film with no drawn scene was announced as ready: '+await q.textContent('#stHint'));
 await q.close()}
// pause holds the drawing's own animation, the clock and the caption; resume goes on in the same scene
{const q=await open(false);await q.evaluate(()=>{window.__stScale=.25});
 await q.click('#nav [data-go=story]');await q.fill('#stText','x');await q.click('#stMake');await q.waitForSelector('#stPlay',{state:'visible'});await q.click('#stPlay');await q.waitForTimeout(150);
 await q.evaluate(()=>{document.querySelector('#stScene svg').__mark=1});
 await q.click('#stPause');await q.waitForTimeout(2200);
 const a=await q.evaluate(()=>({cap:document.getElementById('stCap').textContent,paused:document.querySelector('#stScene svg').animationsPaused(),same:document.querySelector('#stScene svg').__mark===1}));
 if(a.cap!=='ביני הרובוט הגיע לכיתה, ואמר שלום לכולם.'||!a.paused||!a.same)bad.push('pause did not hold the scene, its animation and the clock: '+JSON.stringify(a));
 await q.click('#stPause');await q.waitForTimeout(100);
 const b=await q.evaluate(()=>({paused:document.querySelector('#stScene svg').animationsPaused(),same:document.querySelector('#stScene svg').__mark===1,cap:document.getElementById('stCap').textContent}));
 if(b.paused||!b.same||b.cap!==a.cap)bad.push('resume restarted the scene or left the animation paused: '+JSON.stringify(b));
 await q.waitForTimeout(1800);if((await q.textContent('#stCap'))===a.cap)bad.push('after resume the scene never ended');
 await q.close()}
// the guess game and the story run side by side: the guess game asks while a story request is still pending, and never waits on it
{const q=await open(true);await q.evaluate(()=>{window.__sdelay=1500;window.__gscript=[{q:'שאלה בינתיים?'}]});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForTimeout(200);
 await q.click('#stToGuess');await q.waitForTimeout(150);await q.click('#gBtns button');
 await q.waitForFunction(()=>document.getElementById('gText').textContent==='שאלה בינתיים?',null,{timeout:1000}).catch(()=>bad.push('the guess game waited on the pending story request'));
 const r=await q.evaluate(()=>({plans:window.__sprompts.length,badge:document.querySelector('#nav [data-go=story]').hasAttribute('data-ready')}));
 if(r.plans!==1||r.badge)bad.push('expected the story request still pending while the guess game asked: '+JSON.stringify(r));
 await q.close()}
// a new run while the last request never settled: demo and a reload hint, no retry button that cannot start
{const q=await open(true);await q.evaluate(()=>{window.__askMs=300;window.__stTotalMs=1500;window.__stWaitMs=500;window.__sscenes=['hang']});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForTimeout(2300);
 await q.click('#stMake').catch(()=>{});await q.waitForTimeout(900);
 const r=await q.evaluate(()=>({compose:!document.getElementById('stCompose').hidden,hint:document.getElementById('stHint').textContent,make:!document.getElementById('stMake').hidden,demo:!document.getElementById('stDemo').hidden,plans:window.__sprompts.filter(t=>/story-film plan/.test(t)).length}));
 if(!r.compose||!r.hint.includes('טעינה מחדש')||r.make||!r.demo||r.plans!==1)bad.push('a run after a never-settling request did not end in demo plus reload hint without a dead retry button: '+JSON.stringify(r));
 await q.close()}
// the deadline runs out right after a reply: the run ends on the timeout view, and no timer is left running
{const q=await open(true);await q.evaluate(()=>{window.__stTotalMs=2000;window.__sdelay=1200;window.__live=new Set();const st=window.setTimeout,ct=window.clearTimeout;window.setTimeout=(f,d,...a)=>{const id=st(()=>{window.__live.delete(id);f(...a)},d);if(d===2000)window.__live.add(id);return id};window.clearTimeout=id=>{window.__live.delete(id);return ct(id)}});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForTimeout(1750);
 const r=await q.evaluate(()=>({compose:!document.getElementById('stCompose').hidden,hint:document.getElementById('stHint').textContent,live:window.__live.size,scenes:window.__sprompts.filter(t=>/story-film scene/.test(t)).length}));
 if(!r.compose||!r.hint.includes('בזמן')||r.live||r.scenes)bad.push('a reply just before the deadline did not end on the timeout view with no timer left: '+JSON.stringify(r));
 await q.close()}
// a background timeout or cancel never stops the guess game's voice; on the story station it stops the progress line
{const q=await open(true);await q.evaluate(()=>{window.__stTotalMs=1200;window.__sdelay=3000});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForTimeout(100);
 await q.click('#stToGuess');await q.waitForTimeout(100);const s0=await q.evaluate(()=>window.__stops||0);await q.waitForTimeout(1500);
 if((await q.evaluate(()=>window.__stops||0))!==s0)bad.push('a story timeout in the background stopped the voice of another station');
 await q.click('#nav [data-go=story]');await q.waitForTimeout(100);await q.evaluate(()=>{window.__stTotalMs=60000});await q.click('#stMake');await q.waitForTimeout(100);
 const s1=await q.evaluate(()=>window.__stops||0);await q.click('#stCancel');
 if((await q.evaluate(()=>window.__stops||0))<=s1)bad.push('cancel on the story station did not stop the progress line');
 await q.close()}
// connect first, then demo: with Claude arriving after the click the story is sent; with none, the demo plays
{const q=await open(false);await q.evaluate(()=>{window.__got=[];const s=async pr=>{window.__got.push(String(pr).slice(0,16));return{text:/\[story-film plan\]/.test(pr)?JSON.stringify({title:'t',cast:[],scenes:[{caption:'א.',chars:[],action:'x',secs:5},{caption:'ב.',chars:[],action:'y',secs:5}]}):'<svg xmlns="http://www.w3.org/2000/svg"><rect width="9" height="9"/></svg>'}};
  window.claude={use:async n=>n==='sample'?s:null}});
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForSelector('#stPlay',{state:'visible',timeout:5000}).catch(()=>bad.push('the film button did not connect to Claude before using the demo'));
 const g=await q.evaluate(()=>window.__got);if(!g.some(t=>t.includes('story-film plan'))||(await q.textContent('#stReadyT'))==='ביני והכיתה')bad.push('with Claude connecting at the click the story was not sent: '+JSON.stringify(g));
 await q.close()}
// a reply that holds only definitions draws nothing: it counts as a failed scene
{const q=await open(true);const D='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720"><defs><rect width="9" height="9"/><linearGradient id="g"/></defs><g/></svg>';
 await q.evaluate(d=>{window.__sscenes=[d,d,d,d,d,d]},D);
 await q.click('#nav [data-go=story]');await q.fill('#stText','דרקון');await q.click('#stMake');await q.waitForSelector('#stCompose',{state:'visible',timeout:6000}).catch(()=>bad.push('a definitions-only drawing was accepted as a scene'));
 if(await q.isVisible('#stReady'))bad.push('a film of definitions-only drawings was announced as ready');
 await q.close()}
// end of the film: the animation stops, pause and next are off, replay and close stay
{const q=await open(false);await q.evaluate(()=>{window.__stScale=.05});
 await q.click('#nav [data-go=story]');await q.fill('#stText','x');await q.click('#stMake');await q.waitForSelector('#stPlay',{state:'visible'});await q.click('#stPlay');await q.waitForTimeout(2500);
 const r=await q.evaluate(()=>({cap:document.getElementById('stCap').textContent,paused:document.querySelector('#stScene svg').animationsPaused(),pause:document.getElementById('stPause').disabled,next:document.getElementById('stNext').disabled,again:document.getElementById('stAgain').disabled,close:document.getElementById('stClose').disabled}));
 if(r.cap!=='סוף!'||!r.paused||!r.pause||!r.next||r.again||r.close)bad.push('end of the film state is wrong: '+JSON.stringify(r));
 await q.click('#stAgain');await q.waitForTimeout(60);if(await q.evaluate(()=>document.getElementById('stPause').disabled||document.getElementById('stNext').disabled))bad.push('replay did not turn pause and next back on');
 await q.close()}
// the old #magic address opens the story station
{const q=await b.newPage();await q.goto(url+'#magic');await q.waitForTimeout(300);if(await q.evaluate(()=>document.body.dataset.at)!=='story')bad.push('#magic did not open the story station');await q.close()}
await voiceReport(p,'live');const calls=await p.evaluate(()=>window.__calls);console.log(JSON.stringify(calls));
// spare game "Claude מנחש" with live Claude (mocked): questions in order, history in the prompts, guess screen, voice toggle, retry, limits
{const GL='תבחרו בסוד חיה או מאכל, ותלחשו למבוגר. Claude ינסה לנחש!',G_RIGHT='Claude ניחש נכון!',G_WRONG='Claude לא הצליח הפעם. גם הוא טועה לפעמים!';
 const script=a=>p.evaluate(a=>{window.__gscript=a;window.__gprompts=[];window.__tts=[]},a);
 const gText=()=>p.textContent('#gText'),gCnt=()=>p.textContent('#gCount'),gBtn=t=>p.locator('#gBtns button',{hasText:t});
 const waitText=(t,tag)=>p.waitForFunction(t=>document.getElementById('gText').textContent===t&&document.getElementById('gThink').hidden,t,{timeout:4000}).catch(()=>bad.push('guess game never showed "'+t+'" ('+tag+'), shows: "'+(document_text||'')+'"'));
 let document_text='';const W=async(t,tag)=>{await waitText(t,tag);};
 const fitsG=async tag=>{for(const [w,h] of [[1280,720],[1280,600],[390,800]]){await p.setViewportSize({width:w,height:h});await p.waitForTimeout(60);const m=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight,innerWidth,innerHeight]);if(m[0]>m[2]||(w>800&&m[1]>m[3]))bad.push('guess '+tag+' does not fit at '+w+'x'+h+': '+m)}await p.setViewportSize({width:1280,height:+(process.env.H||720)})};
 const shot=async n=>{for(const h of [720,600]){await p.setViewportSize({width:1280,height:h});await p.waitForTimeout(80);await p.screenshot({path:__dirname+'/shots/guess-'+n+'-1280x'+h+'.png'})}await p.setViewportSize({width:1280,height:+(process.env.H||720)})};
 // something to lose if the page reloads: taught examples, a marker on the window and the running lesson clock
 await p.click('#nav [data-go=teach]');await sun(p);await p.click('[data-add="0"]');await snake(p);await p.click('[data-add="1"]');
 const thumbs=()=>p.evaluate(()=>document.querySelectorAll('#t0 > *, #t1 > *').length);const T0=await thumbs();if(!T0)bad.push('the test could not teach any examples');
 await p.evaluate(()=>{window.__marker=1;window.__played.length=0});
 await p.click('#nav [data-go=guess]');await p.waitForTimeout(200);
 if(await where(p)!=='guess')bad.push('guess station did not open');
 if(await bub(p)!==GL)bad.push('guess station line not said: '+await bub(p));
 if(await p.evaluate(()=>document.getElementById('cue').textContent)!=='משחק רזרבה, צריך חיבור ל-Claude. ילד לוחש למבוגר חיה או מאכל. המבוגר מקריא את השאלות של Claude ולוחץ כן או לא.')bad.push('guess cue text is wrong');
 if(await p.textContent('#nav [data-go=guess]')!=='🤔 Claude מנחש')bad.push('guess station is named '+await p.textContent('#nav [data-go=guess]'));
 if(await p.locator('#gBtns button').count()!==1||(await p.textContent('#gBtns button'))!=='בחרנו! שיתחיל לשאול')bad.push('guess start screen button: '+await p.locator('#gBtns button').allTextContents());
 if(!(await p.isVisible('#gVoice'))||await p.getAttribute('#gVoice','aria-pressed')!=='false'||await p.textContent('#gVoice')!=='🔊 Claude קורא')bad.push('the voice toggle is missing or on by default');
 if(await p.isVisible('#gStop'))bad.push('stop button shows before a game');
 await fitsG('start');
 // game 1: two questions, then a right guess. The first question is markup that must show as plain text.
 const MARKUP='<img src=x onerror="window.__pwn=1"> זה חיה?',Q1='זה חיה?';
 await script([{q:Q1},{q:'יש לו פרווה?'},{guess:'חתול'}]);
 await p.click('#gBtns button');await p.waitForTimeout(40);
 if(!(await p.isVisible('#gThink'))||(await p.textContent('#gThink'))!=='Claude חושב...')bad.push('no thinking state while Claude answers');
 await W(Q1,'q1');
 if(await gCnt()!=='שאלה 1')bad.push('counter on question 1: '+await gCnt());
 if((await p.locator('#gBtns button').allTextContents()).join('|')!=='👍 כן|👎 לא|🤷 לא יודעים')bad.push('answer buttons: '+await p.locator('#gBtns button').allTextContents());
 if(!(await p.isVisible('#gStop')))bad.push('no stop button during a game');
 const pr0=(await p.evaluate(()=>window.__gprompts))[0]||'';
 if(!/Never ask for the child's name/.test(pr0)||!/JSON only/.test(pr0)||!/at most 8 words/.test(pr0)||!/at most 10 questions/.test(pr0))bad.push('the first prompt lacks the rules: '+pr0);
 await fitsG('question');await shot('question');
 await gBtn('👍 כן').click();await p.waitForTimeout(40);
 if(await p.locator('#gBtns button').count()||await gText()!==''||!(await p.isVisible('#gThink')))bad.push('while Claude thinks the old question or its buttons are still there: "'+await gText()+'" '+await p.locator('#gBtns button').count());
 await W('יש לו פרווה?','q2');
 if(await gCnt()!=='שאלה 2')bad.push('counter on question 2: '+await gCnt());
 let pr=await p.evaluate(()=>window.__gprompts);
 if(pr.length!==2||!pr[1].includes(Q1)||!/A: yes/.test(pr[1]))bad.push('the second prompt does not carry question 1 and its answer: '+pr[1]);
 await gBtn('👎 לא').click();await W('האם זה חתול?','guess');
 pr=await p.evaluate(()=>window.__gprompts);
 if(pr.length!==3||!pr[2].includes('יש לו פרווה?')||!/A: no/.test(pr[2])||!/A: yes/.test(pr[2]))bad.push('the third prompt does not carry both answers: '+pr[2]);
 if(await gCnt()!==''||(await p.locator('#gBtns button').allTextContents()).join('|')!=='👍 נכון!|👎 לא')bad.push('guess screen buttons or counter: '+await p.locator('#gBtns button').allTextContents()+' / '+await gCnt());
 await fitsG('guess screen');await shot('guess');
 await p.evaluate(()=>{window.__played.length=0});await gBtn('נכון!').click();await p.waitForTimeout(150);
 if(await bub(p)!==G_RIGHT)bad.push('a right guess did not say the right-guess line: '+await bub(p));
 if(PAGE_CLIPS[G_RIGHT]&&!(await p.evaluate(()=>window.__played)).includes(PAGE_CLIPS[G_RIGHT]))bad.push('the right-guess clip was not played');
 if(!(await gBtn('משחק חדש').count()))bad.push('no new game button after a right guess');
 await fitsG('right guess');
 await gBtn('משחק חדש').click();if((await p.textContent('#gBtns button'))!=='בחרנו! שיתחיל לשאול'||await p.isVisible('#gStop'))bad.push('new game did not return to the start screen');
 // game 2: the voice toggle. Off by default: nothing spoken. On: the next question is spoken. Global voice off: silent again.
 await script([{q:MARKUP},{q:'שנייה?'},{q:'שלישית?'},{q:'רביעית?'}]);
 await p.click('#gBtns button');await W(MARKUP,'v1');
 if(await p.evaluate(()=>!!window.__pwn||!!document.querySelector('#gText img')))bad.push("Claude's text was run as markup");
 await fitsG('long markup text');
 if((await p.evaluate(()=>window.__tts)).length)bad.push('Claude spoke with the toggle off: '+await p.evaluate(()=>window.__tts));
 await p.click('#gVoice');if(await p.getAttribute('#gVoice','aria-pressed')!=='true')bad.push('the voice toggle did not turn on');
 await gBtn('👍 כן').click();await W('שנייה?','v2');
 if(JSON.stringify(await p.evaluate(()=>window.__tts))!==JSON.stringify(['שנייה?']))bad.push('with the toggle on the next question was not spoken by Claude: '+await p.evaluate(()=>window.__tts));
 await p.click('#voiceBtn');await gBtn('👍 כן').click();await W('שלישית?','v3');
 if((await p.evaluate(()=>window.__tts)).length!==1)bad.push('Claude spoke although the global voice is off');
 await p.click('#voiceBtn');await p.click('#gVoice');await gBtn('👍 כן').click();await W('רביעית?','v4');
 if((await p.evaluate(()=>window.__tts)).length!==1)bad.push('Claude spoke after the toggle was turned off');
 // stop ends the game and shows the start screen
 await p.click('#gStop');if((await p.textContent('#gBtns button'))!=='בחרנו! שיתחיל לשאול'||await p.isVisible('#gStop'))bad.push('stop did not return to the start screen');
 // leaving and coming back: the toggle is off again
 await p.click('#gVoice');await p.click('#nav [data-go=end]');await p.click('#nav [data-go=guess]');await p.waitForTimeout(100);
 if(await p.getAttribute('#gVoice','aria-pressed')!=='false')bad.push('the voice toggle stayed on after leaving the station');
 // a call that fails: the retry line is on screen, not spoken, and retry continues
 await script(['fail',{q:'אחרי הטעות?'}]);await p.evaluate(()=>{window.__played.length=0});
 await p.click('#gBtns button');await W('Claude לא ענה. ננסה שוב?','fail');
 if(!(await gBtn('ננסה שוב').count()))bad.push('no retry button after a failed call');
 if((await bub(p))==='Claude לא ענה. ננסה שוב?')bad.push('the failure line went into the robot bubble');
 await fitsG('retry');
 await gBtn('ננסה שוב').click();await W('אחרי הטעות?','retry');if(await gCnt()!=='שאלה 1')bad.push('retry counter: '+await gCnt());
 await p.click('#gStop');
 // a request the host answers only after the deadline (it ignores the abort): the retry state shows, and the retry waits for the old request
 await script(['late',{q:'אחרי התקיעה?'}]);await p.evaluate(()=>{window.__askMs=400;window.__maxIn=0;window.__inflight=0});
 await p.click('#gBtns button');await p.waitForTimeout(150);
 if(await gText()!==''||await p.locator('#gBtns button').count()||!(await p.isVisible('#gThink')))bad.push('no waiting state while a request is pending: "'+await gText()+'"');
 await W('Claude לא ענה. ננסה שוב?','stalled');
 if(!(await gBtn('ננסה שוב').count())&&!(await gBtn('רגע').count()))bad.push('no retry button after a request that was not answered in time');
 if(!(await p.locator('#gBtns button').isDisabled())||(await p.textContent('#gBtns button'))!=='רגע...')bad.push('the retry button is usable while the old request still runs: '+await p.textContent('#gBtns button'));
 await p.locator('#gBtns button').click({force:true,timeout:2000}).catch(()=>{});await p.waitForTimeout(100);
 if(await p.evaluate(()=>window.__maxIn)>1)bad.push('a second request was sent while the first was still running');
 if(!(await p.isVisible('#gStop')))bad.push('stop is not usable while the retry waits');
 await p.waitForFunction(()=>{const b=document.querySelector('#gBtns button');return b&&!b.disabled},null,{timeout:4000}).catch(()=>bad.push('the retry button never came back after the old request ended'));
 await gBtn('ננסה שוב').click();await W('אחרי התקיעה?','stalled retry');
 if(await p.evaluate(()=>window.__maxIn)!==1)bad.push('more than one request in flight at once: '+await p.evaluate(()=>window.__maxIn));
 // a host that never answers at all: the retry stays off, stop still ends the game
 await p.click('#gStop');await script(['hang']);await p.click('#gBtns button');await W('Claude לא ענה. ננסה שוב?','never answered');await p.waitForTimeout(300);
 if(!(await p.locator('#gBtns button').isDisabled()))bad.push('the retry came back although the host never ended the request');
 await p.click('#gStop');if((await p.textContent('#gBtns button'))!=='בחרנו! שיתחיל לשאול')bad.push('stop did not return to the start screen after a request that never ended');
 await script([{q:'אחרי התקיעה?'}]);await p.evaluate(()=>{delete window.__askMs});await p.click('#gBtns button');await W('אחרי התקיעה?','restart');
 // clicking the station you are on changes nothing: a pending request still lands
 await script([{q:'לא נעצרת?'}]);await gBtn('👍 כן').click();await p.waitForTimeout(40);
 await p.click('#nav [data-go=guess]');await W('לא נעצרת?','same station click');
 if((await gCnt())!=='שאלה 2'||await p.locator('#gBtns button').count()!==3||!(await p.isVisible('#gStop')))bad.push('clicking the active station reset the guess game: '+await gCnt()+' / '+await p.locator('#gBtns button').allTextContents());
 await p.click('#gStop');
 // game 3: three wrong guesses end the game with the wrong-final line, and the typed name goes nowhere
 await script([{guess:'חתול'},{q:'יש לו זנב?'},{guess:'כלב'},{guess:'ארנב'}]);
 await p.click('#gBtns button');await W('האם זה חתול?','w1');await gBtn('👎 לא').click();
 await W('יש לו זנב?','w2');await gBtn('👍 כן').click();
 await W('האם זה כלב?','w3');await gBtn('👎 לא').click();
 await W('האם זה ארנב?','w4');await p.evaluate(()=>{window.__played.length=0});await gBtn('👎 לא').click();await p.waitForTimeout(150);
 pr=await p.evaluate(()=>window.__gprompts);
 if(pr.length!==4||!pr[3].includes('Wrong guess: חתול')||!pr[3].includes('Wrong guess: כלב')||!pr[3].includes('יש לו זנב?'))bad.push('the last prompt does not carry the wrong guesses: '+pr[3]);
 if(await bub(p)!==G_WRONG)bad.push('three wrong guesses did not say the wrong-final line: '+await bub(p));
 if(PAGE_CLIPS[G_WRONG]&&!(await p.evaluate(()=>window.__played)).includes(PAGE_CLIPS[G_WRONG]))bad.push('the wrong-final clip was not played');
 if(!(await p.isVisible('#gForm'))||!(await gBtn('משחק חדש').count())||await p.locator('#gBtns button:not([disabled])').count()!==1)bad.push('wrong-final screen lacks the name field or the new game button');
 await p.fill('#gName','שועל');await p.waitForTimeout(100);
 // Enter in the name field must not submit anything or reload the page
 {const c0=await p.textContent('#clock');await p.focus('#gName');await p.keyboard.press('Enter');await p.waitForTimeout(400);
  const st=await p.evaluate(()=>({m:window.__marker,u:location.href,clock:document.getElementById('clock').textContent,v:document.getElementById('gName').value}));
  // a reloaded page has lost every later step of this flow: stop with the reason
  if(st.m!==1||/\?/.test(st.u))throw new Error('FAIL: Enter in the what-was-it field reloaded the page: '+JSON.stringify(st));
  if(st.clock==='0:00'||c0==='0:00')bad.push('the lesson clock restarted: '+c0+' -> '+st.clock);
  if(await where(p)!=='guess'||st.v!=='שועל'||!(await p.isVisible('#gName')))bad.push('Enter in the field changed the screen: '+JSON.stringify(st));
  if(await thumbs()!==T0)bad.push('taught examples were lost after Enter: '+T0+' -> '+await thumbs())}
 if((await p.evaluate(()=>window.__gprompts)).length!==4)bad.push('typing what it was sent something to Claude');
 await fitsG('wrong final');
 await gBtn('משחק חדש').click();if(await p.inputValue('#gName')!==''||await p.isVisible('#gForm'))bad.push('new game kept the typed name or the form');
 // game 4: at most 12 questions, then the game ends even if Claude keeps asking; from question 10 the prompt says to guess
 await script(Array.from({length:13},(_,i)=>({q:'שאלה מספר '+(i+1)+'?'})));
 await p.click('#gBtns button');for(let i=1;i<=12;i++){await W('שאלה מספר '+i+'?','cap'+i);await gBtn('👍 כן').click()}
 await p.waitForFunction(()=>!document.getElementById('gForm').hidden,null,{timeout:4000}).catch(()=>bad.push('the game did not end after 12 questions'));
 pr=await p.evaluate(()=>window.__gprompts);
 if(pr.length!==13||/must guess now/.test(pr[9])||!/must guess now/.test(pr[10]))bad.push('the "guess now" instruction is not added from question 10 on (calls '+pr.length+'): '+[9,10].map(i=>/must guess now/.test(pr[i]||'')));
 await gBtn('משחק חדש').click();
 // leaving mid-game drops a late answer
 await script([{q:'מאוחרת?'}]);await p.click('#gBtns button');await p.click('#nav [data-go=end]');await p.waitForTimeout(400);
 if(await p.evaluate(()=>document.getElementById('gText').textContent.includes('מאוחרת')))bad.push('a late answer showed up after leaving the station')}
// Claude connects after the guess station is already open: the not-connected screen turns into the start screen, with no navigation
{const q=await open(false);await q.evaluate(()=>{window.__marker=1});await q.click('#nav [data-go=guess]');await q.waitForTimeout(150);
 const NC='המשחק הזה צריך את Claude. בלי Claude הרובוט לא יכול לנחש. אפשר לשחק עשרים שאלות עם המבוגר!';
 if(await q.textContent('#gText')!==NC||!(await q.isVisible('#gRetry')))bad.push('the not-connected screen has no connect button: '+await q.textContent('#gText'));
 await q.click('#gRetry');await q.waitForTimeout(150);
 if(await q.textContent('#gText')!==NC||!(await q.isVisible('#gRetry')))bad.push('connect pressed with no Claude changed the screen');
 await q.evaluate(()=>{const s=async()=>({text:'{"ok":true}'});window.claude={use:async n=>n==='sample'?s:null}});
 await q.click('#gRetry');await q.waitForTimeout(300);
 const t=await q.evaluate(()=>({m:window.__marker,at:document.body.dataset.at,btns:[...document.querySelectorAll('#gBtns button')].map(b=>b.textContent),retry:!document.getElementById('gRetry').hidden}));
 if(t.m!==1||t.at!=='guess'||t.btns.join('|')!=='בחרנו! שיתחיל לשאול'||t.retry)bad.push('Claude connecting later did not turn the screen into the start screen: '+JSON.stringify(t));
 await q.close()}
// no Claude yet, and the connection arrives on its own (no button pressed): same result
{const q=await open(false);await q.click('#nav [data-go=guess]');await q.waitForTimeout(150);
 await q.evaluate(()=>{const s=async()=>({text:'{"ok":true}'});window.claude={use:async n=>n==='sample'?s:null}});
 await q.evaluate(()=>window.dispatchEvent(new Event('load')));await q.waitForTimeout(400);
 if((await q.textContent('#gBtns button'))!=='בחרנו! שיתחיל לשאול'||await q.evaluate(()=>document.body.dataset.at)!=='guess')bad.push('the own connection step of the page did not update the guess station');
 await q.close()}
// closing sentence with the page voice off: it stays in the bubble for the adult, the trick question waits on the station screen
{const q=await open(false);const SUMQ='ככה ChatGPT כותב תשובה שלמה: מילה, ועוד מילה, ועוד מילה.',TQ='כמה רגליים יש לנחש?';
 await q.click('#voiceBtn');await q.click('#nav [data-go=words]');await q.waitForTimeout(100);
 for(let i=0;i<4;i++){if(i===1)await q.click('#wOpts [data-k="0"]');await q.click('#wGuess');
  if(i===1){await q.waitForTimeout(300);const g=await q.locator('#bubble').textContent();if(g!=='אני מנחש: מו!')bad.push('with the voice off the robot\'s guess did not stay in the bubble: '+g)}
  if(i<3)await q.click('#wFwd')}
 await q.click('#wToQ');await q.waitForTimeout(300);
 const bt=await q.locator('#bubble').textContent();
 if(bt!==SUMQ)bad.push('with the voice off the closing sentence did not stay in the bubble: '+bt);
 if(!(await q.isVisible('#wQ'))||await q.textContent('#wQ')!==TQ)bad.push('the trick question is not on the station screen with the voice off');
 await q.click('#wQ');if(await q.locator('#bubble').textContent()!==TQ)bad.push('tapping the trick question did not set it in the bubble');
 await q.close()}
// the computer voice fails (clip missing, speech reports an audio error): the closing sentence stays for the adult
{const q=await b.newPage({viewport:{width:1280,height:720}});q.on('pageerror',e=>errs.push(e.message));
 await q.addInitScript(()=>{HTMLMediaElement.prototype.play=function(){return Promise.reject(new Error('no clip'))};
  window.SpeechSynthesisUtterance=function(t){this.text=t};
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'he-IL'}],cancel(){},speak(u){setTimeout(()=>u.onerror&&u.onerror({error:'audio-hardware'}),30)}}})});
 await q.goto(url);await q.waitForTimeout(300);await q.click('#nav [data-go=words]');await q.waitForTimeout(100);
 for(let i=0;i<4;i++){await q.click('#wGuess');if(i<3)await q.click('#wFwd')}
 await q.click('#wToQ');await q.waitForTimeout(400);
 const bt=await q.locator('#bubble').textContent();
 if(bt!=='ככה ChatGPT כותב תשובה שלמה: מילה, ועוד מילה, ועוד מילה.')bad.push('a speech error moved past the closing sentence: '+bt);
 await q.close()}
// Claude arrives after the 2.5 s entry wait while the voice is still pending: the start screen shows; the voice toggle follows later without touching the game
{const q=await open(false);await q.evaluate(()=>{window.__grantTts=null;const s=async()=>({text:'{"q":"שאלה?"}'});
  window.claude={use:n=>n==='sample'?new Promise(r=>setTimeout(()=>r(s),3000)):new Promise(r=>{window.__grantTts=()=>r({speak:async()=>{},stop(){}})})};window.dispatchEvent(new Event('load'))});
 await q.click('#nav [data-go=guess]');await q.waitForTimeout(2800);
 if(await q.textContent('#gText')!=='המשחק הזה צריך את Claude. בלי Claude הרובוט לא יכול לנחש. אפשר לשחק עשרים שאלות עם המבוגר!')bad.push('the not-connected screen was not shown during the entry wait');
 await q.waitForTimeout(900);
 if((await q.textContent('#gBtns button'))!=='בחרנו! שיתחיל לשאול')bad.push('the start screen did not appear when only the voice was still pending: '+await q.textContent('#gText'));
 if(await q.isVisible('#gVoice'))bad.push('the voice toggle shows before the voice is available');
 await q.click('#gBtns button');await q.waitForFunction(()=>document.getElementById('gText').textContent==='שאלה?').catch(()=>bad.push('late-connected game did not ask'));
 await q.evaluate(()=>window.__grantTts());await q.waitForTimeout(200);
 const g=await q.evaluate(()=>({v:!document.getElementById('gVoice').hidden,t:document.getElementById('gText').textContent,c:document.getElementById('gCount').textContent,n:document.querySelectorAll('#gBtns button').length,stop:!document.getElementById('gStop').hidden}));
 if(!g.v)bad.push('the voice toggle did not appear when the voice became available');
 if(g.t!=='שאלה?'||g.c!=='שאלה 1'||g.n!==3||!g.stop)bad.push('the voice arriving reset the game in progress: '+JSON.stringify(g));
 await q.close()}
// narrow screens: many taught examples stay reachable in the strip, inside the bin
{const q=await open(false);await q.setViewportSize({width:390,height:800});await q.click('#nav [data-go=teach]');
 for(let i=0;i<14;i++){await sun(q);await q.click('[data-add="0"]')}
 const m=await q.evaluate(()=>{const t=document.getElementById('t0'),bin=t.closest('.bin'),r=t.getBoundingClientRect(),br=bin.getBoundingClientRect(),imgs=[...t.querySelectorAll('img')];
  const last=imgs[imgs.length-1],first=imgs[0];last.scrollIntoView({inline:'nearest',block:'nearest'});const lr=last.getBoundingClientRect(),rr=t.getBoundingClientRect();
  first.scrollIntoView({inline:'nearest',block:'nearest'});const fr=first.getBoundingClientRect();
  return{n:imgs.length,scrolls:t.scrollWidth>t.clientWidth,inBin:r.left>=br.left-1&&r.right<=br.right+1,lastIn:lr.left>=rr.left-1&&lr.right<=rr.right+1,firstIn:fr.left>=rr.left-1&&fr.right<=rr.right+1,page:document.documentElement.scrollWidth<=innerWidth}});
 if(m.n!==14||!m.inBin||!m.lastIn||!m.firstIn||!m.page)bad.push('taught thumbnails are cut off at 390 wide: '+JSON.stringify(m));
 for(const h of [720,600]){await q.setViewportSize({width:1280,height:h});await q.waitForTimeout(80);const f=await q.evaluate(()=>[document.documentElement.scrollHeight,innerHeight,document.documentElement.scrollWidth,innerWidth]);if(f[0]>f[1]||f[2]>f[3])bad.push('teach with many examples does not fit at 1280x'+h+': '+f)}
 await q.close()}
// the computer's own voice: chained lines wait for each other and never play after the adult moved on
{const REVEAL2='אני מנחש: מו!',SUM='ככה ChatGPT כותב תשובה שלמה: מילה, ועוד מילה, ועוד מילה.';const q=await b.newPage({viewport:{width:1280,height:720}});const qe=[];q.on('pageerror',e=>qe.push(e.message));
 await q.addInitScript(()=>{window.__spoken=[];HTMLMediaElement.prototype.play=()=>Promise.reject(new Error('clip missing'));
  let cur=null;const end=(u,err)=>{if(!u||u.done)return;u.done=1;clearTimeout(u.t);if(err){u.onerror&&u.onerror({error:'canceled'})}else u.onend&&u.onend({})};
  Object.defineProperty(window,'SpeechSynthesisUtterance',{value:function(t){this.text=t}});
  Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'he-IL'}],cancel(){const u=cur;cur=null;end(u,1)},speak(u){cur=u;window.__spoken.push(u.text);u.t=setTimeout(()=>{if(cur===u)cur=null;end(u)},400)}}})});
 await q.goto(url);await q.waitForTimeout(300);
 const sp=()=>q.evaluate(()=>window.__spoken),lastOf=async()=>(await sp()).slice(-1)[0];
 await q.click('#nav [data-go=words]');await q.waitForTimeout(500);
 await q.click('#wFwd');await q.waitForTimeout(500);
 // round 2: the class picked the first card, so the robot compares after the reveal
 await q.click('#wOpts [data-k="0"]');await q.click('#wGuess');await q.waitForTimeout(150);
 if(await lastOf()!==REVEAL2||(await sp()).includes('בחרתם כמוני!'))bad.push('the comparison was spoken over the reveal: '+JSON.stringify((await sp()).slice(-3)));
 await q.waitForTimeout(800);if((await sp()).slice(-2).join('|')!==REVEAL2+'|בחרתם כמוני!')bad.push('the comparison did not follow the reveal: '+JSON.stringify((await sp()).slice(-3)));
 await q.click('#wFwd');await q.waitForTimeout(500);await q.click('#wFwd');await q.waitForTimeout(500);await q.click('#wGuess');await q.waitForTimeout(600);
 // closing sentence, then the trick question only after it ended
 await q.click('#wToQ');await q.waitForTimeout(150);
 if(await lastOf()!==SUM||(await sp()).includes('כמה רגליים יש לנחש?'))bad.push('the trick question started before the closing sentence ended: '+JSON.stringify((await sp()).slice(-3)));
 await q.waitForTimeout(800);if((await sp()).slice(-2).join('|')!==SUM+'|כמה רגליים יש לנחש?')bad.push('the trick question did not follow the closing sentence: '+JSON.stringify((await sp()).slice(-3)));
 // the adult moves on while the closing sentence is playing: the question is never spoken
 await q.click('#wPrev');await q.waitForTimeout(500);await q.click('#wGuess');await q.waitForTimeout(600);
 await q.evaluate(()=>{window.__spoken.length=0});await q.click('#wToQ');await q.waitForTimeout(150);await q.click('#nav [data-go=end]');await q.waitForTimeout(900);
 if((await sp()).includes('כמה רגליים יש לנחש?'))bad.push('the trick question was spoken after the adult left the station: '+JSON.stringify(await sp()));
 if(qe.length)bad.push('page errors in the computer voice test: '+qe.join(' | '));
 await q.close()}
for(const w of [[1280,720],[1280,600],[390,800]]){await p.setViewportSize({width:w[0],height:w[1]});for(const s of ['start','learn','video','teach','words','story','guess','end']){await p.click('#nav [data-go='+s+']');const m=await p.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.scrollHeight]);console.log(w.join('x'),s,m.join('x'))}}
// follow-ups: the words station keeps its own vote-bar colours; the demo says it is the demo; "next station" from the guess game returns to a ready film
{const q=await open(false);await q.click('#nav [data-go=words]');await q.waitForTimeout(100);
 const bg=await q.evaluate(()=>{const e=document.querySelector('#wOpts .bar');return e?getComputedStyle(e).backgroundColor:'none'});
 if(bg!=='rgb(230, 239, 255)')bad.push('the words station vote bar lost its colour: '+bg);
 await q.click('#nav [data-go=story]');await q.waitForTimeout(100);await q.click('#stDemo');await q.waitForTimeout(150);
 const tt=await q.textContent('#stReadyT');if(!tt.startsWith('🎞️ סרט לדוגמה'))bad.push('the demo film does not say it is the demo: '+tt);
 await q.click('#nav [data-go=guess]');await q.waitForTimeout(100);await q.click('#nextStop');await q.waitForTimeout(100);
 if(await q.evaluate(()=>location.hash)!=='#story')bad.push('"next station" from the guess game skipped the ready film: '+await q.evaluate(()=>location.hash));
 await q.close()}
{const q=await open(false);await q.click('#nav [data-go=guess]');await q.waitForTimeout(100);await q.click('#nextStop');await q.waitForTimeout(100);
 if(await q.evaluate(()=>location.hash)!=='#end')bad.push('"next station" from the guess game with no film did not go to the end: '+await q.evaluate(()=>location.hash));
 await q.close()}
console.log('errors',errs);await b.close();
if(errs.length)bad.push('page errors: '+errs.join(' | '));
if(bad.length){console.error('FAIL classroom-flow:\n- '+bad.join('\n- '));process.exit(1)}
console.log('OK classroom-flow')})().catch(e=>{console.error(e);if(globalThis.BAD&&BAD.length)console.error('FAIL classroom-flow (checks failed before the crash):\n- '+BAD.join('\n- '));process.exit(1)})
