from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.database import init_db
from app.api.v1.api import api_router

# 1. Definimos el Lifespan
@asynccontextmanager
async def lifespan(app: FastAPI):
    # --- Lo que ocurre al INICIAR ---
    print("Iniciando base de datos en Chile... 🇨🇱")
    init_db()
    print("Tablas sincronizadas con éxito.")

    yield # Aquí es donde la app "vive" y atiende peticiones
    print("Cerrando recursos de la API...")

def get_aplicacion() -> FastAPI:
    # 1. Creamos la instancia de FastAPI con la configuración del core
    _app = FastAPI(
        title=settings.PROJECT_NAME,
        lifespan=lifespan,
        openapi_url=f"{settings.API_V1_STR}/openapi.json",
        description="Backend Ecommerce Chile - FastAPI + SQLModel + PostgreSQL"
    )

    _app.add_middleware(
        CORSMiddleware,
        allow_origins=[
            "http://localhost:5173",    # URL por defecto de Vite
            "http://127.0.0.1:5173",
            "http://localhost:3000",    # Por si usas React tradicional
        ],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    
    _app.include_router(api_router, prefix=settings.API_V1_STR)
    
    return _app

app = get_aplicacion()
