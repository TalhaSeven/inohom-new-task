'use client';

import React from 'react';
import { FilterType } from '@/types';

interface FilterBarProps {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

const filters: { value: FilterType; label: string }[] = [
  { value: 'all', label: 'Hepsi' },
  { value: 'area', label: 'Alan' },
  { value: 'type', label: 'Tip' },
  { value: 'az', label: 'a-z' },
];

export default function FilterBar({ activeFilter, onFilterChange }: FilterBarProps) {
  return (
    <div className="flex items-center gap-4 px-4 py-3 bg-slate-800/50 border-b border-slate-700">
      {filters.map((filter) => (
        <label
          key={filter.value}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative">
            <input
              type="radio"
              name="filter"
              value={filter.value}
              checked={activeFilter === filter.value}
              onChange={() => onFilterChange(filter.value)}
              className="sr-only"
            />
            <div
              className={`w-4 h-4 rounded-full border-2 transition-all ${
                activeFilter === filter.value
                  ? 'border-cyan-400 bg-cyan-400'
                  : 'border-slate-500 group-hover:border-slate-400'
              }`}
            >
              {activeFilter === filter.value && (
                <div className="absolute inset-1 bg-slate-900 rounded-full" />
              )}
            </div>
          </div>
          <span
            className={`text-sm font-medium transition-colors ${
              activeFilter === filter.value
                ? 'text-cyan-400'
                : 'text-slate-400 group-hover:text-slate-300'
            }`}
          >
            {filter.label}
          </span>
        </label>
      ))}
    </div>
  );
}
