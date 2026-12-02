'use strict';
// A lightweight DOM stub checks startup and event wiring, not browser layout.
const assert=require('node:assert/strict');
const {createFixture}=require('./dom-fixture.js');
const fixture=createFixture();
const {element}=fixture;
assert.match(element('result-grid').innerHTML,/Stormline 3L/);
assert.match(element('result-summary').innerHTML,/Eligible/);
function click(button){fixture.click(button.dataset);}
function button(dataset){return {dataset};}
click(button({scenario:'budget'}));assert.match(element('results-heading').innerHTML,/No qualifying match/);
click(button({scenario:'missing'}));assert.match(element('decision-note').innerHTML,/chest measurement/);
click(button({scenario:'hike'}));
click(button({product:'RL-STORM'}));assert.equal(element('detail-dialog').open,true);assert.match(element('dialog-content').innerHTML,/RAIN-SUSTAINED-01/);
click(button({detailTab:'offers'}));assert.match(element('dialog-content').innerHTML,/Ridgeline.com/);
click(button({view:'brand'}));assert.match(element('view-brand').innerHTML,/Fix these to win more shortlists/);
click(button({view:'contract'}));assert.match(element('view-contract').innerHTML,/evaluate_products/);assert.match(element('view-contract').innerHTML,/Protocol simulation only/);
click(button({view:'evidence'}));assert.match(element('evidence-rows').innerHTML,/SPEC-RL-STORM/);
click(button({view:'measurement'}));assert.match(element('view-measurement').innerHTML,/No production lift/);
click(button({action:'run-suite'}));assert.doesNotMatch(element('view-measurement').innerHTML,/>Fail</);assert.match(element('view-measurement').innerHTML,/>Pass</);
console.log('PASS application startup, scenarios, product details, all five views, and 10 in-app scenario checks (DOM stub; not browser QA).');
