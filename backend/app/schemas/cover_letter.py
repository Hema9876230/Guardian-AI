from pydantic import BaseModel


class CoverLetterRequest(BaseModel):
    company: str
    job_title: str


class CoverLetterResponse(BaseModel):
    cover_letter: str