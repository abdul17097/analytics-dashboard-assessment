
import { useEffect, useState } from "react";
import { MainLayout } from "../../components/layout/MainLayout";
import { Button } from "../../components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "../../components/ui/select";
import { Card, CardContent } from "../../components/ui/card";
import { RefreshCw } from "lucide-react";
import { useDashboardCharts } from "../../hooks/useDashboardData";
import { COLORS, TYPOGRAPHY } from "../../constants/theme";
import type { TimeRange } from "../../types/dashboard";
import { UniqueLoginsChart } from "./components/UniqueLoginsChart";
import { WorkflowQueriesChart } from "./components/WorkflowQueriesChart";
import { SourceQueriesChart } from "./components/SourceQueriesChart";
import { ResponseTimeChart } from "./components/ResponseTimeChart";
import { FirewallCallsChart } from "./components/FirewallCallsChart";
import { ChartActionHeader } from "./components/ChartActionHeader";
import { Skeleton } from "../../components/ui/skeleton";

export const Dashboard = () => {
    const [timeRange, setTimeRange] = useState<TimeRange>(() => {
        const saved = localStorage.getItem("dashboard-time-range");
        return (saved as TimeRange) || "90d";
    });

    useEffect(() => {
        localStorage.setItem("dashboard-time-range", timeRange);
    }, [timeRange]);

    const {
        users,
        uniqueLogins,
        queriesExecuted,
        queriesBySource,
        avgResponseTime,
        firewallCalls,
        firewallResponseTime,
        refetchAll,
        isLoading,
        isRefetching
    } = useDashboardCharts(timeRange);

    const handleRefresh = () => {
        refetchAll();
    };

    return (
        <MainLayout>
            <div className="p-8 space-y-6 max-w-[1600px] mx-auto bg-white min-h-screen">
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h1
                            className="text-slate-900"
                            style={{ fontWeight: TYPOGRAPHY.mainHeading.weight, fontSize: TYPOGRAPHY.mainHeading.size }}
                        >
                            Analytics
                        </h1>

                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleRefresh}
                            disabled={isLoading || isRefetching}
                            className="bg-white hover:bg-slate-50 border-slate-200 text-slate-600 font-semibold shadow-none"
                        >
                            <RefreshCw className={`mr-2 h-4 w-4 ${isRefetching ? 'animate-spin' : ''}`} />
                            {isRefetching ? 'Refreshing All...' : 'Refresh Dashboard'}
                        </Button>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex items-center bg-white border border-slate-200 rounded-md px-3 py-1.5">
                            <span className="text-sm font-medium text-slate-500 mr-2">Time Range</span>
                            <Select value={timeRange} onValueChange={(v) => setTimeRange(v as TimeRange)}>
                                <SelectTrigger className="w-auto h-auto p-0 border-none shadow-none focus:ring-0 text-sm font-bold text-green-700 bg-transparent flex gap-1 items-center">
                                    <SelectValue placeholder={timeRange === "7d" ? "Last 7 days" : timeRange === "30d" ? "Last 30 days" : "Last 90 days"} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="7d">Last 7 days</SelectItem>
                                    <SelectItem value="30d">Last 30 days</SelectItem>
                                    <SelectItem value="90d">Last 90 days</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                        <Card className={`lg:col-span-4 rounded-[4px] border-l-2 border-l-slate-200 ${users.isFetching ? "opacity-70" : ""} transition-opacity duration-200 bg-white`}>
                            <ChartActionHeader
                                title="Users"
                                onRefresh={() => users.refetch()}
                                isRefetching={users.isFetching}
                            />
                            <CardContent>
                                {users.isLoading ? (
                                    <div className="space-y-10">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="flex items-center gap-4">
                                                <Skeleton className="w-[2px] h-14" />
                                                <div className="space-y-2">
                                                    <Skeleton className="h-4 w-24" />
                                                    <Skeleton className="h-8 w-16" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="space-y-10">
                                        <div className="flex items-center gap-4">
                                            <div className="w-[2px] h-14 rounded-[4px]" style={{ backgroundColor: COLORS.primary.cyan }}></div>
                                            <div>
                                                <div
                                                    className="uppercase tracking-wider text-black"
                                                    style={{ fontWeight: TYPOGRAPHY.subHeading.weight, fontSize: TYPOGRAPHY.subHeading.size }}
                                                >
                                                    Total Users
                                                </div>
                                                <div
                                                    className="text-slate-900 leading-none mt-2"
                                                    style={{ fontWeight: TYPOGRAPHY.value.weight, fontSize: TYPOGRAPHY.value.size }}
                                                >
                                                    {users.data?.total}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-[2px] h-14 rounded-[4px]" style={{ backgroundColor: COLORS.primary.green }}></div>
                                            <div>
                                                <div
                                                    className="uppercase tracking-wider text-black"
                                                    style={{ fontWeight: TYPOGRAPHY.subHeading.weight, fontSize: TYPOGRAPHY.subHeading.size }}
                                                >
                                                    Active
                                                </div>
                                                <div
                                                    className="text-slate-900 leading-none mt-2"
                                                    style={{ fontWeight: TYPOGRAPHY.value.weight, fontSize: TYPOGRAPHY.value.size }}
                                                >
                                                    {users.data?.active}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <div className="w-[2px] h-14 rounded-[4px]" style={{ backgroundColor: COLORS.primary.slate }}></div>
                                            <div>
                                                <div
                                                    className="uppercase tracking-wider text-black"
                                                    style={{ fontWeight: TYPOGRAPHY.subHeading.weight, fontSize: TYPOGRAPHY.subHeading.size }}
                                                >
                                                    Inactive
                                                </div>
                                                <div
                                                    className="text-slate-900 leading-none mt-2"
                                                    style={{ fontWeight: TYPOGRAPHY.value.weight, fontSize: TYPOGRAPHY.value.size }}
                                                >
                                                    {users.data?.inactive}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <Card className={`lg:col-span-8 rounded-[4px] border-l-2 border-l-slate-200 ${uniqueLogins.isFetching ? "opacity-70" : ""} transition-opacity duration-200 bg-white`}>
                            <ChartActionHeader
                                title="Number of Unique Logins"
                                metric={uniqueLogins.data?.total}
                                onRefresh={() => uniqueLogins.refetch()}
                                isRefetching={uniqueLogins.isFetching}
                                barColor="bg-cyan-500"
                            />
                            <CardContent>
                                <div className="h-[250px] w-full">
                                    {uniqueLogins.isLoading ? <Skeleton className="w-full h-full" /> : (
                                        uniqueLogins.data && <UniqueLoginsChart data={uniqueLogins.data.history} />
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className={`rounded-[4px] border-l-2 border-l-slate-200 ${queriesExecuted.isFetching ? "opacity-70 transition-opacity" : ""} bg-white`}>
                            <ChartActionHeader
                                title="Queries Executed in the Workflow"
                                metric={queriesExecuted.data ? `${(queriesExecuted.data.total / 1000).toFixed(1)}k` : undefined}
                                onRefresh={() => queriesExecuted.refetch()}
                                isRefetching={queriesExecuted.isFetching}
                                barColor="bg-green-500"
                            />
                            <CardContent>
                                <div className="h-[250px]">
                                    {queriesExecuted.isLoading ? <Skeleton className="w-full h-full" /> : (
                                        queriesExecuted.data && <WorkflowQueriesChart data={queriesExecuted.data.history} />
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        <Card className={`rounded-[4px] border-l-2 border-l-slate-200 ${queriesBySource.isFetching ? "opacity-70 transition-opacity" : ""} bg-white`}>
                            <ChartActionHeader
                                title="Queries by Source"
                                onRefresh={() => queriesBySource.refetch()}
                                isRefetching={queriesBySource.isFetching}
                            />
                            <CardContent className="pt-2 px-0 pb-0">
                                <div className="">
                                    {queriesBySource.isLoading ? (
                                        <div className="px-6 space-y-4">
                                            {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-8 w-full" />)}
                                        </div>
                                    ) : (
                                        queriesBySource.data && <SourceQueriesChart data={queriesBySource.data} />
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <Card className={`rounded-[4px] border-l-2 border-l-slate-200 ${avgResponseTime.isFetching ? "opacity-70 transition-opacity" : ""} bg-white`}>
                        <ChartActionHeader
                            title="Avg. Response Time - Workflow"
                            metric={avgResponseTime.data ? `${avgResponseTime.data.value}s` : undefined}
                            onRefresh={() => avgResponseTime.refetch()}
                            isRefetching={avgResponseTime.isFetching}
                            barColor="bg-green-500"
                        />
                        <CardContent>
                            <div className="h-[250px] w-full">
                                {avgResponseTime.isLoading ? <Skeleton className="w-full h-full" /> : (
                                    avgResponseTime.data && <ResponseTimeChart data={avgResponseTime.data.history} color="#82ca9d" />
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <Card className={`rounded-[4px] border-l-2 border-l-slate-200 ${firewallCalls.isFetching ? "opacity-70 transition-opacity" : ""} bg-white`}>
                            <ChartActionHeader
                                title="Firewall API Calls"
                                metric={firewallCalls.data ? `${(firewallCalls.data.total / 1000).toFixed(1)}k` : undefined}
                                onRefresh={() => firewallCalls.refetch()}
                                isRefetching={firewallCalls.isFetching}
                                barColor="bg-cyan-500"
                            />
                            <CardContent>
                                <div className="h-[200px]">
                                    {firewallCalls.isLoading ? <Skeleton className="w-full h-full" /> : (
                                        firewallCalls.data && <FirewallCallsChart data={firewallCalls.data.history} />
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        <Card className={`rounded-[4px] border-l-2 border-l-slate-200 ${firewallResponseTime.isFetching ? "opacity-70 transition-opacity" : ""} bg-white`}>
                            <ChartActionHeader
                                title="Avg. Response Time - Firewall"
                                metric={firewallResponseTime.data ? `${firewallResponseTime.data.value}s` : undefined}
                                onRefresh={() => firewallResponseTime.refetch()}
                                isRefetching={firewallResponseTime.isFetching}
                                barColor="bg-cyan-500"
                            />
                            <CardContent>
                                <div className="h-[200px]">
                                    {firewallResponseTime.isLoading ? <Skeleton className="w-full h-full" /> : (
                                        firewallResponseTime.data && <ResponseTimeChart data={firewallResponseTime.data.history} color="#0ea5e9" />
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};
