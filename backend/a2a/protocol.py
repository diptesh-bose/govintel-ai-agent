from pydantic import BaseModel
from typing import Optional, Any, Dict, List
import uuid
from enum import Enum

class TaskStatus(str, Enum):
    PENDING = "PENDING"
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"
    FAILED = "FAILED"

class AgentCard(BaseModel):
    name: str
    description: str
    capabilities: List[str]
    input_schema: Dict[str, Any]
    output_schema: Dict[str, Any]

class A2ATask(BaseModel):
    task_id: str = str(uuid.uuid4())
    status: TaskStatus = TaskStatus.PENDING
    assigned_agent: str
    input_data: Dict[str, Any]
    result: Optional[Dict[str, Any]] = None
    artifacts: List[str] = []

class A2AMessage(BaseModel):
    message_id: str = str(uuid.uuid4())
    sender: str
    recipient: str
    content: str
    context: Optional[Dict[str, Any]] = None

# In-memory store for simulation
tasks: Dict[str, A2ATask] = {}

def create_task(agent_name: str, input_data: Dict[str, Any]) -> A2ATask:
    task = A2ATask(assigned_agent=agent_name, input_data=input_data)
    tasks[task.task_id] = task
    return task

def get_task(task_id: str) -> Optional[A2ATask]:
    return tasks.get(task_id)

def update_task(task_id: str, status: TaskStatus, result: Optional[Dict[str, Any]] = None):
    if task_id in tasks:
        tasks[task_id].status = status
        if result:
            tasks[task_id].result = result
