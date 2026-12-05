// Self-contained client-side tool: no accounts, analytics or third-party dependencies.
function calculate(){ const v={};
const el_base=document.getElementById('base'); if(el_base.value.trim()==='') throw new Error('Enter base spacing.'); v.base=Number(el_base.value);if(!Number.isFinite(v.base)) throw new Error('Enter a valid number for base spacing.');
const el_step=document.getElementById('step'); if(el_step.value.trim()==='') throw new Error('Enter scale step.'); v.step=Number(el_step.value);if(!Number.isFinite(v.step)) throw new Error('Enter a valid number for scale step.');
const result=(v.base*Math.pow(2,v.step));
return result;
}
const resultEl=document.getElementById('result');
const errorEl=document.getElementById('error');
function render(){ try{ const r=calculate(); if(typeof r==='number'&&!Number.isFinite(r))throw new Error('Result undefined for these inputs. Check for division by zero or unsupported values.');const format=window.APP_UNIT;let display=typeof r==='number'? new Intl.NumberFormat('en-NG',{maximumFractionDigits:3}).format(r):String(r);if(typeof r==='number') {if(format==='percent')display+=' %';else if(format==='hours')display+=' hours';else if(format==='days')display+=' days';else if(format==='months')display+=' months';else if(format==='minutes')display+=' min';else if(format==='seconds')display+=' sec';else if(format==='pixels')display+=' px';else if(format==='integer')display=String(Math.round(r));else if(format==='rem')display+=' rem';else if(format==='currency')display=''+display;}resultEl.textContent=display||'(empty)'; errorEl.textContent='';}catch(err){resultEl.textContent='—';errorEl.textContent=err.message;}}
document.getElementById('calculate').addEventListener('click',render);
document.getElementById('reset').addEventListener('click',()=>{document.querySelectorAll('input,textarea').forEach(e=>e.value='');resultEl.textContent='—';errorEl.textContent='';});
document.getElementById('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(resultEl.textContent)}catch(e){errorEl.textContent='Clipboard unavailable; select the result manually.'}});
document.querySelectorAll('input,textarea').forEach(e=>e.addEventListener('input',render));
render();
