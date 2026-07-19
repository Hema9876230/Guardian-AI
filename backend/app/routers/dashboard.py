from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.chat import Chat
from app.models.user import User
from app.models.report import Report

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    total_chats = db.query(Chat).filter(
        Chat.user_id == current_user.id
    ).count()

    resume_analyses = db.query(Report).filter(
        Report.user_id == current_user.id,
        Report.report_type == "Resume Analysis"
    ).count()

    return {
        "total_chats": total_chats,
        "ai_responses": total_chats,
        "resume_analyses": resume_analyses
    }