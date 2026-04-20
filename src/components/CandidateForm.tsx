"use client";

import React, { useState } from "react";
import { Plus, User, Trash2 } from "lucide-react";
import { Slider } from "./ui/Slider";
import { Candidate, MetricKey, METRIC_LABELS, METRIC_DESCRIPTIONS } from "@/types/candidate";

interface CandidateFormProps {
  candidates: Candidate[];
  onAddCandidate: (name: string) => void;
  onUpdateCandidate: (id: string, updates: Partial<Candidate>) => void;
  onRemoveCandidate: (id: string) => void;
}

export const CandidateForm: React.FC<CandidateFormProps> = ({
  candidates,
  onAddCandidate,
  onUpdateCandidate,
  onRemoveCandidate,
}) => {
  const [newName, setNewName] = useState("");

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newName.trim() && candidates.length < 4) {
      onAddCandidate(newName.trim());
      setNewName("");
    }
  };

  const handleMetricChange = (id: string, key: MetricKey, value: number) => {
    const candidate = candidates.find((c) => c.id === id);
    if (candidate) {
      onUpdateCandidate(id, {
        metrics: {
          ...candidate.metrics,
          [key]: value,
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white flex items-center gap-2">
          <User className="w-5 h-5 text-indigo-400" />
          Candidate Input
        </h2>
        {candidates.length < 4 && (
          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              placeholder="Candidate Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="glass-input px-3 py-1.5 text-sm w-48"
            />
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {candidates.map((candidate) => (
          <div key={candidate.id} className="glass-card p-6 relative overflow-hidden group">
            <div 
              className="absolute top-0 left-0 w-1 h-full" 
              style={{ backgroundColor: candidate.color }} 
            />
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <input
                  type="text"
                  value={candidate.name}
                  onChange={(e) => onUpdateCandidate(candidate.id, { name: e.target.value })}
                  className="bg-transparent text-lg font-bold text-white border-b border-transparent hover:border-white/10 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
              <button
                onClick={() => onRemoveCandidate(candidate.id)}
                className="text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {(Object.keys(candidate.metrics) as MetricKey[]).map((key) => (
                <Slider
                  key={key}
                  label={METRIC_LABELS[key]}
                  value={candidate.metrics[key]}
                  description={METRIC_DESCRIPTIONS[key]}
                  onChange={(val) => handleMetricChange(candidate.id, key, val)}
                />
              ))}
            </div>
          </div>
        ))}
        
        {candidates.length === 0 && (
          <div className="md:col-span-2 border-2 border-dashed border-white/5 rounded-2xl p-12 text-center">
            <p className="text-slate-500">Add a candidate to start the analysis</p>
          </div>
        )}
      </div>
    </div>
  );
};
