from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.dependencies.auth import get_current_user
from app.models.chat import Chat
from app.models.user import User
from app.schemas.chat import (
    ChatRequest,
    ChatResponse,
    ChatHistory,
)
from app.services.ai import ask_ai

router = APIRouter(
    prefix="/chat",
    tags=["AI Chat"],
)


@router.post("/", response_model=ChatResponse)
def chat(
    request: ChatRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    answer = ask_ai(request.message)

    chat = Chat(
        user_id=current_user.id,
        question=request.message,
        answer=answer,
    )

    db.add(chat)
    db.commit()

    return ChatResponse(response=answer)


@router.get("/history", response_model=list[ChatHistory])
def history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return (
        db.query(Chat)
        .filter(Chat.user_id == current_user.id)
        .order_by(Chat.id.desc())
        .all()
    )


@router.delete("/{chat_id}")
def delete_chat(
    chat_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    chat = (
        db.query(Chat)
        .filter(
            Chat.id == chat_id,
            Chat.user_id == current_user.id,
        )
        .first()
    )

    if not chat:
        return {"message": "Chat not found"}

    db.delete(chat)
    db.commit()

    return {"message": "Chat deleted successfully"}