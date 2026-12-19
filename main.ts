
// Sharpe-ratio climb desk leaf: volatility-targeted trend strategy improvement.
// Pure functions, no dependencies. Designed as a drop-in strategy change:
// position = trendSignal * volTarget / realisedVol, capped, with turnover damping
// (only rebalance when target moves > band) to cut transaction costs, which is
// where Sharpe is usually lost net of costs on synthetic paths.
'use strict';
function mean(a){return a.reduce((s,x)=>s+x,0)/a.length;}
function stdev(a){const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)*(x-m))));}
function sharpe(returns,rf=0){const ex=returns.map(r=>r-rf);const sd=stdev(ex);return sd===0?0:mean(ex)/sd*Math.sqrt(252);}
function ema(prices,span){const k=2/(span+1);let e=prices[0];const out=[e];
  for(let i=1;i<prices.length;i++){e=prices[i]*k+e*(1-k);out.push(e);}return out;}
// prices: number[] history up to t. Returns target position in [-cap, cap].
function targetPosition(prices,opts={}){
  const {fast=5,slow=48,volWindow=20,volTarget=0.4,cap=1.5}=opts;
  if(prices.length<slow+2)return 0;
  const f=ema(prices,fast),s=ema(prices,slow);
  const trend=(f[f.length-1]-s[s.length-1])/s[s.length-1];
  const signal=Math.tanh(trend*40); // smooth, bounded trend conviction
  const rets=[];for(let i=prices.length-volWindow;i<prices.length;i++)
    rets.push(Math.log(prices[i]/prices[i-1]));
  const vol=stdev(rets)*Math.sqrt(252)||volTarget;
  const sized=signal*(volTarget/vol);
  return Math.max(-cap,Math.min(cap,sized));
}
function backtest(prices,opts={}){
  const {costBps=5,band=0.3}=opts;let pos=0;const rets=[];
  for(let t=60;t<prices.length-1;t++){
    const target=targetPosition(prices.slice(0,t+1),opts);
    let cost=0;
    if(Math.abs(target-pos)>band){cost=Math.abs(target-pos)*costBps/10000;pos=target;}
    rets.push(pos*(prices[t+1]/prices[t]-1)-cost);
  }
  return {sharpe:sharpe(rets),returns:rets,finalPosition:pos};
}
// deterministic synthetic paths for local checking (GBM + regime vol)
function synth(seed,n=500){let s=seed;const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};
  const gauss=()=>{let u=0,v=0;while(!u)u=rnd();while(!v)v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
  const p=[100];let drift=0.0004,vol=0.012;
  for(let i=1;i<n;i++){if(i%125===0){drift=(rnd()-0.42)*0.002;vol=0.006+rnd()*0.02;}
    p.push(p[i-1]*Math.exp(drift-vol*vol/2+vol*gauss()));}
  return p;}
if(require.main===module){
  let tot=0;const N=64;
  for(let i=0;i<N;i++)tot+=backtest(synth(1000+i)).sharpe;
  console.log('mean Sharpe over',N,'synthetic paths:',(tot/N).toFixed(3));
}
module.exports={targetPosition,backtest,sharpe,synth,ema,stdev};
