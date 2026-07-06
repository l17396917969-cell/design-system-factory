// File Upload · L5 基础组件
// Drag-drop zone + click-to-browse + file list + progress
// Token: {{primaryColor}} {{radiusCard}} {{radiusButton}} {{fontSans}} {{hoverDuration}}

"use client";

import { useState, useRef, DragEvent } from "react";
import { Upload, File, X, Check, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileItem { name: string; size: number; status: "uploading" | "done" | "error"; progress?: number; }

interface FileUploadProps {
  accept?: string;
  maxSize?: number; // bytes
  maxFiles?: number;
  onUpload?: (files: FileList) => void;
  files?: FileItem[];
  onRemove?: (index: number) => void;
  disabled?: boolean;
  className?: string;
}

function formatSize(bytes: number) { return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)}MB` : `${(bytes / 1024).toFixed(0)}KB`; }

export function FileUpload({ accept, maxSize, maxFiles, onUpload, files = [], onRemove, disabled, className }: FileUploadProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const overLimit = maxFiles && files.length >= maxFiles;

  const handleDrop = (e: DragEvent) => {
    e.preventDefault(); setDragging(false);
    if (disabled || overLimit) return;
    onUpload?.(e.dataTransfer.files);
  };

  return (
    <div className={cn("space-y-3 font-{{fontSans}}", className)}>
      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        onClick={() => !overLimit && inputRef.current?.click()}
        className={cn(
          "relative rounded-{{radiusCard}} border-2 border-dashed p-8 text-center cursor-pointer transition-all duration-{{hoverDuration}}",
          disabled && "opacity-40 cursor-not-allowed",
          dragging ? "border-{{primaryColor}} bg-{{primaryColor}}/5 scale-[1.02]" : "border-border hover:border-{{primaryColor}}/50 hover:bg-bg-elevated",
          overLimit && "opacity-40 cursor-not-allowed"
        )}
      >
        <Upload size={28} className={cn("mx-auto mb-2", dragging ? "text-{{primaryColor}}" : "text-text-tertiary")} />
        <div className="text-[13px] text-text-secondary font-medium">
          {dragging ? "释放文件以上传" : overLimit ? `已达上限（${maxFiles} 个文件）` : "拖拽文件到这里或点击上传"}
        </div>
        <div className="text-[11px] text-text-tertiary mt-1">
          {accept ? `支持: ${accept}` : "支持所有文件类型"}
          {maxSize && ` · 单文件最大 ${formatSize(maxSize)}`}
        </div>
        <input ref={inputRef} type="file" accept={accept} multiple className="hidden" disabled={disabled || overLimit}
          onChange={(e) => { if (e.target.files) onUpload?.(e.target.files); e.target.value = ""; }} />
      </div>

      {/* File list */}
      {files.length > 0 && (
        <div className="space-y-1.5">
          {files.map((file, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2.5 rounded-{{radiusButton}} bg-bg-elevated border border-border">
              <File size={14} className={cn("shrink-0", file.status === "error" ? "text-danger" : "text-text-tertiary")} />
              <div className="flex-1 min-w-0">
                <div className="text-[12px] text-text-primary truncate">{file.name}</div>
                <div className="text-[10px] text-text-tertiary">{formatSize(file.size)}</div>
              </div>
              {file.status === "uploading" && <div className="text-[10px] text-{{primaryColor}} font-medium">{file.progress ?? 0}%</div>}
              {file.status === "done" && <Check size={14} className="text-success" />}
              {file.status === "error" && <AlertTriangle size={14} className="text-danger" />}
              {onRemove && <button onClick={() => onRemove(i)} className="text-text-tertiary hover:text-text-secondary p-0.5"><X size={13} /></button>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
