"use client";

import { motion } from "framer-motion";
import { useDraggable } from "@dnd-kit/core";
import type { ReactNode } from "react";

export type WindowId = "profile" | "about" | "work" | "faq" | "links" | "contact";

interface WindowProps {
  id: WindowId;
  title: string;
  zIndex: number;
  isMobile: boolean;
  baseX: number;
  baseY: number;
  width?: string;
  height?: string;
  isDraggable?: boolean;
  isClosable?: boolean;
  centered?: boolean;
  flexFlow?: boolean;
  onFocus: () => void;
  onClose: () => void;
  children: ReactNode;
}

export default function Window({
  id,
  title,
  zIndex,
  isMobile,
  baseX,
  baseY,
  width = "480px",
  height = "520px",
  isDraggable = true,
  isClosable = true,
  centered = false,
  flexFlow = false,
  onFocus,
  onClose,
  children,
}: WindowProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id, disabled: !isDraggable || isMobile });

  const x = baseX + (transform ? transform.x : 0);
  const y = baseY + (transform ? transform.y : 0);

  if (isMobile) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        onClick={isClosable ? onClose : undefined}
      >
        <div
          className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-chrome/15 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
          onClick={(e) => e.stopPropagation()}
        >
          <TitleBar title={title} onClose={onClose} isClosable={isClosable} />
          <div
            className={
              flexFlow
                ? `flex flex-col overflow-hidden p-6 ${centered ? "items-center justify-center" : ""}`
                : `grid overflow-y-auto p-6 ${centered ? "place-items-center" : ""}`
            }
            style={{ height: height }}
          >
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={setNodeRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      style={{ x, y, zIndex, width: width }}
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none rounded-xl border border-chrome/15 bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)] ${
        isDragging ? "cursor-grabbing" : isDraggable ? "cursor-grab" : "cursor-default"
      }`}
      onPointerDown={onFocus}
    >
      <TitleBar
        title={title}
        onClose={onClose}
        isClosable={isClosable}
        {...(isDraggable ? { ...listeners, ...attributes } : {})}
      />
      <div
        className={
          flexFlow
            ? `flex flex-col overflow-hidden p-6 ${centered ? "items-center justify-center" : ""}`
            : `grid overflow-y-auto p-6 ${centered ? "place-items-center" : ""}`
        }
        style={{ height: height }}
      >
        {children}
      </div>
    </motion.div>
  );
}

function TitleBar({
  title,
  onClose,
  isClosable,
  ...dragProps
}: {
  title: string;
  onClose: () => void;
  isClosable: boolean;
} & Record<string, unknown>) {
  return (
    <div
      {...dragProps}
      className="pointer-events-auto flex items-center gap-3 rounded-t-lg bg-chrome px-6 py-3"
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          if (isClosable) onClose();
        }}
        onPointerDown={(e) => e.stopPropagation()}
        className={`h-3 w-3 shrink-0 rounded-full bg-dotred transition-colors ${
          isClosable
            ? "cursor-pointer hover:brightness-110"
            : "cursor-default opacity-40"
        }`}
        aria-label={isClosable ? `Close ${title}` : undefined}
      />
      <span className="font-mono text-sm font-medium tracking-wide text-surface/90">
        {title}
      </span>
    </div>
  );
}