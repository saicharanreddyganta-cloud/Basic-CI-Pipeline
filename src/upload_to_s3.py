import os
import zipfile
from pathlib import Path

import boto3


def upload_code_to_s3():
    bucket_name = os.environ["S3_BUCKET"]
    commit_id = os.environ["GITHUB_SHA"]

    project_dir = Path(__file__).resolve().parent.parent
    zip_file = Path("/tmp") / f"code-{commit_id}.zip"

    excluded_dirs = {
        ".git",
        ".github",
        "__pycache__",
        ".pytest_cache",
        ".ruff_cache",
        ".venv",
        "venv",
    }

    with zipfile.ZipFile(zip_file, "w", zipfile.ZIP_DEFLATED) as archive:
        for file_path in project_dir.rglob("*"):
            if not file_path.is_file():
                continue

            relative_path = file_path.relative_to(project_dir)

            if any(part in excluded_dirs for part in relative_path.parts):
                continue

            if file_path.suffix in {".pyc"}:
                continue

            archive.write(file_path, relative_path)

    s3 = boto3.client("s3")

    s3.upload_file(
        str(zip_file),
        bucket_name,
        f"code-versions/{commit_id}.zip",
    )

    print(f"Successfully uploaded code version: {commit_id}")


if __name__ == "__main__":
    upload_code_to_s3()
