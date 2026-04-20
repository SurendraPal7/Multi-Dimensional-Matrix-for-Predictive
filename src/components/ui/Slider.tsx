"use client";

import React from "react";
import { cn } from "@/lib/utils";

import { HelpCircle } from "lucide-react";

interface SliderProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  description?: string;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  min = 0,
  max = 10,
  onChange,
  description,
}) => {
  return (
    <div className="space-y-2 group">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1.5 cursor-help" title={description}>
          <label className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors cursor-help">
            {label}
          </label>
          <HelpCircle className="w-3 h-3 text-slate-500 group-hover:text-indigo-400 transition-colors" />
        </div>
        <span className="text-xs font-bold px-2 py-1 rounded bg-white/10 text-indigo-400">
          {value.toFixed(1)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={0.1}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-slate-700/50 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400 transition-all"
      />
      {description && (
        <p className="text-[10px] text-slate-500 italic">{description}</p>
      )}
    </div>
  );
};
