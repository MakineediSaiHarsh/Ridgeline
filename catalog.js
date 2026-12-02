/* All products, sources, prices and inventory below are invented demo fixtures. */
(function(root){
  'use strict';
  const now='2026-12-02T09:00:00.000Z';
  const products=[
    {id:'RL-STORM',name:'Stormline 3L',subtitle:'A roomy shell for long, wet days.',color:'#656b4d',background:'#f0f1e9',price:140,weight:320,waterproof:20000,sealed:true,hood:true,fit:{S:110,M:118,L:126},stock:{S:4,M:8,L:6},arrival:'2026-12-04',cut:'Relaxed',note:'More room to layer; heavier than TrailLite.'},
    {id:'RL-SUMMIT',name:'Summit Pro',subtitle:'High protection, with a higher price.',color:'#3a4866',background:'#edf0f5',price:180,weight:410,waterproof:25000,sealed:true,hood:true,fit:{S:112,M:120,L:128},stock:{S:2,M:4,L:3},arrival:'2026-12-04',cut:'Regular',note:'Strong specification evidence, but over the default budget.'},
    {id:'RL-TRAIL',name:'TrailLite Shell',subtitle:'Less weight. One fit detail to confirm.',color:'#a16949',background:'#f5eee8',price:130,weight:190,waterproof:15000,sealed:true,hood:true,fit:{S:104,M:null,L:118},stock:{S:4,M:5,L:3},arrival:'2026-12-04',cut:'Slim',note:'The current mock chart is missing the size M garment measurement.'},
    {id:'RL-MIST',name:'Mist Shell',subtitle:'Promising reviews, incomplete rain evidence.',color:'#8b80a0',background:'#f1edf7',price:95,weight:285,waterproof:null,sealed:true,hood:true,fit:{S:110,M:118,L:126},stock:{S:3,M:6,L:2},arrival:'2026-12-04',cut:'Relaxed',note:'Reviews describe wet-weather use; they do not establish a lab rating.'},
    {id:'RL-RIDGE',name:'RidgeFlex Jacket',subtitle:'The right shell. Check the buying route.',color:'#4f7b7b',background:'#eaf2f1',price:125,weight:280,waterproof:18000,sealed:true,hood:true,fit:{S:110,M:118,L:126},stock:{S:0,M:0,L:0},arrival:'2026-12-04',cut:'Regular',note:'Out of stock at Ridgeline; an authorised mock chain has stock.'},
    {id:'RL-DRIZZLE',name:'Drizzle Packaway',subtitle:'An affordable option for lighter showers.',color:'#b8a46c',background:'#f6f2e6',price:55,weight:140,waterproof:5000,sealed:false,hood:true,fit:{S:108,M:116,L:124},stock:{S:7,M:9,L:6},arrival:'2026-12-04',cut:'Regular',note:'Does not meet this demo’s sustained-rain rule.'}
  ];
  const sources=[];
  for(const p of products){
    p.specSource='SPEC-'+p.id;p.fitSource='FIT-'+p.id;
    sources.push({id:p.specSource,title:p.name+' specification',type:p.waterproof===null?'Incomplete manufacturer specification':'Manufacturer specification + mock test record',owner:'Fictional Ridgeline product team',version:'2026.2',date:'2026-11-25T10:00:00.000Z',status:'Mock approved product record',content:'Waterproof rating: '+(p.waterproof===null?'not provided':p.waterproof+' mm')+'. Fully sealed seams: '+(p.sealed?'yes':'no')+'. Hood: '+(p.hood?'yes':'no')+'. Weight: '+p.weight+' g. All values are invented for this prototype.',supports:['rain','weight'],kind:'Product evidence'});
    sources.push({id:p.fitSource,title:p.name+' garment size chart',type:'Garment measurements',owner:'Fictional Ridgeline product team',version:'2026.2',date:'2026-11-26T10:00:00.000Z',status:'Mock approved size chart',content:'Finished garment chest circumference (cm): S '+(p.fit.S??'missing')+', M '+(p.fit.M??'missing')+', L '+(p.fit.L??'missing')+'. Cut: '+p.cut+'. This is not a prediction of a real person’s fit.',supports:['fit'],kind:'Fit evidence'});
    p.offers=[{id:'DTC-'+p.id,merchant:'Ridgeline.com',channel:'direct',price:p.price,shipping:p.price>=100?0:4,stock:p.stock,arrival:p.arrival,observedAt:'2026-12-02T08:50:00.000Z',coverage:['G1','G2','G3'],source:'OFFER-'+p.id}];
    sources.push({id:'OFFER-'+p.id,title:p.name+' direct offer snapshot',type:'Commerce-system fixture',owner:'Fictional Ridgeline ecommerce team',version:'snapshot-001',date:'2026-12-02T08:50:00.000Z',status:'Mock snapshot; 30-minute maximum age',content:'VAT-inclusive item price £'+p.price+'. Delivery £'+(p.price>=100?0:4)+'. Stock by size: '+JSON.stringify(p.stock)+'. Mock delivery 4 Dec 2026 in postcode areas G1, G2 and G3. No stock is reserved.',supports:['budget','stock','delivery'],kind:'Offer evidence'});
  }
  const ridge=products.find(p=>p.id==='RL-RIDGE');
  ridge.offers.push({id:'CHAIN-RIDGE',merchant:'Northstar Sports (mock chain)',channel:'retailer',price:132,shipping:4,stock:{S:2,M:3,L:1},arrival:'2026-12-04',observedAt:'2026-12-02T08:55:00.000Z',coverage:['G1','G2','G3'],source:'OFFER-CHAIN-RIDGE'});
  sources.push({id:'OFFER-CHAIN-RIDGE',title:'Northstar Sports RidgeFlex snapshot',type:'Authorised retailer feed fixture',owner:'Fictional Northstar Sports',version:'partner-snapshot-001',date:'2026-12-02T08:55:00.000Z',status:'Requires mock retailer access switch',content:'RidgeFlex price £132 including VAT, plus £4 delivery. Stock S 2 / M 3 / L 1. Arrival 4 Dec 2026 in G1, G2 and G3. This is a simulated partner integration, not an existing commercial relationship.',supports:['budget','stock','delivery'],kind:'Offer evidence'});
  sources.push({id:'REVIEW-MIST',title:'Mist Shell review excerpt',type:'Customer-reported experience',owner:'Fictional reviewer',version:'review-fixture-01',date:'2026-11-20T10:00:00.000Z',status:'Context only; not performance certification',content:'Mock review: “Comfortable on a wet walk.” This does not verify waterproof performance for sustained exposure.',supports:['context'],kind:'Consumer context'});
  sources.push({id:'CONFLICT-STORM',title:'Conflicting Stormline revision',type:'Unresolved product-version conflict',owner:'Fictional product operations',version:'unresolved-revision',date:'2026-12-01T10:00:00.000Z',status:'Unresolved; do not confirm the rain requirement',content:'A second mock record marks seam sealing as unconfirmed. When the conflict switch is on, the service abstains until the product team resolves the revision.',supports:['rain'],kind:'Product evidence'});
  const rules=[
    {id:'RAIN-SUSTAINED-01',name:'Sustained rain',text:'For this demo: rating ≥15,000 mm, fully sealed seams and a hood. All three must be verified. These are illustrative category rules, not universal outdoor safety guidance.',version:'demo-1.0'},
    {id:'RAIN-LIGHT-01',name:'Light rain',text:'For this demo: rating ≥5,000 mm and a hood. Missing evidence remains Unknown.',version:'demo-1.0'},
    {id:'FIT-01',name:'Layering clearance',text:'Required garment chest = body chest + 8 cm ease + 4 cm when layering over a fleece. Requires a selected size and a verified garment measurement. Illustrative fit rule only.',version:'demo-1.0'},
    {id:'OFFER-01',name:'Current purchase path',text:'A supported postcode, requested size, total price within budget, variant in stock, arrival by deadline, and an offer snapshot no older than 30 minutes. Availability is not a reservation or guarantee.',version:'demo-1.0'}
  ];
  const defaults={budget:150,size:'M',chest:100,postcode:'G1 1AA',deadline:'2026-12-04',weather:'sustained',layering:true,lightweight:true,retailers:false,freshness:'fresh',conflict:false};
  const scenarios={
    hike:{name:'Scottish hike',request:{...defaults}},
    missing:{name:'Missing measurements',request:{...defaults,chest:null}},
    budget:{name:'Under £60',request:{...defaults,budget:60}},
    conflict:{name:'Conflicting data',request:{...defaults,conflict:true}},
    stale:{name:'Stale availability',request:{...defaults,freshness:'stale'}},
    retailer:{name:'Retailer access',request:{...defaults,retailers:true}}
  };
  const data={now,products,sources,rules,defaults,scenarios,offerTtlMinutes:30};
  root.RidgeData=data;if(typeof module!=='undefined'&&module.exports)module.exports=data;
})(typeof window!=='undefined'?window:globalThis);
