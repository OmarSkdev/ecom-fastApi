from pydantic import BaseModel, EmailStr, Field
from typing import Optional

# Lo que pedimos en el formulario de registro
class CrearUsuario(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: str
    rut: Optional[str] = None # Opcional al inicio, o puedes validarlo

# Lo que mostramos públicamente
class UserOut(BaseModel):
    id: int
    email: EmailStr
    full_name: str
    rut: Optional[str]
    is_active: bool
    is_admin: bool

    class Config:
        from_attributes = True