from fastapi import APIRouter, Depends
from sqlmodel import Session, select
from typing import List
from app.database import get_session
from app.models.location import Region, Comuna

router = APIRouter()

@router.get("/regions", response_model=List[Region])
def get_regions(db: Session = Depends(get_session)):
    """Lista todas las regiones de Chile."""
    return db.exec(select(Region)).all()

@router.get("/comunas/{region_id}", response_model=List[Comuna])
def get_comunas_by_region(region_id: int, db: Session = Depends(get_session)):
    """Lista las comunas de una región específica."""
    return db.exec(select(Comuna).where(Comuna.region_id == region_id)).all()