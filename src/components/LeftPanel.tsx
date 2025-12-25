'use client';

import React from 'react';
import { Control, FilterType } from '@/types';
import FilterBar from './FilterBar';
import ControlItem from './ControlItem';

interface LeftPanelProps {
  controls: Control[];
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  onAddControl: (control: Control) => void;
  onToggleControl: (id: string) => void;
  onValueChange: (id: string, value: number) => void;
}

export default function LeftPanel({
  controls,
  filter,
  onFilterChange,
  onAddControl,
  onToggleControl,
  onValueChange,
}: LeftPanelProps) {
  const filteredControls = React.useMemo(() => {
    let result = [...controls];

    switch (filter) {
      case 'area':
        result.sort((a, b) => (a.area || '').localeCompare(b.area || ''));
        break;
      case 'type':
        result.sort((a, b) => a.type.localeCompare(b.type));
        break;
      case 'az':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [controls, filter]);

  return (
    <div className="flex flex-col h-full bg-slate-900/50">
      <FilterBar activeFilter={filter} onFilterChange={onFilterChange} />
      
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-800">
        {filteredControls.map((control) => (
          <ControlItem
            key={control.id}
            control={control}
            onAdd={onAddControl}
            onToggle={onToggleControl}
            onValueChange={onValueChange}
          />
        ))}
      </div>
    </div>
  );
}
