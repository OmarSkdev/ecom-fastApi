from fastapi import APIRouter
from app.api.v1.endpoints import locations, auth, productos, ordenes

api_router = APIRouter()

# 3. Rutas de Ubicación (Chile: Regiones y Comunas)
api_router.include_router(
    locations.router,
    prefix="/locations",
    tags=["Ubicación"]
)

# Rutas de Autenticación (Login/Registro)
api_router.include_router(
    auth.router,
    prefix="/auth",
    tags=["Autenticación"]
)

api_router.include_router(
    productos.router,
    prefix="/productos",
    tags=["Productos"]
)

api_router.include_router(
    ordenes.router,
    prefix="/ordenes",
    tags=["Órdenes"]
)