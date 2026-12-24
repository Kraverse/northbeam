"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const palette = ["#3b46e0", "#e8832a", "#157a4a", "#6b5bd6", "#c0152f"];

const tooltipStyle = {
  borderRadius: 8,
  border: "1px solid #e1e3ea",
  boxShadow: "0 4px 12px rgba(11,13,18,0.08)",
  fontSize: 12,
};

const axisTick = { fontSize: 12, fill: "#7a8094" };

type Row = Record<string, string | number>;
type Series = { key: string; label: string; color?: string };

function ChartShell({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[14px]">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="h-64 pt-0">
        <ResponsiveContainer width="100%" height="100%">
          {children as React.ReactElement}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

export function TrendChart({ title, description, data, xKey, series, yDomain }: { title: string; description?: string; data: Row[]; xKey: string; series: Series[]; yDomain?: [number, number] }) {
  return (
    <ChartShell title={title} description={description}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#edeff4" />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} tick={axisTick} />
        <YAxis tickLine={false} axisLine={false} tick={axisTick} domain={yDomain ?? ["auto", "auto"]} tickFormatter={(v: number) => (yDomain ? `${Math.round(v * 100)}%` : String(v))} />
        <Tooltip contentStyle={tooltipStyle} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        {series.map((s, i) => (
          <Line key={s.key} type="monotone" dataKey={s.key} name={s.label} stroke={s.color ?? palette[i]} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        ))}
      </LineChart>
    </ChartShell>
  );
}

export function BarTrendChart({ title, description, data, xKey, series }: { title: string; description?: string; data: Row[]; xKey: string; series: Series[] }) {
  return (
    <ChartShell title={title} description={description}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }} barGap={4}>
        <CartesianGrid vertical={false} stroke="#edeff4" />
        <XAxis dataKey={xKey} tickLine={false} axisLine={false} tick={axisTick} />
        <YAxis tickLine={false} axisLine={false} tick={axisTick} />
        <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#f5f6f9" }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        {series.map((s, i) => (
          <Bar key={s.key} dataKey={s.key} name={s.label} fill={s.color ?? palette[i]} radius={[4, 4, 0, 0]} maxBarSize={28} />
        ))}
      </BarChart>
    </ChartShell>
  );
}

export function DonutChart({ title, description, data }: { title: string; description?: string; data: { name: string; value: number }[] }) {
  const total = data.reduce((a, b) => a + b.value, 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-[14px]">{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-6 pt-0 sm:flex-row sm:items-center">
        <div className="relative size-44 shrink-0">
          <PieChart width={176} height={176}>
            <Pie data={data} dataKey="value" cx="50%" cy="50%" innerRadius={58} outerRadius={84} paddingAngle={2} stroke="none">
              {data.map((_, i) => (
                <Cell key={i} fill={palette[i % palette.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-xl font-semibold tracking-[-0.02em]">{total}%</p>
            <p className="text-[11px] text-muted-foreground">of tickets</p>
          </div>
        </div>
        <ul className="w-full min-w-0 space-y-2.5">
          {data.map((d, i) => (
            <li key={d.name} className="flex items-center justify-between gap-3 text-[13px]">
              <span className="flex items-center gap-2 text-ink-600">
                <span className="size-2 rounded-full" style={{ background: palette[i % palette.length] }} />
                {d.name}
              </span>
              <span className="font-medium text-foreground">{d.value}%</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
