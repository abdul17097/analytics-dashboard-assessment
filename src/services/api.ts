
import type { DashboardMetrics, TimeRange } from "../types/dashboard";
import mockData from "./mocks/dashboardData.json";

const generateHistory = (days: number, min: number, max: number) => {
    const data = [];
    const now = new Date();
    for (let i = days; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        data.push({
            date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
            value: Math.floor(Math.random() * (max - min + 1)) + min,
        });
    }
    return data;
};

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const getDays = (range: TimeRange) => range === '7d' ? 7 : range === '30d' ? 30 : 90;

export const fetchUsersData = async (range: TimeRange): Promise<DashboardMetrics['users']> => {
    await delay(500);
    const days = getDays(range);
    return {
        ...mockData.users,
        history: generateHistory(days, 20, 100),
    };
};

export const fetchUniqueLoginsData = async (range: TimeRange): Promise<DashboardMetrics['uniqueLogins']> => {
    await delay(600);
    const days = getDays(range);
    return {
        ...mockData.uniqueLogins,
        history: generateHistory(days, 0, 8),
    };
};

export const fetchWorkflowQueriesData = async (range: TimeRange): Promise<DashboardMetrics['queriesExecuted']> => {
    await delay(400);
    const days = getDays(range);
    return {
        ...mockData.queriesExecuted,
        history: generateHistory(days, 5000, 15000),
    };
};

export const fetchSourceQueriesData = async (_range: TimeRange): Promise<DashboardMetrics['queriesBySource']> => {
    await delay(700);
    return mockData.queriesBySource;
};

export const fetchAvgResponseTimeData = async (range: TimeRange): Promise<DashboardMetrics['avgResponseTime']> => {
    await delay(300);
    const days = getDays(range);
    return {
        ...mockData.avgResponseTime,
        history: generateHistory(days, 5, 20),
    };
};

export const fetchFirewallCallsData = async (range: TimeRange): Promise<DashboardMetrics['firewallCalls']> => {
    await delay(500);
    const days = getDays(range);
    return {
        ...mockData.firewallCalls,
        history: generateHistory(days, 1000, 5000),
    };
};

export const fetchFirewallResponseTimeData = async (range: TimeRange): Promise<DashboardMetrics['firewallResponseTime']> => {
    await delay(400);
    const days = getDays(range);
    return {
        ...mockData.firewallResponseTime,
        history: generateHistory(days, 1, 5),
    };
};
