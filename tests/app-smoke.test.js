'use strict';
// A lightweight DOM stub checks startup and event wiring, not browser layout.
const fs=require('node:fs');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const path=require('node:path');
const elements=new Map(),documentEvents={};
function element(id){if(!elements.has(id))elements.set(id,{id,value:'',checked:false,hidden:false,innerHTML:'',textContent:'',dataset:{},listeners:{},classList:{toggle(){}},addEventListener(t,f){this.listeners[t]=f;},setAttribute(){},removeAttribute(){},focus(){},showModal(){this.open=true;},close(){this.open=false;},getBoundingClientRect(){return {left:0,right:500,top:0,bottom:500};}});return elements.get(id);}
const nav=['studio','contract','evidence','measurement'].map(v=>{const e=element('nav-'+v);e.dataset.view=v;return e;});
const scenarios=['hike','missing','budget','stale','retailer'].map(v=>{const e=element('scenario-'+v);e.dataset.scenario=v;return e;});
const views=['studio','contract','evidence','measurement'].map(v=>element('view-'+v));
const document={getElementById:element,querySelectorAll(sel){return sel==='[data-view]'?nav:sel==='[data-scenario]'?scenarios:sel==='.view'?views:[];},addEventListener(t,f){documentEvents[t]=f;},createElement(){return {click(){},remove(){}};},body:{appendChild(){}}};
const context={document,location:{hash:''},history:{replaceState(){}},performance:{now:()=>1},setTimeout:()=>1,clearTimeout(){},console,Blob,URL,navigator:{},window:null};context.window=context;context.addEventListener=()=>{};vm.createContext(context);
const base=path.join(__dirname,'..');
for(const filename of ['catalog.js','engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(base,filename),'utf8'),context,{filename});
assert.match(element('result-grid').innerHTML,/Stormline 3L/);
assert.match(element('result-summary').innerHTML,/Eligible/);
function click(button){documentEvents.click({target:{closest:()=>button}});}
function button(dataset){return {dataset};}
click(button({scenario:'budget'}));assert.match(element('results-heading').innerHTML,/No qualifying match/);
click(button({scenario:'missing'}));assert.match(element('decision-note').innerHTML,/chest measurement/);
click(button({scenario:'hike'}));
click(button({product:'RL-STORM'}));assert.equal(element('detail-dialog').open,true);assert.match(element('dialog-content').innerHTML,/RAIN-SUSTAINED-01/);
click(button({detailTab:'offers'}));assert.match(element('dialog-content').innerHTML,/Ridgeline.com/);
click(button({view:'contract'}));assert.match(element('view-contract').innerHTML,/evaluate_products/);assert.match(element('view-contract').innerHTML,/Protocol simulation only/);
click(button({view:'evidence'}));assert.match(element('evidence-rows').innerHTML,/SPEC-RL-STORM/);
click(button({view:'measurement'}));assert.match(element('view-measurement').innerHTML,/No production lift/);
click(button({action:'run-suite'}));assert.doesNotMatch(element('view-measurement').innerHTML,/>Fail</);assert.match(element('view-measurement').innerHTML,/>Pass</);
console.log('PASS application startup, scenarios, product details, all four views, and 10 in-app scenario checks (DOM stub; not browser QA).');
