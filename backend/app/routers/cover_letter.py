from fastapi import APIRouter, UploadFile, File, Form

from app.services.resume_ai import extract_text
from app.services.cover_letter_ai import generate_cover_letter

router = APIRouter(
    prefix="/cover-letter",
    tags=["Cover Letter"],
)


@router.post("/")
async def create_cover_letter(
    file: UploadFile = File(...),
    company: str = Form(...),
    job_title: str = Form(...),
):
    resume = extract_text(file.file)

    letter = generate_cover_letter(
        resume,
        company,
        job_title,
    )

    return {
        "cover_letter": letter
    }