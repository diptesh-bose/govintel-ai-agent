import React from 'react';
import { LayoutDashboard, Users, Activity, Settings, Briefcase, Factory, ShieldCheck } from 'lucide-react';
import clsx from 'clsx';

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    const mainNav = [
        { id: 'overview', label: 'Command Center', icon: LayoutDashboard },
        { id: 'network', label: 'Agent Network', icon: Activity },
    ];

    const departments = [
        { id: 'finance', label: 'Finance & Capital', icon: Briefcase },
        { id: 'mfg', label: 'Manufacturing', icon: Factory },
        { id: 'legal', label: 'Legal & Risk', icon: ShieldCheck },
        { id: 'hr', label: 'Human Resources', icon: Users },
    ];

    return (
        <div className="w-64 h-screen bg-slate-950/50 backdrop-blur-xl border-r border-slate-800 flex flex-col fixed left-0 top-0 z-50">
            <div className="p-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-emerald-500 shadow-lg shadow-blue-500/20" />
                    <div>
                        <h1 className="font-bold text-slate-100 text-lg tracking-tight">GovIntel</h1>
                        <p className="text-xs text-slate-500 font-mono">ORCHESTRATOR v2.0</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-3 space-y-8">
                <div>
                    <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Main</h3>
                    <div className="space-y-1">
                        {mainNav.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={clsx(
                                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                                    activeTab === item.id
                                        ? "bg-blue-500/10 text-blue-400 shadow-sm border border-blue-500/20"
                                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                                )}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="px-3 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Departments</h3>
                    <div className="space-y-1">
                        {departments.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={clsx(
                                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                                    activeTab === item.id
                                        ? "bg-blue-500/10 text-blue-400 shadow-sm border border-blue-500/20"
                                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                                )}
                            >
                                <item.icon size={18} />
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="p-4 border-t border-slate-800">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all">
                    <Settings size={18} />
                    System Settings
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
