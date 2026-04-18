from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from fastapi_mail import ConnectionConfig, FastMail, MessageSchema, MessageType
from sqlmodel import Session, select
from app.database import get_session
from app.models.user import User
from app.schemas.token import Token, TokenPayload
from app.schemas.user import UserOut, CrearUsuario, SolicitudRecuperacion, ResetPassword
from app.core import security
from app.core.config import settings
from app.core.security import get_password_hash, verificar_pass
from jose import jwt, JWTError
from pydantic import ValidationError, BaseModel, EmailStr

# Configuración de Mailtrap (Cámbialo por tus credenciales de Mailtrap)
conf = ConnectionConfig(
    MAIL_USERNAME = "9263bdb6b3852b", 
    MAIL_PASSWORD = "daf0dcfdce6494",
    MAIL_FROM = "omar@mitienda.cl",
    MAIL_PORT = 2525,
    MAIL_SERVER = "sandbox.smtp.mailtrap.io",
    MAIL_STARTTLS = True,
    MAIL_SSL_TLS = False,
    USE_CREDENTIALS = True,
    VALIDATE_CERTS = True
)


# Esto le indica a Swagger la URL exacta del login para pedir el token
reusable_oauth2 = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/auth/login"
)

router = APIRouter()

@router.post("/login", response_model=Token)
def login(db: Session = Depends(get_session),
          form_data: OAuth2PasswordRequestForm = Depends()):
    
    # 1. Buscar al usuario por email (form_data.username se usa para el email)
    user = db.exec(select(User).where(User.email == form_data.username)).first()

    # 2. Validar existencia y contraseña
    if not user or not security.verificar_pass(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email o contraseña incorrectos",
            headers={"WWW-Authenticate": "Bearer"},
        )

    # 3. Validar si la cuenta está activa
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Usuario inactivo")
    
    # Forzamos a que sea un string para evitar cualquier confusión de tipos
    usuario = user.id
    
    # 4. Generar y devolver el token
    return {
        "access_token": security.crear_acceso_token(subject=usuario),
        "token_type": "bearer",
    }

@router.get("/me", response_model=UserOut)
def leer_usuario_actual(
    db: Session = Depends(get_session),
    token: str = Depends(reusable_oauth2)
):
    try: # <--- Ahora está correctamente indentado dentro de la función
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        token_data = TokenPayload(**payload)
    except (jwt.JWTError, ValidationError):
        raise HTTPException(status_code=403, detail="Token inválido")
    
    current_user = db.get(User, int(token_data.sub))
    if not current_user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")
    return current_user

def verificar_admin(
        current_user: User = Depends(leer_usuario_actual)
):
    if not current_user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="No tienes permisos de administrador para realizar esta acción. ⛔"
        )
    return current_user


@router.post("/signup", response_model=UserOut, status_code=201)
def registro_usuario(user_in: CrearUsuario, db: Session = Depends(get_session)):
    # 1. Verificar si el email ya existe
    existe_usuario = db.exec(select(User).where(User.email == user_in.email)).first()
    if existe_usuario:
        raise HTTPException(
            status_code=400,
            detail="Este email ya está registrado en nuestra tienda."
        )
    
    # 2. Verificar RUT si se proporcionó
    if user_in.rut:
        existe_usuario = db.exec(select(User).where(User.rut == user_in.rut)).first()
        if existe_usuario:
            raise HTTPException(
                status_code=400,
                detail="Este RUT ya está asociado a una cuenta."
            )
    
    # 3. Crear el objeto de usuario y hashear la clave
    db_user = User(
        email=user_in.email,
        full_name=user_in.full_name,
        rut=user_in.rut,
        hashed_password=security.get_password_hash(user_in.password)
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/register")
def registrar_usuario(usuario_in: CrearUsuario, db: Session = Depends(get_session)):
    # 1. Verificar si el email ya existe
    db_user = db.exec(select(User).where(User.email == usuario_in.email)).first()
    if db_user:
        raise HTTPException(status_code=400, detail="El email ya está registrado")
    
    # 2. Crear el nuevo usuario (is_admin será False por defecto según el modelo)
    nuevo_usuario = User(
        email=usuario_in.email,
        full_name=usuario_in.full_name,
        hashed_password=security.get_password_hash(usuario_in.password),
        is_admin=False # <--- ¡SEGURIDAD! Forzamos que no sea admin
    )
    db.add(nuevo_usuario)
    db.commit()
    db.refresh(nuevo_usuario) # Para obtener el ID generado
    return {"mensaje": "Usuario creado"}

# ENDPOINT: SOLICITAR RECUPERACIÓN
@router.post("/forgot-password")
async def olvidar_password(request: SolicitudRecuperacion, db: Session = Depends(get_session)):
    # Buscar al usuario por email
    usuario = db.exec(select(User).where(User.email == request.email)).first()
    if not usuario:
        raise HTTPException(status_code=404, detail="Email no encontrado")
    
    # Generar Token temporal (15 minutos)
    token = security.crear_acceso_token(subject=usuario.email, expires_delta=timedelta(minutes=15))
    # Aquí enviarías el email con el token (usando Mailtrap o tu servicio de email)
    reset_link = f"http://localhost:5173/reset-password?token={token}" # Cambia esto por tu frontend real 

    html = f"""
    <div style="font-family: sans-serif; border: 1px solid #e2e8f0; padding: 20px; border-radius: 10px;">
        <h2 style="color: #2563eb;">Recuperar Contraseña - Mi Ecommerce 🇨🇱</h2>
        <p>Hola <strong>{usuario.full_name}</strong>,</p>
        <p>Has solicitado restablecer tu clave. Haz clic en el botón de abajo:</p>
        <a href="{reset_link}" style="background-color: #2563eb; color: white; padding: 12px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0;">
            Cambiar mi Contraseña
        </a>
        <p style="color: #64748b; font-size: 12px;">Este enlace expirará en 15 minutos.</p>
    </div>
    """

    mensaje = MessageSchema(
        subject="Recuperación de Contraseña - Mi Ecommerce",
        recipients=[usuario.email],
        body=html,
        subtype=MessageType.html
    )   

    fm = FastMail(conf)
    await fm.send_message(mensaje)
    return {"mensaje": "Email de recuperación enviado. Revisa tu bandeja de entrada."}

# 2. ENDPOINT: PROCESAR EL CAMBIO
@router.post("/reset-password")
async def reset_password(request: ResetPassword, db: Session = Depends(get_session)):
    try:
        payload = jwt.decode(request.token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        email = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=400, detail="Token inválido")
    except JWTError:
        raise HTTPException(status_code=400, detail="Token inválido o expirado")
    

    usuario = db.exec(select(User).where(User.email == email)).first()
    if not usuario:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    usuario.hashed_password = security.get_password_hash(request.new_password)
    db.add(usuario)
    db.commit()
    return {"mensaje": "Contraseña actualizada exitosamente"}



