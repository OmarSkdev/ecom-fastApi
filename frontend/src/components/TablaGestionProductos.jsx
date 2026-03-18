import api from "../api/axios";
import { useState, useEffect } from "react";
import ModalEditar from "./ModalEditar";

const TablaGestionProductos = () => {

    const [ productos, setProductos ] = useState([]);
    const [ productoAEditar, setProductoAEditar ] = useState(null);

    // 1. Función para ir a buscar los productos al backend
    const cargarProductos = async () => {
        try {
            const respuesta = await api.get('/productos/');
            setProductos(respuesta.data);
        } catch (error) {
            console.error("Error al cargar el inventario:", error);
        }
    };

    // 2. useEffect hace que cargarProductos se ejecute automáticamente al abrir la tabla
    useEffect(() => {
        cargarProductos();
    }, []);

    const eliminar = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este producto?")) {
            try {
                // Llama al endpoint DELETE /{id} protegido por verificar_admin
                await api.delete(`/productos/${id}`);
                cargarProductos(); // Recarga la lista                
            } catch (error) {
                alert("No se pudo eliminar: " + (error.response?.data?.detail || "Error desconocido"));
            }
        };

        
    };

    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow mt-8">
            <table className="min-w-full table-auto">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Producto</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Categoría</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Stock</th>
                        <th className="px-6 py-3 text-left text-xs font-bold text-gray-600 uppercase">Precio</th>
                        <th className="px-6 py-3 text-center text-xs font-bold text-gray-600 uppercase">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {productos.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium">{p.name}</td>
                            <td className="px-6 py-4 text-sm text-gray-500">{p.category || 'N/A'}</td>
                            <td className="px-6 py-4 text-sm">{p.stock}</td>
                            <td className="px-6 py-4 text-sm">${p.price.toLocaleString('es-CL')}</td>
                            <td className="px-6 py-4 text-center space-x-4">
                                <button
                                    onClick={() => setProductoAEditar(p)}
                                    className="text-blue-600 hover:text-blue-900 font-bold"
                                >
                                    Editar
                                </button>
                                <button 
                                    onClick={() => eliminar(p.id)}
                                    className="text-red-600 hover:text-red-900 font-bold"
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>
            {/* 4. Renderizamos el modal SÓLO si hay un producto seleccionado */}
            {productoAEditar && (
                <ModalEditar 
                    producto={productoAEditar}
                    onClose={() => setProductoAEditar(null)}
                    onActualizar={cargarProductos} // Recarga la tabla al guardar
                />
            )
            }
        </div>
    );
};

export default TablaGestionProductos;