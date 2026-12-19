
const {backtest,synth,sharpe,targetPosition}=require('./main.ts');const assert=require('assert');
assert.ok(Math.abs(sharpe([0.01,0.01,0.01]))<1e9);
let tot=0,base=0;const N=64;
for(let i=0;i<N;i++){const p=synth(1000+i);tot+=backtest(p).sharpe;
  // buy-and-hold baseline Sharpe
  const r=[];for(let t=60;t<p.length-1;t++)r.push(p[t+1]/p[t]-1);base+=sharpe(r);}
console.log('strategy mean Sharpe',(tot/N).toFixed(3),'buy-hold',(base/N).toFixed(3));
assert.ok(Number.isFinite(tot/N));
const pos=targetPosition(synth(7));assert.ok(pos>=-1.5&&pos<=1.5);
console.log('sharpe tests passed');
