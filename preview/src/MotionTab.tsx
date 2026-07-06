import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const CATS = [
  { id:"params", label:"⚙ 参数调节", desc:"全局速度/Spring/阻尼" },
  { id:"micro", label:"微交互", desc:"hover/press/focus通用反馈" },
  { id:"page", label:"页面过渡", desc:"路由切换动画" },
  { id:"data", label:"数据展示", desc:"KPI count-up/图表绘制/列表stagger" },
  { id:"form", label:"表单反馈", desc:"focus glow/shake错误/success弹入" },
  { id:"modal", label:"模态层", desc:"Dialog spring/Sheet slide/Overlay fade" },
  { id:"list", label:"列表看板", desc:"drag lift/reorder spring/card reveal" },
  { id:"nav", label:"导航动效", desc:"sidebar collapse/tab indicator/dropdown" },
  { id:"notify", label:"通知消息", desc:"toast slide-in/dismiss/countdown" },
  { id:"loading", label:"加载状态", desc:"skeleton shimmer/spinner/list reveal" },
  { id:"empty", label:"空状态", desc:"illustration float/CTA button pulse" },
  { id:"ai", label:"AI 特有", desc:"streaming/tool call/thinking/widget/evidence/HITL" },
];

const AI_PATTERNS = [
  { id:"streaming", label:"流式输出", desc:"逐字打字 + 闪烁光标 ▍" },
  { id:"tool-call", label:"Tool Call 卡片", desc:"pending→running→success 状态机" },
  { id:"tool-error", label:"Tool Error", desc:"红色错误卡片 + 重试按钮" },
  { id:"thinking", label:"思维链展开", desc:"灰色斜体折叠面板 slide-down" },
  { id:"widget-enter", label:"Widget 弹入", desc:"spring stagger + 蓝光glow 2s" },
  { id:"evidence", label:"证据链新增", desc:"新step slide-up + status pulse" },
  { id:"hitl-approve", label:"HITL 批准", desc:"绿色✓ scale-up + 卡片滑出" },
  { id:"hitl-reject", label:"HITL 拒绝", desc:"红色✕ shake + 卡片保留" },
  { id:"agent-thinking", label:"Agent 思考中", desc:"品牌色圆点 ping 扩散波纹" },
  { id:"artifact-version", label:"产物版本切换", desc:"v1→v2 fade + slide" },
];

export default function MotionTab({ colorHex, motionSpeed, motionStiffness, motionDamping, motionStagger, setMotionSpeed, setMotionStiffness, setMotionDamping, setMotionStagger }: any) {
  const [activeMotion, setActiveMotion] = useState("ai");
  const [demoKey, setDemoKey] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set(["micro","page","data","form","modal","list","nav","notify","loading","empty","ai"]));
  const [aiSelected, setAiSelected] = useState<Set<string>>(new Set(AI_PATTERNS.map(a=>a.id)));
  const toggle = (id:string)=>setSelected(s=>{const n=new Set(s);if(n.has(id))n.delete(id);else n.add(id);return n;});
  const toggleAi = (id:string)=>setAiSelected(s=>{const n=new Set(s);if(n.has(id))n.delete(id);else n.add(id);return n;});
  const active = CATS.find(c=>c.id===activeMotion)!;

  return (<div className="flex gap-0 min-h-[500px]">
    <div className="w-[200px] shrink-0 border-r border-border pr-2 overflow-y-auto space-y-1">
      <div className="flex items-center justify-between px-1 mb-1"><span className="text-[11px] font-semibold text-text-tertiary uppercase tracking-wider">动画</span><span className="text-[10px] text-text-tertiary">{selected.size}/{CATS.length}</span></div>
      <p className="text-[9px] text-text-tertiary px-1 mb-1 leading-relaxed">勾选项目需要的动画类型。点击名称预览。</p>
      {CATS.map(c=>(<div key={c.id} className={cn("flex items-center gap-1.5 px-1 py-1 rounded-button cursor-pointer transition-colors",activeMotion===c.id?"bg-brand-500/10":"hover:bg-bg-hover/50")}>
        <input type="checkbox" checked={selected.has(c.id)} onChange={()=>toggle(c.id)} className="w-3 h-3 rounded accent-brand-500 shrink-0"/>
        <button onClick={()=>setActiveMotion(c.id)} className="flex-1 text-left text-[12px] truncate transition-colors">{c.label}</button>
      </div>))}
    </div>

    <div className="flex-1 pl-6 space-y-4 overflow-auto">
      <div className="flex items-center justify-between">
        <div><h2 className="text-[16px] font-semibold text-text-primary">{active.label}</h2><p className="text-[12px] text-text-tertiary mt-0.5">{active.desc} {selected.has(active.id)?"✅ 已选":"⚪ 未选"}</p></div>
        <button onClick={()=>setDemoKey(k=>k+1)} className="px-4 py-2 rounded-button text-white text-[13px] font-medium" style={{background:colorHex}}>▶ 演示</button>
      </div>

      {/* ===== AI 全量演示 ===== */}
      {activeMotion==="ai"&&<div className="space-y-3" key={demoKey}>
        <div className="text-[11px] text-text-tertiary mb-2">勾选项目需要的 AI 动画模式。全部基于 Framer Motion。</div>
        <div className="grid grid-cols-2 gap-2 mb-3">
          {AI_PATTERNS.map(a=>(<label key={a.id} className={cn("flex items-start gap-2 p-2 rounded-card border cursor-pointer transition-colors",aiSelected.has(a.id)?"border-brand-500/30 bg-brand-500/[0.02]":"border-border hover:bg-bg-hover/30")}>
            <input type="checkbox" checked={aiSelected.has(a.id)} onChange={()=>toggleAi(a.id)} className="w-3 h-3 mt-0.5 rounded accent-brand-500 shrink-0"/>
            <div><div className="text-[11px] font-medium text-text-primary">{a.label}</div><div className="text-[9px] text-text-tertiary">{a.desc}</div></div>
          </label>))}
        </div>
        <div className="font-medium text-text-tertiary text-[11px]">实时演示：</div>

        {/* 1. Streaming */}
        {aiSelected.has("streaming")&&<div className="flex items-center gap-2 text-[13px] text-text-secondary"><span className="text-[10px] text-text-tertiary">Streaming</span><motion.span initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}}>Analyzing supply chain data</motion.span><motion.span initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.4}}> for Q3 metrics</motion.span><motion.span initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.6}}>...</motion.span><span className="inline-block w-[2px] h-[1em] bg-brand-500 animate-pulse align-middle"/></div>}

        {/* 2. Tool Call */}
        {aiSelected.has("tool-call")&&<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{type:"spring",stiffness:200,damping:22,delay:0.3}} className="rounded-card border border-brand-500/15 p-3" style={{background:`linear-gradient(135deg,${colorHex}08,transparent)`}}>
          <div className="flex items-center gap-2 text-[11px]"><span className="w-2 h-2 rounded-full animate-pulse" style={{background:colorHex}}/>query_supply_chain<span className="text-[10px] text-text-tertiary ml-auto">1.2s</span></div>
          <div className="text-[10px] text-text-tertiary font-mono mt-1">✓ Input: {"{supplier_id: \"SUP-2031\"}"}</div>
          <div className="text-[10px] text-text-tertiary font-mono">✓ Output: {"{risk: \"high\", alt: \"SUP-2088\"}"}</div>
          <div className="flex items-center gap-1.5 mt-1.5"><Check size={11} className="text-success"/><span className="text-[10px] text-success font-medium">Completed</span></div>
        </motion.div>}

        {/* 3. Tool Error */}
        {aiSelected.has("tool-error")&&<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{delay:0.4}} className="rounded-card border border-danger/20 bg-danger/[0.02] p-3"><div className="flex items-center gap-2 text-[11px]"><span className="w-2 h-2 rounded-full bg-danger"/>query_inventory<span className="text-[10px] text-text-tertiary ml-auto">0.8s</span></div><div className="text-[10px] text-danger mt-1">✗ Connection timeout</div><button className="mt-1.5 px-2 py-0.5 rounded-button border border-danger/30 text-danger text-[10px]">Retry</button></motion.div>}

        {/* 4. Thinking */}
        {aiSelected.has("thinking")&&<motion.div initial={{maxHeight:18}} animate={{maxHeight:120}} transition={{delay:0.5,duration:0.35}} className="rounded-card border border-border bg-bg-card overflow-hidden">
          <div className="px-3 py-1.5 flex items-center gap-1.5 text-[11px] text-text-tertiary cursor-pointer"><span>▶</span> Thought for 2.1s</div>
          <div className="px-3 pb-2 ml-4 border-l-2 border-border text-[10px] text-text-tertiary italic leading-relaxed">Step 1: Query supply chain data for SUP-2031 status. Step 2: Cross-reference with current inventory levels. Step 3: Identify alternative suppliers with matching specs. Step 4: Calculate cost and time impact of switching.</div>
        </motion.div>}

        {/* 5. Widget Enter */}
        {aiSelected.has("widget-enter")&&<div className="grid grid-cols-2 gap-2">{["影响分析","库存趋势"].map((w,i)=>(<motion.div key={w} initial={{opacity:0,y:16,scale:0.94}} animate={{opacity:1,y:0,scale:1}} transition={{type:"spring",stiffness:200,damping:22,delay:i*0.08}} className="rounded-card border border-border bg-bg-card p-3 relative">
          <motion.div initial={{opacity:0.6}} animate={{opacity:0}} transition={{duration:2,delay:i*0.08}} className="absolute -inset-1 rounded-xl bg-gradient-to-r from-brand-400/20 to-brand-400/20 blur-sm pointer-events-none"/>
          <div className="text-[11px] font-medium text-text-primary flex items-center gap-1"><motion.span initial={{opacity:0,scale:0}} animate={{opacity:1,scale:1}} transition={{delay:i*0.08+0.2,type:"spring"}}>✦</motion.span>{w}</div>
          <div className="text-[10px] text-text-tertiary mt-1">Agent 生成</div>
        </motion.div>))}</div>}

        {/* 6. Evidence Chain */}
        {aiSelected.has("evidence")&&<div className="space-y-1">{[{t:"14:32 LLM call",s:"success"},{t:"14:31 Tool query",s:"success"},{t:"14:30 LLM plan",s:"running"}].map((e,i)=>(<motion.div key={i} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*0.08}} className="flex items-center gap-2 px-2 py-1.5 rounded-button bg-bg-elevated border border-border/50 text-[10px]"><span className={cn("w-1.5 h-1.5 rounded-full",e.s==="success"?"bg-success":e.s==="running"?"bg-brand-500 animate-pulse":"bg-text-tertiary")}/><span className="font-mono text-text-tertiary">{e.t}</span></motion.div>))}</div>}

        {/* 7. HITL Approve */}
        {aiSelected.has("hitl-approve")&&<motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{delay:0.3}} className="rounded-card border-2 border-warning/30 bg-warning/[0.02] p-3">
          <div className="text-[11px] font-semibold text-text-primary mb-2">⚠ 切换至 SUP-2088？</div>
          <div className="flex gap-2"><button className="px-3 py-1 rounded-button bg-success/15 text-success border border-success/30 text-[11px] font-medium">✓ 批准</button><button className="px-3 py-1 rounded-button bg-danger/15 text-danger border border-danger/30 text-[11px] font-medium">✕ 拒绝</button></div>
        </motion.div>}

        {/* 8. HITL Reject */}
        {aiSelected.has("hitl-reject")&&<motion.div animate={{x:[0,-3,3,-3,3,0]}} transition={{delay:0.6,duration:0.3}} className="rounded-card border-2 border-danger/30 bg-danger/[0.02] p-3"><div className="text-[11px] text-danger font-medium">✕ 已拒绝 · 可重新评估</div></motion.div>}

        {/* 9. Agent Thinking */}
        {aiSelected.has("agent-thinking")&&<div className="flex items-center gap-3 p-3 rounded-card border border-border bg-bg-card">
          <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{background:colorHex}}/><span className="relative inline-flex rounded-full h-3 w-3" style={{background:colorHex}}/></span>
          <span className="text-[12px] text-text-secondary">Agent 正在分析并生成界面</span>
        </div>}

        {/* 10. Artifact Version */}
        {aiSelected.has("artifact-version")&&<div className="flex items-center gap-1 text-[11px]">{["v1","v2","v3"].map((v,i)=>(<motion.button key={v} initial={{opacity:0.5}} animate={{opacity:i===2?1:0.5}} className={cn("px-2 py-0.5 rounded-button border",i===2?"border-brand-500 bg-brand-500/10 text-brand-600 font-medium":"border-border text-text-tertiary")}>{v}</motion.button>))}</div>}
      </div>}

      {/* ===== Other category demos ===== */}
      {activeMotion==="params"&&<div className="space-y-3"><div className="grid grid-cols-2 gap-4">
        <div><label className="text-[11px] text-text-tertiary mb-1 block">速度: {motionSpeed}ms</label><input type="range" min={80} max={500} step={10} value={motionSpeed} onChange={e=>setMotionSpeed(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-elevated"/></div>
        <div><label className="text-[11px] text-text-tertiary mb-1 block">Spring: {motionStiffness}</label><input type="range" min={80} max={500} step={10} value={motionStiffness} onChange={e=>setMotionStiffness(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-elevated"/></div>
        <div><label className="text-[11px] text-text-tertiary mb-1 block">Damping: {motionDamping}</label><input type="range" min={8} max={40} value={motionDamping} onChange={e=>setMotionDamping(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-elevated"/></div>
        <div><label className="text-[11px] text-text-tertiary mb-1 block">Stagger: {motionStagger}ms</label><input type="range" min={20} max={120} step={10} value={motionStagger} onChange={e=>setMotionStagger(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-elevated"/></div>
      </div><div className="grid grid-cols-4 gap-3" key={demoKey}>{["任务看板","甘特图","日历","协作"].map((item,i)=>(<motion.div key={item} initial={{opacity:0,y:16,scale:0.94}} animate={{opacity:1,y:0,scale:1}} transition={{type:"spring",stiffness:motionStiffness,damping:motionDamping,delay:i*(motionStagger/1000)}} className="rounded-lg border border-border bg-bg-card p-3 text-center text-[12px] font-medium">{item}</motion.div>))}</div><div className="space-y-1.5" key={`s${demoKey}`}>{Array.from({length:5}).map((_,i)=>(<motion.div key={i} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:i*(motionStagger/1000),duration:motionSpeed/1000}} className="flex items-center gap-2 px-3 py-1.5 rounded border border-border/50 bg-bg-elevated text-[12px] text-text-secondary">Item {i+1}</motion.div>))}</div></div>}

      {activeMotion==="micro"&&<div className="flex gap-4 flex-wrap" key={demoKey}><motion.button whileHover={{scale:1.05}} whileTap={{scale:0.95}} className="px-4 py-2 rounded-button border border-border bg-bg-card text-[13px]">Hover + Press</motion.button><motion.button className="px-4 py-2 rounded-button border border-border bg-bg-card text-[13px] focus:outline-none">Focus Ring</motion.button><motion.div animate={{scale:[1,1.05,1]}} transition={{repeat:Infinity,duration:2}} className="w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-bold text-white" style={{background:colorHex}}>P</motion.div></div>}

      {activeMotion==="page"&&<div className="space-y-3" key={demoKey}><motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.3}} className="rounded-card border border-border bg-bg-card p-4"><div className="text-[12px] font-medium text-text-primary">Fade In Page</div><div className="text-[11px] text-text-tertiary">200ms</div></motion.div><motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.35}} className="rounded-card border border-border bg-bg-card p-4"><div className="text-[12px] font-medium text-text-primary">Slide Up Page</div><div className="text-[11px] text-text-tertiary">300ms</div></motion.div><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{type:"spring",stiffness:200,damping:22}} className="rounded-card border border-border bg-bg-card p-4"><div className="text-[12px] font-medium text-text-primary">Spring Page</div><div className="text-[11px] text-text-tertiary">spring(200,22)</div></motion.div></div>}

      {activeMotion==="data"&&<div className="space-y-4" key={demoKey}><div className="grid grid-cols-4 gap-2">{[{v:"87%",l:"KPI 1"},{v:"24",l:"KPI 2"},{v:"$42K",l:"KPI 3"},{v:"92%",l:"KPI 4"}].map((k,i)=>(<motion.div key={i} initial={{scale:0}} animate={{scale:1}} transition={{type:"spring",stiffness:400,damping:10,delay:i*0.08}} className="rounded-card border border-border bg-bg-card p-3 text-center"><div className="text-[20px] font-semibold font-mono text-text-primary">{k.v}</div><div className="text-[10px] text-text-tertiary">{k.l}</div></motion.div>))}</div><div className="grid grid-cols-4 gap-3" key={demoKey+"d"}>{["看板","甘特","日历","协作"].map((item,i)=>(<motion.div key={item} initial={{opacity:0,y:16,scale:0.94}} animate={{opacity:1,y:0,scale:1}} transition={{type:"spring",stiffness:200,damping:22,delay:i*0.07}} className="rounded-lg border border-border bg-bg-card p-3 text-center text-[12px] font-medium">{item}</motion.div>))}</div></div>}

      {activeMotion==="form"&&<div className="space-y-3" key={demoKey}><input className="w-full border border-border bg-bg-card rounded-input px-3 py-2.5 text-[13px] outline-none" placeholder="Focus me → glow ring" readOnly/><div className="w-full border border-danger bg-bg-card rounded-input px-3 py-2.5 text-[13px] text-danger">✗ Validation failed</div><div className="flex items-center gap-2 text-success text-[13px]"><Check size={14}/>✓ Success pop animation</div></div>}

      {activeMotion==="modal"&&<div className="space-y-3" key={demoKey}><motion.div initial={{opacity:0,scale:0.95}} animate={{opacity:1,scale:1}} transition={{type:"spring",stiffness:300,damping:24}} className="rounded-card border border-border bg-bg-card shadow-lg p-4 max-w-[300px]"><div className="text-[13px] font-semibold text-text-primary">Dialog spring</div><div className="text-[11px] text-text-tertiary mt-1">spring(300,24) · scale .95→1</div><div className="flex gap-2 mt-3"><button className="px-3 py-1 rounded-button text-white text-[11px]" style={{background:colorHex}}>OK</button><button className="px-3 py-1 rounded-button border border-border text-[11px]">Cancel</button></div></motion.div></div>}

      {activeMotion==="list"&&<div className="space-y-3" key={demoKey}><div className="space-y-2">{Array.from({length:4}).map((_,i)=>(<motion.div key={i} initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:i*0.05,type:"spring",stiffness:300,damping:26}} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-bg-elevated border border-border/50"><div className="w-2 h-2 rounded-full" style={{background:colorHex}}/><span className="text-[12px] text-text-secondary">Drag item {i+1}</span></motion.div>))}</div></div>}

      {activeMotion==="nav"&&<div className="space-y-3" key={demoKey}><div className="flex gap-2">{["Home","Files","Settings"].map((t,i)=>(<button key={t} className={cn("pb-1 border-b-2 font-medium text-[12px]",i===0?"border-brand-500 text-brand-600":"border-transparent text-text-tertiary")} style={i===0?{borderColor:colorHex,color:colorHex}:{}}>{t}</button>))}</div><div className="rounded-card border border-border bg-bg-card p-2 space-y-1"><div className="text-[11px] text-text-secondary px-2 py-1 hover:bg-bg-hover rounded">Item 1</div><div className="text-[11px] text-text-secondary px-2 py-1 hover:bg-bg-hover rounded">Item 2</div></div></div>}

      {activeMotion==="notify"&&<div className="space-y-2" key={demoKey}>{[["Success","#10B981"],["Error","#DC2626"],["Info",colorHex]].map(([m,c],i)=>(<motion.div key={m} initial={{x:100,opacity:0}} animate={{x:0,opacity:1}} transition={{delay:i*0.15,type:"spring",stiffness:260,damping:24}} className="rounded-card border bg-bg-card shadow-sm p-2.5 flex items-center gap-2.5 text-[12px]" style={{borderLeft:`3px solid ${c}`}}><span className="w-1.5 h-1.5 rounded-full" style={{background:c as string}}/>{m} message</motion.div>))}</div>}

      {activeMotion==="loading"&&<div className="space-y-3" key={demoKey}><div className="space-y-1.5">{[100,70,85].map((w,i)=>(<div key={i} className="h-2 rounded animate-shimmer" style={{width:`${w}%`,background:`linear-gradient(90deg,var(--bg-elevated),var(--bg-hover),var(--bg-elevated))`,backgroundSize:"200% 100%"}}/>))}</div><motion.div animate={{rotate:360}} transition={{repeat:Infinity,duration:1,ease:"linear"}} className="w-8 h-8 rounded-full border-2 border-brand-500/30 border-t-brand-500 mx-auto"/></div>}

      {activeMotion==="empty"&&<div className="text-center space-y-3" key={demoKey}><motion.div animate={{y:[0,-6,0]}} transition={{repeat:Infinity,duration:3}} className="w-16 h-16 rounded-2xl bg-bg-elevated border border-border mx-auto flex items-center justify-center text-2xl">📭</motion.div><div className="text-[14px] font-medium text-text-primary">No data yet</div><motion.button animate={{scale:[1,1.04,1]}} transition={{repeat:Infinity,duration:2}} className="px-4 py-2 rounded-button text-white text-[12px] font-medium" style={{background:colorHex}}>Create First Item</motion.button></div>}
    </div>
  </div>);
}
