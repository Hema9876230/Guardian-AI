from pydantic import BaseModel


class RoadmapRequest(BaseModel):
    role: str
    level: str
    duration: str


class RoadmapResponse(BaseModel):
    roadmap: str