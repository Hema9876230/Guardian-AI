from sqlalchemy import Column, Integer, Text, ForeignKey
from app.database import Base


class JobMatch(Base):
    __tablename__ = "job_matches"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    resume_text = Column(Text)

    job_description = Column(Text)

    result = Column(Text)