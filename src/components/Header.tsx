'use client';

import React from 'react';

interface HeaderProps {
  scenarioName: string;
  onScenarioNameChange: (name: string) => void;
  onCancel: () => void;
  onSave: () => void;
}

export default function Header({
  scenarioName,
  onScenarioNameChange,
  onCancel,
  onSave,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between bg-gradient-to-r from-slate-800 to-slate-900 px-4 py-3 border-b border-slate-700">
      <div className="flex items-center gap-3">
        <input
          type="text"
          value={scenarioName}
          onChange={(e) => onScenarioNameChange(e.target.value)}
          placeholder="SENARYO İSMİ GİRİNİZ"
          className="bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all w-64"
        />
      </div>
      
      <div className="flex items-center gap-3">
        <button
          onClick={onCancel}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white rounded-lg transition-all shadow-lg shadow-red-900/30 hover:shadow-red-900/50"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          <span className="font-medium">İPTAL</span>
        </button>
        
        <button
          onClick={onSave}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white rounded-lg transition-all shadow-lg shadow-emerald-900/30 hover:shadow-emerald-900/50"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          <span className="font-medium">KAYDET</span>
        </button>
      </div>
    </header>
  );
}
