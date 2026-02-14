from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
from orchestrator import orchestrator

app = FastAPI(title="GovIntel Orchestrator", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CapexRequest(BaseModel):
    role: str
    amount: float
    category: str

class PolicyRequest(BaseModel):
    policy_text: str

@app.get("/")
async def root():
    return {"message": "GovIntel Orchestrator API is running"}

@app.get("/api/dashboard")
async def get_dashboard_data():
    """Aggregates data for the main dashboard."""
    # Run financial pulse to get live data
    fin_data = await orchestrator.run_financial_pulse()
    return {
        "financials": fin_data,
        "active_alerts": 2 if fin_data["overall_health"] == "CRITICAL" else 0,
        "pending_policies": 3
    }

@app.get("/api/agent-network")
async def get_agent_network():
    """Returns real-time status of the agent network."""
    return orchestrator.get_network_status()

@app.post("/api/workflow/financial-pulse")
async def trigger_financial_pulse():
    return await orchestrator.run_financial_pulse()

@app.post("/api/workflow/policy-refresh")
async def trigger_policy_refresh(request: PolicyRequest):
    return await orchestrator.run_policy_refresh(request.policy_text)

@app.post("/api/doa/check")
async def check_doa(request: CapexRequest):
    return orchestrator.check_capex_request(request.role, request.amount)

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
