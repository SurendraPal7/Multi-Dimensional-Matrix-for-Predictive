"use client";

import React from "react";
import { Trophy, TrendingUp, Info } from "lucide-react";
import { Candidate } from "@/types/candidate";
import { getConfidenceLevel } from "@/lib/scoring";
import { formatPercentage, formatScore, cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface CandidateCardProps {
  candidate: Candidate;
  isWinner: boolean;
  totalCandidates: number;
}

export const CandidateCard: React.FC<CandidateCardProps> = ({
  candidate,
  isWinner,
  totalCandidates,
}) => {
  const confidence = getConfidenceLevel(candidate.score);

  return (
    <motion.div
      layout
      className={cn(
        "glass-card p-6 relative overflow-hidden group",
        isWinner && "ring-2 ring-emerald-500/50"
      )}
    >
      {isWinner && (
        <div className="absolute top-0 right-0 bg-emerald-500 text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1 z-10">
          <Trophy className="w-3 h-3" />
          PREDICTED WINNER
        </div>
      )}

      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors">
            {candidate.name}
          </h3>
          <div className="flex items-center gap-2 mt-1">
            <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full border", confidence.bg, confidence.color, confidence.border)}>
              {confidence.label} Confidence
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-3xl font-black text-white leading-none">
            {formatPercentage(candidate.pow)}
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
            Prob. of Win
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <p className="text-xs text-slate-500 mb-1">Score</p>
          <p className="text-xl font-bold text-indigo-400">{formatScore(candidate.score)}</p>
        </div>
        <div className="bg-white/5 rounded-xl p-3 border border-white/5">
          <p className="text-xs text-slate-500 mb-1">Rank</p>
          <div className="flex items-center gap-1">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <p className="text-xl font-bold text-white">#{totalCandidates > 0 ? "1" : "0"}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-slate-400">Winning Momentum</span>
          <span className="text-white font-medium">{formatPercentage(candidate.pow)}</span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${candidate.pow}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ backgroundColor: candidate.color }}
          />
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] text-slate-500 italic">
        <Info className="w-3 h-3" />
        Calculated using weighted electoral metrics
      </div>
    </motion.div>
  );
};
