from sqlmodel import Field, SQLModel
from typing import Optional
from enum import Enum

# Definimos las regiones para estandarizar la base de datos
class Region(str, Enum):
    METROPOLITANA = "Región Metropolitana de Santiago"
    VALPARAISO = "Región de Valparaíso"
    BIOBIO = "Región del Biobío"
    ARAUCANIA = "Región de la Araucanía"
    LOS_LAGOS = "Región de Los Lagos"
    LOS_RIOS = "Región de Los Ríos"
    MAGALLANES = "Región de Magallanes"
    ATACAMA = "Región de Atacama"
    ANTOFAGASTA = "Región de Antofagasta"
    COQUIMBO = "Región de Coquimbo"
    O_HIGGINS = "Región de O'Higgins"
    MAULE = "Región de Maule"
    ÑUBLE = "Región de Ñuble"

class User(SQLModel, table=True):
    __tablename__ = "users" # Nombre de la tabla en Postgres

    id:Optional[int] = Field(default=None, primary_key=True)
    email:str = Field(unique=True, index=True, nullable=False)
    full_name:str = Field(nullable=False)
    hashed_password:str = Field(nullable=False)
    fono: Optional[str] = Field(default=None)    
    region: Optional[Region] = Field(default=None)
    comuna: Optional[str] = Field(default=None)
    direccion: Optional[str] = Field(default=None)
    
    is_active:bool = Field(default=True)
    is_admin:bool = Field(default=False)

    # Podrías agregar rut si lo necesitas para facturación
    rut: Optional[str] = Field(default=None, unique=True)