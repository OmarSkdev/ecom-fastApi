import { usoCarro } from "../context/CartContext";
import api from "../api/axios";

const CarroDrawer = ({ isOpen, onClose }) => {

    const { carro, eliminarCarro, totalCarro, limpiarCarro, actualizarCantidad } = usoCarro();

    if (!isOpen) return null;

    // Dentro de CarroDrawer.jsx
    const manejoCheckOut = async () => {
        try {
            // 'carro' es el arreglo de productos que tenemos en el context
            const res = await api.post('/ordenes/', carro);

            if (res.data.status === "success") {
                alert(`¡Compra realizada con éxito! Orden #${res.data.orden_id}`);
                limpiarCarro(); // Limpiamos el carrito tras la compra
                onClose();
            }
        } catch (error) {
            console.error("Error al procesar la compra", error);
            alert("No se pudo completar la compra. Inténtalo de nuevo.");
        }
    }



    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Fondo oscuro traslúcido */}
            <div className="absolute inset-0 bg-black/50" onClick={onClose} />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
                <div className="w-screen max-w-md bg-white shadow-xl flex flex-col">
                    {/* Cabecera */}
                    <div className="flex items-center justify-between p-4 border-b">
                        <h2 className="text-lg font-bold text-gray-900">Tu Carrito</h2>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">&times;</button>
                    </div>

                    {/* Lista de productos */}
                    <div className="flex-1 overflow-y-auto p-4">
                        { carro.length === 0 ? (
                            <p className="text-center text-gray-500 mt-10">El carrito está vacío ☹️</p>
                        ) : (
                            carro.map((item) => (
                                <div key={item.id} className="flex py-4 border-b border-gray-100">
                                    {/* IMAGEN: Agregué la URL base por si acaso y clases para que sea miniatura */}
                                    {/* IMAGEN: Ahora con respaldo local para evitar ERR_NAME_NOT_RESOLVED */}
                                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-md border border-gray-200 bg-slate-100 flex items-center justify-center">
                                        {item.image_url ? (
                                        <img 
                                            src={item.image_url.startsWith('http') ? item.image_url : `http://localhost:8000${item.image_url}`}
                                            alt={item.name} 
                                            className="h-16 w-16 object-cover rounded"
                                        />
                                        ) : null}
                                        {/* Este span se muestra si la imagen es null o si falla el GET del servidor */}
                                        <span className={`${item.image_url ? 'hidden' : 'block'} text-[10px] text-gray-400 font-bold text-center px-1`}>
                                            Sin Foto
                                        </span>
                                        </div>
                                        
                                    <div className="ml-4 flex-1">
                                        <h3 className="text-sm font-bold">{item.name}</h3>
                                        <p className="text-gray-500 text-xs">Cant: {item.quantity}</p>
                                        <p className="text-blue-600 font-bold">${(item.price * item.quantity).toLocaleString()}</p>
                                    </div>
                                    {/* Botón para restar el producto en 1️⃣ */}
                                    <button
                                        onClick={() => actualizarCantidad(item.id, "disminuir")}
                                        className="text-gray-500 text-sm hover:underline mr-2"
                                    >
                                        Restar
                                    </button>
                                        {/* Botón para sumar el producto en 1️⃣ */}
                                    <button
                                        onClick={() => actualizarCantidad(item.id, "aumentar")}
                                        className="text-green-500 text-sm hover:underline mr-2"
                                    >
                                        Sumar
                                    </button>

                                    {/* Botón para eliminar el producto completamente */}
                                    <button
                                        onClick={() => eliminarCarro(item.id)}
                                        className="text-red-500 text-sm hover:underline"
                                    >
                                        Quitar
                                    </button>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Resumen y Botón de Pago */}
                    {carro.length > 0 &&  (
                        <div className="p-4 border-t bg-gray-50">
                            <div className="flex justify-between text-base font-bold text-gray-900 mb-4">
                                <p>Total Estimado</p>
                                <p>${totalCarro.toLocaleString()}</p>
                            </div>
                            <button
                                onClick={manejoCheckOut}
                                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-colors"
                            >
                                Finalizar Compra
                            </button>
                            <button 
                                onClick={limpiarCarro}
                                disabled={carro.length === 0}
                                className="w-full mt-2 text-gray-500 text-xs py-2 hover:text-red-500"
                            >
                                Vaciar Carrito
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

};

export default CarroDrawer;