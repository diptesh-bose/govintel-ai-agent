from a2a.protocol import create_task, result_task, TaskStatus
from agents.finance_agent import finance_agent
from agents.legal_agent import legal_agent
from agents.manufacturing_agent import mfg_agent
from agents.hr_agent import hr_agent
from agents.doa_engine import doa_engine
from mcp_servers.legacy_docs import search_legacy_policies
from typing import Dict, Any, List
import random

class GovIntelOrchestrator:
    def __init__(self):
        self.agents = {
            "Finance": finance_agent,
            "Legal": legal_agent,
            "Manufacturing": mfg_agent,
            "HR": hr_agent
        }
        self.doa = doa_engine

    def get_network_status(self) -> List[Dict[str, Any]]:
        """
        Returns real-time status of all agents for visualization.
        """
        status_list = []
        for name, agent in self.agents.items():
            # Mocking activity for demo visualization
            is_active = random.choice([True, False])
            current_task = "Idle"
            if is_active:
                current_task = random.choice(agent.card.capabilities)
            
            status_list.append({
                "name": name,
                "status": "Active" if is_active else "Idle",
                "current_task": current_task,
                "description": agent.card.description
            })
        return status_list

    async def run_financial_pulse(self) -> Dict[str, Any]:
        """
        Orchestrates the Financial Pulse workflow using A2A.
        """
        # Create a task for the Finance Agent
        task = create_task("Finance Agent", {"action": "get_ebitda"})
        
        # Simulate agent processing
        self.agents["Finance"].process_task(task)
        
        # Check result
        if task.status == TaskStatus.COMPLETED:
            ebitda_data = task.result
            
            # Additional check: Debt Covenants
            covenant_task = create_task("Finance Agent", {"action": "check_covenants"})
            self.agents["Finance"].process_task(covenant_task)
            
            return {
                "ebitda_summary": ebitda_data,
                "covenant_status": covenant_task.result,
                "overall_health": "GOOD" if covenant_task.result.get("status") == "SAFE" else "CRITICAL"
            }
        
        return {"error": "Financial pulse failed"}

    async def run_policy_refresh(self, policy_text: str) -> Dict[str, Any]:
        """
        Orchestrates the Policy Refresh workflow.
        """
        # 1. Search for similar legacy policies (MCP)
        legacy_context = search_legacy_policies(policy_text[:50])
        
        # 2. Legal Review (A2A)
        legal_task = create_task("Legal Agent", {"document_text": policy_text})
        self.agents["Legal"].process_task(legal_task)
        
        # 3. Streamline (Mock LLM Logic)
        streamlined_text = f"STREAMLINED POLICY:\n{policy_text}\n\n[Legacy Context Used: {len(legacy_context)} docs]\n[Legal Verdict: {legal_task.result.get('verdict')}]"
        
        return {
            "original_size": len(policy_text),
            "streamlined_content": streamlined_text,
            "legal_review": legal_task.result,
            "historical_context": legacy_context
        }

    def check_capex_request(self, role: str, amount: float) -> Dict[str, Any]:
        """
        Checks a CAPEX request against DoA.
        """
        return self.doa.check_authority(role, amount, "CAPEX")

orchestrator = GovIntelOrchestrator()
