from sqlalchemy import Column, Integer, String, ForeignKey, Text
from app.database import Base


class Interview(Base):
    __tablename__ = "interviews"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    role = Column(String)

    question = Column(Text)

    answer = Column(Text)

    feedback = Column(Text)

    score = Column(Integer)