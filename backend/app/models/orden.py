from datetime import datetime
from typing import List, Optional
from sqlmodel import SQLModel, Field, Relationship

class OrdenItem(SQLModel, table=True):
    id: Optional[int] = Field(default = None, primary_key=True)
    orden_id: int = Field(foreign_key="orden.id")
    producto_id: int = Field(foreign_key="products.id")
    cantidad: int
    precio_unitario: float # Guardamos el precio del momento de la compra

# 2. La cabecera: ¿Quién compró y cuándo?
class Orden(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="users.id")
    fecha: datetime = Field(default_factory=datetime.utcnow)
    total: float
    status: str = Field(default="pendiente") # pendiente, pagado, enviado

    # Relación para acceder fácilmente a los items
    items: List["OrdenItem"] = Relationship()