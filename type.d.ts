type Priority = "High" | "Medium" | "Low";

interface Recommendation {
  id: string;
  recommendation: string;
  reason: string;
  expectedImpact: string;
  priority: Priority;
}