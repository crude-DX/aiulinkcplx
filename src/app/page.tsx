import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import KpiCard from "@/components/kpi-card";
import { DollarSign, Zap, BarChart, Shield } from "lucide-react";
import ScenarioTable from "@/components/scenario-table";
import ScenarioRankingChart from "@/components/charts/scenario-ranking-chart";
import RiskReturnScatter from "@/components/charts/risk-return-scatter";
import RevenueDistributionChart from "@/components/charts/revenue-distribution-chart";
import RiskMetricsRadar from "@/components/charts/risk-metrics-radar";

export default function Home() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="총 기대 수익률"
          value="$4.2M"
          change="+15.2% vs. Avg"
          icon={<DollarSign className="h-5 w-5 text-green-500" />}
        />
        <KpiCard
          title="DEA 효율성"
          value="92.1%"
          change="+3.1% vs. Last Quarter"
          icon={<Zap className="h-5 w-5 text-blue-500" />}
        />
        <KpiCard
          title="Sharpe 비율"
          value="1.8"
          change="-0.2 vs. Avg"
          icon={<BarChart className="h-5 w-5 text-yellow-500" />}
        />
        <KpiCard
          title="평균 VaR (95%)"
          value="$120K"
          change="Risk level: Medium"
          icon={<Shield className="h-5 w-5 text-red-500" />}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-7">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle>시나리오 비교 및 랭킹</CardTitle>
            <CardDescription>
              종합 점수 기반 상위 5개 생산 계획 시나리오
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ScenarioTable />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>종합 점수 순위</CardTitle>
            <CardDescription>시나리오별 종합 평가 점수</CardDescription>
          </CardHeader>
          <CardContent>
            <ScenarioRankingChart />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>위험-수익률 산점도</CardTitle>
            <CardDescription>
              시나리오별 위험(표준편차) 대비 기대 수익률
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RiskReturnScatter />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>수익률 분포</CardTitle>
            <CardDescription>
              최적 시나리오의 Monte Carlo 시뮬레이션 수익률 분포
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RevenueDistributionChart />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>위험 지표</CardTitle>
            <CardDescription>상위 3개 시나리오 위험 지표 비교</CardDescription>
          </CardHeader>
          <CardContent>
            <RiskMetricsRadar />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
