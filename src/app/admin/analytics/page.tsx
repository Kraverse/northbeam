import { PageHeader } from "@/components/shell/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { StatCard } from "@/components/ui/stat-card";
import { TrendChart, BarTrendChart, DonutChart } from "@/components/charts/chart-card";
import { aiMetrics, ticketVolumeTrend, categoryBreakdown } from "@/lib/mock-data";
import { Target, Gauge, Coins, Timer, ShieldCheck, Sparkles } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const metricRows = [
  { label: "Retrieval recall@5", value: aiMetrics.recallAt5, target: 0.85 },
  { label: "Retrieval hit rate", value: aiMetrics.hitRate, target: 0.9 },
  { label: "Sample faithfulness", value: aiMetrics.faithfulness, target: 0.9 },
  { label: "Refusal accuracy", value: aiMetrics.refusalAccuracy, target: 0.95 },
  { label: "Tool-call accuracy", value: aiMetrics.toolCallAccuracy, target: 0.95 },
];

export default function AnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Demo values for support volume and AI quality. Not a measured evaluation."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Sample faithfulness" value={`${Math.round(aiMetrics.faithfulness * 100)}%`} hint="Target 90%" icon={ShieldCheck} tone="brand" />
        <StatCard label="Retrieval recall@5" value={`${Math.round(aiMetrics.recallAt5 * 100)}%`} hint="Target 85%" icon={Target} />
        <StatCard label="Avg LLM latency" value={`${(aiMetrics.avgLlmLatencyMs / 1000).toFixed(2)}s`} hint={`Retrieval ${aiMetrics.avgRetrievalLatencyMs} ms`} icon={Timer} />
        <StatCard label="AI spend this month" value={`$${aiMetrics.monthlyTokenCost.toFixed(2)}`} hint="Estimated, free tier" icon={Coins} />
      </div>

      <div className="mt-6 grid gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2 space-y-4">
          <BarTrendChart
            title="Ticket volume"
            description="Opened vs resolved, last 7 days"
            data={ticketVolumeTrend}
            xKey="day"
            series={[
              { key: "opened", label: "Opened", color: "#e8832a" },
              { key: "resolved", label: "Resolved", color: "#3b46e0" },
            ]}
          />
          <TrendChart
            title="AI quality over time"
            description="Sample weekly values, not an evaluation result"
            data={aiMetrics.trend}
            xKey="week"
            yDomain={[0.75, 1]}
            series={[
              { key: "faithfulness", label: "Sample faithfulness" },
              { key: "recall", label: "Recall@5", color: "#e8832a" },
            ]}
          />
        </div>
        <div className="space-y-4">
          <DonutChart title="Ticket categories" description="Last 30 days" data={categoryBreakdown} />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-[14px]"><Gauge className="size-4 text-brand-600" /> Sample scorecard</CardTitle>
              <CardDescription>Demo values compared with launch targets</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {metricRows.map((m) => {
                const pass = m.value >= m.target;
                return (
                  <div key={m.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <span className="text-ink-600">{m.label}</span>
                      <span className={pass ? "font-semibold text-status-resolved" : "font-semibold text-status-open"}>
                        {Math.round(m.value * 100)}%
                      </span>
                    </div>
                    <Progress value={m.value * 100} />
                  </div>
                );
              })}
              <p className="flex items-start gap-1.5 border-t border-border pt-3 text-[12px] text-muted-foreground">
                <Sparkles className="mt-0.5 size-3 shrink-0" />
                All values on this page are synthetic demo data. No evaluation has been run on this workspace.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
