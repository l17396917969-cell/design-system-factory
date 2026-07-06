// Sheet (Drawer) · L5 基础组件
// Radix Dialog + Framer Motion slide-in
// Positions: left / right / top / bottom  Sizes: sm/md/lg
// Token: {{radiusSheet}} {{bgCard}} {{hoverDuration}}

"use client";

import { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type SheetPosition = "left" | "right" | "top" | "bottom";
type SheetSize = "sm" | "md" | "lg";

const sizeMap: Record<SheetPosition, Record<SheetSize, string>> = {
  left: { sm: "w-80", md: "w-96", lg: "w-[480px]" },
  right: { sm: "w-80", md: "w-96", lg: "w-[480px]" },
  top: { sm: "h-40", md: "h-60", lg: "h-80" },
  bottom: { sm: "h-40", md: "h-60", lg: "h-80" },
};

const translateMap: Record<SheetPosition, { from: string; to: string }> = {
  left: { from: "-100%", to: "0" },
  right: { from: "100%", to: "0" },
  top: { from: "-100%", to: "0" },
  bottom: { from: "100%", to: "0" },
};

interface SheetProps {
  open: boolean;
  onClose: () => void;
  position?: SheetPosition;
  size?: SheetSize;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
}

import { motion, AnimatePresence } from "framer-motion";

export function Sheet({ open, onClose, position = "right", size = "md", title, children, footer }: SheetProps) {
  const isX = position === "left" || position === "right";
  const anim = translateMap[position];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm"
          />
          <motion.div
            initial={{ [isX ? "x" : "y"]: anim.from, opacity: 0.9 }}
            animate={{ [isX ? "x" : "y"]: anim.to, opacity: 1 }}
            exit={{ [isX ? "x" : "y"]: anim.from, opacity: 0.9 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className={cn(
              "fixed z-50 bg-{{bgCard}} border-border shadow-2xl",
              position === "left" && "left-0 top-0 h-full border-r rounded-r-{{radiusSheet}}",
              position === "right" && "right-0 top-0 h-full border-l rounded-l-{{radiusSheet}}",
              position === "top" && "top-0 left-0 w-full border-b rounded-b-{{radiusSheet}}",
              position === "bottom" && "bottom-0 left-0 w-full border-t rounded-t-{{radiusSheet}}",
              sizeMap[position][size]
            )}
          >
            {(title || onClose) && (
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border">
                {title && <h2 className="text-[15px] font-semibold text-text-primary">{title}</h2>}
                <button onClick={onClose} className="ml-auto p-1.5 rounded-{{radiusButton}} text-text-tertiary hover:text-text-secondary hover:bg-bg-hover transition-colors duration-{{hoverDuration}}">
                  <X size={16} />
                </button>
              </div>
            )}
            <div className="flex-1 overflow-auto p-5">{children}</div>
            {footer && <div className="border-t border-border p-4">{footer}</div>}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
