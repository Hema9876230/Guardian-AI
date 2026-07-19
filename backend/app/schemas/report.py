from pydantic import BaseModel
from datetime import datetime

class ReportCreate(BaseModel):
    report_type: str
    title: str
    content: str

class ReportResponse(BaseModel):
    id: int
    report_type: str
    title: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True