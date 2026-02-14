from a2a.protocol import AgentCard, A2ATask, TaskStatus, update_task
import random

mfg_agent_card = AgentCard(
    name="Manufacturing Agent",
    description="Monitors production lines and IoT safety sensors.",
    capabilities=["monitor_production", "check_safety"],
    input_schema={"line_id": "string"},
    output_schema={"output_rate": "number", "safety_status": "string"}
)

class ManufacturingAgent:
    def __init__(self):
        self.card = mfg_agent_card

    def process_task(self, task: A2ATask):
        update_task(task.task_id, TaskStatus.IN_PROGRESS)
        
        line_id = task.input_data.get("line_id", "Line-1")
        
        # Mock logic
        output = random.randint(80, 100)
        safety_issues = random.choice([True, False, False, False]) # 25% chance of issue
        
        result = {
            "line_id": line_id,
            "output_rate": f"{output}%",
            "safety_status": "CRITICAL_ALERT" if safety_issues else "NORMAL",
            "active_sensors": 42
        }
        
        update_task(task.task_id, TaskStatus.COMPLETED, result=result)

mfg_agent = ManufacturingAgent()
