'use client';

import React from 'react';
import { ScenarioControl } from '@/types';

interface ScenarioItemProps {
  control: ScenarioControl;
  isFirst: boolean;
  isLast: boolean;
  onMoveUp: (scenarioId: string) => void;
  onMoveDown: (scenarioId: string) => void;
  onDelete: (scenarioId: string) => void;
  onDelayChange: (scenarioId: string, delta: number) => void;
}

export default function ScenarioItem({
  control,
  isFirst,
  isLast,
  onMoveUp,
  onMoveDown,
  onDelete,
  onDelayChange,
}: ScenarioItemProps) {
  const formatDelay = (seconds: number): string => {
    if (seconds === 0) return '00 sn';
    return `${seconds.toString().padStart(2, '0')} sn`;
  };

  return (
    <div className="bg-slate-800/80 border-b border-slate-700/50">
      {/* Delay Controls Row */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/50">
        <span className="text-xs text-slate-400 font-medium">Gecikme Süresi</span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => onDelayChange(control.scenarioId, -10)}
            className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-cyan-400 rounded text-xs font-medium transition-all"
          >
            -10
          </button>
          <button
            onClick={() => onDelayChange(control.scenarioId, -1)}
            className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-cyan-400 rounded text-xs font-medium transition-all"
          >
            -1
          </button>
          <span className="px-3 py-1 bg-slate-800 text-cyan-400 rounded text-xs font-medium min-w-[50px] text-center">
            {formatDelay(control.delay)}
          </span>
          <button
            onClick={() => onDelayChange(control.scenarioId, 1)}
            className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-cyan-400 rounded text-xs font-medium transition-all"
          >
            +1
          </button>
          <button
            onClick={() => onDelayChange(control.scenarioId, 10)}
            className="px-2 py-1 bg-slate-700 hover:bg-slate-600 text-cyan-400 rounded text-xs font-medium transition-all"
          >
            +10
          </button>
        </div>
      </div>

      {/* Control Row */}
      <div className="flex items-center gap-3 px-4 py-3">
        {/* Icon */}
        <div className="text-2xl w-10 flex justify-center">
          {control.icon}
        </div>

        {/* Name and Value */}
        <div className="flex-1">
          <span className="text-white font-medium">{control.name}</span>
          {control.type === 'temperature' && control.value && (
            <span className="ml-2 text-cyan-400 font-bold">{control.value.toFixed(1)}°</span>
          )}
          {control.type !== 'temperature' && (
            <span className="ml-2 text-slate-400">{control.status}</span>
          )}
        </div>

        {/* Move buttons */}
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onMoveUp(control.scenarioId)}
            disabled={isFirst}
            className={`w-7 h-7 flex items-center justify-center rounded transition-all ${
              isFirst
                ? 'bg-slate-700/50 text-slate-600 cursor-not-allowed'
                : 'bg-slate-700 hover:bg-cyan-600 text-cyan-400 hover:text-white'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
            </svg>
          </button>
          <button
            onClick={() => onMoveDown(control.scenarioId)}
            disabled={isLast}
            className={`w-7 h-7 flex items-center justify-center rounded transition-all ${
              isLast
                ? 'bg-slate-700/50 text-slate-600 cursor-not-allowed'
                : 'bg-slate-700 hover:bg-cyan-600 text-cyan-400 hover:text-white'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Delete button */}
        <button
          onClick={() => onDelete(control.scenarioId)}
          className="w-10 h-10 flex items-center justify-center bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white rounded-lg transition-all"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
