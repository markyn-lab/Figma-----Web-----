// 設計ラフだけを専用Chromeで検証する。アプリのサーバーや通常のChromeを操作しない。
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { pathToFileURL, fileURLToPath } from 'node:url'
const here=path.dirname(fileURLToPath(import.meta.url));
const directory=fs.mkdtempSync(path.join(os.tmpdir(),'sanpo-design-'));
const browser=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--disable-background-networking','--no-first-run','--no-default-browser-check','--remote-debugging-port=0',`--user-data-dir=${directory}/profile`,'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let socket,checks=0;const errors=[];
const check=(ok,message)=>{assert.ok(ok,message);checks++};
try {
 const portFile=path.join(directory,'profile/DevToolsActivePort');
 for(let i=0;i<150&&!fs.existsSync(portFile);i++)await sleep(100);
 assert.ok(fs.existsSync(portFile),'検証用Chromeの起動');
 const port=fs.readFileSync(portFile,'utf8').split('\n')[0];
 const target=await(await fetch(`http://127.0.0.1:${port}/json/new?about:blank`,{method:'PUT'})).json();
 socket=new WebSocket(target.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true})});
 let serial=0;const pending=new Map();
 socket.addEventListener('message',event=>{const m=JSON.parse(event.data);if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.exception?.description||m.params.exceptionDetails.text);const p=pending.get(m.id);if(p){pending.delete(m.id);m.error?p.reject(new Error(JSON.stringify(m.error))):p.resolve(m.result)}});
 const send=(method,params={})=>new Promise((resolve,reject)=>{const id=++serial;pending.set(id,{resolve,reject});socket.send(JSON.stringify({id,method,params}))});
 const evaluate=async expression=>{const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw new Error(JSON.stringify(r.exceptionDetails));return r.result.value};
 const wait=async(expr)=>{for(let i=0;i<80;i++){try{if(await evaluate(expr))return}catch{}await sleep(80)}throw new Error('待機失敗: '+expr)};
 const goto=async(hash)=>{await send('Page.navigate',{url:pathToFileURL(path.join(here,'screens.html')).href+'#'+hash});await wait(`document.readyState==='complete' && !!document.querySelector('main h1') && location.hash===${JSON.stringify('#'+hash)}`)};
 const shot=async(name,full=false)=>{if(full){const m=await send('Page.getLayoutMetrics');const r=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:true,clip:{x:0,y:0,width:Math.ceil(m.cssContentSize.width),height:Math.ceil(m.cssContentSize.height),scale:1}});fs.writeFileSync(path.join(here,'previews',name+'.png'),Buffer.from(r.data,'base64'))}else{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(path.join(here,'previews',name+'.png'),Buffer.from(r.data,'base64'))}};
 await send('Page.enable');await send('Runtime.enable');fs.mkdirSync(path.join(here,'previews'),{recursive:true});
 for(const width of [320,390,430]){
  await send('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:true});
  for(const [id,hash] of [['home','home'],['list','browse?view=list'],['map','browse?view=map'],['detail','detail?id=fujisan'],['plan','plan?id=fujisan'],['notice','notice?id=fujisan']]){
   await goto(hash);
   check(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),`${width}px ${id}: 横はみ出しなし`);
   check(await evaluate(`document.querySelectorAll('h1').length===1&&document.querySelectorAll('main').length===1`),`${id}: 見出し・本文領域`);
   check(await evaluate(`Array.from(document.querySelectorAll('input:not([type=checkbox]):not([type=hidden]),textarea,select')).every(e=>parseFloat(getComputedStyle(e).fontSize)>=16)`),`${id}: 入力文字16px以上`);
   check(await evaluate(`Array.from(document.querySelectorAll('button,.btn,.bottom-nav a')).filter(e=>e.getClientRects().length).every(e=>{const r=e.getBoundingClientRect();return r.width>=43.5&&r.height>=43.5})`),`${id}: 主要操作44px以上`);
   check(await evaluate(`(()=>{const nav=document.querySelector('.bottom-nav').getBoundingClientRect();return document.querySelector('main').getBoundingClientRect().bottom>nav.height})()`),`${id}: ナビと本文の余白`);
   if(width===390)await shot(id);
  }
 }
 await goto('home');
 await evaluate(`localStorage.setItem('sanpo:plan:v1','design-plan-sentinel');localStorage.setItem('sanpo:hyakumeizan:climbs:v1','design-climb-sentinel');document.querySelector('[name=q]').value='フジサン';document.querySelector('form').requestSubmit()`);
 await wait(`document.querySelector('main').innerText.includes('検索結果 1座')`);
 check(await evaluate(`document.querySelector('.mountain-card').innerText.includes('富士山')`),'トップからカタカナで山を探す');
 await evaluate(`document.querySelector('.view-toggle a:last-child').click()`);
 await wait(`!!document.querySelector('.map-box')`);
 check(await evaluate(`document.querySelector('[name=q]').value==='フジサン'`),'地図への切替で検索条件を保持');
 await evaluate(`document.querySelector('[data-map-select=fujisan]').click()`);
 await wait(`!!document.querySelector('#selected')`);
 await evaluate(`document.querySelector('#selected a').click()`);
 await wait(`document.querySelector('h1').textContent==='富士山'`);
 await evaluate(`document.querySelector('[data-section=s-food]').click()`);
 check(await evaluate(`document.querySelector('#s-food').getBoundingClientRect().top<100`),'目次から温泉・グルメへ');
 await shot('detail-onsen');
 await evaluate(`document.querySelector('a[href^="#plan"]').click()`);
 await wait(`document.querySelector('h1').textContent==='登山計画'`);
 check(await evaluate(`document.querySelector('main').innerText.includes('富士山')`),'選択した山から計画へ');
 await evaluate(`document.querySelector('#plan-title').value='設計案で確認';document.querySelector('#plan-notes').value='残るメモ';document.querySelector('form').requestSubmit()`);
 await wait(`document.querySelector('#save-status').innerText.includes('実際には保存していません')`);
 check(await evaluate(`localStorage.getItem('sanpo:plan:v1')==='design-plan-sentinel'&&localStorage.getItem('sanpo:hyakumeizan:climbs:v1')==='design-climb-sentinel'`),'ラフの保存操作が既存の保存領域に触れない');
 await evaluate(`document.querySelector('[data-nav=home]').click()`);await wait(`document.querySelector('main').innerText.includes('保存した計画を再開')`);
 await evaluate(`document.querySelector('a[href="#plan"]').click()`);await wait(`!!document.querySelector('#plan-title')`);
 check(await evaluate(`document.querySelector('#plan-title').value==='設計案で確認'`),'ラフ内だけで計画再開の見え方を確認');
 for(const q of ['長野県','御嶽','ﾌｼﾞｻﾝ','ふじさん']){await goto('browse?q='+encodeURIComponent(q));check(await evaluate(`document.querySelectorAll('.mountain-card').length>0`),'検索の代表操作 '+q)}
 await goto('browse?q='+encodeURIComponent('存在しない山'));check(await evaluate(`document.querySelector('main').innerText.includes('検索結果 0座')&&!!document.querySelector('.tag')`),'0件と条件解除');
 await goto('detail?id=rishirizan');check(await evaluate(`document.querySelector('main').innerText.includes('紹介は未掲載')`),'ガイドなしの山を未確認と表示');
 await goto('browse?view=list&q='+encodeURIComponent('山梨県'));await evaluate(`document.querySelector('.mountain-card').click()`);await wait(`document.querySelector('h1').textContent!=='百名山を探す'`);await evaluate(`document.querySelector('a.back').click()`);await wait(`document.querySelector('h1').textContent==='百名山を探す'`);check(await evaluate(`document.querySelector('[name=q]').value==='山梨県'`),'詳細から検索条件付き一覧へ戻る');
 await send('Emulation.setDeviceMetricsOverride',{width:430,height:844,deviceScaleFactor:1,mobile:true});await goto('detail?id=fujisan');await evaluate(`document.documentElement.style.fontSize='32px'`);check(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'本文文字拡大時に横はみ出しなし');
 await send('Emulation.setDeviceMetricsOverride',{width:1440,height:1100,deviceScaleFactor:1,mobile:false});await send('Page.navigate',{url:pathToFileURL(path.join(here,'index.html')).href});await wait(`document.readyState==='complete'&&!!document.querySelector('#phone-frame')`);await sleep(200);check(await evaluate(`document.querySelectorAll('[data-screen]').length===6`),'設計レビュー画面に6画面の入口');await evaluate(`document.querySelector('[data-width="320"]').click()`);check(await evaluate(`document.querySelector('iframe').style.width==='320px'`),'レビュー画面の幅切替');await evaluate(`document.querySelector('[data-width="390"]').click()`);await shot('review-board');
 await send('Emulation.setDeviceMetricsOverride',{width:1040,height:1880,deviceScaleFactor:1,mobile:false});await send('Page.navigate',{url:pathToFileURL(path.join(here,'overview.html')).href});await wait(`document.readyState==='complete'&&document.querySelectorAll('iframe').length===6`);await sleep(300);await shot('overview',true);
 check(errors.length===0,'ブラウザ例外なし: '+errors.join('; '));
 console.log(`PASS: 設計ラフ ${checks}項目（320/390/430px・6画面・検索→詳細→計画・保存領域非変更）`);
 console.log('画像: docs/redesign/previews/');
} finally {if(socket)socket.close();browser.kill()}
