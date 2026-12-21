"""AWS Lambda handler for a simple greeting response."""

from typing import Any


def lambda_handler(event: dict[str, Any], context: Any) -> dict[str, int | str]:
    """Return a greeting using the optional name in the Lambda event."""
    name = event.get("name") or "Guest"

    return {
        "statusCode": 200,
        "body": f"Hello, {name}!",
    }
