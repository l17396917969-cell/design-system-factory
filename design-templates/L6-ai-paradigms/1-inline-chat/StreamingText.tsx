// StreamingText · L6 范式1 对话内联
// Token: {{primaryColor}} {{fontSans}} {{fontMono}} {{radiusCard}}

"use client";

import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";

interface StreamingTextProps {
  content: string;
  streaming?: boolean;
  speed?: number;       // ms per character
  className?: string;
}

export function StreamingText({ content, streaming, speed = 15, className }: StreamingTextProps) {
  const [displayed, setDisplayed] = useState(streaming ? "" : content);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!streaming) { setDisplayed(content); return; }
    setDisplayed("");
    let i = 0;
    const t = setInterval(() => { i++; setDisplayed(content.slice(0, i)); if (i >= content.length) clearInterval(t); }, speed);
    return () => clearInterval(t);
  }, [content, streaming, speed]);

  return (
    <div ref={containerRef} className={cn("text-[14px] leading-relaxed text-text-primary font-{{fontSans}}", className)}>
      <ReactMarkdown
        components={{
          code: ({ className: cls, children, ...props }: any) => {
            const isInline = !cls;
            return isInline
              ? <code className="px-1 py-0.5 rounded-{{radiusCard}} bg-bg-elevated text-[13px] font-{{fontMono}} text-{{primaryColor}}" {...props}>{children}</code>
              : <pre className="rounded-{{radiusCard}} border border-border bg-bg-elevated p-3 overflow-x-auto text-[12px] font-{{fontMono}}"><code className={cls} {...props}>{children}</code></pre>;
          },
          table: ({ children }: any) => <div className="overflow-x-auto my-2"><table className="w-full text-left border-collapse">{children}</table></div>,
          th: ({ children }: any) => <th className="border border-border px-3 py-1.5 text-[11px] font-semibold text-text-tertiary bg-bg-elevated">{children}</th>,
          td: ({ children }: any) => <td className="border border-border px-3 py-1.5 text-[13px] text-text-secondary">{children}</td>,
        }}
      >
        {displayed}
      </ReactMarkdown>
      {streaming && displayed.length < content.length && (
        <span className="inline-block w-[2px] h-[1.1em] bg-{{primaryColor}} ml-0.5 align-text-bottom animate-blink" />
      )}
    </div>
  );
}
