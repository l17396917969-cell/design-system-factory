// MicroAppFrame · L6 范式8 嵌入式微应用
// iframe 沙箱 + 工具栏（部署/分享/版本/全屏）
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{fontMono}} {{hoverDuration}}

"use client";

import { useState, useRef, useCallback } from "react";
import { Maximize2, Minimize2, ExternalLink, RotateCcw, Share2, Check, Loader2, AlertTriangle, Wifi, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";

type AppStatus = "loading" | "ready" | "error";

interface MicroAppFrameProps {
  src: string;
  title?: string;
  version?: string;
  status?: AppStatus;
  sandbox?: string;
  onReload?: () => void;
  onShare?: () => void;
  onOpenExternal?: () => void;
  className?: string;
}

const statusIcon: Record<AppStatus, any> = { loading: Loader2, ready: Wifi, error: WifiOff };
const statusColor: Record<AppStatus, string> = { loading: "text-{{primaryColor}}", ready: "text-success", error: "text-danger" };
const statusLabel: Record<AppStatus, string> = { loading: "加载中...", ready: "就绪", error: "加载失败" };

export function MicroAppFrame({ src, title = "Micro App", version, status = "loading", sandbox = "allow-scripts allow-same-origin allow-forms allow-popups", onReload, onShare, onOpenExternal, className }: MicroAppFrameProps) {
  const [fullscreen, setFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const handleReload = useCallback(() => {
    if (iframeRef.current) {
      iframeRef.current.src = src;
    }
    onReload?.();
  }, [src, onReload]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(src);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const StatusIcon = statusIcon[status];

  return (
    <div className={cn(
      "rounded-{{radiusCard}} border border-border overflow-hidden font-{{fontSans}}",
      fullscreen ? "fixed inset-4 z-50 shadow-2xl" : "relative",
      className
    )}>
      {/* Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 bg-bg-elevated border-b border-border">
        <div className="flex items-center gap-2.5 min-w-0">
          <StatusIcon size={13} className={cn(statusColor[status], status === "loading" && "animate-spin")} />
          <span className="text-[12px] font-medium text-text-primary truncate">{title}</span>
          {version && (
            <span className="text-[10px] text-text-tertiary font-{{fontMono}} bg-bg-app px-1.5 py-0.5 rounded shrink-0">v{version}</span>
          )}
          <span className={cn("text-[10px] px-1.5 py-0.5 rounded-full",
            status === "ready" ? "bg-success/10 text-success" :
            status === "loading" ? "bg-{{primaryColor}}/10 text-{{primaryColor}}" :
            "bg-danger/10 text-danger"
          )}>{statusLabel[status]}</span>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={handleCopyLink} className="p-1.5 rounded hover:bg-bg-hover text-text-tertiary hover:text-text-secondary transition-colors duration-{{hoverDuration}}" title="复制链接">
            {copied ? <Check size={13} className="text-success" /> : <Share2 size={13} />}
          </button>
          <button onClick={handleReload} className="p-1.5 rounded hover:bg-bg-hover text-text-tertiary hover:text-text-secondary transition-colors duration-{{hoverDuration}}" title="刷新">
            <RotateCcw size={13} />
          </button>
          {onOpenExternal && (
            <button onClick={onOpenExternal} className="p-1.5 rounded hover:bg-bg-hover text-text-tertiary hover:text-text-secondary transition-colors duration-{{hoverDuration}}" title="新窗口打开">
              <ExternalLink size={13} />
            </button>
          )}
          <button onClick={() => setFullscreen(!fullscreen)} className="p-1.5 rounded hover:bg-bg-hover text-text-tertiary hover:text-text-secondary transition-colors duration-{{hoverDuration}}" title={fullscreen ? "退出全屏" : "全屏"}>
            {fullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative bg-white" style={{ height: fullscreen ? "calc(100% - 41px)" : 400 }}>
        {status === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-app">
            <div className="flex flex-col items-center gap-3">
              <Loader2 size={24} className="text-{{primaryColor}} animate-spin" />
              <span className="text-[13px] text-text-tertiary">正在加载微应用...</span>
            </div>
          </div>
        )}
        {status === "error" && (
          <div className="absolute inset-0 flex items-center justify-center bg-bg-app">
            <div className="flex flex-col items-center gap-3">
              <AlertTriangle size={24} className="text-danger" />
              <span className="text-[13px] text-text-secondary">微应用加载失败</span>
              <button onClick={handleReload} className="px-3 py-1.5 rounded-{{radiusCard}} bg-{{primaryColor}} text-white text-[12px] font-medium hover:bg-{{primaryColor}}/90 transition-colors duration-{{hoverDuration}}">
                重试
              </button>
            </div>
          </div>
        )}
        <iframe
          ref={iframeRef}
          src={src}
          sandbox={sandbox}
          title={title}
          className={cn("w-full h-full border-0", status !== "ready" && "invisible")}
          onLoad={() => {}}
        />
      </div>
    </div>
  );
}
