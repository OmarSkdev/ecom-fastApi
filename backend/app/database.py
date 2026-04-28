from sqlmodel import create_engine, Session, SQLModel
from app.core.config import settings

# MODELOS
from app.models.product import Product
from app.models.user import User

from app.models.location import Comuna, Region
from app.models.orden import Orden, OrdenItem

# 1. Creamos el "engine" (el motor) que se comunica con Postgres 
# usando la URL que configuramos en el archivo .env
engine = create_engine(settings.DATABASE_URL, echo=True)

# 2. Esta es la función 'init_db' que llamas en main.py
def init_db():   

    SQLModel.metadata.create_all(engine)

# ESTA ES LA FUNCIÓN DE SESIÓN
def get_session():
    """
    Crea una nueva sesión para cada petición y la cierra al terminar.
    """
    with Session(engine) as session:
        yield session  # Aquí 'entrega' la sesión al endpoint