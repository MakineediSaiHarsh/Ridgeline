'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function createFixture(options={}){
  const elements=new Map(),events={},intervals=new Map();let nextTimer=1;
  function element(id){
    if(elements.has(id))return elements.get(id);
    const classes=new Set();
    const e={id,value:'',checked:false,hidden:false,open:false,innerHTML:'',textContent:'',dataset:{},style:{},listeners:{},parentNode:null,attributes:{},
      classList:{toggle(c,on){if(on===undefined)on=!classes.has(c);on?classes.add(c):classes.delete(c);},add(c){classes.add(c);},remove(c){classes.delete(c);},contains(c){return classes.has(c);}},
      addEventListener(type,fn){(this.listeners[type]??=[]).push(fn);},setAttribute(k,v){this.attributes[k]=v;},removeAttribute(k){delete this.attributes[k];},
      focus(){document.activeElement=this;},showModal(){this.open=true;},close(){this.open=false;for(const fn of this.listeners.close??[])fn({target:this});},
      appendChild(child){child.parentNode=this;return child;},contains(child){while(child){if(child===this)return true;child=child.parentNode;}return false;},
      querySelector(selector){const child=element(id+' '+selector);child.parentNode=this;return child;},scrollIntoView(){},
      getBoundingClientRect(){return {left:0,right:500,top:0,bottom:500};}
    };elements.set(id,e);return e;
  }
  const nav=['studio','brand','contract','evidence','measurement'].map(v=>{const e=element('nav-'+v);e.dataset.view=v;return e;});
  const scenarios=['hike','missing','budget','conflict','stale','retailer'].map(v=>{const e=element('scenario-'+v);e.dataset.scenario=v;return e;});
  const views=['studio','brand','contract','evidence','measurement'].map(v=>element('view-'+v));
  const document={hidden:!!options.hidden,activeElement:null,getElementById:element,querySelector(selector){return selector.startsWith('#')&&!selector.includes(' ')?element(selector.slice(1)):element('selector:'+selector);},querySelectorAll(selector){return selector==='[data-view]'?nav:selector==='[data-scenario]'?scenarios:selector==='.view'?views:selector==='.tour-duration-label'?[element('duration-label')]:[];},addEventListener(type,fn){(events[type]??=[]).push(fn);},createElement(){return {click(){},remove(){}};},body:element('body')};
  document.body.appendChild(element('tour-player'));
  const context={document,location:{hash:'',search:options.search||''},history:{replaceState(){}},performance:{now:()=>1},setTimeout:()=>1,clearTimeout(){},setInterval(fn){const id=nextTimer++;intervals.set(id,fn);return id;},clearInterval(id){intervals.delete(id);},requestAnimationFrame(fn){fn();},matchMedia(){return {matches:true};},console,Blob,URL,URLSearchParams,navigator:{},window:null};context.window=context;context.addEventListener=()=>{};vm.createContext(context);
  for(const filename of ['catalog.js','engine.js','brand-report.js','app.js',...(options.tour?['tour.js']:[])])vm.runInContext(fs.readFileSync(path.join(__dirname,'..',filename),'utf8'),context,{filename});
  function dispatch(type,event){for(const fn of events[type]??[])fn(event);}
  function button(dataset,parent=null){return {dataset,parentNode:parent,closest(selector){if(selector==='[data-tour-action]')return this.dataset.tourAction?this:null;return this;}};}
  function click(dataset,parent=null){const target=button(dataset,parent);dispatch('click',{target});return target;}
  return {context,element,document,intervals,dispatch,button,click};
}
module.exports={createFixture};
