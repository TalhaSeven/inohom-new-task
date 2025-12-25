'use client';

import React from 'react';
import { ScenarioControl } from '@/types';
import ScenarioItem from './ScenarioItem';

interface RightPanelProps {
  scenarioControls: ScenarioControl[];
  onMoveUp: (scenarioId: string) => void;
  onMoveDown: (scenarioId: string) => void;
  onDelete: (scenarioId: string) => void;
  onDelayChange: (scenarioId: string, delta: number) => void;
}

export default function RightPanel({
  scenarioControls,
  onMoveUp,
  onMoveDown,
  onDelete,
  onDelayChange,
}: RightPanelProps) {
  const sortedControls = [...scenarioControls].sort((a, b) => a.order - b.order);

  return (
    <div className="flex flex-col h-full bg-slate-900/30">
      <div className="px-4 py-3 bg-slate-800/50 border-b border-slate-700">
        <h2 className="text-sm font-medium text-slate-400 uppercase tracking-wider">
          Senaryo Kontrolleri ({scenarioControls.length})
        </h2>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-800">
        {sortedControls.length === 0 ? (
          <div className="flex items-center justify-center h-full text-slate-500">
            <div className="text-center">
              <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <p>Sol panelden kontrol ekleyin</p>
            </div>
          </div>
        ) : (
          sortedControls.map((control, index) => (
            <ScenarioItem
              key={control.scenarioId}
              control={control}
              isFirst={index === 0}
              isLast={index === sortedControls.length - 1}
              onMoveUp={onMoveUp}
              onMoveDown={onMoveDown}
              onDelete={onDelete}
              onDelayChange={onDelayChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
