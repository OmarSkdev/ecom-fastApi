from typing import Optional
from datetime import datetime
from sqlmodel import SQLModel, Field, Column, DateTime, func

class Product(SQLModel, table=True):
    __tablename__ = "products"

    # ID autoincremental
    id: Optional[int] = Field(default=None, primary_key=True)

    # Información básica
    name: str = Field(index=True, nullable=False)
    description: Optional[str] = Field(default=None)

    # En Chile el CLP se maneja sin decimales (ej: 19990)
    price: int = Field(nullable=False)

    # Nuevo: Precio original para mostrar descuentos
    original_price: Optional[int] = Field(default=None)
    
    # Inventario y Categoría
    stock: int = Field(default=0)
    category: str = Field(index=True)
    image_url: Optional[str] = Field(default=None)
    
    # Estado del producto
    is_active: bool = Field(default=True)

    # Timestamps automáticos usando SQLAlchemy Column para mayor precisión
    created_at: datetime = Field(sa_column=Column(DateTime(timezone=True), server_default=func.now()))
    updated_at: datetime = Field(
        sa_column=Column(
            DateTime(timezone=True), 
            server_default=func.now(), 
            onupdate=func.now()
        )
    )