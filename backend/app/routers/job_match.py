from fastapi import APIRouter, UploadFile, File, Form

from app.services.resume_ai import extract_text
from app.services.job_match_ai import analyze_job_match

router = APIRouter(
    prefix="/job-match",
    tags=["Job Match"],
)


@router.post("/")
async def job_match(
    file: UploadFile = File(...),
    job_description: str = Form(...),
):
    # Extract text from uploaded resume
    resume_text = extract_text(file.file)

    # Analyze against the job description
    result = analyze_job_match(
        resume_text,
        job_description,
    )

    return {
        "analysis": result
    }