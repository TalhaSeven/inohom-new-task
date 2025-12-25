'use client';

import React from 'react';
import { Control } from '@/types';

interface ControlItemProps {
  control: Control;
  onAdd: (control: Control) => void;
  onToggle: (id: string) => void;
  onValueChange?: (id: string, value: number) => void;
}

export default function ControlItem({
  control,
  onAdd,
  onToggle,
  onValueChange,
}: ControlItemProps) {
  const isTemperature = control.type === 'temperature';

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-slate-800/80 border-b border-slate-700/50 hover:bg-slate-700/50 transition-all group">
      {/* Icon */}
      <div className="text-2xl w-10 flex justify-center">
        {control.icon}
      </div>

      {/* Name */}
      <div className="flex-1">
        <span className="text-white font-medium">{control.name}</span>
      </div>

      {/* Temperature Control or Status */}
      {isTemperature ? (
        <div className="flex items-center gap-2">
          <button
            onClick={() => onValueChange?.(control.id, (control.value || 20) - 0.5)}
            className="w-8 h-8 flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-cyan-400 rounded-lg transition-all text-xl font-bold"
          >
            −
          </button>
          <div className="w-16 text-center">
            <span className="text-2xl font-bold text-cyan-400">
              {(control.value || 20).toFixed(1)}
            </span>
          </div>
          <button
            onClick={() => onValueChange?.(control.id, (control.value || 20) + 0.5)}
            className="w-8 h-8 flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-cyan-400 rounded-lg transition-all text-xl font-bold"
          >
            +
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          {/* Status indicators */}
          <button
            onClick={() => onToggle(control.id)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium transition-all ${
              control.status === 1
                ? 'bg-slate-600 text-slate-400'
                : 'bg-cyan-500/20 text-cyan-400 ring-2 ring-cyan-500'
            }`}
          >
            I
          </button>
          <button
            onClick={() => onToggle(control.id)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg font-medium transition-all ${
              control.status === 0
                ? 'bg-slate-600 text-slate-400'
                : 'bg-cyan-500/20 text-cyan-400 ring-2 ring-cyan-500'
            }`}
          >
            0
          </button>
        </div>
      )}

      {/* Add Button */}
      <button
        onClick={() => onAdd(control)}
        className="px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-500 hover:to-cyan-600 text-white font-medium rounded-lg transition-all shadow-lg shadow-cyan-900/30 hover:shadow-cyan-900/50 opacity-80 group-hover:opacity-100"
      >
        EKLE
      </button>
    </div>
  );
}
