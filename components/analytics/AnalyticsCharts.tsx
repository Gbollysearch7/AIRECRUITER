'use client';

import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '@/components/ui/card';

// Types
interface TimeSeriesData {
  date: string;
  sent: number;
  opened: number;
  replied: number;
  clicked: number;
}

interface PipelineData {
  stage: string;
  count: number;
  fill: string;
}

interface SourceData {
  name: string;
  value: number;
}

// Generate mock time series data
export function generateTimeSeriesData(days: number = 30): TimeSeriesData[] {
  const data: TimeSeriesData[] = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);

    const sent = Math.floor(Math.random() * 50) + 10;
    const opened = Math.floor(sent * (0.3 + Math.random() * 0.4));
    const clicked = Math.floor(opened * (0.1 + Math.random() * 0.2));
    const replied = Math.floor(opened * (0.05 + Math.random() * 0.15));

    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      sent,
      opened,
      replied,
      clicked,
    });
  }

  return data;
}

// Email Activity Line Chart
interface EmailActivityChartProps {
  data: TimeSeriesData[];
}

export function EmailActivityChart({ data }: EmailActivityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorReplied" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          className="text-muted-foreground"
        />
        <YAxis
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          className="text-muted-foreground"
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="sent"
          stroke="#3b82f6"
          fillOpacity={1}
          fill="url(#colorSent)"
          name="Sent"
        />
        <Area
          type="monotone"
          dataKey="opened"
          stroke="#22c55e"
          fillOpacity={1}
          fill="url(#colorOpened)"
          name="Opened"
        />
        <Area
          type="monotone"
          dataKey="replied"
          stroke="#f97316"
          fillOpacity={1}
          fill="url(#colorReplied)"
          name="Replied"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Pipeline Funnel Chart
interface PipelineFunnelChartProps {
  data: PipelineData[];
}

export function PipelineFunnelChart({ data }: PipelineFunnelChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 80, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" horizontal={false} />
        <XAxis type="number" tick={{ fontSize: 12 }} />
        <YAxis
          type="category"
          dataKey="stage"
          tick={{ fontSize: 12 }}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
          }}
        />
        <Bar dataKey="count" radius={[0, 4, 4, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// Source Distribution Pie Chart
interface SourceDistributionChartProps {
  data: SourceData[];
}

const COLORS = ['#3b82f6', '#22c55e', '#f97316', '#8b5cf6', '#ec4899', '#06b6d4'];

export function SourceDistributionChart({ data }: SourceDistributionChartProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={90}
          paddingAngle={5}
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
          }}
        />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

// Response Rate by Day of Week
interface DayOfWeekData {
  day: string;
  responseRate: number;
  openRate: number;
}

export function generateDayOfWeekData(): DayOfWeekData[] {
  return [
    { day: 'Mon', responseRate: 12.5, openRate: 45.2 },
    { day: 'Tue', responseRate: 15.8, openRate: 52.1 },
    { day: 'Wed', responseRate: 14.2, openRate: 48.7 },
    { day: 'Thu', responseRate: 13.9, openRate: 47.3 },
    { day: 'Fri', responseRate: 10.1, openRate: 38.5 },
    { day: 'Sat', responseRate: 5.2, openRate: 22.1 },
    { day: 'Sun', responseRate: 4.8, openRate: 18.9 },
  ];
}

interface DayOfWeekChartProps {
  data: DayOfWeekData[];
}

export function DayOfWeekChart({ data }: DayOfWeekChartProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="day" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
        <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--card))',
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
          }}
        />
        <Legend />
        <Bar dataKey="openRate" fill="#3b82f6" name="Open Rate %" radius={[4, 4, 0, 0]} />
        <Bar dataKey="responseRate" fill="#22c55e" name="Response Rate %" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Weekly Trend Mini Chart
interface WeeklyTrendData {
  week: string;
  value: number;
}

export function generateWeeklyTrend(): WeeklyTrendData[] {
  return [
    { week: 'W1', value: 45 },
    { week: 'W2', value: 52 },
    { week: 'W3', value: 48 },
    { week: 'W4', value: 61 },
  ];
}

interface MiniTrendChartProps {
  data: WeeklyTrendData[];
  color?: string;
}

export function MiniTrendChart({ data, color = '#3b82f6' }: MiniTrendChartProps) {
  return (
    <ResponsiveContainer width="100%" height={60}>
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
