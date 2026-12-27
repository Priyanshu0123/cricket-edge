export type Side="BACK"|"LAY";
export type Market="Match Odds"|"Bookmaker"|"Session / Over-Under"|"Fancy markets"|"Other cricket markets";
export function evPerUnit(side:Side, probability:number, odds:number, commissionPct=0){
  if(probability<0||probability>1||odds<=1) throw new Error("Probability must be 0–1 and decimal odds must exceed 1.");
  const gross=side==="BACK" ? probability*odds-1 : 1-probability*odds;
  // Approximate commission on positive winning profit; exact exchange rules are platform-specific.
  const winProfit=side==="BACK" ? odds-1 : 1;
  const commissionDrag=probability*winProfit*(commissionPct/100);
  return gross-commissionDrag;
}
export function riskMultiplier(upClicks:number,downClicks:number){
  if(upClicks<0||downClicks<0) throw new Error("Click counts cannot be negative.");
  return Math.pow(1.2,upClicks)*Math.pow(.8,downClicks);
}
export function backStakeForRisk(risk:number){return Math.max(0,risk);}
export function layStakeForLiability(liability:number,layOdds:number){
  if(layOdds<=1) throw new Error("Lay odds must exceed 1.");
  return Math.max(0,liability/(layOdds-1));
}
export function layLiability(stake:number,layOdds:number){
  if(layOdds<=1) throw new Error("Lay odds must exceed 1.");
  return Math.max(0,stake*(layOdds-1));
}
export function availableBankroll(netEquity:number,portfolioWorstCaseExposure:number){
  return Math.max(0,netEquity-Math.max(0,portfolioWorstCaseExposure));
}
export function suggestedRisk(available:number,evPct:number,up:number,down:number,dayMult=1,executionMult=1,capPct=100){
  const base=available*evPct/100;
  const adjusted=base*riskMultiplier(up,down)*dayMult*executionMult;
  return Math.min(adjusted,available*capPct/100);
}
export function durationMinutes(entry:string,exit:string){
  const parse=(s:string)=>{const m=s.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);if(!m)return NaN;return Number(m[1])*60+Number(m[2]);};
  const a=parse(entry),b=parse(exit); if(!Number.isFinite(a)||!Number.isFinite(b))return null;
  return (b-a+1440)%1440;
}
