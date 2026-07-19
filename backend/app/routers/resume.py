from fastapi import APIRouter, UploadFile, File, Depends

from app.dependencies.auth import get_current_user
from app.models.user import User

from app.services.resume_ai import analyze_resume

router = APIRouter(
    prefix="/resume",
    tags=["Resume Analyzer"]
)


@router.post("/analyze")
def resume_analysis(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
):

    result = analyze_resume(file.file)

    return {
        "analysis": result
    }