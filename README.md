# Basic CI Pipeline for Automated Code Validation & Testing

This project demonstrates a small AWS Lambda application and a GitHub Actions
continuous integration (CI) pipeline. The pipeline checks Python formatting,
linting, unit tests, and an AWS CloudFormation template on pushes and pull
requests targeting `main`. It validates changes only; it does not deploy to AWS.

## Problem statement:---

Code changes can introduce formatting problems, lint errors, failing behavior,
or invalid infrastructure templates. Catching these issues manually is
inconsistent. This project runs repeatable checks automatically before changes
are accepted.

## Project objectives:---

- Keep the Lambda application, tests, infrastructure template, and CI workflow
  organized in one repository.
- Test the Lambda handler, including its default greeting.
- Run Ruff formatting and lint checks and Pytest in GitHub Actions.
- Validate the CloudFormation template with `cfn-lint`.
- Use CI results to identify and block changes that fail required checks.

## Technologies

- Python 3.12
- AWS Lambda
- AWS CloudFormation
- GitHub Actions
- Pytest
- Ruff
- `cfn-lint`

## Project structure

```text
Basic-CI-Pipeline/
├── src/
│   ├── __init__.py
│   ├── calculator.py
│   └── lambda_function.py
├── tests/
│   ├── __init__.py
│   ├── test_calculator.py
│   └── test_lambda_function.py
├── templates/
│   └── template.yaml
├── .github/
│   └── workflows/
│       └── ci.yml
├── requirements.txt
├── pyproject.toml
└── README.md
```

## Components

- `src/lambda_function.py` contains `lambda_handler`, which returns a greeting
  for the supplied event name or `Hello, Guest!` when the name is absent or
  empty.
- `src/calculator.py` provides addition, subtraction, multiplication, and
  division for integers and floating-point numbers; division by zero raises
  `ZeroDivisionError`.
- `tests/test_calculator.py` checks each calculator operation with regular,
  negative, fractional, and zero inputs, including division by zero.
- `tests/test_lambda_function.py` tests the greeting and HTTP-style status
  code. The tests do not require AWS credentials or an AWS account.
- `templates/template.yaml` describes a Lambda function, its least-privilege
  execution role, a DynamoDB table, an encrypted S3 bucket with a 30-day
  lifecycle expiration for objects under `temporary/`, and a CloudWatch log
  group. The S3 lifecycle rule expires matching objects; it does **not** impose
  a strict 5 GB bucket-size limit.
- `.github/workflows/ci.yml` runs all automated checks for pushes and pull
  requests targeting `main`.
- `requirements.txt` lists the Python tools used by the project.
- `pyproject.toml` configures Ruff and Pytest.

The CloudFormation template expects the Lambda deployment package to already
exist in S3, supplied through the `LambdaCodeBucket` and `LambdaCodeKey`
parameters. Packaging, uploading, and AWS deployment are intentionally outside
this CI-only project.

## Installation

Run these commands from the project directory. On Windows PowerShell:

```powershell
cd Basic-CI-Pipeline
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

If PowerShell blocks activation, use the venv interpreter directly for the
commands below, for example:

```powershell
.\.venv\Scripts\python.exe -m pytest -v
```

On macOS or Linux, create and activate the environment with:

```bash
cd Basic-CI-Pipeline
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
```

## Run unit tests

```powershell
python -m pytest -v
```

## Run Ruff checks

Check that files match Ruff formatting:

```powershell
ruff format --check .
```

Run lint checks:

```powershell
ruff check .
```

To apply Ruff formatting locally before checking again, run:

```powershell
ruff format .
```

## Validate the CloudFormation template

```powershell
cfn-lint templates/template.yaml
```

`cfn-lint` reports template errors and warnings in the command output and
returns a failing exit code for validation errors. It checks the template; it
does not create or update AWS resources.

## GitHub Actions workflow

The `Basic CI Pipeline` workflow runs on `ubuntu-latest` with Python 3.12 when
code is pushed to `main` or a pull request targets `main`. It installs
`requirements.txt`, then runs Ruff formatting, Ruff linting, Pytest, and
`cfn-lint`. Each check is a required sequential step: a nonzero exit code fails
the job, reports the command output in the Actions logs, and prevents that
workflow run from passing. No AWS credentials or automatic deployment are
configured.

To use it, create a GitHub repository, commit and push this project, then open a
pull request targeting `main`. To enforce the result before merging, configure
the repository's branch protection/ruleset to require the `Validate code and
template` check.

## View pipeline execution logs

1. Open the repository on GitHub and select **Actions**.
2. Select **Basic CI Pipeline** and open the workflow run for the push or pull
   request.
3. Open the **Validate code and template** job.
4. Select a step to see its command output and any failure details.

## Demonstrate a failing test

1. In `tests/test_lambda_function.py`, temporarily change the expected greeting
   for the valid-name case from `Hello, Ada!` to `Hello, Wrong!`.
2. Run `python -m pytest -v`. The greeting test fails and shows the expected
   and actual values.
3. Restore the expected value to `Hello, Ada!` before committing a passing
   change.
4. To demonstrate the CI gate, push the intentional failing test to a
   non-protected branch and open a pull request targeting `main`. The test step
   fails in the Actions logs, and the required status check prevents merging
   when branch protection requires it. Restore the test and push the correction
   to make the check pass.

## Conclusion

This project provides a small, reproducible CI baseline for a Python Lambda
project: automated tests, code-quality checks, and infrastructure-template
validation. GitHub branch protection can use the workflow result to keep
failing changes from being merged. All checks run without deploying to AWS.
