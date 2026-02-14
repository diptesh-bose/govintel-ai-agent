import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Briefcase, Factory, ShieldCheck, Users, Server, Activity } from 'lucide-react';

interface AgentStatus {
    name: string;
    status: string;
    current_task: string;
    description: string;
}

const AgentNode = ({ agent, index, total }: { agent: AgentStatus; index: number; total: number }) => {
    const angle = (index / total) * 2 * Math.PI;
    const radius = 200; // Distance from center
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    const isActive = agent.status === 'Active';

    // Map icons
    const Icon = {
        'Finance': Briefcase,
        'Manufacturing': Factory,
        'Legal': ShieldCheck,
        'HR': Users
    }[agent.name] || Server;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1, x, y }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="absolute top-1/2 left-1/2 -ml-16 -mt-16 w-32 flex flex-col items-center justify-center pointer-events-none"
        >
            {/* Connection Line */}
            <svg className="absolute w-[400px] h-[400px] -z-10 overflow-visible pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                <line
                    x1="200" y1="200"
                    x2={200 + x} y2={200 + y}
                    stroke={isActive ? "#3b82f6" : "#334155"}
                    strokeWidth="2"
                    strokeDasharray={isActive ? "none" : "4 4"}
                />
            </svg>

            {/* Pulsing Effect */}
            {isActive && (
                <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute w-16 h-16 rounded-full bg-blue-500/30 blur-md z-0"
                />
            )}

            {/* Node Content */}
            <div className={`
                relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg border backdrop-blur-md transition-all duration-300
                ${isActive
                    ? 'bg-blue-900/40 border-blue-500/50 shadow-blue-500/20'
                    : 'bg-slate-900/40 border-slate-700 shadow-slate-900/50'
                }
            `}>
                <Icon size={28} className={isActive ? "text-blue-400" : "text-slate-500"} />
            </div>

            {/* Label */}
            <div className="mt-3 text-center w-40">
                <h4 className={`text-sm font-bold ${isActive ? 'text-blue-200' : 'text-slate-400'}`}>
                    {agent.name}
                </h4>
                <p className="text-[10px] text-slate-500 leading-tight mt-1 px-2 border-l-2 border-slate-800 bg-slate-950/80 rounded-r">
                    {isActive ? agent.current_task : 'Idle'}
                </p>
            </div>
        </motion.div>
    );
};

const AgentNetwork: React.FC = () => {
    const [agents, setAgents] = useState<AgentStatus[]>([]);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/agent-network');
                const data = await res.json();
                setAgents(data);
            } catch (e) {
                console.error(e);
            }
        };

        fetchStatus();
        const interval = setInterval(fetchStatus, 3000); // Poll every 3s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-[600px] relative flex items-center justify-center bg-slate-900/50 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 bg-repeat"></div>

            {/* Center Orchestrator Node */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-[500px] h-[500px] border border-slate-800/30 rounded-full"
            />
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-[300px] h-[300px] border border-blue-900/20 rounded-full"
            />

            <div className="relative z-20 w-24 h-24 bg-slate-950 rounded-full border-2 border-blue-500 flex items-center justify-center shadow-2xl shadow-blue-500/20">
                <Activity size={40} className="text-blue-400" />
            </div>

            <div className="absolute top-1/2 left-1/2 w-0 h-0">
                {agents.map((agent, index) => (
                    <AgentNode
                        key={agent.name}
                        agent={agent}
                        index={index}
                        total={agents.length}
                    />
                ))}
            </div>

            <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur border border-slate-800 p-3 rounded-lg text-xs text-slate-400">
                <p>Status: <span className="text-emerald-400">ONLINE</span></p>
                <p>Lateny: 12ms</p>
                <p>Active Agents: {agents.filter(a => a.status === 'Active').length}/{agents.length}</p>
            </div>
        </div>
    );
};

export default AgentNetwork;
