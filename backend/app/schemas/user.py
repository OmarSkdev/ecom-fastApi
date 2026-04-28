from pydantic import BaseModel, EmailStr, Field
from typing import Optional
from app.models.user import Region

# Lo que pedimos en el formulario de registro
class CrearUsuario(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    full_name: str
    rut: Optional[str] = None # Opcional al inicio, o puedes validarlo

# Lo que mostramos públicamente
class UserOut(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    fono: Optional[str] = None
    region: Optional[Region] = None
    comuna: Optional[str] = None
    direccion: Optional[str] = None    
    is_admin: bool

    class Config:
        from_attributes = True

# --- ESQUEMAS PARA RECUPERACIÓN ---
class SolicitudRecuperacion(BaseModel):
    email: EmailStr

class ResetPassword(BaseModel):
    token: str
    new_password: str = Field(..., min_length=8)

class ActualizarUsuario(BaseModel):
    full_name: Optional[str] = None
    fono: Optional[str] = None
    region: Optional[Region] = None
    comuna: Optional[str] = None
    direccion: Optional[str] = None
    # Podríamos permitir cambiar la contraseña aquí también
    password: Optional[str] = None