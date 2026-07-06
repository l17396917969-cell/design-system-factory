// ExecutableCell · L6 范式3 Notebook 单元格
// SQL/Python/Markdown 可执行单元格，含运行按钮+输出渲染+状态
// Token: {{primaryColor}} {{radiusCard}} {{fontSans}} {{fontMono}} {{hoverDuration}}

"use client";

import { useState, ReactNode } from "react";
import { Play, Loader2, Check, AlertTriangle, Copy, CheckCheck, Code, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

type CellType = "code" | "markdown" | "sql";
type CellStatus = "idle" | "running" | "success" | "error";

interface ExecutableCellProps {
  type?: CellType;
  code?: string;
  language?: string;
  output?: ReactNode;
  status?: CellStatus;
  duration?: number;
  errorMessage?: string;
  editable?: boolean;
  onRun?: (code: string) => void;
  className?: string;
}

const typeLabel: Record<CellType, string> = { code: "Code", markdown: "MD", sql: "SQL" };
const typeColor: Record<CellType, string> = { code: "bg-{{primaryColor}}/10 text-{{primaryColor}}", markdown: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400", sql: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400" };

export function ExecutableCell({ type = "code", code = "", language = "python", output, status = "idle", duration, errorMessage, editable = true, onRun, className }: ExecutableCellProps) {
  const [value, setValue] = useState(code);
  const [preview, setPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => { navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 2000); };

  return (
    <div className={cn("rounded-{{radiusCard}} border border-border overflow-hidden font-{{fontSans}}", className)}>
      {/* Cell Header */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-bg-elevated/50 border-b border-border/50">
        <div className="flex items-center gap-2">
          <span className={cn("text-[10px] font-semibold px-1.5 py-0.5 rounded", typeColor[type])}>{typeLabel[type]}</span>
          <span className="text-[10px] text-text-tertiary font-{{fontMono}}">{language}</span>
        </div>
        <div className="flex items-center gap-1">
          {type === "markdown" && (
            <button onClick={() => setPreview(!preview)} className={cn("p-1 rounded hover:bg-bg-hover transition-colors duration-{{hoverDuration}}", preview && "text-{{primaryColor}}")} title={preview ? "编辑" : "预览"}>
              {preview ? <Code size={13} /> : <Eye size={13} />}
            </button>
          )}
          <button onClick={handleCopy} className="p-1 rounded hover:bg-bg-hover text-text-tertiary transition-colors duration-{{hoverDuration}}" title="复制">
            {copied ? <CheckCheck size={13} className="text-success" /> : <Copy size={13} />}
          </button>
          <button onClick={() => onRun?.(value)} disabled={status === "running"} className={cn("p-1 rounded transition-colors duration-{{hoverDuration}}", status === "running" ? "text-text-tertiary cursor-not-allowed" : "text-{{primaryColor}} hover:bg-{{primaryColor}}/10")} title="运行 (Ctrl+Enter)">
            {status === "running" ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
          </button>
        </div>
      </div>

      {/* Code Area */}
      {!(type === "markdown" && preview) && (
        <div className="relative">
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            readOnly={!editable}
            rows={Math.max(3, value.split("\n").length)}
            className="w-full bg-transparent text-[13px] font-{{fontMono}} text-text-primary px-4 py-3 resize-none focus:outline-none placeholder:text-text-tertiary"
            placeholder={type === "sql" ? "SELECT * FROM ..." : type === "markdown" ? "## 标题\n\n正文内容..." : "# 输入代码..."}
            spellCheck={false}
          />
          <div className="absolute left-0 top-0 bottom-0 w-8 border-r border-border/30 flex flex-col items-center pt-3 text-[10px] text-text-tertiary font-{{fontMono}} select-none">
            {value.split("\n").map((_, i) => <span key={i} className="leading-[1.625rem]">{i + 1}</span>)}
          </div>
        </div>
      )}

      {/* Markdown Preview */}
      {type === "markdown" && preview && (
        <div className="px-4 py-3 text-[13px] text-text-primary prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: value.replace(/^### (.+)$/gm, '<h3 class="text-[15px] font-semibold mt-3 mb-1">$1</h3>').replace(/^## (.+)$/gm, '<h2 class="text-[17px] font-semibold mt-4 mb-2">$1</h2>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n\n/g, '<br/><br/>') }} />
      )}

      {/* Status Bar */}
      {status !== "idle" && (
        <div className={cn("flex items-center gap-2 px-3 py-1.5 border-t text-[11px]",
          status === "running" ? "border-{{primaryColor}}/20 bg-{{primaryColor}}/5" :
          status === "success" ? "border-success/20 bg-success/5" :
          "border-danger/20 bg-danger/5"
        )}>
          {status === "running" && <Loader2 size={11} className="text-{{primaryColor}} animate-spin" />}
          {status === "success" && <Check size={11} className="text-success" />}
          {status === "error" && <AlertTriangle size={11} className="text-danger" />}
          <span className={cn(
            status === "running" ? "text-{{primaryColor}}" : status === "success" ? "text-success" : "text-danger"
          )}>
            {status === "running" ? "执行中..." : status === "success" ? `完成` : "失败"}
          </span>
          {duration && <span className="text-text-tertiary font-{{fontMono}}">{duration}ms</span>}
        </div>
      )}

      {/* Output */}
      {(output || errorMessage) && (
        <div className="border-t border-border/50 bg-bg-app/30">
          {output && <div className="p-3 text-[13px] text-text-primary">{output}</div>}
          {errorMessage && <div className="p-3 text-[13px] text-danger whitespace-pre-wrap">{errorMessage}</div>}
        </div>
      )}
    </div>
  );
}
