import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Sun, Moon, Check, Palette, Type, Circle, Puzzle, Layout, Zap, ArrowRight, ArrowLeft, Search, Upload, Plus, MoreHorizontal, BarChart, TrendingUp, TrendingDown, Minus, Loader2, AlertTriangle, Clock, Mail, Phone, Play, Hash, GripVertical, Share2, RotateCcw, ExternalLink, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import CompTab from "./CompTab";
import ButtonsTab from "./ButtonsTab";
import MotionTab from "./MotionTab";
import { BarChart as ReBar, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, LineChart, Line, PieChart, Pie, Cell } from "recharts";

type Tab = "colors" | "typography" | "buttons" | "components" | "motion" | "business";
const tabs: { id: Tab; label: string; icon: any }[] = [
  { id:"colors",label:"颜色",icon:Palette},{id:"typography",label:"字体",icon:Type},
  { id:"buttons",label:"按钮",icon:Circle},{id:"components",label:"组件",icon:Puzzle},
  { id:"motion",label:"动效",icon:Zap},
  { id:"business",label:"业务",icon:BarChart},
];

// ===== Color HSL Utils =====
function hexToHsl(hex:string){const r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;const m=Math.max(r,g,b),n=Math.min(r,g,b);let h=0,s=0;const l=(m+n)/2;if(m!==n){const d=m-n;s=l>0.5?d/(2-m-n):d/(m+n);if(m===r)h=((g-b)/d+(g<b?6:0))/6;else if(m===g)h=((b-r)/d+2)/6;else h=((r-g)/d+4)/6;}return{h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)}}
function hslToHex(h:number,s:number,l:number){const a=(s/100)*Math.min(l/100,1-l/100);const f=(n:number)=>{const k=(n+h/30)%12;const c=(l/100)-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(c*255).toString(16).padStart(2,"0")};return`#${f(0)}${f(8)}${f(4)}`}

// ===== Color Swatch =====
function ColorSwatch({ hex, label, size }: { hex: string; label?: string; size?: "sm"|"md"|"lg" }) {
  const s = size==="sm"?28:size==="lg"?56:40;
  return (<div className="text-center space-y-1"><div className="rounded-xl mx-auto border border-border/30" style={{width:s,height:s,background:hex}}/><div className="text-[10px] font-mono text-text-tertiary">{label||hex}</div></div>);
}

// ===== HSL Slider =====
function HSLSlider({ label, value, max, gradient, onChange }: { label:string;value:number;max:number;gradient:string;onChange:(v:number)=>void }) {
  return (<div className="flex items-center gap-3"><span className="text-[11px] text-text-tertiary w-16 shrink-0">{label}</span><input type="range" min="0" max={max} value={value} onChange={e=>onChange(Number(e.target.value))} className="flex-1 h-2 rounded-full appearance-none cursor-pointer" style={{background:gradient}}/><span className="text-[11px] font-mono text-text-secondary w-10 text-right">{value}{max===360?"°":""}</span></div>);
}

// ===== Color Preview Card =====
function ColorPreview({ hex }: { hex: string }) {
  const cardBg = (a:number)=>`${hex}${Math.round(a*255).toString(16).padStart(2,"0")}`;
  return (<div className="grid grid-cols-2 gap-3">
    <div><div className="text-[10px] text-text-tertiary mb-1.5">Buttons</div><div className="flex flex-col gap-2">
      <button className="px-4 py-2 rounded-button text-white text-[12px] font-medium" style={{background:hex}}>Primary</button>
      <button className="px-4 py-2 rounded-button border text-[12px]" style={{borderColor:hex,color:hex,background:cardBg(0.08)}}>Outline</button>
      <button className="px-4 py-2 rounded-button text-[12px]" style={{background:cardBg(0.08),color:hex}}>Ghost</button>
    </div></div>
    <div><div className="text-[10px] text-text-tertiary mb-1.5">Components</div><div className="flex flex-col gap-2">
      <span className="inline-flex items-center rounded-button px-2.5 py-0.5 text-[10px] font-medium w-fit" style={{border:`1px solid ${hex}`,color:hex,background:cardBg(0.1)}}>Badge</span>
      <div className="rounded-card border p-2.5 text-[11px]" style={{borderLeft:`3px solid ${hex}`,background:cardBg(0.03)}}>Card w accent</div>
      <div className="flex items-center gap-1">
        <div className="w-3 h-3 rounded-full" style={{background:hex}}/>
        <div className="w-3 h-3 rounded-full border-2" style={{borderColor:hex}}/>
        <div className="w-6 h-3 rounded-full" style={{background:cardBg(0.15)}}/>
      </div>
    </div></div>
    <div className="col-span-2"><div className="text-[10px] text-text-tertiary mb-1.5">状态色</div><div className="flex gap-2">
      {["#10B981","#D97706","#DC2626","#0EA5E9"].map(c=><ColorSwatch key={c} hex={c} size="sm"/>)}
    </div></div>
  </div>);
}

// ===== Button States Preview =====
function BtnStates({ variant, radius, size }: { variant: string; radius: number; size: string }) {
  const sz: Record<string,string> = {xs:"h-6 px-2 text-[11px]",sm:"h-8 px-3 text-xs",md:"h-10 px-4 text-sm",lg:"h-12 px-6 text-[15px]"};
  const vs: Record<string,string> = {
    primary:"bg-brand-500 text-white hover:bg-brand-600",
    secondary:"bg-bg-elevated text-text-primary border border-border hover:bg-bg-hover",
    outline:"border border-border-strong text-text-primary hover:bg-bg-hover",
    ghost:"text-text-secondary hover:text-text-primary hover:bg-bg-hover",
    danger:"bg-danger/15 text-danger border border-danger/30 hover:bg-danger/25",
    success:"bg-success/15 text-success border border-success/30 hover:bg-success/25",
    warning:"bg-warning/15 text-warning border border-warning/30 hover:bg-warning/25",
    link:"text-brand-500 underline decoration-1 underline-offset-2 hover:text-brand-600",
    gradient:"bg-gradient-to-r from-brand-500 to-brand-600 text-white hover:from-brand-600 hover:to-brand-700 shadow-md",
    glow:"bg-brand-500 text-white shadow-lg hover:shadow-brand-500/40 transition-shadow",
    glass:"bg-white/10 backdrop-blur-md border border-white/20 text-text-primary hover:bg-white/20",
    neubrutalism:"bg-brand-400 text-text-primary border-2 border-text-primary shadow-[3px_3px_0px_0px_rgba(0,0,0,0.8)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,0.8)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all",
    icon:"bg-bg-elevated text-text-secondary hover:text-text-primary hover:bg-bg-hover border border-border w-8 h-8 p-0",
    loading:"bg-brand-500 text-white opacity-80 cursor-wait",
    split:"bg-brand-500 text-white rounded-r-none hover:bg-brand-600",
  };
  const cls = cn("inline-flex items-center justify-center font-medium transition-colors", variant!=="icon"&&sz[size], vs[variant]);
  const r = variant==="icon"?9999:variant==="neubrutalism"?2:radius;
  const extraCls = variant==="neubrutalism"?"overflow-visible m-1":"";
  const btnCls = cn(cls, extraCls);
  if (variant==="icon") return (<div className="flex items-center gap-2 flex-wrap"><button className={btnCls} style={{borderRadius:r}}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></button><button className={btnCls+" opacity-40 cursor-not-allowed"} style={{borderRadius:r}} disabled><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg></button></div>);
  if (variant==="loading") return (<div className="flex items-center gap-2 flex-wrap"><button className={btnCls} style={{borderRadius:r}}><span className="animate-spin mr-1 inline-block w-3 h-3 border-2 border-white/30 border-t-white rounded-full"/> Saving...</button></div>);
  if (variant==="split") return (<div className="flex items-center"><button className={btnCls} style={{borderRadius:r}}>Save</button><button className={cn(vs[variant],"border-l border-white/30 px-2 flex items-center justify-center")} style={{borderRadius:`0 ${r}px ${r}px 0`,height:"auto"}}><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg></button></div>);
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <button className={btnCls} style={{borderRadius:r}}>Normal</button>
      <button className={btnCls} style={{borderRadius:r}}>Hover</button>
      <button className={btnCls} style={{borderRadius:r,transform:"scale(0.95)"}}>Active</button>
      <button className={btnCls + " opacity-40 cursor-not-allowed"} style={{borderRadius:r}} disabled>Disabled</button>
      <button className={btnCls} style={{borderRadius:r}}>⏳ Loading</button>
    </div>
  );
}

// ===== Layouts Tab =====
// ===== Main App =====
export default function App() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("colors");

  // Load saved decisions on startup
  const savedDecisions = typeof window!=="undefined"?JSON.parse(localStorage.getItem("design-decisions")||"null"):null;

  // Color state
  const [colorHex, setColorHex] = useState(savedDecisions?.color||"#F97316");
  const hsl = hexToHsl(colorHex);
  const setH = (h:number)=>setColorHex(hslToHex(h,hsl.s,hsl.l));
  const setS = (s:number)=>setColorHex(hslToHex(hsl.h,s,hsl.l));
  const setL = (l:number)=>setColorHex(hslToHex(hsl.h,hsl.s,l));

  // Typography state
  const [font, setFont] = useState("inter");
  const [fontSize, setFontSize] = useState(14);
  const [fontWeight, setFontWeight] = useState(400);
  const [lineHeight, setLineHeight] = useState(1.6);

  // Button state — multi-select variants + single radius + multi-select sizes
  const [btnVariants, setBtnVariants] = useState<Set<string>>(new Set(["primary","secondary","outline","ghost","danger"]));
  const toggleBtnVariant = (v:string)=>setBtnVariants(s=>{const n=new Set(s);if(n.has(v))n.delete(v);else n.add(v);return n;});
  const [btnRadius, setBtnRadius] = useState(6);
  const [btnSizes, setBtnSizes] = useState<Set<string>>(new Set(["sm","md"]));
  const toggleBtnSize = (s:string)=>setBtnSizes(x=>{const n=new Set(x);if(n.has(s))n.delete(s);else n.add(s);return n;});

  // Motion state
  const [motionSpeed, setMotionSpeed] = useState(250);
  const [motionStiffness, setMotionStiffness] = useState(200);
  const [motionDamping, setMotionDamping] = useState(22);
  const [motionStagger, setMotionStagger] = useState(70);
  const [motionDemoKey, setMotionDemoKey] = useState(0);

  // Layout state
  const [layoutChoice, setLayoutChoice] = useState("header-content");

  // Component variant selections
  const [compV, setCompV] = useState<Record<string,number>>({
    card:0, badge:0, table:0, input:0, select:0, dialog:0, sheet:0, tabs:0, skeleton:0, progress:0, toast:0, dropdown:0, tooltip:0, avatar:0, checkbox:0, command:0, calendar:0, fileupload:0, slider:0,
  });
  const pick = (k:string,n:number)=>setCompV(s=>({...s,[k]:(s[k]??0)===n?0:n}));

  useEffect(()=>{document.documentElement.classList.toggle("dark",dark)},[dark]);
  const tabIdx = tabs.findIndex(t=>t.id===activeTab);
  const fontFamily = font==="inter"?"Inter,-apple-system,sans-serif":font==="ibm-plex"?"'IBM Plex Sans',-apple-system,sans-serif":"'Geist',-apple-system,sans-serif";

  return (
    <div className="min-h-screen bg-bg-app">
      <header className="sticky top-0 z-20 border-b border-border bg-bg-card/90 backdrop-blur-sm px-4 sm:px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 sm:gap-3"><Sparkles size={14} className="text-brand-500 sm:size-4" /><span className="text-[13px] sm:text-[15px] font-semibold text-text-primary">设计系统预览</span></div>
        <div className="flex items-center gap-1 bg-bg-elevated rounded-lg p-0.5">
          <button onClick={()=>setDark(false)} className={cn("px-3 py-1.5 rounded-md text-[12px] transition-colors",!dark?"bg-bg-card text-text-primary shadow-sm font-medium":"text-text-tertiary")}><Sun size={13} className="inline mr-1"/>亮色</button>
          <button onClick={()=>setDark(true)} className={cn("px-3 py-1.5 rounded-md text-[12px] transition-colors",dark?"bg-bg-card text-text-primary shadow-sm font-medium":"text-text-tertiary")}><Moon size={13} className="inline mr-1"/>暗色</button>
        </div>
      </header>

      <div className="border-b border-border bg-bg-card overflow-x-auto">
        <div className="max-w-[960px] mx-auto flex px-2 sm:px-0">
          {tabs.map(t=>{const Icon=t.icon;const a=activeTab===t.id;return(<button key={t.id} onClick={()=>setActiveTab(t.id)} className={cn("flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-5 py-3 text-[11px] sm:text-[13px] font-medium border-b-2 transition-colors whitespace-nowrap shrink-0",a?"border-brand-500 text-brand-500":"border-transparent text-text-tertiary hover:text-text-secondary")}><Icon size={12} className="sm:size-[14px]"/>{t.label}</button>)})}
        </div>
      </div>

      <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-4 sm:py-6" style={{fontFamily}}>
        {/* ==== COLORS ==== */}
        {activeTab==="colors"&&<div className="space-y-6">
          <h2 className="text-[16px] font-semibold text-text-primary">调整主题色</h2>
          <p className="text-[13px] text-text-tertiary">拖 HSL 滑块或输入 hex。实时预览按钮/Badge/卡片/状态色等 7 种组件类型的颜色效果。</p>
          <div className="card rounded-card border border-border bg-bg-card p-5 space-y-3">
            <HSLSlider label="色相 H" value={hsl.h} max={360} gradient="linear-gradient(to right, red, yellow, lime, cyan, blue, magenta, red)" onChange={setH}/>
            <HSLSlider label="饱和度 S" value={hsl.s} max={100} gradient={`linear-gradient(to right, hsl(${hsl.h},0%,${hsl.l}%), hsl(${hsl.h},100%,${hsl.l}%))`} onChange={setS}/>
            <HSLSlider label="亮度 L" value={hsl.l} max={100} gradient={`linear-gradient(to right, hsl(${hsl.h},${hsl.s}%,0%), hsl(${hsl.h},${hsl.s}%,50%), hsl(${hsl.h},${hsl.s}%,100%))`} onChange={setL}/>
            <div className="flex items-center gap-3 pt-2 border-t border-border/50">
              <span className="text-[12px] text-text-tertiary">Hex:</span>
              <input value={colorHex} onChange={e=>{const v=e.target.value;if(/^#[0-9a-fA-F]{6}$/.test(v))setColorHex(v)}} className="w-24 bg-bg-elevated border border-border rounded px-2 py-1 text-[13px] font-mono outline-none focus:border-brand-500/40"/>
              <span className="text-[12px] text-text-tertiary ml-2">快速切换:</span>
              {["#F97316","#3B82F6","#7C3AED","#10B981","#DC2626"].map(c=>(<button key={c} onClick={()=>setColorHex(c)} className={cn("w-6 h-6 rounded-full border-2 transition-all",c===colorHex?"border-text-primary scale-110":"border-transparent")} style={{background:c}}/>))}
            </div>
          </div>
          <ColorPreview hex={colorHex}/>
        </div>}

        {/* ==== TYPOGRAPHY ==== */}
        {activeTab==="typography"&&<div className="space-y-6">
          <h2 className="text-[16px] font-semibold text-text-primary">调整字体</h2>
          <p className="text-[13px] text-text-tertiary">字体家族、字号、字重、行高——全部可调。下方实时渲染你的选择。</p>
          <div className="card rounded-card border border-border bg-bg-card p-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-[11px] text-text-tertiary mb-1.5 block">字体</label>
                <select value={font} onChange={e=>setFont(e.target.value)} className="w-full bg-bg-elevated border border-border rounded px-3 py-2 text-[13px] outline-none">
                  <option value="inter">Inter</option><option value="ibm-plex">IBM Plex Sans</option><option value="geist">Geist</option></select>
              </div>
              <div><label className="text-[11px] text-text-tertiary mb-1.5 block">字重</label>
                <select value={fontWeight} onChange={e=>setFontWeight(Number(e.target.value))} className="w-full bg-bg-elevated border border-border rounded px-3 py-2 text-[13px] outline-none">
                  <option value={300}>300 Light</option><option value={400}>400 Regular</option><option value={500}>500 Medium</option><option value={600}>600 Semibold</option><option value={700}>700 Bold</option></select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="text-[11px] text-text-tertiary mb-1.5 block">正文字号: {fontSize}px</label>
                <input type="range" min={12} max={18} value={fontSize} onChange={e=>setFontSize(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-elevated"/></div>
              <div><label className="text-[11px] text-text-tertiary mb-1.5 block">行高: {lineHeight}</label>
                <input type="range" min={1.2} max={2} step={0.05} value={lineHeight} onChange={e=>setLineHeight(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none cursor-pointer bg-bg-elevated"/></div>
            </div>
          </div>
          <div className="card rounded-card border border-border bg-bg-card p-5 space-y-3" style={{fontFamily,fontSize:fontSize+"px",fontWeight,lineHeight}}>
            <div className="text-[28px] font-semibold" style={{fontWeight:Math.min(700,fontWeight+300)}}>H1 · 项目总览 Dashboard</div>
            <div className="text-[22px] font-medium" style={{fontWeight:Math.min(600,fontWeight+200)}}>H2 · 任务看板与甘特图</div>
            <div className="text-[16px] font-semibold" style={{fontWeight:Math.min(600,fontWeight+100)}}>H3 · 进行中的任务</div>
            <p className="leading-relaxed text-text-secondary">Body 正文。The quick brown fox jumps over the lazy dog. 界面字体决定了产品气质——中性（Inter）、严谨（IBM Plex）还是现代（Geist）。</p>
            <p className="text-[12px] text-text-tertiary">Caption · 辅助说明文字 · 2026年7月4日</p>
            <p className="font-mono text-[13px] text-text-secondary">Mono · const widget = renderWidget() · 数字: 12,400 pcs</p>
          </div>
        </div>}

        {/* ==== BUTTONS ==== */}
        {activeTab==="buttons"&&<ButtonsTab colorHex={colorHex} btnVariants={btnVariants} toggleBtnVariant={toggleBtnVariant} btnRadius={btnRadius} setBtnRadius={setBtnRadius} btnSizes={btnSizes} toggleBtnSize={toggleBtnSize} />}
        {/* ==== COMPONENTS ==== */}
        {activeTab==="components"&&<CompTab colorHex={colorHex} compV={compV} pick={pick} />}


        {/* ==== BUSINESS ==== */}
        {activeTab==="business"&&<BusinessTab colorHex={colorHex} />}

        {/* ==== MOTION ==== */}
        {activeTab==="motion"&&<MotionTab colorHex={colorHex} motionSpeed={motionSpeed} motionStiffness={motionStiffness} motionDamping={motionDamping} motionStagger={motionStagger} setMotionSpeed={setMotionSpeed} setMotionStiffness={setMotionStiffness} setMotionDamping={setMotionDamping} setMotionStagger={setMotionStagger} />}
        {/* Nav + Confirm */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <button onClick={()=>{const i=tabIdx-1;if(i>=0)setActiveTab(tabs[i].id)}} disabled={tabIdx===0} className="flex items-center gap-1 px-3 py-2 text-[13px] text-text-secondary hover:text-text-primary disabled:opacity-30"><ArrowLeft size={14}/> 上一步</button>
          <span className="text-[12px] text-text-tertiary">{tabIdx+1}/{tabs.length}</span>
          {tabIdx<tabs.length-1?(<button onClick={()=>setActiveTab(tabs[tabIdx+1].id)} className="flex items-center gap-1 px-3 py-2 rounded-button text-white text-[13px] font-medium" style={{background:colorHex}}>下一步 <ArrowRight size={14}/></button>):(<Button variant="primary" size="md" style={{background:colorHex,border:0}} onClick={()=>{const decisions={color:colorHex,font,fontSize,fontWeight,lineHeight,btnVariants:Array.from(btnVariants),btnRadius,btnSizes:Array.from(btnSizes),motionSpeed,motionStiffness,motionDamping,motionStagger,dark};const json=JSON.stringify(decisions,null,2);localStorage.setItem("design-decisions",json);const blob=new Blob([json],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="design-decisions.json";a.click();alert("✅ design-decisions.json 已下载！\n\n请将文件放到 docs/design/ 目录下，然后运行 /design-lock。");}}><Check size={14}/> 确认全部 · 锁定设计</Button>)}
        </div>
      </div>
    </div>
  );
}
// ===== Business Tab =====
function BusinessTab({ colorHex }: { colorHex:string }) {
  const [activeBiz, setActiveBiz] = useState("statcard");
  const cats = [
    { id:"statcard", label:"StatCard", desc:"KPI 指标卡 · 数字+delta", group:"图表" },
    { id:"sparkline", label:"Sparkline", desc:"迷你趋势线 · SVG 轻量", group:"图表" },
    { id:"barchart", label:"Bar Chart", desc:"柱状图 · 对比数据", group:"图表" },
    { id:"linechart", label:"Line Chart", desc:"折线图 · 趋势变化", group:"图表" },
    { id:"areachart", label:"Area Chart", desc:"面积图 · 累积趋势", group:"图表" },
    { id:"piechart", label:"Pie/Donut", desc:"饼图 · 占比分布", group:"图表" },
    { id:"dashboard", label:"Dashboard Grid", desc:"Bento 仪表盘 · 组合", group:"图表" },
    { id:"l6-streaming", label:"StreamingText", desc:"AI 流式打字 · 逐字渲染", group:"AI 范式 L6" },
    { id:"l6-toolcall", label:"ToolCallCard", desc:"工具调用 · 状态机卡片", group:"AI 范式 L6" },
    { id:"l6-tasklist", label:"TaskChecklist", desc:"Agent 任务清单 · 步骤状态", group:"AI 范式 L6" },
    { id:"l6-widget", label:"WidgetShell", desc:"Widget 容器 · 拖拽缩放", group:"AI 范式 L6" },
    { id:"l6-command", label:"CommandOverlay", desc:"⌘K 命令面板 · 搜索导航", group:"AI 范式 L6" },
    { id:"l6-artifact", label:"ArtifactPanel", desc:"Artifact 侧栏 · 版本切换", group:"AI 范式 L6" },
    { id:"l6-cell", label:"ExecutableCell", desc:"Notebook 单元格 · 代码+输出", group:"AI 范式 L6" },
    { id:"l6-microapp", label:"MicroAppFrame", desc:"微应用沙箱 · iframe+工具栏", group:"AI 范式 L6" },
    { id:"l7-kanban", label:"KanbanBoard", desc:"看板 · 拖拽列", group:"业务组件 L7" },
    { id:"l7-datatable", label:"DataTable", desc:"数据表 · 排序筛选分页", group:"业务组件 L7" },
    { id:"l7-contact", label:"ContactCard", desc:"联系人卡片 · CRM", group:"业务组件 L7" },
    { id:"l7-emptystate", label:"EmptyState", desc:"空状态 · 插画+CTA", group:"业务组件 L7" },
    { id:"l7-error", label:"ErrorBoundary", desc:"错误边界 · 重试", group:"业务组件 L7" },
    { id:"l7-confirm", label:"ConfirmDialog", desc:"确认弹窗 · 危险操作", group:"业务组件 L7" },
  ];
  const barData = [{m:"Jan",v:45},{m:"Feb",v:52},{m:"Mar",v:38},{m:"Apr",v:60},{m:"May",v:48},{m:"Jun",v:55},{m:"Jul",v:68},{m:"Aug",v:58},{m:"Sep",v:72},{m:"Oct",v:65},{m:"Nov",v:55},{m:"Dec",v:70}];
  const areaData = [{n:1,v:40},{n:2,v:35},{n:3,v:45},{n:4,v:50},{n:5,v:42},{n:6,v:48},{n:7,v:55},{n:8,v:52},{n:9,v:58},{n:10,v:62},{n:11,v:60},{n:12,v:65}];
  const lineData = [{d:"W1",a:30,b:25},{d:"W2",a:35,b:28},{d:"W3",a:32,b:33},{d:"W4",a:40,b:35},{d:"W5",a:38,b:40},{d:"W6",a:45,b:38},{d:"W7",a:50,b:45},{d:"W8",a:48,b:50}];
  const pieData = [{name:"Completed",value:65},{name:"In Progress",value:22},{name:"Pending",value:10},{name:"Cancelled",value:3}];
  const [chartVariant, setChartVariant] = useState<Record<string,string>>({stat:"default",spark:"line",bar:"rounded",line:"standard",area:"gradient",pie:"donut",dash:"grid"});
  const comp = cats.find(c=>c.id===activeBiz)!;
  const groups = [...new Set(cats.map(c=>c.group))];
  return (<div className="flex flex-col sm:flex-row gap-0 min-h-[500px]">
    <div className="w-full sm:w-[200px] shrink-0 sm:border-r border-border sm:pr-3 overflow-x-auto sm:overflow-y-auto sm:space-y-3 sm:max-h-[600px] pb-3 sm:pb-0 flex sm:block gap-3">
      {groups.map(g=>{
        const items = cats.filter(c=>c.group===g);
        return (<div key={g} className="space-y-1">
          <div className="text-[10px] font-semibold text-text-tertiary uppercase tracking-wider px-1">{g} ({items.length})</div>
          {items.map(c=>(<button key={c.id} onClick={()=>setActiveBiz(c.id)} className={cn("w-full text-left px-2 py-1.5 rounded-button text-[11px] transition-colors",activeBiz===c.id?"bg-brand-500/10 text-brand-600 font-medium":"text-text-secondary hover:bg-bg-hover")}>{c.label}</button>))}
        </div>);
      })}
    </div>
    <div className="flex-1 sm:pl-6 space-y-3 sm:mt-0 mt-3">
      <div><h2 className="text-[16px] font-semibold text-text-primary">{comp.label}</h2><p className="text-[12px] text-text-tertiary mt-0.5">{comp.desc}</p></div>
      {activeBiz==="statcard"&&<div className="space-y-3"><div className="flex items-center gap-3">{[{id:"default",label:"标准卡片"},{id:"compact",label:"紧凑卡片"},{id:"accent",label:"强调色块"},{id:"inline",label:"行内指标"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,stat:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.stat===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div>
        {chartVariant.stat==="compact"?<div className="grid grid-cols-4 gap-2">{[{l:"完成率",v:"87%",d:12},{l:"任务",v:"24",d:8},{l:"预算",v:"$42K",d:-5},{l:"效率",v:"92%",d:3}].map(kpi=>{const up=kpi.d>0;return(<Card key={kpi.l} className="p-2"><div className="text-[10px] text-text-tertiary">{kpi.l}</div><div className="text-[16px] font-semibold font-mono text-text-primary">{kpi.v}</div><div className={cn("text-[10px]",up?"text-success":"text-danger")}>{up?"+":"-"}{Math.abs(kpi.d)}%</div></Card>)})}</div>:
        chartVariant.stat==="accent"?<div className="grid grid-cols-2 gap-3">{[{l:"项目完成率",v:"87%",d:12,c:colorHex},{l:"活跃任务",v:"24",d:8,c:"#10B981"},{l:"预算使用",v:"$42K",d:-5,c:"#D97706"},{l:"团队效率",v:"92%",d:3,c:"#8B5CF6"}].map(kpi=>{const up=kpi.d>0;return(<Card key={kpi.l} className="p-4 border-l-[3px] overflow-hidden" style={{borderLeftColor:kpi.c}}><div className="text-[11px] text-text-tertiary">{kpi.l}</div><div className="text-[24px] font-semibold font-mono mt-1 text-text-primary">{kpi.v}</div><div className={cn("text-[12px] mt-1",up?"text-success":"text-danger")}>{up?"↑":"↓"} {Math.abs(kpi.d)}%</div></Card>)})}</div>:
        chartVariant.stat==="inline"?<div className="space-y-2">{[{l:"项目完成率",v:"87%",d:12,c:"#10B981"},{l:"预算使用",v:"$42K",d:-5,c:"#D97706"}].map(kpi=><div key={kpi.l} className="flex items-center justify-between py-2 px-3 rounded-card border border-border bg-bg-card"><span className="text-[12px] text-text-secondary">{kpi.l}</span><span className="text-[16px] font-semibold font-mono text-text-primary">{kpi.v}</span><span className={cn("text-[11px]",kpi.d>0?"text-success":"text-danger")}>{kpi.d>0?"+":""}{kpi.d}%</span></div>)}</div>:
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">{[{l:"项目完成率",v:"87%",d:12},{l:"活跃任务",v:"24",d:8},{l:"预算使用",v:"$42K",d:-5},{l:"团队效率",v:"92%",d:3}].map(kpi=>{const up=kpi.d>0;const Icon=up?TrendingUp:TrendingDown;return(<Card key={kpi.l} className="p-4"><div className="text-[11px] text-text-tertiary">{kpi.l}</div><div className="text-[24px] font-semibold font-mono mt-1 text-text-primary">{kpi.v}</div><div className={cn("flex items-center gap-1 text-[12px] mt-1",up?"text-success":"text-danger")}><Icon size={11}/>{up?"+":""}{kpi.d}%</div></Card>)})}</div>}
      </div>}
      {activeBiz==="sparkline"&&<Card className="p-4"><div className="flex items-center gap-3 mb-3">{[{id:"line",label:"折线"},{id:"bar",label:"微型柱"},{id:"area",label:"面积"},{id:"dots",label:"散点"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,spark:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.spark===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div><div className="grid grid-cols-2 gap-4">{[{l:"Revenue",c:"#10B981",d:[20,25,18,30,28,35,40,38,45,42,48,55]},{l:"Users",c:colorHex,d:[10,12,15,14,18,20,22,25,24,28,30,35]},{l:"Orders",c:"#D97706",d:[30,28,25,32,35,30,38,40,42,38,45,42]},{l:"Bounce",c:"#DC2626",d:[50,48,45,42,40,38,35,32,30,28,25,22]}].map(s=>{const mx=Math.max(...s.d);const mn=Math.min(...s.d);const rng=mx-mn||1;const n=s.d.length;const pts=s.d.map((v,i)=>`${(i/(n-1))*100},${36-((v-mn)/rng)*28}`).join(" ");const lastX=100;const lastY=36-((s.d[n-1]-mn)/rng)*28;return(<div key={s.l} className="space-y-1"><div className="flex items-center justify-between"><span className="text-[11px] text-text-tertiary">{s.l}</span><span className="text-[11px] font-mono font-medium" style={{color:s.c}}>{s.d[n-1]}</span></div><svg width="100%" height="36" viewBox="0 0 100 36" preserveAspectRatio="none">
          {chartVariant.spark==="bar"&&s.d.map((v,i)=><rect key={i} x={(i/(n-1))*100-3} y={36-((v-mn)/rng)*28} width="6" height={((v-mn)/rng)*28} fill={s.c} opacity="0.7" rx="1"/>)}
          {chartVariant.spark==="area"&&<polygon points={`0,36 ${pts} 100,36`} fill={s.c} opacity="0.15"/>}
          {chartVariant.spark==="dots"?s.d.map((v,i)=><circle key={i} cx={(i/(n-1))*100} cy={36-((v-mn)/rng)*28} r="2" fill={s.c}/>):chartVariant.spark!=="bar"&&<polyline points={pts} fill="none" stroke={s.c} strokeWidth="1.5" strokeLinecap="round"/>}
          {chartVariant.spark!=="dots"&&chartVariant.spark!=="bar"&&<circle cx={lastX} cy={lastY} r="2.5" fill="white" stroke={s.c} strokeWidth="1.5"/>}
        </svg></div>)})}</div></Card>}
      {activeBiz==="barchart"&&<Card className="p-4"><div className="flex items-center gap-3 mb-3">{[{id:"rounded",label:"圆角柱"},{id:"sharp",label:"直角柱"},{id:"horizontal",label:"横向"},{id:"stacked",label:"堆叠"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,bar:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.bar===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div>{chartVariant.bar!=="horizontal"?<ResponsiveContainer width="100%" height={280}><ReBar data={barData}><XAxis dataKey="m" tick={{fontSize:10,fill:"#9B9A97"}} axisLine={false} tickLine={false}/><YAxis hide/><Bar dataKey="v" fill={colorHex} radius={chartVariant.bar==="rounded"?[4,4,0,0]:[0,0,0,0]} fillOpacity={0.85}/></ReBar></ResponsiveContainer>:<ResponsiveContainer width="100%" height={280}><ReBar data={barData} layout="vertical"><XAxis type="number" hide/><YAxis dataKey="m" type="category" tick={{fontSize:10,fill:"#9B9A97"}} axisLine={false} tickLine={false} width={30}/><Bar dataKey="v" fill={colorHex} radius={[0,4,4,0]} fillOpacity={0.85}/></ReBar></ResponsiveContainer>}</Card>}
      {activeBiz==="linechart"&&<Card className="p-4"><div className="flex items-center gap-3 mb-3">{[{id:"standard",label:"标准折线"},{id:"dashed",label:"虚线"},{id:"stepped",label:"阶梯"},{id:"curved",label:"平滑曲线"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,line:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.line===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div><ResponsiveContainer width="100%" height={280}><LineChart data={lineData}><XAxis dataKey="d" tick={{fontSize:10,fill:"#9B9A97"}} axisLine={false} tickLine={false}/><YAxis hide/><Line type={chartVariant.line==="stepped"?"stepAfter":"monotone"} dataKey="a" stroke={colorHex} strokeWidth={2} strokeDasharray={chartVariant.line==="dashed"?"6 4":""} dot={{r:3,fill:"white",stroke:colorHex,strokeWidth:2}}/><Line type={chartVariant.line==="stepped"?"stepAfter":"monotone"} dataKey="b" stroke="#D97706" strokeWidth={2} strokeDasharray={chartVariant.line==="dashed"?"6 4":""} dot={{r:3,fill:"white",stroke:"#D97706",strokeWidth:2}}/></LineChart></ResponsiveContainer></Card>}
      {activeBiz==="areachart"&&<Card className="p-4"><div className="flex items-center gap-3 mb-3">{[{id:"gradient",label:"渐变填充"},{id:"solid",label:"实色填充"},{id:"none",label:"无填充"},{id:"spark",label:"Spark 迷你"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,area:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.area===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div>{chartVariant.area==="spark"?<div className="grid grid-cols-3 gap-3">{[{l:"Q1",d:[30,35,40]},{l:"Q2",d:[45,50,55]},{l:"Q3",d:[60,55,65]}].map(q=>{const qmx=Math.max(...q.d);const qmn=Math.min(...q.d);const qrng=qmx-qmn||1;const qn=q.d.length;const qpts=q.d.map((v,i)=>`${(i/(qn-1))*100},${60-((v-qmn)/qrng)*50}`).join(" ");return(<div key={q.l} className="text-center"><div className="text-[10px] text-text-tertiary mb-1">{q.l}</div><svg width="100%" height="60" viewBox="0 0 100 60" preserveAspectRatio="none"><polygon points={`0,60 ${qpts} 100,60`} fill={colorHex} opacity="0.15"/><polyline points={qpts} fill="none" stroke={colorHex} strokeWidth="1.5" strokeLinecap="round"/><circle cx={100} cy={60-((q.d[qn-1]-qmn)/qrng)*50} r="2" fill="white" stroke={colorHex} strokeWidth="1.5"/></svg></div>)})}</div>:<ResponsiveContainer width="100%" height={280}><AreaChart data={areaData}><defs><linearGradient id="areaFillBiz" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={colorHex} stopOpacity="0.25"/><stop offset="100%" stopColor={colorHex} stopOpacity="0"/></linearGradient></defs><XAxis dataKey="n" tick={{fontSize:10,fill:"#9B9A97"}} axisLine={false} tickLine={false}/><YAxis hide/><Area type="monotone" dataKey="v" stroke={colorHex} strokeWidth={2} fill={chartVariant.area==="none"?"none":chartVariant.area==="solid"?colorHex+"20":"url(#areaFillBiz)"} dot={{r:3,fill:"white",stroke:colorHex,strokeWidth:2}}/></AreaChart></ResponsiveContainer>}</Card>}
      {activeBiz==="piechart"&&<Card className="p-4"><div className="flex items-center gap-3 mb-3">{[{id:"donut",label:"环形图"},{id:"pie",label:"饼图"},{id:"exploded",label:"爆炸图"},{id:"semi",label:"半圆图"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,pie:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.pie===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div><ResponsiveContainer width="100%" height={280} key={chartVariant.pie}><PieChart><Pie data={pieData} cx="50%" cy={chartVariant.pie==="semi"?"85%":"50%"} startAngle={chartVariant.pie==="semi"?180:0} endAngle={chartVariant.pie==="semi"?0:360} innerRadius={chartVariant.pie==="donut"?55:0} outerRadius={chartVariant.pie==="exploded"?95:80} paddingAngle={2} dataKey="value">{pieData.map((_,i)=><Cell key={i} fill={[colorHex,"#10B981","#D97706","#DC2626"][i]}/>)}</Pie></PieChart></ResponsiveContainer><div className="flex items-center justify-center gap-4 mt-2">{pieData.map(d=><span key={d.name} className="text-[10px] text-text-secondary">{d.name}: {d.value}%</span>)}</div></Card>}
      {activeBiz==="dashboard"&&<div className="space-y-3"><div className="flex items-center gap-3">{[{id:"grid",label:"2x2 Grid"},{id:"bento",label:"Bento 非对称"},{id:"row",label:"KPI 行+图表"},{id:"side",label:"侧栏+主图"}].map(v=><button key={v.id} onClick={()=>setChartVariant(c=>({...c,dash:v.id}))} className={cn("px-2 py-1 rounded-button text-[10px] border transition-all",chartVariant.dash===v.id?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{v.label}</button>)}</div>
        {chartVariant.dash==="side"?<div className="flex gap-3"><div className="w-40 space-y-2">{Array.from({length:3}).map((_,i)=><Card key={i} className="p-2"><div className="text-[10px] text-text-tertiary">KPI {i+1}</div><div className="text-[18px] font-semibold font-mono text-text-primary">{30+i*20}%</div></Card>)}</div><Card className="flex-1 p-4"><ResponsiveContainer width="100%" height={200}><AreaChart data={areaData}><defs><linearGradient id="dashArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={colorHex} stopOpacity="0.2"/><stop offset="100%" stopColor={colorHex} stopOpacity="0"/></linearGradient></defs><XAxis dataKey="n" tick={false} axisLine={false} tickLine={false}/><YAxis hide/><Area type="monotone" dataKey="v" stroke={colorHex} strokeWidth={2} fill="url(#dashArea)"/></AreaChart></ResponsiveContainer></Card></div>:
        chartVariant.dash==="bento"?<div className="grid grid-cols-3 gap-3"><Card className="col-span-2 p-4"><ResponsiveContainer width="100%" height={200}><AreaChart data={areaData}><defs><linearGradient id="bentoArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={colorHex} stopOpacity="0.2"/><stop offset="100%" stopColor={colorHex} stopOpacity="0"/></linearGradient></defs><XAxis dataKey="n" tick={false} axisLine={false} tickLine={false}/><YAxis hide/><Area type="monotone" dataKey="v" stroke={colorHex} strokeWidth={2} fill="url(#bentoArea)"/></AreaChart></ResponsiveContainer></Card><div className="space-y-3">{Array.from({length:2}).map((_,i)=><Card key={i} className="p-3"><div className="text-[10px] text-text-tertiary">KPI {i+1}</div><div className="text-[22px] font-semibold font-mono text-text-primary">{30+i*20}%</div><div className="h-6 mt-1"><svg width="100%" height="24"><polyline points="0,20 30,10 60,15 100,2" fill="none" stroke={colorHex} strokeWidth="1.5" strokeLinecap="round"/></svg></div></Card>)}</div></div>:
        chartVariant.dash==="row"?<div className="space-y-3"><div className="grid grid-cols-4 gap-3" key={motionDemoKey}>{Array.from({length:4}).map((_,i)=><Card key={i} className="p-3"><div className="text-[10px] text-text-tertiary">KPI {i+1}</div><div className="text-[20px] font-semibold font-mono text-text-primary">{30+i*15}%</div></Card>)}</div><Card className="p-4"><ResponsiveContainer width="100%" height={220}><ReBar data={barData}><XAxis dataKey="m" tick={{fontSize:9,fill:"#9B9A97"}} axisLine={false} tickLine={false}/><YAxis hide/><Bar dataKey="v" fill={colorHex} radius={[4,4,0,0]} fillOpacity={0.85}/></ReBar></ResponsiveContainer></Card></div>:
        <div className="grid grid-cols-2 gap-3">{Array.from({length:4}).map((_,i)=><Card key={i} className="p-4"><div className="text-[11px] text-text-tertiary mb-1">KPI {i+1}</div><div className="text-[22px] font-semibold font-mono text-text-primary">{30+i*20}%</div><div className="h-8 mt-2"><svg width="100%" height="32"><polyline points="0,28 20,20 40,24 60,12 80,16 100,4" fill="none" stroke={colorHex} strokeWidth="1.5" strokeLinecap="round"/></svg></div></Card>)}</div>}
      </div>}

	      {/* ==== L6 AI Paradigm Previews ==== */}
	      {activeBiz==="l6-streaming"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">StreamingText · AI 流式逐字渲染</div><div className="bg-bg-app rounded-card p-3 text-[13px] text-text-primary leading-relaxed font-mono"><span>正在为您分析供应链数据...</span><span className="inline-block w-1.5 h-4 bg-brand-500 ml-0.5 animate-pulse align-middle"/></div><div className="flex gap-2"><span className="px-2 py-0.5 rounded text-[10px] bg-brand-500/10 text-brand-500">Markdown 渲染</span><span className="px-2 py-0.5 rounded text-[10px] bg-bg-elevated text-text-tertiary">闪烁光标</span><span className="px-2 py-0.5 rounded text-[10px] bg-bg-elevated text-text-tertiary">自动滚动</span></div></Card>}
	      {activeBiz==="l6-toolcall"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">ToolCallCard · 工具调用状态机</div><div className="space-y-2">{[{tool:"search_inventory",status:"success",dur:1.2},{tool:"analyze_supplier_risk",status:"running",dur:0.8},{tool:"send_notification",status:"error",dur:0.3,err:"Rate limit exceeded"}].map((t,i)=><div key={i} className="rounded-card border border-border bg-bg-card overflow-hidden"><div className="flex items-center gap-2 px-3 py-2"><div className={cn("w-4 h-4 rounded-full flex items-center justify-center",t.status==="running"?"bg-brand-500/10":t.status==="error"?"bg-danger/10":"bg-success/10")}>{t.status==="running"?<Loader2 size={10} className="text-brand-500 animate-spin"/>:t.status==="error"?<AlertTriangle size={10} className="text-danger"/>:<Check size={10} className="text-success"/>}</div><span className="text-[11px] font-mono text-text-secondary flex-1">{t.tool}</span><span className="text-[9px] text-text-tertiary">{t.dur}s</span><span className={cn("text-[9px] px-1.5 py-0.5 rounded-full",t.status==="success"?"bg-success/10 text-success":t.status==="error"?"bg-danger/10 text-danger":"bg-brand-500/10 text-brand-500")}>{t.status==="success"?"完成":t.status==="error"?"失败":"执行中"}</span></div>{t.err&&<div className="border-t border-border/50 px-3 py-1.5 text-[10px] text-danger">{t.err}</div>}</div>)}</div></Card>}
	      {activeBiz==="l6-tasklist"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">TaskChecklist · Agent 任务步骤清单</div><div className="space-y-0">{[{l:"分析需求",s:"done"},{l:"搜索供应商",s:"done"},{l:"生成报价对比",s:"running"},{l:"等待审批",s:"waiting_human"},{l:"下单执行",s:"pending"}].map((st,i)=>{const icons={done:<Check size={11} className="text-success"/>,running:<Loader2 size={11} className="text-brand-500 animate-spin"/>,waiting_human:<Clock size={11} className="text-warning"/>,pending:<span className="text-[9px] text-text-tertiary">{i+1}</span>,error:<AlertTriangle size={11} className="text-danger"/>};const isDone=st.s==="done";const isLast=i===4;return(<div key={i} className="flex gap-3"><div className="flex flex-col items-center"><div className={cn("w-5 h-5 rounded-full flex items-center justify-center border-2",st.s==="done"?"bg-success/10 border-success":st.s==="running"?"bg-brand-500/10 border-brand-500":st.s==="waiting_human"?"bg-warning/10 border-warning":"bg-transparent border-border")}>{icons[st.s]}</div>{!isLast&&<div className={cn("w-px flex-1",isDone?"bg-success/30":"bg-border")}/>}</div><div className="pb-2"><div className="text-[12px] text-text-secondary">{st.l}</div></div></div>)})}</div></Card>}
	      {activeBiz==="l6-widget"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">WidgetShell · 可拖拽缩放 Widget 容器</div><div className="grid grid-cols-2 gap-2">{[{t:"库存概览",c:colorHex,v:"12,400 pcs"},{t:"供应商评分",c:"#10B981",v:"A级 94%"},{t:"延迟订单",c:"#D97706",v:"3 笔"},{t:"成本趋势",c:"#8B5CF6",v:"↓ 5.2%"}].map(w=><div key={w.t} className="rounded-card border-2 bg-bg-card p-3 cursor-grab active:cursor-grabbing" style={{borderColor:w.c+"30"}}><div className="flex items-center justify-between mb-2"><span className="text-[10px] text-text-tertiary">{w.t}</span><MoreHorizontal size={10} className="text-text-tertiary"/></div><div className="text-[16px] font-semibold font-mono text-text-primary">{w.v}</div><div className="flex items-center gap-1 mt-1"><GripVertical size={8} className="text-text-tertiary"/></div></div>)}</div></Card>}
	      {activeBiz==="l6-command"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">CommandOverlay · ⌘K 命令面板</div><div className="rounded-card border border-border bg-bg-card overflow-hidden max-w-sm mx-auto shadow-lg"><div className="flex items-center gap-2 px-3 py-2.5 border-b border-border"><Search size={13} className="text-text-tertiary"/><span className="text-[12px] text-text-tertiary">输入指令...</span><kbd className="text-[10px] text-text-tertiary bg-bg-elevated px-1 rounded ml-auto">⌘K</kbd></div><div className="p-1.5 space-y-0.5">{[{l:"创建任务",s:"⌘T",g:"操作"},{l:"查看看板",s:"⌘B",g:"导航"},{l:"AI 分析",s:"⌘J",g:"AI"}].map((it,i)=><div key={i} className={cn("flex items-center gap-2 px-2 py-1.5 rounded text-[11px]",i===0?"bg-brand-500/10 text-brand-600 font-medium":"text-text-secondary")}><Hash size={12} className={i===0?"text-brand-500":"text-text-tertiary"}/><span className="flex-1">{it.l}</span><kbd className="text-[9px] text-text-tertiary bg-bg-elevated px-1 rounded font-mono">{it.s}</kbd><span className="text-[9px] text-text-tertiary">{it.g}</span></div>)}</div></div></Card>}
	      {activeBiz==="l6-artifact"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">ArtifactPanel · 右侧可拖拽面板 + 版本切换</div><div className="rounded-card border border-border bg-bg-card overflow-hidden"><div className="flex items-center justify-between px-3 py-2 border-b border-border bg-bg-elevated/50"><div className="flex items-center gap-1.5"><span className="text-[10px] text-text-tertiary">版本:</span><span className="px-1.5 py-0.5 rounded text-[10px] bg-brand-500/10 text-brand-500 font-medium">v3</span></div><div className="flex gap-0.5"><button className="px-1.5 py-0.5 text-[9px] rounded bg-bg-elevated text-text-tertiary">◀</button><button className="px-1.5 py-0.5 text-[9px] rounded bg-bg-elevated text-text-tertiary">▶</button></div></div><div className="p-4 space-y-2 text-[12px] text-text-secondary"><div className="font-semibold text-text-primary">供应商评估报告</div><p>基于近 12 个月交付数据，A 级供应商占比 65%，建议续约。</p><div className="flex gap-2 mt-3"><span className="px-2 py-1 rounded text-[10px] bg-bg-elevated text-text-tertiary cursor-pointer hover:bg-bg-hover">复制</span><span className="px-2 py-1 rounded text-[10px] bg-bg-elevated text-text-tertiary cursor-pointer hover:bg-bg-hover">导出 PDF</span></div></div></div></Card>}
	      {activeBiz==="l6-cell"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">ExecutableCell · Notebook 可执行单元格</div><div className="rounded-card border border-border overflow-hidden"><div className="flex items-center justify-between px-3 py-1.5 bg-bg-elevated/50 border-b border-border/50"><div className="flex items-center gap-2"><span className="text-[9px] font-semibold px-1.5 py-0.5 rounded bg-cyan-100 text-cyan-700">SQL</span><span className="text-[9px] text-text-tertiary font-mono">postgres</span></div><button className="p-1 rounded text-brand-500 hover:bg-brand-500/10"><Play size={12}/></button></div><pre className="text-[12px] font-mono text-text-primary px-4 py-3">SELECT supplier, score FROM ranking{"\n"}WHERE score &gt; 90{"\n"}ORDER BY score DESC;</pre><div className="border-t border-success/20 bg-success/5 px-3 py-1.5 flex items-center gap-2 text-[10px] text-success"><Check size={10}/>完成 · 8 rows · 23ms</div></div></Card>}
	      {activeBiz==="l6-microapp"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">MicroAppFrame · 嵌入式微应用沙箱</div><div className="rounded-card border border-border overflow-hidden"><div className="flex items-center justify-between px-3 py-2 bg-bg-elevated border-b border-border"><div className="flex items-center gap-2 text-[11px]"><Wifi size={11} className="text-success"/><span className="font-medium text-text-primary">数据分析面板</span><span className="text-[9px] text-text-tertiary font-mono bg-bg-app px-1 rounded">v2.1.0</span></div><div className="flex gap-1"><Share2 size={11} className="text-text-tertiary"/><RotateCcw size={11} className="text-text-tertiary"/><ExternalLink size={11} className="text-text-tertiary"/></div></div><div className="bg-bg-app h-48 flex items-center justify-center"><div className="text-center space-y-2"><div className="w-16 h-16 mx-auto rounded-2xl bg-brand-500/10 flex items-center justify-center"><BarChart size={28} className="text-brand-500"/></div><div className="text-[11px] text-text-tertiary">iframe 沙箱渲染区</div></div></div></div></Card>}

	      {/* ==== L7 Domain Component Previews ==== */}
	      {activeBiz==="l7-kanban"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">KanbanBoard · 看板拖拽</div><div className="grid grid-cols-3 gap-3"><div className="bg-bg-elevated/50 rounded-card p-2.5 space-y-2"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold text-text-secondary">待处理 <span className="text-text-tertiary font-normal">3</span></span><Plus size={11} className="text-text-tertiary"/></div>{["设计首页 UI","编写 API 文档","配置 CI/CD"].map((t,i)=><div key={i} className="rounded bg-bg-card border border-border p-2 text-[11px] text-text-primary hover:border-brand-500/30 cursor-grab transition-colors">{t}</div>)}</div><div className="bg-bg-elevated/50 rounded-card p-2.5 space-y-2"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold text-warning">进行中 <span className="text-text-tertiary font-normal">2</span></span><Plus size={11} className="text-text-tertiary"/></div>{["实现用户认证","数据看板开发"].map((t,i)=><div key={i} className="rounded bg-bg-card border border-border p-2 text-[11px] text-text-primary hover:border-brand-500/30 cursor-grab transition-colors">{t}</div>)}</div><div className="bg-bg-elevated/50 rounded-card p-2.5 space-y-2"><div className="flex items-center justify-between"><span className="text-[10px] font-semibold text-success">已完成 <span className="text-text-tertiary font-normal">2</span></span><Plus size={11} className="text-text-tertiary"/></div>{["数据库设计","技术选型文档"].map((t,i)=><div key={i} className="rounded bg-bg-card border border-border p-2 text-[11px] text-text-primary hover:border-brand-500/30 cursor-grab transition-colors line-through opacity-60">{t}</div>)}</div></div></Card>}
	      {activeBiz==="l7-datatable"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">DataTable · 排序筛选分页</div><div className="overflow-hidden rounded border border-border"><table className="w-full text-[11px]"><thead><tr className="bg-bg-elevated/50 border-b border-border">{[{l:"名称"},{l:"状态"},{l:"日期"},{l:"金额",right:true}].map(h=><th key={h.l} className={cn("px-3 py-2 font-medium text-text-secondary text-left",h.right&&"text-right")}>{h.l}<ArrowRight size={8} className="inline ml-0.5 text-text-tertiary rotate-90"/></th>)}</tr></thead><tbody>{[{n:"PO-2026-001",s:"已审批",d:"07-01",a:"¥42,800"},{n:"PO-2026-002",s:"待审批",d:"07-02",a:"¥18,500"},{n:"PO-2026-003",s:"已发货",d:"06-28",a:"¥63,200"},{n:"PO-2026-004",s:"已取消",d:"06-25",a:"¥9,100"}].map((r,i)=><tr key={i} className="border-b border-border/50 hover:bg-bg-elevated/30"><td className="px-3 py-2 font-mono text-text-primary">{r.n}</td><td className="px-3 py-2"><Badge variant={r.s==="已审批"?"success":r.s==="待审批"?"warning":r.s==="已发货"?"brand":"neutral"} size="sm">{r.s}</Badge></td><td className="px-3 py-2 text-text-tertiary">{r.d}</td><td className="px-3 py-2 text-right font-mono text-text-primary">{r.a}</td></tr>)}</tbody></table><div className="flex items-center justify-between px-3 py-2 border-t border-border text-[10px] text-text-tertiary"><span>共 4 条</span><div className="flex gap-1"><span className="px-1.5 py-0.5 rounded bg-bg-elevated">上一页</span><span className="px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-500">1</span><span className="px-1.5 py-0.5 rounded bg-bg-elevated">下一页</span></div></div></div></Card>}
	      {activeBiz==="l7-contact"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">ContactCard · 联系人卡片</div><div className="grid grid-cols-2 gap-3">{[{n:"张三",c:"明道科技",r:"采购总监",e:"zhang@mingdao.com",p:"138****6789",t:["VIP","长期合作"]},{n:"李四",c:"华远供应链",r:"销售经理",e:"li@huayuan.com",p:"139****8901",t:["新客户"]}].map(ct=><div key={ct.n} className="rounded-card border border-border bg-bg-card p-3 hover:shadow-sm transition-shadow cursor-pointer"><div className="flex items-start gap-2.5"><div className="w-9 h-9 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-500 font-semibold text-[12px] shrink-0">{ct.n[0]}</div><div className="flex-1 min-w-0"><div className="text-[12px] font-semibold text-text-primary">{ct.n}</div><div className="text-[10px] text-text-tertiary">{ct.r} · {ct.c}</div><div className="flex flex-wrap gap-1 mt-1.5">{ct.t.map(t=><span key={t} className="px-1.5 py-0.5 rounded bg-brand-500/5 text-brand-500 text-[9px] font-medium">{t}</span>)}</div><div className="space-y-0.5 mt-1.5">{[{i:Mail,l:ct.e},{i:Phone,l:ct.p}].map(({i:Icon,l},j)=><div key={j} className="flex items-center gap-1 text-[10px] text-text-tertiary"><Icon size={9}/>{l}</div>)}</div></div></div></div>)}</div></Card>}
	      {activeBiz==="l7-emptystate"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">EmptyState · 空状态 + CTA</div><div className="text-center py-10 space-y-4"><div className="w-16 h-16 mx-auto rounded-2xl bg-bg-elevated flex items-center justify-center"><Upload size={24} className="text-text-tertiary"/></div><div><div className="text-[14px] font-medium text-text-primary">暂无数据</div><div className="text-[11px] text-text-tertiary mt-1">还没有任何项目，点击下方按钮创建第一个</div></div><button className="px-4 py-2 rounded-button text-white text-[12px] font-medium" style={{background:colorHex}}>创建项目</button></div></Card>}
	      {activeBiz==="l7-error"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">ErrorBoundary · 错误边界 + 重试</div><div className="rounded-card border border-danger/30 bg-danger/5 p-5 text-center space-y-3"><AlertTriangle size={28} className="text-danger mx-auto"/><div><div className="text-[14px] font-medium text-text-primary">页面加载失败</div><div className="text-[11px] text-text-tertiary mt-1">网络连接异常，请检查后重试</div></div><div className="flex items-center justify-center gap-2"><button className="px-4 py-2 rounded-button text-white text-[12px] font-medium" style={{background:colorHex}}><RotateCcw size={11} className="inline mr-1"/>重试</button><button className="px-4 py-2 rounded-button border border-border text-[12px] text-text-secondary">返回首页</button></div></div></Card>}
	      {activeBiz==="l7-confirm"&&<Card className="p-4 space-y-3"><div className="text-[11px] font-medium text-text-secondary">ConfirmDialog · 危险操作确认</div><div className="rounded-card border border-border bg-bg-card p-5 max-w-sm mx-auto space-y-4"><div><div className="text-[14px] font-semibold text-text-primary">确认删除项目？</div><div className="text-[11px] text-text-tertiary mt-1">此操作不可撤销。项目「供应链优化方案」及其关联的 12 个任务将被永久删除。</div></div><div className="flex items-center justify-end gap-2"><button className="px-4 py-2 rounded-button border border-border text-[12px] text-text-secondary hover:bg-bg-hover">取消</button><button className="px-4 py-2 rounded-button bg-danger text-white text-[12px] font-medium hover:bg-danger/90">确认删除</button></div></div></Card>}
	    </div>
	  </div>);
	}
