from a2a.protocol import AgentCard, A2ATask, TaskStatus, update_task

legal_agent_card = AgentCard(
    name="Legal Agent",
    description="Reviews contracts and compliance risks.",
    capabilities=["review_contract", "check_compliance"],
    input_schema={"document_text": "string"},
    output_schema={"risk_score": "number", "flags": "list"}
)

class LegalAgent:
    def __init__(self):
        self.card = legal_agent_card

    def process_task(self, task: A2ATask):
        update_task(task.task_id, TaskStatus.IN_PROGRESS)
        
        # Simple mock logic
        doc_text = task.input_data.get("document_text", "")
        
        risks = []
        if "indemnification" not in doc_text.lower():
            risks.append("Missing Indemnification Clause")
        if "liability" not in doc_text.lower():
            risks.append("Unlimited Liability Risk")
            
        score = len(risks) * 10
        
        result = {
            "risk_score": score,
            "flags": risks,
            "verdict": "APPROVE" if score < 20 else "REJECT"
        }
        
        update_task(task.task_id, TaskStatus.COMPLETED, result=result)

legal_agent = LegalAgent()
