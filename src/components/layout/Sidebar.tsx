import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { TYPOGRAPHY } from "../../constants/theme";
import webLogo from "../../assets/web-logo.png";
import analyticsIcon from "../../assets/analytics.png";

export const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(() => {
        const saved = localStorage.getItem("sidebar-collapsed");
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => {
        localStorage.setItem("sidebar-collapsed", JSON.stringify(collapsed));
    }, [collapsed]);

    return (
        <div className={`h-screen bg-white border-r border-slate-200 flex flex-col transition-all duration-300 relative z-20 ${collapsed ? "w-16" : "w-64"}`}>
            <div className={`h-16 flex items-center mb-6 transition-all duration-300 ${collapsed ? "justify-center px-0" : "px-4"}`}>
                <div className="flex items-center gap-2 text-slate-900">
                    <img src={webLogo} alt="Logo" className="w-8 h-8 object-contain" />
                    {!collapsed && (
                        <span style={{ fontWeight: TYPOGRAPHY.logo.weight, fontSize: TYPOGRAPHY.logo.size }}>
                            DataFlow
                        </span>
                    )}
                </div>
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="absolute -right-3 top-6 bg-white border border-slate-200 rounded-full p-0.5 hover:bg-slate-50"
                >
                    {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                </button>
            </div>

            <nav className={`flex-1 space-y-2 ${collapsed ? "px-2" : "px-4"}`}>
                <a href="#" className={`flex items-center bg-green-50 text-green-700 rounded-md transition-colors group ${collapsed ? "justify-center py-3" : "gap-3 px-3 py-2"}`}>
                    <img src={analyticsIcon} alt="Analytics" className="w-6 h-6 object-contain" />
                    {!collapsed && <span className="font-medium text-lg">Analytics</span>}
                </a>
            </nav>

            <div className="p-4 border-t border-slate-100">
            </div>
        </div>
    );
};
