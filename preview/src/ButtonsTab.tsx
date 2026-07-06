import { useState } from "react";
import { Check, Clock, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const STYLES = [
  { id:"primary", label:"Primary", desc:"主操作按钮", cat:"标准" },
  { id:"secondary", label:"Secondary", desc:"次要操作", cat:"标准" },
  { id:"outline", label:"Outline", desc:"描边轮廓", cat:"标准" },
  { id:"ghost", label:"Ghost", desc:"幽灵透明", cat:"标准" },
  { id:"danger", label:"Danger", desc:"危险/删除", cat:"语义" },
  { id:"success", label:"Success", desc:"成功/确认", cat:"语义" },
  { id:"warning", label:"Warning", desc:"警告/注意", cat:"语义" },
  { id:"link", label:"Link", desc:"链接文本", cat:"文本" },
  { id:"gradient", label:"Gradient", desc:"渐变背景", cat:"视觉" },
  { id:"glow", label:"Glow", desc:"发光效果", cat:"视觉" },
  { id:"glass", label:"Glass", desc:"玻璃态", cat:"视觉" },
  { id:"neubrutalism", label:"Neubrutalism", desc:"粗边框+阴影", cat:"视觉" },
  { id:"icon", label:"Icon", desc:"纯图标方块", cat:"特殊" },
  { id:"loading", label:"Loading", desc:"加载中", cat:"特殊" },
  { id:"split", label:"Split", desc:"分裂按钮", cat:"特殊" },
];

const szMap: Record<string,string> = {xs:"h-6 px-2 text-[11px]",sm:"h-8 px-3 text-xs",md:"h-10 px-4 text-sm",lg:"h-12 px-6 text-[15px]"};

// Map our style IDs to real Button component props
const btnVariantMap: Record<string, "primary"|"secondary"|"ghost"|"danger"|"outline"> = {
  primary:"primary", secondary:"secondary", outline:"outline", ghost:"ghost", danger:"danger",
};

function BtnPreview({ variant, radius, size, colorHex, state }: { variant:string; radius:number; size:string; colorHex:string; state?: "normal"|"disabled"|"loading" }) {
  const r = variant==="icon"?9999:variant==="neubrutalism"?2:radius;

  // Standard variants — use the REAL Button component
  if (btnVariantMap[variant]) {
    return <Button variant={btnVariantMap[variant]} size={size as any} style={{borderRadius:r}} disabled={state==="disabled"} loading={state==="loading"}>Button</Button>;
  }

  const isDis = state==="disabled"; const isLoad = state==="loading";
  // Icon
  if (variant==="icon") return <Button variant="secondary" size={size as any} disabled={isDis} loading={isLoad} style={{borderRadius:r,width:size==="xs"?24:size==="sm"?28:size==="lg"?44:36,height:size==="xs"?24:size==="sm"?28:size==="lg"?44:36,padding:0}}><Clock size={size==="xs"?10:size==="sm"?12:size==="lg"?18:14}/></Button>;
  // Loading
  if (variant==="loading") return <Button variant="primary" size={size as any} loading style={{borderRadius:r,background:colorHex,borderColor:colorHex}}>Saving...</Button>;
  // Special variants
  const disStyle: any = isDis?{opacity:0.3,cursor:"not-allowed"}:{};
  const loadEl = isLoad?<span className="animate-spin mr-1 inline-block w-3 h-3 border-2 border-current/30 border-t-current rounded-full"/>:null;
  const szCls = szMap[size]||szMap.md;
  if (variant==="success") return <button className={cn("inline-flex items-center justify-center font-medium rounded-button",szCls)} style={{borderRadius:r,background:"#10B98115",color:"#10B981",border:"1px solid #10B98130",...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="warning") return <button className={cn("inline-flex items-center justify-center font-medium rounded-button",szCls)} style={{borderRadius:r,background:"#D9770615",color:"#D97706",border:"1px solid #D9770630",...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="link") return <button className={cn("inline-flex items-center justify-center font-medium underline decoration-1 underline-offset-2",szCls)} style={{borderRadius:r,color:colorHex,...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="gradient") return <button className={cn("inline-flex items-center justify-center font-medium text-white shadow-sm rounded-button",szCls)} style={{borderRadius:r,background:`linear-gradient(135deg,${colorHex},${colorHex}dd)`,border:"none",...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="glow") return <button className={cn("inline-flex items-center justify-center font-medium text-white rounded-button",szCls)} style={{borderRadius:r,background:colorHex,boxShadow:`0 0 14px ${colorHex}70`,border:"none",...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="glass") return <button className={cn("inline-flex items-center justify-center font-medium text-text-primary rounded-button",szCls)} style={{borderRadius:r,background:"rgba(255,255,255,0.03)",backdropFilter:"blur(12px)",border:"1px solid rgba(255,255,255,0.08)",...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="neubrutalism") return <button className={cn("inline-flex items-center justify-center font-bold text-text-primary overflow-visible rounded-button",szCls)} style={{borderRadius:r,background:colorHex,boxShadow:`3px 3px 0px 0px rgba(0,0,0,0.8)`,border:`2px solid rgba(0,0,0,0.8)`,...disStyle}} disabled={isDis}>{loadEl}Button</button>;
  if (variant==="split") return <span className="inline-flex" style={disStyle}><button className={cn("inline-flex items-center justify-center font-medium text-white rounded-r-none",szCls)} style={{borderRadius:`${r===9999?9999:r}px 0 0 ${r===9999?9999:r}px`,background:colorHex,border:"none"}} disabled={isDis}>Save</button><button className={cn("inline-flex items-center justify-center font-medium text-white rounded-l-none",szCls)} style={{borderRadius:`0 ${r===9999?9999:r}px ${r===9999?9999:r}px 0`,background:colorHex,border:"none",borderLeft:"1px solid rgba(255,255,255,0.3)",padding:"0 6px"}} disabled={isDis}><ChevronDown size={size==="xs"?10:size==="sm"?11:size==="lg"?14:12}/></button></span>;

  return <Button variant="primary" size={size as any} style={{borderRadius:r}}>Button</Button>;
}

export default function ButtonsTab({ colorHex, btnVariants, toggleBtnVariant, btnRadius, setBtnRadius, btnSizes, toggleBtnSize }: {
  colorHex:string; btnVariants:Set<string>; toggleBtnVariant:(v:string)=>void;
  btnRadius:number; setBtnRadius:(r:number)=>void; btnSizes:Set<string>; toggleBtnSize:(s:string)=>void;
}) {
  const [activeStyle, setActiveStyle] = useState("primary");
  const [activeSize, setActiveSize] = useState("md");
  const aR = btnRadius; const aSz = activeSize;
  const cats = [...new Set(STYLES.map(s=>s.cat))];

  return (<div className="flex gap-0 min-h-[500px]">
    {/* Left: Style list — click to preview, checkbox to include in system */}
    <div className="w-[220px] shrink-0 border-r border-border pr-3 overflow-y-auto space-y-3">
      <div className="text-[11px] font-semibold text-text-tertiary uppercase tracking-wider px-1">按钮变体 ({btnVariants.size}/15)</div>
      <p className="text-[10px] text-text-tertiary px-1 leading-relaxed">大多系统需 5-8 种变体。点击预览效果，勾选加入设计系统。</p>
      {cats.map(cat=>(<div key={cat}>
        <div className="text-[10px] text-text-tertiary uppercase tracking-wide mb-1 px-1">{cat}</div>
        {STYLES.filter(s=>s.cat===cat).map(s=>{const sel=activeStyle===s.id;const picked=btnVariants.has(s.id);
          return(<div key={s.id} className={cn("flex items-center gap-2 px-1.5 py-1 rounded-button cursor-pointer transition-colors",sel?"bg-brand-500/10":"hover:bg-bg-hover/50")}>
            <input type="checkbox" checked={picked} onChange={()=>toggleBtnVariant(s.id)} className="w-3 h-3 rounded accent-brand-500 shrink-0" />
            <button onClick={()=>setActiveStyle(s.id)} className="flex-1 text-left text-[12px] transition-colors truncate" title={s.desc}>{s.label}</button>
          </div>);
        })}
      </div>))}
      <div className="pt-2 border-t border-border/50 space-y-1 px-1">
        <button onClick={()=>STYLES.slice(0,5).forEach(v=>toggleBtnVariant(v.id))} className="block text-[10px] text-brand-500 hover:underline">重置为基础5种</button>
        <button onClick={()=>STYLES.forEach(v=>toggleBtnVariant(v.id))} className="block text-[10px] text-text-tertiary hover:underline">全选/取消</button>
      </div>
    </div>

    {/* Right: Preview + Config */}
    <div className="flex-1 pl-6 space-y-6">
      <h2 className="text-[16px] font-semibold text-text-primary">按钮 · {STYLES.find(s=>s.id===activeStyle)?.label}</h2>

      {/* Radius + Size config */}
      <div className="card rounded-card border border-border bg-bg-card p-4 space-y-3">
        <div className="flex items-center gap-6 flex-wrap">
          <div className="flex-1 min-w-[160px]">
            <label className="text-[11px] text-text-tertiary mb-1 block">圆角: {aR}px</label>
            <div className="flex items-center gap-2">
              {[2,4,6,8,12,16,24].map(r=>(<button key={r} onClick={()=>setBtnRadius(r)} className={cn("w-8 h-6 rounded-button text-[10px] font-medium border transition-all",aR===r?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{r}</button>))}
            </div>
          </div>
          <div>
            <label className="text-[11px] text-text-tertiary mb-1 block">尺寸</label>
            <div className="flex gap-1">{(["xs","sm","md","lg"] as const).map(s=>(<button key={s} onClick={()=>setActiveSize(s)} className={cn("px-2.5 py-1 rounded-button text-[11px] border transition-all",aSz===s?"border-brand-500 bg-brand-500/10 text-brand-600":"border-border text-text-tertiary hover:bg-bg-hover")}>{s}</button>))}</div>
          </div>
        </div>
        <label className="flex items-center gap-2 text-[11px] cursor-pointer">
          <input type="checkbox" checked={btnVariants.has(activeStyle)} onChange={()=>toggleBtnVariant(activeStyle)} className="rounded" />
          将此样式加入设计系统
        </label>
      </div>

      {/* States preview */}
      <div className="card rounded-card border border-border bg-bg-card p-5 space-y-4">
        <div className="text-[12px] font-medium text-text-primary">状态预览 · {activeStyle} · {aR}px · {aSz}</div>
        <div className="flex items-center gap-4 flex-wrap">
          <div className="text-center space-y-1">
            <BtnPreview variant={activeStyle} radius={aR} size={aSz} colorHex={colorHex} />
            <div className="text-[10px] text-text-tertiary">Normal</div>
          </div>
          <div className="text-center space-y-1">
            <BtnPreview variant={activeStyle} radius={aR} size={aSz} colorHex={colorHex} />
            <div className="text-[10px] text-text-tertiary">Hover</div>
          </div>
          <div className="text-center space-y-1">
            <BtnPreview variant={activeStyle} radius={aR} size={aSz} colorHex={colorHex} state="disabled" />
            <div className="text-[10px] text-text-tertiary">Disabled</div>
          </div>
          {activeStyle!=="loading"&&<div className="text-center space-y-1">
            <BtnPreview variant={activeStyle} radius={aR} size={aSz} colorHex={colorHex} state="loading" />
            <div className="text-[10px] text-text-tertiary">Loading</div>
          </div>}
        </div>
      </div>

    </div>
  </div>);
}

const ALL_VARIANTS = STYLES;
