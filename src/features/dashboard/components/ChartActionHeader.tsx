
import { RefreshCw } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { CardHeader, CardTitle } from "../../../components/ui/card";
import { TYPOGRAPHY } from "../../../constants/theme";

interface Props {
    title: string;
    metric?: string | number;
    subMetric?: string;
    icon?: React.ReactNode;
    onRefresh: () => void;
    isRefetching: boolean;
    barColor?: string;
}

export const ChartActionHeader = ({ title, metric, subMetric, icon, onRefresh, isRefetching, barColor = "bg-blue-500" }: Props) => {
    return (
        <CardHeader className="flex flex-row items-start justify-between space-y-0 px-5 relative bg-white">
            <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                    <CardTitle
                        className="text-slate-900"
                        style={{ fontWeight: TYPOGRAPHY.sectionHeading.weight, fontSize: TYPOGRAPHY.sectionHeading.size }}
                    >
                        {title}
                    </CardTitle>
                </div>
                {metric && (
                    <div className="flex items-center gap-3 mt-4">
                        <div className={`w-[2px] h-10 ${barColor} rounded-[4px]`}></div>
                        <div
                            className="text-slate-900"
                            style={{ fontWeight: TYPOGRAPHY.value.weight, fontSize: TYPOGRAPHY.value.size }}
                        >
                            {metric}
                        </div>
                    </div>
                )}
                {subMetric && <div className="text-xs text-slate-500">{subMetric}</div>}
            </div>
            <div className="flex items-start gap-4">
                {icon && <div className="text-slate-400 mt-1">{icon}</div>}
                <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-2 h-8 w-8 text-black hover:text-black hover:bg-slate-50 transition-colors"
                    onClick={(e) => {
                        e.stopPropagation();
                        onRefresh();
                    }}
                    disabled={isRefetching}
                    title="Refresh this section"
                >
                    <RefreshCw className={`h-4 w-4 ${isRefetching ? 'animate-spin text-green-600' : 'text-black'}`} />
                </Button>
            </div>
        </CardHeader>
    );
};
