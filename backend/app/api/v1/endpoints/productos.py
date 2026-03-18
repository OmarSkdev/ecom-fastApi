from fastapi import APIRouter, Depends, HTTPException
from typing import List
from app.schemas.products import CrearProducto, ProductoMostrar
from sqlmodel import Session, select
from app.database import get_session
from app.models.user import User
from app.models.product import Product
from app.api.v1.endpoints.auth import leer_usuario_actual, verificar_admin  #Importamos en la Seguridad

router = APIRouter()

@router.post("/", response_model=ProductoMostrar, status_code=201)
def crear_producto(
    producto_en: CrearProducto,
    db: Session = Depends(get_session),
    admin: User = Depends(verificar_admin)
):
    """
    Crea un nuevo producto en la tienda. 
    (Solo usuarios logueados pueden hacerlo).
    """

    db_producto = Product(**producto_en.model_dump())
    db.add(db_producto)
    db.commit()
    db.refresh(db_producto)
    return(db_producto)

@router.get("/", response_model=List[ProductoMostrar])
def listarProductos(db: Session = Depends(get_session)):
    """
    Lista todos los productos de la tienda. 
    (Ruta pública, cualquiera puede verlos).
    """
    productos = db.exec(select(Product)).all()
    return productos

@router.get("/{producto_id}", response_model=ProductoMostrar)
def obtener_proucto(producto_id: int, db: Session = Depends(get_session)):
    """
    Obtiene los detalles de un producto específico por su ID.
    """
    producto = db.get(Product, producto_id)
    if not producto:
        raise HTTPException(status_code=404, detail="Producto No Encontrado")
    return producto

@router.delete("/{producto_id}", status_code=204)
def eliminar_producto(
    producto_id: int,
    db: Session = Depends(get_session),
    usuario_actual: User = Depends(leer_usuario_actual)
):
    """
    Elimina un producto de la base de datos. 
    Requiere estar logueado.
    """
    producto = db.get(Product, producto_id)
    if not producto:
        raise HTTPException(status_code=404, detail="Producto No Encontrado")
    db.delete(producto)
    db.commit()
    return None

@router.patch("/{producto_id}", response_model=ProductoMostrar)
def actualizar_producto(
    producto_id: int,
    producto_in: CrearProducto,
    db: Session = Depends(get_session),
    admin: User = Depends(verificar_admin) # <--- Súper importante: solo tú (admin) puedes editar
):

# 1. Buscar el producto en la base de datos
    db_producto = db.get(Product, producto_id)
    if not db_producto:
        raise HTTPException(status_code=404, detail="pRODUCTO NO ENCONTRADO")
    # 2. Extraer los datos que llegaron desde el frontend (React)
    # exclude_unset=True asegura que solo actualicemos lo que realm
    datos_actualizar = producto_in.model_dump(exclude_unset=True)

    # 3. Reemplazar los valores antiguos por los nuevos
    for llave, valor in datos_actualizar.items():
        setattr(db_producto, llave, valor)

    # 4. Guardar los cambios
    db.add(db_producto)
    db.commit()
    db.refresh(db_producto)
    
    return db_producto