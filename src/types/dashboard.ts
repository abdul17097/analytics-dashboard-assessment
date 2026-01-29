
export interface ChartPoint {
  date: string;
  value: number;
}

export interface SourceMetric {
  source: string;
  value: number;
  percentage: number;
  color: string;
}

export interface DashboardMetrics {
  users: {
    total: number;
    active: number;
    inactive: number;
    history: ChartPoint[];
  };
  uniqueLogins: {
    total: number;
    history: ChartPoint[];
  };
  queriesExecuted: {
    total: number;
    history: ChartPoint[];
  };
  queriesBySource: SourceMetric[];
  avgResponseTime: {
    value: number;
    history: ChartPoint[];
  };
  firewallCalls: {
    total: number;
    history: ChartPoint[];
  };
  firewallResponseTime: {
    value: number;
    history: ChartPoint[];
  };
}

export type TimeRange = '7d' | '30d' | '90d';
