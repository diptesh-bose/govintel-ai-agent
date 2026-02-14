from a2a.protocol import AgentCard, A2ATask, TaskStatus, update_task
import random

hr_agent_card = AgentCard(
    name="HR Agent",
    description="Manages hiring compliance and policy alignment.",
    capabilities=["screen_candidate", "policy_check"],
    input_schema={"candidate_id": "string"},
    output_schema={"compliance_score": "number", "flagged": "boolean"}
)

class HRAgent:
    def __init__(self):
        self.card = hr_agent_card

    def process_task(self, task: A2ATask):
        update_task(task.task_id, TaskStatus.IN_PROGRESS)
        
        compliance_score = random.randint(70, 100)
        flagged = compliance_score < 85
        
        result = {
            "compliance_score": compliance_score,
            "flagged": flagged,
            "interview_recommended": not flagged
        }
        
        update_task(task.task_id, TaskStatus.COMPLETED, result=result)

hr_agent = HRAgent()
