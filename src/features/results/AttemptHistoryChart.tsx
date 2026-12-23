import * as React from 'react';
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
              <stop offset="5%" stopColor="#4338CA" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#4338CA" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
          <Tooltip
            formatter={(value: number) => [`${value} / 100`, 'คะแนนเทียบ 100']}
            contentStyle={{
              borderRadius: '12px',
              border: '1px solid rgba(148,163,184,0.3)',
              fontSize: '12px',
            }}
          />
          <Area
            type="monotone"
            dataKey="scaled100"
            stroke="#4338CA"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#scoreGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
