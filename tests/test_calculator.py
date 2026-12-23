"""Tests for the calculator module."""

import pytest

from src.calculator import add, divide, multiply, subtract


@pytest.mark.parametrize(
    ("left", "right", "expected"),
    [(2, 3, 5), (-2, -3, -5), (1.5, 2.5, 4.0)],
)
def test_add(left: int | float, right: int | float, expected: int | float) -> None:
    assert add(left, right) == expected


@pytest.mark.parametrize(
    ("left", "right", "expected"),
    [(5, 3, 2), (3, 5, -2), (2.5, 1.0, 1.5)],
)
def test_subtract(left: int | float, right: int | float, expected: int | float) -> None:
    assert subtract(left, right) == expected


@pytest.mark.parametrize(
    ("left", "right", "expected"),
    [(3, 4, 12), (-3, 4, -12), (0, 5, 0), (1.5, 2, 3.0)],
)
def test_multiply(left: int | float, right: int | float, expected: int | float) -> None:
    assert multiply(left, right) == expected


@pytest.mark.parametrize(
    ("left", "right", "expected"),
    [(12, 3, 4.0), (-12, 3, -4.0), (5, 2, 2.5)],
)
def test_divide(left: int | float, right: int | float, expected: float) -> None:
    assert divide(left, right) == expected


def test_divide_by_zero_raises_error() -> None:
    with pytest.raises(ZeroDivisionError, match="Cannot divide by zero"):
        divide(10, 0)
