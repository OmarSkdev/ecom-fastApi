from fastapi import APIRouter, Depends, HTTPException
from typing import List
from sqlmodel import Session, select 
from app.database import get_session
from app.models.user import User
from app.models.orden import Orden, OrdenItem
from app.api.v1.endpoints.auth import leer_usuario_actual
from app.models.product import Product

router = APIRouter()

@router.post("/")
def finalizar_compra(
    items_carrito: List[dict], # Recibimos la lista de productos del frontend
    db: Session = Depends(get_session),
    usuario: User = Depends(leer_usuario_actual)
):
    # 1. Calcular el total en el servidor (por seguridad)
    total_calculado = sum(item['price'] * item['cantidad'] for item in items_carrito)

    # 2. Crear la Orden
    nueva_orden = Orden(usuario_id=usuario.id, total=total_calculado)
    db.add(nueva_orden)
    db.commit()
    db.refresh(nueva_orden)

    # 3. Guardar el detalle de cada producto
    for item in items_carrito:

        # Buscamos el producto en la DB por su ID
        producto = db.get(Product, item['id'])
        if not producto:
            raise HTTPException(status_code=404, detail=f"Producto {item['id']} no encontrado")

        # Verificamos si hay stock suficiente
        if producto.stock < item['cantidad']:
            raise HTTPException(status_code=400, detail=f"Stock insuficiente para {producto.name}")
        
        # ✅ LA CLAVE: Restamos solo la cantidad comprada
        producto.stock -= item['cantidad']
        db.add(producto) # Marcamos el producto para actualizar

        detalle = OrdenItem(
            orden_id=nueva_orden.id,
            producto_id=item['id'],
            cantidad=item['cantidad'],
            precio=item['price']
        )
        db.add(detalle)

    db.commit()
    return {"status": "success", "orden_id": nueva_orden.id}

@router.get("/mis-pedidos", response_model=List[Orden])
def obtener_mis_pedidos(
    db: Session = Depends(get_session),
    usuario: User = Depends(leer_usuario_actual) # Identificamos quién pide la lista
):
    # Buscamos todas las órdenes que pertenecen a este usuario
    statement = select(Orden).where(Orden.user_id == usuario.id)
    resultado = db.exec(statement).all()
    return resultado    
