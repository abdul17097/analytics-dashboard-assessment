
import type { SourceMetric } from "../../../types/dashboard";
import { Slack, MessageSquare, Cloud, Globe, Box, Mail } from "lucide-react";
import { COLORS } from "../../../constants/theme";

interface Props {
    data: SourceMetric[];
}

const getIcon = (source: string) => {
    switch (source.toLowerCase()) {
        case 'slack': return <Slack className="w-4 h-4" style={{ color: COLORS.sources.slack }} />;
        case 'microsoft teams': return <MessageSquare className="w-4 h-4" style={{ color: COLORS.sources.teams }} />;
        case 'aws cloud': return <Cloud className="w-4 h-4" style={{ color: COLORS.sources.aws }} />;
        case 'google cloud': return <Cloud className="w-4 h-4" style={{ color: COLORS.sources.google }} />;
        case 'oracle': return <Box className="w-4 h-4" style={{ color: COLORS.sources.oracle }} />;
        case 'g suite gmail': return <Mail className="w-4 h-4" style={{ color: COLORS.sources.gmail }} />;
        default: return <Globe className="w-4 h-4 text-slate-400" />;
    }
}

const formatValue = (val: number) => {
    if (val >= 1000) return (val / 1000).toFixed(1) + 'k';
    return val.toString();
}

export const SourceQueriesChart = ({ data }: Props) => {
    return (
        <div className="w-full">
            <div className="flex items-center px-6 pb-2 text-xs font-semibold text-slate-400 border-b border-slate-100 uppercase tracking-wider">
                <span className="w-48">Source</span>
                <span className="flex-1"></span>
                <span className="w-24 text-right">Queries</span>
            </div>

            {data.map((item) => (
                <div key={item.source} className="flex items-center py-2 px-6 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-3 w-48">
                        <div className="p-1 w-8 h-8 flex items-center justify-center bg-slate-50 rounded-md">
                            {getIcon(item.source)}
                        </div>
                        <span className="text-sm font-semibold text-slate-600 truncate">{item.source}</span>
                    </div>

                    <div className="flex-1 px-10">
                        <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden">
                            <div
                                className="h-full rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                            />
                        </div>
                    </div>

                    <div className="w-24 text-right">
                        <span className="text-sm font-bold text-slate-900">{formatValue(item.value)}</span>
                    </div>
                </div>
            ))}

        </div>
    );
};
