// ErrorBoundary · L7 通用业务组件
// Token: {{primaryColor}} {{fontSans}} {{radiusCard}}

"use client";

import { Component, ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props { children: ReactNode; fallback?: ReactNode; onReset?: () => void; }
interface State { hasError: boolean; error?: Error; }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State { return { hasError: true, error }; }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center font-{{fontSans}}">
          <div className="w-16 h-16 rounded-2xl bg-danger/10 border border-danger/20 flex items-center justify-center mb-4">
            <AlertTriangle size={28} className="text-danger" />
          </div>
          <h3 className="text-[15px] font-semibold text-text-primary mb-1.5">出错了</h3>
          <p className="text-[13px] text-text-tertiary max-w-sm mb-4">{this.state.error?.message || "组件渲染异常"}</p>
          <Button variant="outline" size="sm" onClick={() => { this.setState({ hasError: false }); this.props.onReset?.(); }}>
            <RotateCcw size={13} /> 重试
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
