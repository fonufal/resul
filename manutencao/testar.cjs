const {chromium,webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=(process.argv[2]||'http://127.0.0.1:8377/resul/').replace(/\/?$/,'/');
const engine=process.env.ENGINE||'chromium', impl=engine==='webkit'?webkit:chromium;
const variants=[[320,568],[375,667],[390,844],[430,932],[568,320],[667,375],[844,390],[932,430],[768,1024],[1024,500],[1440,900],[1920,1080],[2560,1080],[1440,420]];
const err=[],results={layout:[],functions:[],routes:0,assets:0};const assert=(b,s)=>{if(!b)err.push(s)};

const checkNames=async(p,context)=>{const failures=await p.evaluate(()=>{const nodes=[...document.querySelectorAll('.directory .person .name,.page:has(.profile-grid) h1')].filter(e=>e.getClientRects().length);return nodes.flatMap(e=>{const s=getComputedStyle(e), issues=[];if(s.hyphens!=='none'||s.overflowWrap!=='normal'||s.wordBreak!=='normal')issues.push('wrapping rules');const walker=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const n=walker.currentNode;for(const m of n.textContent.matchAll(/\\S+/g)){const r=document.createRange();r.setStart(n,m.index);r.setEnd(n,m.index+m[0].length);const rects=[...r.getClientRects()].filter(q=>q.width>0);if(rects.length!==1||rects.some(q=>q.right>e.getBoundingClientRect().right+1||q.left<e.getBoundingClientRect().left-1))issues.push(m[0]);}}return issues.length?[e.textContent+': '+issues.join(', ')]:[];});});assert(!failures.length,'names '+context+' '+JSON.stringify(failures));};
(async()=>{const b=await impl.launch({headless:true,...(engine==='chromium'?{executablePath:process.env.CHROMIUM,args:['--no-sandbox']}: {})});
const loc=['pt','es','en'];
for(const [width,height] of variants){
 const cx=await b.newContext({viewport:{width,height},reducedMotion:'reduce',isMobile:width<=390,hasTouch:width<=390,deviceScaleFactor:width<=390?3:1});
 const p=await cx.newPage();
 p.on('pageerror',e=>{err.push('JS '+e);console.error(e)});p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))err.push(r.status()+' '+r.url())});
 for(const lang of loc){
 await p.goto(base+lang+'/'); await p.evaluate(()=>document.fonts.ready);
 for(const mode of ['rede','recursos']){
  const check=await p.evaluate(mode=>{const inp=document.querySelector('#mode-'+mode)||[...document.querySelectorAll('.mode-input')].find(x=>x.id.endsWith(mode))||document.querySelectorAll('.mode-input')[mode==='rede'?0:1];
  return inp&&document.querySelector(`label[for="${inp.id}"]`)?.getAttribute('for');},mode);
  assert(check,'mode control '+lang);
  const label=p.locator(`label[for="${check}"]`);
  if(check) await label.click();
  const q=await p.evaluate(()=>{
   const b=document.documentElement, stage=document.querySelector('.field03'), foot=document.querySelector('footer'), h=document.querySelector('header');
   const rect=n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,r:r.right,b:r.bottom}};
   const field=rect(stage),footer=rect(foot),header=rect(h);
   const links=[...document.querySelectorAll('.navword')].filter(a=>{const s=getComputedStyle(a);return +s.opacity>.1&&s.visibility!=='hidden'&&s.display!=='none'&&s.pointerEvents!=='none'}).map(a=>({text:a.textContent,...rect(a)}));
   return {vw:b.clientWidth,sw:b.scrollWidth,vh:innerHeight,sh:b.scrollHeight,field,footer,header,links,fonts:[...document.fonts].filter(x=>x.status==='loaded').map(x=>x.family)};
  });
  let chi=q.links.filter(a=>a.x<-.5||a.r>q.vw+.5);
  assert(q.sw<=q.vw+1,`horizontal ${width}x${height} ${lang} ${mode} ${q.sw}`);
  assert(!chi.length,`off-screen links ${width}x${height} ${lang} ${mode} ${JSON.stringify(chi)}`);
  assert(q.links.length===(mode==='rede'?3:4),`active link count ${width} ${lang} ${mode} ${q.links.length}`);
  assert(q.fonts.includes('Archivo'),'Archivo not loaded '+lang);
  if(width>=801&&!(width<=1000&&height<=600&&width>height)){assert(Math.abs(q.field.x+q.field.w/2-q.vw/2)<=2,'horizontal centring '+width);if(q.sh<=height+1)assert(Math.abs(q.footer.b-height)<=2,'footer '+width);}
  results.layout.push({width,height,lang,mode,v:q.vh,sh:q.sh,footer:q.footer.b,centerX:q.field.x+q.field.w/2,links:q.links.length});
 }
 }
 for(const route of ['projeto/','pesquisadores/','publicacoes/','dados/','formacao/','divulgacao/','noticias/','projeto/identidade/','pesquisadores/miguel/']){
   await p.goto(base+'pt/'+route); const ok=await p.evaluate(()=>{let m=document.querySelector('main h1');return !!m&&m.getBoundingClientRect().height>0&&document.documentElement.scrollWidth<=document.documentElement.clientWidth+1});assert(ok,'visible, fits '+width+' '+route);if(route==='pesquisadores/'||route.startsWith('pesquisadores/')){await p.evaluate(()=>document.fonts.ready);await checkNames(p,width+' pt '+route);}
 }
 await cx.close();
}
const p=await b.newPage({viewport:{width:1440,height:900}});p.setDefaultTimeout(6000);
p.on('pageerror',e=>{err.push('JS '+e);console.error(e)});
for(const lang of loc){
 await p.goto(base+lang+'/pesquisadores/');await p.evaluate(()=>document.fonts.ready);
 assert(await p.locator('article h1').isVisible(),'directory '+lang);
 assert((await p.locator('article h1').textContent())===({pt:'Equipe',es:'Equipo',en:'Team'}[lang]),'team heading '+lang);
 await checkNames(p,'desktop '+lang);const sources=await p.locator('.person').count();assert(sources===16,'directory count '+lang);
 await p.locator('#people-search').fill('toscano');assert(await p.locator('.person:visible').count()===1,'search '+lang);
 await p.locator('.person:visible').click();assert(await p.locator('.profile-sources a').count()===2,'profile links '+lang);
 assert(await p.locator('html').getAttribute('lang')===lang,'profile lang');
 await p.locator('.languages a[lang="es"]').click();assert(await p.locator('html').getAttribute('lang')==='es','language toggle '+lang);
 await p.goto(base+lang+'/indice/');await p.locator('#query').fill('Alegreya');await p.locator('#query').fill('toscano');assert((await p.locator('#search-results a').count())>0,'index search '+lang);
 results.functions.push(lang);
}
await p.goto(base+'pt/');await p.keyboard.press('Tab');assert(await p.evaluate(()=>document.activeElement.classList.contains('skip')),'first tab skip');
await p.locator('.access-projeto').click();await p.waitForURL(/projeto\/index.html$/);assert(await p.locator('h1').isVisible(),'animated nav');
const nojs=await b.newContext({javaScriptEnabled:false});const q=await nojs.newPage();await q.goto(base+'pt/');assert(await q.locator('.access-projeto').isVisible(),'JS-off home');await q.goto(base+'pt/indice/');assert(await q.locator('.index-groups').isVisible(),'JS-off index');await q.goto(base+'pt/pesquisadores/');assert(await q.locator('.person:visible').count()===16,'JS-off directory');await nojs.close();
const request=p.request; const routes=['','projeto/','pesquisadores/','noticias/','publicacoes/','dados/','formacao/','divulgacao/','indice/','projeto/identidade/','noticias/aprovacao-prosul/',...['francisco','daniel','helcira','wagner','joanne','raquel','vitale','alexia','amparo','cleber','guillermo','faraco','miguel','cristina','eliete','alicia'].map(k=>'pesquisadores/'+k+'/')];
for(const lang of loc) for(const rr of routes){const res=await request.get(base+lang+'/'+rr);assert(res.ok(),'HTTP '+lang+'/'+rr);results.routes++;}
for(const rr of ['','assets/site.css','assets/site.js','assets/fonts/archivo-variable.woff2','assets/fonts/alegreya-variable.woff2','assets/fonts/alegreya-italic-variable.woff2']){assert((await request.get(base+rr)).ok(),'asset '+rr);results.assets++;}
await b.close();console.log(JSON.stringify({engine,base,results,errors:err},null,2));if(err.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exitCode=1;});
