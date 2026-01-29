
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, CartesianGrid, YAxis } from 'recharts';
import type { ChartPoint } from '../../../types/dashboard';
import { COLORS } from '../../../constants/theme';

interface Props {
    data: ChartPoint[];
}

export const UniqueLoginsChart = ({ data }: Props) => {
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
                    minTickGap={40}
                />
                <YAxis
                    tick={{ fontSize: 12, fill: '#94a3b8' }}
                    axisLine={false}
                    tickLine={false}
                    ticks={[0, 4, 8]}
                    domain={[0, 8]}
                    width={25}
                />
                <Tooltip
                    contentStyle={{ borderRadius: '8px', border: 'none' }}
                    cursor={{ fill: 'transparent' }}
                />
                <Bar
                    dataKey="value"
                    fill={COLORS.primary.cyan}
                    radius={[2, 2, 0, 0]}
                    barSize={4}
                />
            </BarChart>
        </ResponsiveContainer>
    );
};
