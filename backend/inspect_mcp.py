import fastmcp
print(dir(fastmcp))
try:
    from fastmcp import FastMCP
    print("FastMCP found")
except ImportError as e:
    print(f"ImportError: {e}")
except Exception as e:
    print(f"Error: {e}")
