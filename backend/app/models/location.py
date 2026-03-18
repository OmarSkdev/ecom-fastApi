from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship

class Region(SQLModel, table=True):
    __tablename__ = "regions"

    id: int = Field(primary_key=True) # Ej: 13 para RM
    name: str = Field(index=True)

    # Relación: Una región tiene muchas comunas
    comunas: List["Comuna"] = Relationship(back_populates="region")

class Comuna(SQLModel, table=True):
    __tablename__ = "comunas"
    id: int = Field(primary_key=True)
    name: str = Field(index=True)
    region_id: int = Field(foreign_key="regions.id")

    # Relación: Una comuna pertenece a una región
    region: Optional[Region] = Relationship(back_populates="comunas")