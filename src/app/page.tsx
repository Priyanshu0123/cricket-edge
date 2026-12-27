"use client";
import {useMemo,useState} from "react";
import {BarChart3,Calculator,CalendarDays,History,BrainCircuit,Wallet,Settings,FileText} from "lucide-react";
import {evPerUnit,layStakeForLiability,suggestedRisk,availableBankroll} from "@/lib/risk";
const nav=[["Calculator",Calculator],["Stats",BarChart3],["Past Trades",History],["Calendar",CalendarDays],["Insights",BrainCircuit],["Bankroll",Wallet],["Settings",Settings],["Reports",FileText]] as const;
export default function Home(){
 const [section,setSection]=useState("Calculator"),[bankroll,setBankroll]=useState(500000),[exposure,setExposure]=useState(0),[side,setSide]=useState<"BACK"|"LAY">("BACK"),[odds,setOdds]=useState(2),[prob,setProb]=useState(0.56),[evPct,setEvPct]=useState(1.4),[stake,setStake]=useState(5000),[commission,setCommission]=useState(2),[up,setUp]=useState(0),[down,setDown]=useState(0),[dayMult,setDayMult]=useState(1),[execMult,setExecMult]=useState(1),[market,setMarket]=useState("Match Odds");
 const available=availableBankroll(bankroll,exposure);
 const ev=useMemo(()=>evPerUnit(side,prob,odds,commission),[side,prob,odds,commission]);
 const risk=suggestedRisk(available,Math.max(0,ev*100),up,down,dayMult,execMult,10);
 const liability=side==="LAY"?stake*(odds-1):stake;
 return <main className="min-h-screen">
  <header className="border-b border-slate-800 px-6 py-5 flex items-center justify-between"><div><div className="text-2xl font-black tracking-wider">CRICKET <span className="text-blue-400">EDGE</span></div><div className="text-xs muted mt-1">TRADING INTELLIGENCE · MANUAL MODE</div></div><div className="text-right text-sm"><div className="muted">Available bankroll</div><strong>₹{available.toLocaleString("en-IN",{maximumFractionDigits:0})}</strong></div></header>
  <div className="max-w-7xl mx-auto p-5 grid md:grid-cols-[210px_1fr] gap-5">
   <aside className="panel h-fit">{nav.map(([label,Icon])=><button key={label} onClick={()=>setSection(label)} className={`w-full flex gap-3 items-center text-left p-3 rounded-lg mb-1 ${section===label?"bg-blue-600":"hover:bg-slate-800"}`}><Icon size={18}/>{label}</button>)}</aside>
   <section className="space-y-5">
    <div><h1 className="text-2xl font-bold">{section}</h1><p className="muted text-sm mt-1">Manual cricket market trading workspace</p></div>
    {section==="Calculator"? <div className="grid lg:grid-cols-2 gap-4">
      <div className="panel space-y-4"><h2 className="font-bold text-lg">Trade inputs</h2>
       <label className="block text-sm">Market<select className="field mt-1" value={market} onChange={e=>setMarket(e.target.value)}>{["Match Odds","Bookmaker","Session / Over-Under","Fancy markets","Other cricket markets"].map(x=><option key={x}>{x}</option>)}</select></label>
       <label className="block text-sm">Position<select className="field mt-1" value={side} onChange={e=>setSide(e.target.value as "BACK"|"LAY")}><option value="BACK">Back</option><option value="LAY">Lay</option></select></label>
       <div className="grid grid-cols-2 gap-3"><label className="text-sm">Decimal odds<input className="field mt-1" type="number" min="1.01" step=".01" value={odds} onChange={e=>setOdds(+e.target.value)}/></label><label className="text-sm">Your probability %<input className="field mt-1" type="number" min="0" max="100" step=".1" value={prob*100} onChange={e=>setProb(+e.target.value/100)}/></label></div>
       <div className="grid grid-cols-2 gap-3"><label className="text-sm">Commission %<input className="field mt-1" type="number" min="0" max="100" value={commission} onChange={e=>setCommission(+e.target.value)}/></label><label className="text-sm">Stake / lay stake ₹<input className="field mt-1" type="number" min="0" value={stake} onChange={e=>setStake(+e.target.value)}/></label></div>
       <div className="grid grid-cols-2 gap-3"><label className="text-sm">Day multiplier<input className="field mt-1" type="number" step=".05" value={dayMult} onChange={e=>setDayMult(+e.target.value)}/></label><label className="text-sm">Execution multiplier<input className="field mt-1" type="number" step=".05" value={execMult} onChange={e=>setExecMult(+e.target.value)}/></label></div>
       <div className="grid grid-cols-2 gap-3"><label className="text-sm">Risk Up clicks<input className="field mt-1" type="number" min="0" value={up} onChange={e=>setUp(+e.target.value)}/></label><label className="text-sm">Risk Down clicks<input className="field mt-1" type="number" min="0" value={down} onChange={e=>setDown(+e.target.value)}/></label></div>
       <p className="text-xs muted">EV-linked base risk is calculated directly from the probability, odds and commission inputs above. Negative EV produces zero suggested risk.</p>
      </div>
      <div className="space-y-4"><div className="panel space-y-3"><h2 className="font-bold text-lg">Risk & position sizing</h2>
       <Metric label="Available bankroll" value={`₹${available.toLocaleString("en-IN")}`}/>
       <Metric label="Base EV risk" value={`₹${(available*Math.max(0,ev)/1).toLocaleString("en-IN",{maximumFractionDigits:2})}`}/>
       <Metric label="Adjusted permitted risk (10% cap)" value={`₹${risk.toLocaleString("en-IN",{maximumFractionDigits:2})}`} highlight/>
       <Metric label={side==="LAY"?"Lay stake for permitted liability":"Back stake for permitted risk"} value={`₹${(side==="LAY"?layStakeForLiability(risk,odds):risk).toLocaleString("en-IN",{maximumFractionDigits:2})}`}/>
       <Metric label="Current position liability" value={`₹${liability.toLocaleString("en-IN",{maximumFractionDigits:2})}`}/>
      </div><div className="panel space-y-2"><h2 className="font-bold">Expected value</h2><Metric label="EV per ₹1 stake (after approximate commission)" value={`${(ev*100).toFixed(2)}%`} highlight/><p className="text-xs muted">EV is calculated from your probability estimate. This is a planning estimate, not a live market feed.</p></div>
      <div className="panel space-y-2"><h2 className="font-bold">Bankroll setup</h2><label className="text-sm block">Net equity ₹<input className="field mt-1" type="number" value={bankroll} onChange={e=>setBankroll(+e.target.value)}/></label><label className="text-sm block">Reserved open exposure ₹<input className="field mt-1" type="number" min="0" value={exposure} onChange={e=>setExposure(+e.target.value)}/></label><p className="text-xs muted">Temporary local inputs. Connect Supabase to persist your account and open positions.</p></div></div>
     </div>:<div className="panel"><h2 className="font-semibold text-lg">{section} workspace</h2><p className="muted mt-2">This module is scaffolded in the application navigation. Its data model and full journal, analytics and calendar workflows are planned for the next implementation stage.</p></div>}
    <p className="text-xs muted">Cricket Edge is an independent manual analysis and recordkeeping tool. No bet placement or bookmaker connection is enabled.</p>
   </section>
  </div>
 </main>
}
function Metric({label,value,highlight=false}:{label:string,value:string,highlight?:boolean}){return <div className="flex justify-between gap-4 border-b border-slate-800 pb-2"><span className="muted text-sm">{label}</span><strong className={highlight?"text-blue-300":""}>{value}</strong></div>}
