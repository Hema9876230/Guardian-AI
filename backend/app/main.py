from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine

from app.models.user import User
from app.models.chat import Chat

from app.routers import auth
from app.routers import chat
from app.routers import resume

from app.routers import dashboard
from app.routers import profile
from app.routers import job_match
from app.routers import interview
from app.routers import cover_letter
from app.routers import roadmap


app = FastAPI(title="Guardian AI")

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(chat.router)
app.include_router(resume.router)
app.include_router(dashboard.router)
app.include_router(profile.router)
app.include_router(job_match.router)
app.include_router(interview.router)
app.include_router(cover_letter.router)
app.include_router(roadmap.router)

@app.get("/")
def root():
    return {
        "message": "Guardian AI Backend Running 🚀"
    }