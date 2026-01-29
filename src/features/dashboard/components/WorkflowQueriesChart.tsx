
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid, YAxis } from 'recharts';
import type { ChartPoint } from '../../../types/dashboard';
import { COLORS } from '../../../constants/theme';

interface Props {
    data: ChartPoint[];
}

export const WorkflowQueriesChart = ({ data }: Props) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    axisLine={false}
                    tickLine={false}
                    interval="preserveStartEnd"
                    minTickGap={30}
                />
                <YAxis
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    axisLine={false}
                    tickLine={false}
                    width={45}
                    tickFormatter={(val) => val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val}
                />
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none' }}
                    cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="value" fill={COLORS.primary.green} radius={[4, 4, 0, 0]} barSize={4} />
            </BarChart>
        </ResponsiveContainer>
    );
};
