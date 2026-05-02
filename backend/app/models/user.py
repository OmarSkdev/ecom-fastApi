from sqlmodel import Field, SQLModel
from typing import Optional

class User(SQLModel, table=True):
    __tablename__ = "users" # Nombre de la tabla en Postgres

    id:Optional[int] = Field(default=None, primary_key=True)
    email:str = Field(unique=True, index=True, nullable=False)
    full_name:str = Field(nullable=False)
    hashed_password:str = Field(nullable=False)
    is_active:bool = Field(default=True)
    is_admin:bool = Field(default=False)

    # Podrías agregar rut si lo necesitas para facturación
    rut: Optional[str] = Field(default=None, unique=True)