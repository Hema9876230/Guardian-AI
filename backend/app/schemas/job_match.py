from pydantic import BaseModel


class JobMatchRequest(BaseModel):
    job_description: str


class JobMatchResponse(BaseModel):
    analysis: str