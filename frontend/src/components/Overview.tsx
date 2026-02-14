import React from 'react';
import AgentNetwork from './AgentNetwork';
import { Activity, AlertTriangle, CheckCircle, FileText, ArrowRight, ShieldCheck } from 'lucide-react';

interface OverviewProps {
    setActiveTab: (tab: string) => void;
}

const Overview: React.FC<OverviewProps> = ({ setActiveTab }) => {
    return (
        <div className="space-y-8">
            {/* Hero Section with Network */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                        <Activity className="text-blue-400" />
                        Live Agent Network
                    </h2>
                    <AgentNetwork />
                </div>

                <div className="space-y-6">
                    <h2 className="text-xl font-semibold mb-4">System Status</h2>

                    {/* Status Cards */}
                    <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-slate-400 text-sm">Overall Health</p>
                                <h3 className="text-2xl font-bold text-emerald-400">OPTIMAL</h3>
                            </div>
                            <CheckCircle className="text-emerald-500" />
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                            <div className="bg-emerald-500 w-[98%] h-full rounded-full" />
                        </div>
                    </div>

                    <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-slate-400 text-sm">Pending Actions</p>
                                <h3 className="text-2xl font-bold text-blue-400">3</h3>
                            </div>
                            <FileText className="text-blue-500" />
                        </div>
                        <button
                            onClick={() => setActiveTab('finance')}
                            className="mt-3 text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
                        >
                            View Details <ArrowRight size={12} />
                        </button>
                    </div>

                    <div className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <p className="text-slate-400 text-sm">Security Alerts</p>
                                <h3 className="text-2xl font-bold text-slate-200">0</h3>
                            </div>
                            <ShieldCheck className="text-slate-500" />
                        </div>
                        <p className="text-xs text-slate-500 mt-2">No active threats detected.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Overview;
