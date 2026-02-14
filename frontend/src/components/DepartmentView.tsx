import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Play, CheckCircle, AlertOctagon, TrendingUp, Users, Factory, Gavel } from 'lucide-react';

interface DepartmentViewProps {
    departmentId: string;
}

const DepartmentView: React.FC<DepartmentViewProps> = ({ departmentId }) => {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState<any>(null);

    // Mock Data based on department
    const getDepartmentConfig = (id: string) => {
        switch (id) {
            case 'finance':
                return {
                    name: "Finance & Capital",
                    icon: TrendingUp,
                    color: "text-blue-400",
                    metrics: [
                        { label: "EBITDA (Millions)", value: "$4.5M", change: "+12%" },
                        { label: "Cash Flow", value: "$1.2M", change: "-5%" },
                        { label: "Debt Covenants", value: "SAFE", status: "good" }
                    ],
                    action: "Run Financial Pulse"
                };
            case 'mfg':
                return {
                    name: "Manufacturing",
                    icon: Factory,
                    color: "text-amber-400",
                    metrics: [
                        { label: "OEE Score", value: "87%", change: "+2%" },
                        { label: "Safety Incidents", value: "0", status: "good" },
                        { label: "Production Output", value: "1,200 Units", change: "stable" }
                    ],
                    action: "Scan IoT Sensors"
                };
            case 'hr':
                return {
                    name: "Human Resources",
                    icon: Users,
                    color: "text-pink-400",
                    metrics: [
                        { label: "Open Roles", value: "12", change: "+3" },
                        { label: "Policy Compliance", value: "94%", status: "good" },
                        { label: "Offer Acceptance", value: "88%", change: "+5%" }
                    ],
                    action: "Screen Candidates"
                };
            default: // legal
                return {
                    name: "Legal & Risk",
                    icon: Gavel,
                    color: "text-purple-400",
                    metrics: [
                        { label: "Active Contracts", value: "45", change: "stable" },
                        { label: "Regulatory Risks", value: "LOW", status: "good" },
                        { label: "Pending Reviews", value: "3", change: "-2" }
                    ],
                    action: "Review Pending Contracts"
                };
        }
    };

    const config = getDepartmentConfig(departmentId);
    const Icon = config.icon;

    const handleAction = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            // In a real app, refresh data here
        }, 2000);
    };

    // Shared mock chart data
    const chartData = [
        { name: 'M1', value: 400 },
        { name: 'M2', value: 300 },
        { name: 'M3', value: 550 },
        { name: 'M4', value: 480 },
        { name: 'M5', value: 620 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex justify-between items-end border-b border-slate-800 pb-6">
                <div className="flex items-center gap-4">
                    <div className={`p-4 rounded-2xl bg-slate-900 border border-slate-800 ${config.color}`}>
                        <Icon size={32} />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-100">{config.name}</h1>
                        <p className="text-slate-500">Departmental Overview & Controls</p>
                    </div>
                </div>

                <button
                    onClick={handleAction}
                    className="flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? (
                        <span className="animate-spin mr-2">⟳</span>
                    ) : (
                        <Play size={18} fill="currentColor" />
                    )}
                    {loading ? "Processing..." : config.action}
                </button>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {config.metrics.map((metric, i) => (
                    <div key={i} className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                        <p className="text-slate-400 text-sm mb-1">{metric.label}</p>
                        <div className="flex items-baseline gap-2">
                            <h3 className="text-2xl font-bold">{metric.value}</h3>
                            {metric.status === 'good' && <CheckCircle size={14} className="text-emerald-500" />}
                            {metric.change && <span className={`text-xs ${metric.change.includes('+') ? 'text-emerald-400' : 'text-slate-500'}`}>{metric.change}</span>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Content Area (Charts/Logs) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm h-80">
                    <h3 className="text-lg font-semibold mb-6">Performance Trend</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                            <XAxis dataKey="name" stroke="#94a3b8" />
                            <YAxis stroke="#94a3b8" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#475569', color: '#f1f5f9' }}
                                cursor={{ fill: '#334155' }}
                            />
                            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="p-6 rounded-xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm">
                    <h3 className="text-lg font-semibold mb-4">Recent Agent Activities</h3>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="flex gap-3 text-sm p-3 rounded-lg hover:bg-slate-800/50 transition-colors">
                                <div className={`w-2 h-2 mt-1.5 rounded-full ${i === 0 ? 'bg-blue-400' : 'bg-slate-600'}`}></div>
                                <div>
                                    <p className="text-slate-300">Automated check completed for <span className="text-slate-100 font-medium">Policy #82{i}9</span></p>
                                    <p className="text-xs text-slate-500">{i * 15 + 5} minutes ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DepartmentView;
