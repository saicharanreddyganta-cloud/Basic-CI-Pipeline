import pytest

from src.lambda_function import lambda_handler


@pytest.mark.parametrize(
    ("event", "expected_message"),
    [
        ({"name": "Ada"}, "Hello, Ada!"),
        ({}, "Hello, Guest!"),
        ({"name": ""}, "Hello, Guest!"),
    ],
)
def test_lambda_handler_returns_expected_greeting(
    event: dict[str, str], expected_message: str
) -> None:
    response = lambda_handler(event, None)

    assert response["body"] == expected_message


def test_lambda_handler_returns_http_status_200() -> None:
    response = lambda_handler({"name": "Ada"}, None)

    assert response["statusCode"] == 200
