import { calculateCandidateScore } from "../scoring";
import { Metrics } from "../../types/candidate";

const testMetrics: Metrics = {
  incumbency: 10,
  partyStrength: 10,
  pastWork: 10,
  personalBase: 10,
  digitalSentiment: 10,
};

// Expected: 10 * (0.2 + 0.25 + 0.2 + 0.2 + 0.15) = 10 * 1 = 10
const score1 = calculateCandidateScore(testMetrics);
console.log(`Test 1 (All 10s): Expected 10, Got ${score1}`);

const testMetrics2: Metrics = {
  incumbency: 5,         // 5 * 0.2 = 1.0
  partyStrength: 8,     // 8 * 0.25 = 2.0
  pastWork: 3,          // 3 * 0.2 = 0.6
  personalBase: 7,      // 7 * 0.2 = 1.4
  digitalSentiment: 9,  // 9 * 0.15 = 1.35
};
// Expected: 1.0 + 2.0 + 0.6 + 1.4 + 1.35 = 6.35
const score2 = calculateCandidateScore(testMetrics2);
console.log(`Test 2 (Mixed): Expected 6.35, Got ${score2}`);

if (score1 === 10 && score2 === 6.35) {
  console.log("SCORING LOGIC VERIFIED SUCCESSFULLY!");
} else {
  console.log("SCORING LOGIC VERIFICATION FAILED!");
  process.exit(1);
}
