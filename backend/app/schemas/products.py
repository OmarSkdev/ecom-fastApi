from pydantic import BaseModel
from typing import Optional

class ProductoBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: int
    stock: int = 0
    category: str
    image_url: Optional[str] = None
    is_activo: bool = True

# Usado para crear un producto (exige lo mismo que la base)
class CrearProducto(ProductoBase):
    pass

# Usado para devolver un producto (incluye el ID que genera la base de datos)
class ProductoMostrar(ProductoBase):
    id: int

    class Config:
        from_attributes = True
