from pydantic import BaseModel


class InterviewRequest(BaseModel):
    role: str
    question: str = ""
    answer: str = ""


class InterviewResponse(BaseModel):
    question: str
    feedback: str