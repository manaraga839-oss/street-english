/* FSRS-6 memory equations, default parameters; local learning steps and no fuzz/optimizer.
Source: https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm */
const DAY=86400000, W=[.212,1.2931,2.3065,8.2956,6.4133,.8334,3.0194,.001,1.8722,.1666,.796,1.4835,.0614,.2629,1.6483,.6014,1.8729,.5425,.0912,.0658,.1542];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function schedule(old,g,now=Date.now()){
 let s,d,t=old?.last!=null?Math.max(0,(now-old.last)/DAY):0;
 const initD=x=>W[4]-Math.exp(W[5]*(x-1))+1;
 if(!old?.reps){s=W[g-1];d=clamp(initD(g),1,10)}else{
  const S=old.s,D=old.d,R=Math.pow(1+(Math.pow(.9,-1/W[20])-1)*t/S,-W[20]);
  const delta=-W[6]*(g-3);d=clamp(W[7]*initD(4)+(1-W[7])*(D+delta*(10-D)/9),1,10);
  if(t<1){let inc=Math.exp(W[17]*(g-3+W[18]))*Math.pow(S,-W[19]);s=S*(g>=2?Math.max(1,inc):inc)}
  else if(g===1){s=Math.min(S,W[11]*Math.pow(D,-W[12])*(Math.pow(S+1,W[13])-1)*Math.exp(W[14]*(1-R)))}
  else{s=S*(1+Math.exp(W[8])*(11-D)*Math.pow(S,-W[9])*Math.expm1(W[10]*(1-R))*(g===2?W[15]:1)*(g===4?W[16]:1))}
 }
 s=clamp(s,.01,36500);let ms=g===1?10*60000:g===2&&(!old?.reps||old.learning)?30*60000:Math.max(1,Math.round(s))*DAY;
 return {s,d,reps:(old?.reps||0)+1,lapses:(old?.lapses||0)+(g===1&&old?.reps&&!old.learning?1:0),last:now,due:now+ms,learning:ms<DAY,grade:g};
}
function intervalText(ms){return ms<DAY?`${Math.round(ms/60000)} мин`:`${Math.round(ms/DAY)} дн.`}
if(typeof module!=='undefined')module.exports={schedule,DAY};
