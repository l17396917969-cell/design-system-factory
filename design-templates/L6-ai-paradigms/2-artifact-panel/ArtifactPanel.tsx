// ArtifactPanel · L6 范式2 核心组件
// 右侧产物面板：多类型渲染 + 版本切换 + iframe 沙箱
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{fontMono}} {{hoverDuration}}

"use client";

import { useState, ReactNode } from "react";
import { X, Maximize2, Minimize2, Copy, RotateCcw, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

type ArtifactType = "html" | "svg" | "markdown" | "react";

interface ArtifactPanelProps {
  open: boolean;
  onClose: () => void;
  title: string;
  type: ArtifactType;
  content: string;
  versions?: { version: string; content: string }[];
  onCopy?: () => void;
  className?: string;
}

export function ArtifactPanel({ open, onClose, title, type, content, versions, onCopy, className }: ArtifactPanelProps) {
  const [activeVersion, setActiveVersion] = useState(versions?.length ? versions.length - 1 : 0);
  const [fullscreen, setFullscreen] = useState(false);
  if (!open) return null;

  const currentContent = versions?.[activeVersion]?.content ?? content;

  return (
    <div className={cn("flex flex-col border-l border-border bg-{{bgCard}} font-{{fontSans}}", fullscreen ? "fixed inset-0 z-50" : "w-[480px] h-full", className)}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[12px] font-medium text-text-primary truncate">{title}</span>
          {versions && <span className="text-[10px] text-text-tertiary font-{{fontMono}}">v{activeVersion+1}/{versions.length}</span>}
        </div>
        <div className="flex items-center gap-1">
          {versions && versions.map((v, i) => (
            <button key={v.version} onClick={() => setActiveVersion(i)} className={cn("px-2 py-0.5 text-[10px] rounded-{{radiusButton}} transition-colors duration-{{hoverDuration}}", i === activeVersion ? "bg-{{primaryColor}}/10 text-{{primaryColor}} font-medium" : "text-text-tertiary hover:bg-bg-hover")}>{v.version}</button>
          ))}
          <button onClick={onCopy} className="p-1.5 text-text-tertiary hover:text-text-secondary rounded hover:bg-bg-hover transition-colors"><Copy size={13} /></button>
          <button onClick={() => setFullscreen(!fullscreen)} className="p-1.5 text-text-tertiary hover:text-text-secondary rounded hover:bg-bg-hover transition-colors">{fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}</button>
          <button onClick={onClose} className="p-1.5 text-text-tertiary hover:text-text-secondary rounded hover:bg-bg-hover transition-colors"><X size={13} /></button>
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        {type === "html" && <iframe srcDoc={currentContent} className="w-full h-full border-0 rounded-{{radiusCard}}" sandbox="allow-scripts" title={title} />}
        {type === "markdown" && <div className="prose prose-sm text-text-secondary whitespace-pre-wrap font-{{fontMono}} text-[13px] leading-relaxed">{currentContent}</div>}
        {type === "svg" && <div className="flex items-center justify-center h-full" dangerouslySetInnerHTML={{__html: currentContent}} />}
      </div>
      {/* Footer */}
      <div className="px-4 py-2 border-t border-border text-[10px] text-text-tertiary flex items-center justify-between shrink-0">
        <span>AI 生成</span>
        <button className="flex items-center gap-1 hover:text-text-secondary transition-colors"><ExternalLink size={10} /> 新窗口打开</button>
      </div>
    </div>
  );
}
