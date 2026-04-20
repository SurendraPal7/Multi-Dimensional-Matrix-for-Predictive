"use client";

import React from "react";
import { Zap, Target, BarChart3, TrendingUp } from "lucide-react";
import { Candidate } from "@/types/candidate";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color }) => (
  <div className="glass-card p-4 flex items-center gap-4">
    <div className={cn("p-3 rounded-xl", color)}>
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">{label}</p>
      <p className="text-xl font-black text-white">{value}</p>
    </div>
  </div>
);

interface PredictionSummaryProps {
  candidates: Candidate[];
}

export const PredictionSummary: React.FC<PredictionSummaryProps> = ({ candidates }) => {
  const winner = candidates[0];
  const runnerUp = candidates[1];
  const totalScore = candidates.reduce((sum, c) => sum + c.score, 0);
  const avgExperience = candidates.length > 0 
    ? (candidates.reduce((sum, c) => sum + c.metrics.pastWork, 0) / candidates.length).toFixed(1)
    : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Total Candidates"
        value={candidates.length}
        icon={<TrendingUp className="w-5 h-5 text-indigo-400" />}
        color="bg-indigo-500/10"
      />
      <StatCard
        label="Top Probability"
        value={winner ? `${winner.pow.toFixed(1)}%` : "0%"}
        icon={<Target className="w-5 h-5 text-emerald-400" />}
        color="bg-emerald-500/10"
      />
      <StatCard
        label="Average Past Work"
        value={avgExperience}
        icon={<BarChart3 className="w-5 h-5 text-amber-400" />}
        color="bg-amber-500/10"
      />
      <StatCard
        label="Winning Margin"
        value={winner && runnerUp ? `${(winner.pow - runnerUp.pow).toFixed(1)}%` : "N/A"}
        icon={<Zap className="w-5 h-5 text-blue-400" />}
        color="bg-blue-500/10"
      />
    </div>
  );
};
