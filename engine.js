(function(root){
  'use strict';
  function friendlyDate(iso){return new Date(iso+'T00:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'}).replace(',','');}
  const stateRank={met:0,unknown:1,not_met:2};
  function combine(states){return states.includes('not_met')?'not_met':states.includes('unknown')?'unknown':'met';}
  function normalise(input){
    const r={...input,budget:Number(input.budget),chest:input.chest===''||input.chest===null||input.chest===undefined?null:Number(input.chest),postcode:String(input.postcode||'').trim().toUpperCase().replace(/\s+/g,' '),size:String(input.size||''),weather:input.weather||'sustained',layering:!!input.layering,lightweight:!!input.lightweight,retailers:!!input.retailers,conflict:!!input.conflict,freshness:input.freshness||'fresh'};
    if(!Number.isFinite(r.budget)||r.budget<=0||r.budget>2000)throw Error('Enter a budget between £1 and £2,000.');
    if(r.chest!==null&&(!Number.isFinite(r.chest)||r.chest<60||r.chest>160))throw Error('Use a chest measurement between 60 and 160 cm, or leave it blank.');
    if(!['','S','M','L'].includes(r.size))throw Error('Choose S, M, L, or Not specified.');
    if(!['sustained','light'].includes(r.weather))throw Error('Choose a supported rain exposure.');
    if(!['fresh','stale'].includes(r.freshness))throw Error('Choose a supported snapshot mode.');
    if(!/^\d{4}-\d{2}-\d{2}$/.test(r.deadline||'')||Number.isNaN(Date.parse(r.deadline+'T00:00:00Z'))||new Date(r.deadline+'T00:00:00Z').toISOString().slice(0,10)!==r.deadline)throw Error('Choose a valid arrival date.');
    if(r.deadline<'2026-12-02')throw Error('The arrival date must be on or after the frozen demo date, 2 Dec 2026.');
    if(r.postcode&&!/^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/.test(r.postcode))throw Error('Use a full UK postcode such as G1 1AA, or leave it blank.');
    return r;
  }
  function check(id,label,state,reason,sources,rule,extra={}){return {id,label,state,reason,source_ids:sources,rule_id:rule,...extra};}
  function rainCheck(p,r){
    const rule=r.weather==='sustained'?'RAIN-SUSTAINED-01':'RAIN-LIGHT-01';
    if(r.conflict&&p.id==='RL-STORM')return check('rain','Rain protection','unknown','Conflicting seam-sealing records. Resolve the product revision before confirming.',[p.specSource,'CONFLICT-STORM'],rule,{question:'Product team must resolve the conflicting Stormline specification.'});
    const threshold=r.weather==='sustained'?15000:5000;
    const values=[{v:p.waterproof,min:threshold,name:'waterproof rating'},{v:p.hood,min:true,name:'hood'}];
    if(r.weather==='sustained')values.push({v:p.sealed,min:true,name:'fully sealed seams'});
    const failed=values.filter(x=>x.v!==null&&x.v!==undefined&&(typeof x.min==='number'?x.v<x.min:x.v!==x.min));
    if(failed.length)return check('rain','Rain protection','not_met','Does not meet the demo rule: '+failed.map(x=>x.name).join(', ')+'.',[p.specSource],rule);
    const missing=values.filter(x=>x.v===null||x.v===undefined);
    if(missing.length)return check('rain','Rain protection','unknown','No verified '+missing.map(x=>x.name).join(', ')+'. Customer reviews cannot fill a missing test result.',[p.specSource,...(p.id==='RL-MIST'?['REVIEW-MIST']:[])],rule,{question:'Product team must supply the missing rain-performance evidence.'});
    return check('rain','Rain protection','met',p.waterproof.toLocaleString('en-GB')+' mm rating, hood'+(r.weather==='sustained'?' and fully sealed seams':'')+' satisfy the illustrative rule.',[p.specSource],rule);
  }
  function fitCheck(p,r){
    if(!r.size)return check('fit','Fit & layering','unknown','No requested size. Select a size before checking garment clearance.',[p.fitSource],'FIT-01',{question:'Which size should be evaluated?'});
    if(r.chest===null)return check('fit','Fit & layering','unknown','Shopper chest measurement is missing. A relaxed cut alone does not prove individual fit.',[p.fitSource],'FIT-01',{question:'What is the shopper’s chest measurement in centimetres?'});
    const actual=p.fit[r.size],required=r.chest+8+(r.layering?4:0);
    if(actual===null||actual===undefined)return check('fit','Fit & layering','unknown','The size '+r.size+' garment measurement is missing. Need at least '+required+' cm using this demo rule.',[p.fitSource],'FIT-01',{question:'Product team must confirm size '+r.size+' garment chest circumference.'});
    return check('fit','Fit & layering',actual>=required?'met':'not_met','Size '+r.size+' garment chest '+actual+' cm; required '+required+' cm ('+r.chest+' cm body + 8 cm ease'+(r.layering?' + 4 cm fleece':'')+').',[p.fitSource],'FIT-01');
  }
  function evaluateOffer(offer,r,data){
    const accessible=offer.channel==='direct'||r.retailers;
    const observedAt=r.freshness==='stale'?new Date(Date.parse(data.now)-180*60000).toISOString():offer.observedAt;
    const ageMinutes=Math.max(0,(Date.parse(data.now)-Date.parse(observedAt))/60000);
    const fresh=ageMinutes<=data.offerTtlMinutes;
    const total=offer.price+offer.shipping;
    const source=[offer.source];
    const coverage=r.postcode?offer.coverage.includes(r.postcode.replace(/\s/g,'').slice(0,-3)):false;
    let checks;
    if(!accessible||!fresh){const reason=!accessible?'Retailer data access is not enabled. No retailer facts have been verified.':'Snapshot is '+ageMinutes+' minutes old; the maximum is '+data.offerTtlMinutes+' minutes. Refresh before confirming.';checks=['budget','stock','delivery'].map((id,i)=>check(id,['Total budget','Variant stock','Arrival deadline'][i],'unknown',reason,source,'OFFER-01'));}
    else {
      const budgetState=!r.postcode||!coverage?'unknown':total<=r.budget?'met':'not_met';
      checks=[check('budget','Total budget',budgetState,budgetState==='unknown'?'No valid destination-specific total is available.':('£'+total+' total = £'+offer.price+' item + £'+offer.shipping+' delivery, VAT included. Budget £'+r.budget+'.'),source,'OFFER-01')];
      const stockState=!r.size?'unknown':offer.stock[r.size]>0?'met':'not_met';
      checks.push(check('stock','Variant stock',stockState,!r.size?'Select a size to check variant stock.':offer.stock[r.size]>0?'Size '+r.size+': '+offer.stock[r.size]+' units in the mock snapshot; not reserved.':'Size '+r.size+' is out of stock at this merchant.',source,'OFFER-01',{...(!r.size?{question:'Which size should be evaluated?'}:{})}));
      let deliveryState,reason;
      if(!r.postcode){deliveryState='unknown';reason='A full postcode is needed to check the destination.';}
      else if(!coverage){deliveryState='not_met';reason='The mock delivery service covers Glasgow areas G1, G2 and G3 only.';}
      else if(!r.size){deliveryState='unknown';reason='A requested size is needed to validate this delivery option.';}
      else if(stockState==='not_met'){deliveryState='not_met';reason='No stock of the requested size is available at this merchant.';}
      else {deliveryState=offer.arrival<=r.deadline?'met':'not_met';reason='Mock estimated arrival '+friendlyDate(offer.arrival)+'; requested by '+friendlyDate(r.deadline)+'. '+(offer.arrival===r.deadline?'Estimate arrives on the deadline day; no buffer. ':'')+'This is not a delivery guarantee.';}
      checks.push(check('delivery','Arrival deadline',deliveryState,reason,source,'OFFER-01',{on_deadline:deliveryState==='met'&&offer.arrival===r.deadline,estimated_arrival:offer.arrival,...(!r.postcode?{question:'What is the shopper’s full UK postcode?'}:{})}));
    }
    return {...offer,accessible,observed_at:observedAt,age_minutes:ageMinutes,fresh,expires_at:new Date(Date.parse(observedAt)+data.offerTtlMinutes*60000).toISOString(),total,checks,state:combine(checks.map(c=>c.state)),verification_scope:'Fictional snapshot only. No reservation, purchase or live API call.'};
  }
  function evaluate(input,data){
    const request=normalise(input);
    const results=data.products.map(p=>{
      const suitability=[rainCheck(p,request),fitCheck(p,request)];
      const offers=p.offers.map(o=>evaluateOffer(o,request,data));
      const selected=offers.filter(o=>o.accessible).sort((a,b)=>stateRank[a.state]-stateRank[b.state]||a.total-b.total)[0];
      const checks=[...suitability,...selected.checks].map(c=>({...c,checked_at:data.now,clock:'Frozen demo clock'}));
      const productState=combine(suitability.map(c=>c.state));
      const state=combine(checks.map(c=>c.state));
      const status=state==='met'?'eligible':state==='unknown'?'conditional':'not_eligible';
      return {product:p,sku:p.id,status,product_state:productState,purchase_state:selected.state,selected_offer:selected,offers,checks,questions:[...new Set(checks.filter(c=>c.state==='unknown'&&c.question).map(c=>c.question))],tradeoff:p.note,soft_preference:{lightweight:request.lightweight,weight_g:p.weight,used_for_ranking_only:true}};
    });
    const rank={eligible:0,conditional:1,not_eligible:2};
    results.sort((a,b)=>rank[a.status]-rank[b.status]||(request.lightweight?a.product.weight-b.product.weight:0)||a.selected_offer.total-b.selected_offer.total);
    const counts={eligible:results.filter(x=>x.status==='eligible').length,conditional:results.filter(x=>x.status==='conditional').length,not_eligible:results.filter(x=>x.status==='not_eligible').length};
    return {schema_version:'ridgeline-demo-1.0',mock:true,evaluated_at:data.now,request,counts,outcome:counts.eligible?'eligible_options':counts.conditional?'needs_confirmation':'no_match',results,questions:[...new Set(results.filter(x=>x.status==='conditional').flatMap(x=>x.questions))],disclosure:'Local deterministic prototype with invented product evidence and commerce fixtures. Not a live personal-agent integration.'};
  }
  function toAgentResponse(evaluation){return {schema_version:evaluation.schema_version,mock:true,evaluated_at:evaluation.evaluated_at,outcome:evaluation.outcome,request:evaluation.request,counts:evaluation.counts,products:evaluation.results.map(r=>({sku:r.sku,name:r.product.name,status:r.status,product_suitability:r.product_state,purchase_path:r.purchase_state,constraints:r.checks,tradeoff:r.tradeoff,selected_offer:{merchant:r.selected_offer.merchant,channel:r.selected_offer.channel,size:evaluation.request.size,total_gbp:r.selected_offer.total,total_is_current:r.selected_offer.fresh&&!!evaluation.request.postcode&&r.selected_offer.checks.find(c=>c.id==='budget').state!=='unknown',observed_at:r.selected_offer.observed_at,expires_at:r.selected_offer.expires_at,verification_scope:r.selected_offer.verification_scope},questions:r.questions})),authority:'Assessment only. The consumer’s personal agent retains the decision. Company data is not user approval.',disclosure:evaluation.disclosure};}
  function parseBrief(text){
    const patch={},matched=[];let m;
    if((m=text.match(/(?:under|below|budget(?:\s+of)?)\s*£?\s*(\d+(?:\.\d+)?)/i))||(m=text.match(/£\s*(\d+(?:\.\d+)?)/))) {patch.budget=Number(m[1]);matched.push('budget');}
    if((m=text.match(/\bsize\s+([SML])\b/i))){patch.size=m[1].toUpperCase();matched.push('size');}
    if((m=text.match(/chest\s*(\d{2,3})\s*cm/i))||(m=text.match(/(\d{2,3})\s*cm\s*chest/i))){patch.chest=Number(m[1]);matched.push('measurement');}
    if(/(?:chest|measurements?)\s+(?:unknown|missing)/i.test(text)){patch.chest=null;matched.push('missing measurement');}
    if((m=text.match(/\b([A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})\b/i))){patch.postcode=m[1].toUpperCase();matched.push('postcode');}
    if((m=text.match(/\b(2026-\d{2}-\d{2})\b/))){patch.deadline=m[1];matched.push('date');}else if((m=text.match(/\b(\d{1,2})\s+Dec(?:ember)?(?:\s+(2026))?\b/i))){patch.deadline='2026-12-'+m[1].padStart(2,'0');matched.push('December date');}else if(/\bFriday\b/i.test(text)){patch.deadline='2026-12-04';matched.push('Friday (demo clock)');}else if(/\btomorrow\b/i.test(text)){patch.deadline='2026-12-03';matched.push('tomorrow (demo clock)');}
    if(/light (?:rain|showers)/i.test(text)){patch.weather='light';matched.push('light rain');}else if(/sustained|rainy|Scottish hike|heavy rain/i.test(text)){patch.weather='sustained';matched.push('sustained rain');}
    if(/(?:over|with) (?:a )?fleece/i.test(text)){patch.layering=true;matched.push('layering');}else if(/no fleece|without (?:a )?fleece/i.test(text)){patch.layering=false;matched.push('no fleece');}
    if(/lightweight|lighter weight/i.test(text)){patch.lightweight=true;matched.push('weight preference');}
    return {patch,matched,note:'Only supported phrases are parsed. Unmentioned fields keep their previous values; review every structured requirement before evaluating.'};
  }
  const api={combine,normalise,evaluate,toAgentResponse,parseBrief,evaluateOffer};root.RidgeEngine=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
