
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
    fetchUsersData,
    fetchUniqueLoginsData,
    fetchWorkflowQueriesData,
    fetchSourceQueriesData,
    fetchAvgResponseTimeData,
    fetchFirewallCallsData,
    fetchFirewallResponseTimeData
} from "../services/api";
import type { TimeRange } from "../types/dashboard";

const STALE_TIME = 5 * 60 * 1000;

export const useDashboardCharts = (range: TimeRange) => {
    const queryClient = useQueryClient();

    const users = useQuery({
        queryKey: ["dashboard", "users", range],
        queryFn: () => fetchUsersData(range),
        staleTime: STALE_TIME,
    });

    const uniqueLogins = useQuery({
        queryKey: ["dashboard", "uniqueLogins", range],
        queryFn: () => fetchUniqueLoginsData(range),
        staleTime: STALE_TIME,
    });

    const queriesExecuted = useQuery({
        queryKey: ["dashboard", "workflowQueries", range],
        queryFn: () => fetchWorkflowQueriesData(range),
        staleTime: STALE_TIME,
    });

    const queriesBySource = useQuery({
        queryKey: ["dashboard", "sourceQueries", range],
        queryFn: () => fetchSourceQueriesData(range),
        staleTime: STALE_TIME,
    });

    const avgResponseTime = useQuery({
        queryKey: ["dashboard", "avgResponseTime", range],
        queryFn: () => fetchAvgResponseTimeData(range),
        staleTime: STALE_TIME,
    });

    const firewallCalls = useQuery({
        queryKey: ["dashboard", "firewallCalls", range],
        queryFn: () => fetchFirewallCallsData(range),
        staleTime: STALE_TIME,
    });

    const firewallResponseTime = useQuery({
        queryKey: ["dashboard", "firewallResponseTime", range],
        queryFn: () => fetchFirewallResponseTimeData(range),
        staleTime: STALE_TIME,
    });

    const refetchAll = () => {
        queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    };

    const isLoading =
        users.isLoading ||
        uniqueLogins.isLoading ||
        queriesExecuted.isLoading ||
        queriesBySource.isLoading ||
        avgResponseTime.isLoading ||
        firewallCalls.isLoading ||
        firewallResponseTime.isLoading;

    const isRefetching =
        users.isRefetching ||
        uniqueLogins.isRefetching ||
        queriesExecuted.isRefetching ||
        queriesBySource.isRefetching ||
        avgResponseTime.isRefetching ||
        firewallCalls.isRefetching ||
        firewallResponseTime.isRefetching;

    return {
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
    };
};
