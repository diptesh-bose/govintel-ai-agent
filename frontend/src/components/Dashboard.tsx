import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle, FileText, Activity } from 'lucide-react';

interface DashboardData {
    financials: {
        ebitda_summary: {
            period: string;
            ebitda: number;
            target: number;
            variance: number;
        };
        covenant_status: {
            metric: string;
            value: number;
            limit: number;
            status: string;
        };
        overall_health: string;
    };
    active_alerts: number;
    pending_policies: number;
}

const Dashboard: React.FC = () => {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8000/api/dashboard');
            const result = await response.json();
            setData(result);
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) return <div className="p-8 text-white">Loading Governance Control Center...</div>;
    if (!data) return <div className="p-8 text-white">Error loading data.</div>;

    const ebitdaChartData = [
        { name: 'Target', value: data.financials.ebitda_summary.target },
        { name: 'Actual', value: data.financials.ebitda_summary.ebitda },
    ];

    return (
        <div className="p-6 bg-slate-900 min-h-screen text-slate-100 font-sans">
            <header className="mb-8 flex justify-between items-center bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-700">
                <div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 text-transparent bg-clip-text">GovIntel Orchestrator</h1>
                    <p className="text-slate-400 text-sm">Post-Spin-off Governance Engine</p>
                </div>
                <button
                    onClick={fetchData}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-md transition-all shadow-md flex items-center gap-2"
                >
                    <Activity size={18} /> Run Financial Pulse
                </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Metric Cards */}
                <div className={`p-6 rounded-xl border ${data.financials.overall_health === 'CRITICAL' ? 'bg-red-900/20 border-red-500/50' : 'bg-emerald-900/20 border-emerald-500/50'} backdrop-blur-sm`}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-slate-300 font-medium">Covenant Health</h3>
                        {data.financials.overall_health === 'CRITICAL' ? <AlertTriangle className="text-red-400" /> : <CheckCircle className="text-emerald-400" />}
                    </div>
                    <p className="text-2xl font-bold">{data.financials.covenant_status.status}</p>
                    <p className="text-xs text-slate-400 mt-1">Debt Ratio: {data.financials.covenant_status.value} / {data.financials.covenant_status.limit}</p>
                </div>

                <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-slate-300 font-medium">Pending Policies</h3>
                        <FileText className="text-blue-400" />
                    </div>
                    <p className="text-2xl font-bold">{data.pending_policies}</p>
                    <p className="text-xs text-slate-400 mt-1">Requires 'New Way' synthesis</p>
                </div>

                <div className="p-6 rounded-xl bg-slate-800/50 border border-slate-700 backdrop-blur-sm">
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-slate-300 font-medium">Active Alerts</h3>
                        <AlertTriangle className="text-amber-400" />
                    </div>
                    <p className="text-2xl font-bold">{data.active_alerts}</p>
                    <p className="text-xs text-slate-400 mt-1">Requires Board/Committee review</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* EBITDA Chart */}
                <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 shadow-lg">
                    <h3 className="text-xl font-semibold mb-6 text-slate-200">EBITDA Performance (vs Target)</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ebitdaChartData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                                <XAxis type="number" stroke="#94a3b8" />
                                <YAxis dataKey="name" type="category" stroke="#94a3b8" width={80} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                                    cursor={{ fill: '#334155' }}
                                />
                                <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Activities Feed (Mock) */}
                <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700 shadow-lg">
                    <h3 className="text-xl font-semibold mb-4 text-slate-200">Governance Feed</h3>
                    <div className="space-y-4">
                        <div className="flex gap-3 text-sm">
                            <div className="w-2 h-2 mt-2 rounded-full bg-blue-400 flex-shrink-0"></div>
                            <div>
                                <p className="text-slate-300"><span className="font-semibold text-blue-300">Finance Agent</span> checked Debt Covenants.</p>
                                <p className="text-slate-500 text-xs">2 minutes ago • Automated Pulse</p>
                            </div>
                        </div>
                        <div className="flex gap-3 text-sm">
                            <div className="w-2 h-2 mt-2 rounded-full bg-emerald-400 flex-shrink-0"></div>
                            <div>
                                <p className="text-slate-300"><span className="font-semibold text-emerald-300">Legacy Synthesizer</span> updated "SOP-Chem-Mix".</p>
                                <p className="text-slate-500 text-xs">15 minutes ago • Policy Refresh</p>
                            </div>
                        </div>
                        <div className="flex gap-3 text-sm">
                            <div className="w-2 h-2 mt-2 rounded-full bg-amber-400 flex-shrink-0"></div>
                            <div>
                                <p className="text-slate-300"><span className="font-semibold text-amber-300">DoA Guardrail</span> flagged CAPEX request #402.</p>
                                <p className="text-slate-500 text-xs">1 hour ago • Manager Approval Needed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
