import * as React from 'react';
import { STRINGS } from '@/lib/strings';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface AttemptChartPoint {
  label: string;
  scaled100: number;
}

export default function AttemptHistoryChart({
  data,
}: {
  data: AttemptChartPoint[];
}): React.ReactElement {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="rgb(var(--color-brand))" stopOpacity={0.35} />
              <stop offset="95%" stopColor="rgb(var(--color-brand))" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'rgb(var(--color-ink-muted))' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: 'rgb(var(--color-ink-muted))' }} />
          <Tooltip
            formatter={(value: number) => [`${value} / 100`, STRINGS.results.historyChartTooltip]}
            contentStyle={{
              backgroundColor: 'rgb(var(--color-surface))',
              color: 'rgb(var(--color-ink))',
              borderRadius: '12px',
              border: '1px solid rgb(var(--color-border))',
              fontSize: '12px',
            }}
          />
          <Area
            type="monotone"
            dataKey="scaled100"
            stroke="rgb(var(--color-brand))"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#scoreGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
