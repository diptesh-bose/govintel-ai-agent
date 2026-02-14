from typing import Dict, Any, Optional

class DoAEngine:
    name = "DoA_Guardrail"

    def __init__(self):
        # Mock DoA Matrix
        # Limits in USD
        self.limits = {
            "CEO": 1000000,
            "CFO": 500000,
            "Director": 100000,
            "Manager": 25000
        }

    def check_authority(self, role: str, amount: float, category: str) -> Dict[str, Any]:
        """
        Checks if a request is within the Delegate of Authority limits.
        """
        if role not in self.limits:
             return {
                "authorized": False,
                "reason": f"Role '{role}' not found in DoA Matrix."
            }
        
        limit = self.limits[role]
        if amount <= limit:
            return {
                "authorized": True,
                "limit": limit,
                "requested": amount,
                "message": "Approved automatically by DoA Guardrail."
            }
        else:
            return {
                "authorized": False,
                "limit": limit,
                "requested": amount,
                "escalation_required": True,
                "reason": f"Amount ${amount} exceeds {role} limit of ${limit}."
            }

doa_engine = DoAEngine()
