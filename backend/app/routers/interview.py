from fastapi import APIRouter

from app.schemas.interview import InterviewRequest
from app.services.interview_ai import (
    generate_question,
    evaluate_answer,
)

router = APIRouter(
    prefix="/interview",
    tags=["AI Interview"],
)


@router.post("/question")
def get_question(data: InterviewRequest):
    question = generate_question(data.role)

    return {
        "question": question
    }


@router.post("/evaluate")
def evaluate(data: InterviewRequest):
    feedback = evaluate_answer(
        data.role,
        data.question,
        data.answer,
    )

    return {
        "feedback": feedback
    }