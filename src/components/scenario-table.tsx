import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Scenario } from "@/types";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

const scenarios: Scenario[] = [
  {
    id: "S001",
    name: "공격적 성장",
    rank: 1,
    topsisScore: 0.92,
    deaEfficiency: 0.95,
    sharpeRatio: 2.1,
    expectedRevenue: 5.1,
    var: 150,
  },
  {
    id: "S002",
    name: "균형적 접근",
    rank: 2,
    topsisScore: 0.85,
    deaEfficiency: 0.98,
    sharpeRatio: 1.8,
    expectedRevenue: 4.2,
    var: 120,
  },
  {
    id: "S003",
    name: "안정성 우선",
    rank: 3,
    topsisScore: 0.78,
    deaEfficiency: 0.92,
    sharpeRatio: 1.5,
    expectedRevenue: 3.5,
    var: 90,
  },
  {
    id: "S004",
    name: "신시장 개척",
    rank: 4,
    topsisScore: 0.71,
    deaEfficiency: 0.88,
    sharpeRatio: 1.9,
    expectedRevenue: 6.2,
    var: 250,
  },
  {
    id: "S005",
    name: "비용 절감",
    rank: 5,
    topsisScore: 0.65,
    deaEfficiency: 0.99,
    sharpeRatio: 1.2,
    expectedRevenue: 3.1,
    var: 80,
  },
];

const RankBadge = ({ rank }: { rank: number }) => {
  let className = "";
  switch (rank) {
    case 1:
      className = "bg-yellow-400 text-yellow-900";
      break;
    case 2:
      className = "bg-gray-400 text-gray-900";
      break;
    case 3:
      className = "bg-orange-400 text-orange-900";
      break;
    default:
      className = "bg-gray-200 text-gray-800";
  }
  return <Badge className={className}>#{rank}</Badge>;
};

export default function ScenarioTable() {
  return (
    <div className="w-full overflow-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>순위</TableHead>
            <TableHead>시나리오</TableHead>
            <TableHead>TOPSIS 점수</TableHead>
            <TableHead>DEA 효율성</TableHead>
            <TableHead>Sharpe 비율</TableHead>
            <TableHead className="text-right">기대수익 (M)</TableHead>
            <TableHead className="text-right">VaR (K)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {scenarios.map((scenario) => (
            <TableRow key={scenario.id}>
              <TableCell>
                <RankBadge rank={scenario.rank} />
              </TableCell>
              <TableCell className="font-medium">{scenario.name}</TableCell>
              <TableCell>{scenario.topsisScore.toFixed(2)}</TableCell>
              <TableCell>{scenario.deaEfficiency.toFixed(2)}</TableCell>
              <TableCell>{scenario.sharpeRatio.toFixed(2)}</TableCell>
              <TableCell className="text-right">
                ${scenario.expectedRevenue.toFixed(1)}M
              </TableCell>
              <TableCell className="text-right">
                ${scenario.var.toFixed(0)}K
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
