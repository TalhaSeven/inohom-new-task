'use client';

import React, { useState, useCallback } from 'react';
import { Control, FilterType, ScenarioControl } from '@/types';
import { mockControls } from '@/data/controls';
import Header from './Header';
import LeftPanel from './LeftPanel';
import RightPanel from './RightPanel';

export default function ControlPanel() {
  const [scenarioName, setScenarioName] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [controls, setControls] = useState<Control[]>(mockControls);
  const [scenarioControls, setScenarioControls] = useState<ScenarioControl[]>([]);

  const handleToggleControl = useCallback((id: string) => {
    setControls((prev) =>
      prev.map((control) =>
        control.id === id
          ? { ...control, status: control.status === 1 ? 0 : 1 }
          : control
      )
    );
  }, []);

  const handleValueChange = useCallback((id: string, value: number) => {
    setControls((prev) =>
      prev.map((control) =>
        control.id === id
          ? {
              ...control,
              value: Math.max(
                control.minValue || 0,
                Math.min(control.maxValue || 100, value)
              ),
            }
          : control
      )
    );
  }, []);

  const handleAddControl = useCallback((control: Control) => {
    const newScenarioControl: ScenarioControl = {
      ...control,
      scenarioId: `${control.id}-${Date.now()}`,
      order: scenarioControls.length,
      delay: 0,
    };
    setScenarioControls((prev) => [...prev, newScenarioControl]);
  }, [scenarioControls.length]);

  const handleMoveUp = useCallback((scenarioId: string) => {
    setScenarioControls((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((c) => c.scenarioId === scenarioId);
      if (index <= 0) return prev;

      const newOrder = sorted[index - 1].order;
      const prevOrder = sorted[index].order;

      return prev.map((c) => {
        if (c.scenarioId === scenarioId) return { ...c, order: newOrder };
        if (c.scenarioId === sorted[index - 1].scenarioId) return { ...c, order: prevOrder };
        return c;
      });
    });
  }, []);

  const handleMoveDown = useCallback((scenarioId: string) => {
    setScenarioControls((prev) => {
      const sorted = [...prev].sort((a, b) => a.order - b.order);
      const index = sorted.findIndex((c) => c.scenarioId === scenarioId);
      if (index < 0 || index >= sorted.length - 1) return prev;

      const newOrder = sorted[index + 1].order;
      const nextOrder = sorted[index].order;

      return prev.map((c) => {
        if (c.scenarioId === scenarioId) return { ...c, order: newOrder };
        if (c.scenarioId === sorted[index + 1].scenarioId) return { ...c, order: nextOrder };
        return c;
      });
    });
  }, []);

  const handleDelete = useCallback((scenarioId: string) => {
    setScenarioControls((prev) => prev.filter((c) => c.scenarioId !== scenarioId));
  }, []);

  const handleDelayChange = useCallback((scenarioId: string, delta: number) => {
    setScenarioControls((prev) =>
      prev.map((c) =>
        c.scenarioId === scenarioId
          ? { ...c, delay: Math.max(0, c.delay + delta) }
          : c
      )
    );
  }, []);

  const handleCancel = () => {
    if (confirm('Değişiklikleri iptal etmek istediğinize emin misiniz?')) {
      setScenarioName('');
      setScenarioControls([]);
    }
  };

  const handleSave = () => {
    if (!scenarioName.trim()) {
      alert('Lütfen senaryo ismi girin!');
      return;
    }
    if (scenarioControls.length === 0) {
      alert('Lütfen en az bir kontrol ekleyin!');
      return;
    }
    
    const scenario = {
      name: scenarioName,
      controls: scenarioControls.sort((a, b) => a.order - b.order),
    };
    
    console.log('Kaydedilen senaryo:', scenario);
    alert(`"${scenarioName}" senaryosu başarıyla kaydedildi!`);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <Header
        scenarioName={scenarioName}
        onScenarioNameChange={setScenarioName}
        onCancel={handleCancel}
        onSave={handleSave}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel */}
        <div className="w-1/2 border-r border-slate-700">
          <LeftPanel
            controls={controls}
            filter={filter}
            onFilterChange={setFilter}
            onAddControl={handleAddControl}
            onToggleControl={handleToggleControl}
            onValueChange={handleValueChange}
          />
        </div>

        {/* Right Panel */}
        <div className="w-1/2">
          <RightPanel
            scenarioControls={scenarioControls}
            onMoveUp={handleMoveUp}
            onMoveDown={handleMoveDown}
            onDelete={handleDelete}
            onDelayChange={handleDelayChange}
          />
        </div>
      </div>
    </div>
  );
}
