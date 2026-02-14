from a2a.protocol import AgentCard, A2ATask, TaskStatus, update_task
import time
import uuid

finance_agent_card = AgentCard(
    name="Finance Agent",
    description="Handles financial data retrieval and covenant monitoring.",
    capabilities=["get_ebitda", "check_covenants"],
    input_schema={"action": "string", "parameters": "object"},
    output_schema={"data": "object", "status": "string"}
)

class FinanceAgent:
    def __init__(self):
        self.card = finance_agent_card
    
    def process_task(self, task: A2ATask):
        """Simulates processing a task."""
        update_task(task.task_id, TaskStatus.IN_PROGRESS)
        
        # Simulate work
        action = task.input_data.get("action")
        
        if action == "get_ebitda":
            # Mock data
            result = {
                "period": "Q1 2026",
                "ebitda": 4500000,
                "target": 5000000,
                "variance": -500000
            }
            update_task(task.task_id, TaskStatus.COMPLETED, result=result)
        
        elif action == "check_covenants":
            # Mock logic
            debt_ratio = 3.5
            limit = 4.0
            result = {
                "metric": "Debt-to-EBITDA",
                "value": debt_ratio,
                "limit": limit,
                "status": "SAFE" if debt_ratio < limit else "BREACH"
            }
            update_task(task.task_id, TaskStatus.COMPLETED, result=result)
            
        else:
             update_task(task.task_id, TaskStatus.FAILED, result={"error": "Unknown action"})

finance_agent = FinanceAgent()
