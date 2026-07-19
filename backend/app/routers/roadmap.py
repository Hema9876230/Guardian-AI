from fastapi import APIRouter

from app.schemas.roadmap import RoadmapRequest
from app.services.roadmap_ai import generate_roadmap

router = APIRouter(
    prefix="/roadmap",
    tags=["Career Roadmap"],
)


@router.post("/")
def roadmap(data: RoadmapRequest):
    result = generate_roadmap(
        data.role,
        data.level,
        data.duration,
    )

    return {
        "roadmap": result
    }