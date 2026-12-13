const {chromium}=require('playwright-core');
(async()=>{const b=await chromium.launch({channel:'chrome',headless:true});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__said=[];HTMLMediaElement.prototype.play=()=>Promise.reject(new Error('clip missing'));Object.defineProperty(window,'SpeechSynthesisUtterance',{value:function(t){this.text=t}});Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[{lang:'he-IL'}],cancel(){},speak(u){window.__said.push(u.text);setTimeout(()=>u.onend&&u.onend({}),20)}}});});
await p.goto(''+require('url').pathToFileURL(require('path').join(__dirname,'..','index.html')).href+'');await p.waitForTimeout(500);
// Claude connects only after the page has loaded
await p.evaluate(()=>{const s=async()=>({text:'{"ok":true}'});s.limits=async()=>({images:true});window.claude={use:async n=>n==='sample'?s:{stop(){},speak:async()=>{throw{code:'weird'}}}}});
await p.click('#checkBtn');await p.waitForTimeout(500);const out=await p.textContent('#checkOut'),said=await p.evaluate(()=>window.__said);console.log(out,said,errs);await b.close();
// every clip fails and Claude connects late: the check must say so and the robot must end on the computer voice
const bad=[];
if(errs.length)bad.push('page errors: '+errs.join(' | '));
if(!out.includes('Claude מחובר'))bad.push('Claude connecting late was not noticed');
if(!out.includes('קול של המחשב'))bad.push('the check did not say the computer voice is used');
if(!said.length)bad.push('the computer voice never spoke');
if(bad.length){console.error('FAIL late-connection:\n- '+bad.join('\n- '));process.exit(1)}
console.log('OK late-connection')})().catch(e=>{console.error(e);process.exit(1)})
