from fastapi import APIRouter, Depends
from passlib.context import CryptContext
from app.schemas.users import UserOut, CrearUsuario
from sqlalchemy.orm import Session
from app.db import get_session

router = APIRouter()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# REGISTRO DE USUARIOS
@router.post("/register", response_model=UserOut)
def register_user(user_in: CrearUsuario, db: Session = Depends(get_session)):
    # Verificar si el email ya existe
    existe_usuario = db.query(User).filter(User.email == user_in.email).first()
    if existe_usuario:
        raise HTTPException(status_code=400, detail="Email ya registrado")

    # Hash de la contraseña
    hashed_password = pwd_context.hash(user_in.password)

    # Crear el nuevo usuario
    new_user = User(
        email=user_in.email,
        full_name=user_in.full_name,
        hashed_password=pwd_context.hash(user_in.password)        
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

# OBTENER MI PERFIL
@router.get("/me", response_model=UserOut)
def leer_mi_perfil(current_user: User = Depends(get_current_user)):
    return current_user

# ACTUALIZAR MI PERFIL
@router.put("/me", response_model=UserOut)
def actualizar_mi_perfil(
    user_in: ActualizarUsuario, 
    db: Session = Depends(get_session), 
    current_user: User = Depends(get_current_user)
):
   # convertir el esquema a un diccionario ignorando los campos que no se han enviado
    update_data = user_in.model_dump(exclude_unset=True)

    if "password" in update_data:
        update_data["hashed_password"] = pwd_context.hash(update_data.pop("password"))

        # Actualizamos los campos en la base de datos
    for key, value in update_data.items():
        setattr(current_user, key, value)
    db.commit()
    db.refresh(current_user)
    return current_user
