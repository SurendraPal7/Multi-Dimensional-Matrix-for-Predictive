"use client";

import React, { useState, useMemo, useCallback } from "react";
import { Download, Share2, Sparkles, RefreshCcw } from "lucide-react";
import { CandidateForm } from "./CandidateForm";
import { CandidateCard } from "./CandidateCard";
import { AnalyticsCharts } from "./AnalyticsCharts";
import { PredictionSummary } from "./PredictionSummary";
import { Candidate, MetricKey } from "@/types/candidate";
import { calculateCandidateScore, rankCandidates } from "@/lib/scoring";
import { cn } from "@/lib/utils";
import { toPng } from "html-to-image";
import { motion, AnimatePresence } from "framer-motion";

const PARTY_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#3b82f6"];

export const Dashboard: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);

  const processedCandidates = useMemo(() => {
    return rankCandidates(candidates);
  }, [candidates]);

  const handleAddCandidate = useCallback((name: string) => {
    if (candidates.length >= 4) return;
    
    const newCandidate: Candidate = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      metrics: {
        incumbency: 5,
        partyStrength: 5,
        pastWork: 5,
        personalBase: 5,
        digitalSentiment: 5,
      },
      score: 5,
      pow: 0,
      color: PARTY_COLORS[candidates.length % PARTY_COLORS.length],
    };
    
    newCandidate.score = calculateCandidateScore(newCandidate.metrics);
    setCandidates((prev) => [...prev, newCandidate]);
  }, [candidates.length]);

  const handleUpdateCandidate = useCallback((id: string, updates: Partial<Candidate>) => {
    setCandidates((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const updated = { ...c, ...updates };
          if (updates.metrics) {
            updated.score = calculateCandidateScore(updated.metrics);
          }
          return updated;
        }
        return c;
      })
    );
  }, []);

  const handleRemoveCandidate = useCallback((id: string) => {
    setCandidates((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const handleSimulate = () => {
    setIsSimulating(true);
    setTimeout(() => setIsSimulating(false), 1500);
  };

  const exportDashboard = () => {
    const node = document.getElementById("dashboard-content");
    if (node) {
      toPng(node, { cacheBust: true })
        .then((dataUrl) => {
          const link = document.createElement("a");
          link.download = "electoral-analytics.png";
          link.href = dataUrl;
          link.click();
        })
        .catch((err) => {
          console.error("Oops, something went wrong!", err);
        });
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black text-white flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-indigo-500 fill-indigo-500/20" />
            Predictive <span className="text-gradient">Electoral Analytics</span>
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Real-time probability modeling based on weighted electoral metrics
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button
            onClick={handleSimulate}
            disabled={candidates.length === 0 || isSimulating}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
          >
            <RefreshCcw className={cn("w-4 h-4", isSimulating && "animate-spin")} />
            {isSimulating ? "Calculating..." : "Simulate Scenario"}
          </button>
          
          <button
            onClick={exportDashboard}
            className="p-2 rounded-xl glass-card hover:bg-white/10 text-slate-300 transition-all cursor-pointer"
            title="Export as Image"
          >
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div id="dashboard-content" className="space-y-8">
        {/* Summary Stats */}
        <PredictionSummary candidates={processedCandidates} />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Left Column: Input Form */}
          <div className="xl:col-span-12">
            <CandidateForm
              candidates={candidates}
              onAddCandidate={handleAddCandidate}
              onUpdateCandidate={handleUpdateCandidate}
              onRemoveCandidate={handleRemoveCandidate}
            />
          </div>

          {/* Right Column: Visualization & Detailed Cards */}
          <div className="xl:col-span-12 space-y-8">
            <AnimatePresence mode="popLayout">
              {processedCandidates.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-8"
                >
                  <AnalyticsCharts candidates={processedCandidates} />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {processedCandidates.map((c, index) => (
                      <CandidateCard
                        key={c.id}
                        candidate={c}
                        isWinner={index === 0 && candidates.length > 1}
                        totalCandidates={candidates.length}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
