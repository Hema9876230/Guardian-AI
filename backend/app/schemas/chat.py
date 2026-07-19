from pydantic import BaseModel


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str


class ChatHistory(BaseModel):
    id: int
    question: str
    answer: str

    class Config:
        from_attributes = True