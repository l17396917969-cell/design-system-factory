// Dialog · L5 基础组件
// Token: {{radiusSheet}} {{bgCard}} {{primaryColor}} {{hoverDuration}}
// Radix Dialog + Framer Motion 动画
// Sizes: sm(400px) / md(560px) / lg(720px)
// Slots: Dialog / Trigger / Content / Title / Description / Close / Footer

"use client";

import { ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const sizeStyles = { sm: "max-w-[400px]", md: "max-w-[560px]", lg: "max-w-[720px]" };

interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  size?: keyof typeof sizeStyles;
  children: ReactNode;
}

export function Dialog({ open, onOpenChange, size = "md", children }: DialogProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <DialogPrimitive.Portal forceMount>
            <DialogPrimitive.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              />
            </DialogPrimitive.Overlay>
            <DialogPrimitive.Content asChild>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
                className={cn(
                  "fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full",
                  "rounded-{{radiusSheet}} border border-border bg-{{bgCard}} shadow-2xl",
                  sizeStyles[size]
                )}
              >
                {children}
              </motion.div>
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        )}
      </AnimatePresence>
    </DialogPrimitive.Root>
  );
}

export function DialogTrigger({ children, ...props }: DialogPrimitive.DialogTriggerProps) {
  return <DialogPrimitive.Trigger asChild {...props}>{children}</DialogPrimitive.Trigger>;
}

export function DialogTitle({ className, children, ...props }: DialogPrimitive.DialogTitleProps) {
  return <DialogPrimitive.Title className={cn("text-[16px] font-semibold text-text-primary", className)} {...props}>{children}</DialogPrimitive.Title>;
}

export function DialogDescription({ className, children, ...props }: DialogPrimitive.DialogDescriptionProps) {
  return <DialogPrimitive.Description className={cn("text-[13px] text-text-tertiary", className)} {...props}>{children}</DialogPrimitive.Description>;
}

export function DialogHeader({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex items-start justify-between px-6 pt-6 pb-2", className)}>
      <div className="space-y-1">{children}</div>
      <DialogPrimitive.Close className="rounded-{{radiusButton}} p-1.5 text-text-tertiary hover:text-text-secondary hover:bg-bg-hover transition-colors duration-{{hoverDuration}}">
        <X size={16} />
      </DialogPrimitive.Close>
    </div>
  );
}

export function DialogBody({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("px-6 py-4", className)}>{children}</div>;
}

export function DialogFooter({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("flex items-center justify-end gap-2 px-6 pb-6 pt-2", className)}>{children}</div>;
}

export function DialogClose({ children, ...props }: DialogPrimitive.DialogCloseProps) {
  return <DialogPrimitive.Close asChild {...props}>{children}</DialogPrimitive.Close>;
}
