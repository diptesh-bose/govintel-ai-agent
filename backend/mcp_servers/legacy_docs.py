from fastmcp import FastMCP
from typing import List

# Initialize FastMCP server
mcp_legacy = FastMCP("LegacyDocsHelper")

# Mock data store for legacy documents if Vector DB is empty
MOCK_LEGACY_DOCS = {
    "SOP-1985-001": "Standard Operating Procedure for Chemical Mixing. Ensure temperature does not exceed 400F. Approval required from Plant Manager.",
    "POLICY-1990-HR": "Employee dress code policy. Formal attire required at all times.",
    "MEMO-2005-RD": "Research notes on Polymer X. Highly confidential. Trade secret formulated in Lab 3.",
}

@mcp_legacy.tool()
def search_legacy_policies(query: str) -> List[str]:
    """Search for legacy policies based on a query."""
    # In a real app, this would query the Vector DB
    # For now, simplistic keyword search
    results = []
    for title, content in MOCK_LEGACY_DOCS.items():
        if query.lower() in content.lower() or query.lower() in title.lower():
            results.append(f"Title: {title}\nContent: {content}")
    
    if not results:
        return ["No matching legacy documents found."]
    return results

@mcp_legacy.tool()
def get_policy_content(policy_id: str) -> str:
    """Retrieve full content of a policy by ID."""
    return MOCK_LEGACY_DOCS.get(policy_id, "Policy not found.")
