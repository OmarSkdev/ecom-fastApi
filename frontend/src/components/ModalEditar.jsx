import { useState } from "react";
import api from "../api/axios";

// Convierte 15000 -> "15.000"
const formatearMiles = (valor) => {
    if (!valor) return "";
    // Quita todo lo que no sea número y formatea
    const num = valor.toString().replace(/\D/g, "");
    return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

// Convierte "15.000" -> 15000 (para enviar al backend)
const desformatearMiles = (valor) => {
    return valor.toString().replace(/\./g, "");
};

const ModalEditar = ({ producto, onClose, onActualizar}) => {
    // Inicializamos el estado. El precio entra como número, lo pasamos a string formateado
    const [formData, setFormData] = useState({
        ...producto,
        price: formatearMiles(producto.price)
    });

    const manejoCambioPrecio = (e) => {
        const valorFormateado = formatearMiles(e.target.value);
        setFormData({ ...formData, price: valorFormateado });
    }

    const manejoEnvio = async (e) => {
        e.preventDefault();
        try {
            // Preparamos los datos convirtiendo números para evitar el error de Pydantic
            const cargaUtil = {
                ...formData,
                price: parseFloat(desformatearMiles(formData.price)),
                stock: parseInt(formData.stock)
            };

            // Hacemos la petición PATCH a nuestro nuevo endpoint protegido
            await api.patch(`/productos/${producto.id}`, cargaUtil);
            alert("¡Producto actualizado exitosamente! ✏️");
            onActualizar(); // Recarga la tabla de productos
            onClose();      // Cierra el modal

        } catch (error) {
                console.error("Error al actualizar:", error.response?.data || error.message);
                alert("Error al actualizar: " + (error.response?.data?.detail || "Revisa la consola"));
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-100">
            <div className="bg-white p-8 rounded-lg w-full max-w-md shadow-2xl relative">
                {/* Botón de cerrar (X) */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-red-500 font-bold text-xl"
                >
                    &times;
                </button>

                <h2 className="text-2xl font-bold mb-6 text-gray-800">Editar Producto</h2>

                <form onSubmit={manejoEnvio} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nombre</label>
                        <input 
                            type="text" 
                            className="w-full p-2 border rounded focus:ring-purple-500 focus:border-purple-500"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Categoría</label>
                        <input
                            type="text"
                            className="w-full p-2 border rounded focus:ring-purple-500 focus:border-purple-500"
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Descripción</label>
                        <textarea
                            className="w-full p-2 border rounded focus:ring-purple-500 focus:border-purple-500"
                            value={formData.description}
                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                            />
                    </div>
                    <div className="flex gap-4">
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700">Precio</label>
                            <input
                                type="text" // Texto para permitir los puntos
                                className="w-full p-2 border rounded focus:ring-purple-500 focus:border-purple-500"
                                value={formData.price}
                                onChange={manejoCambioPrecio}
                                required
                            />
                        </div>
                        <div className="w-1/2">
                            <label className="block text-sm font-medium text-gray-700">Stock</label>
                            <input
                                type="number"
                                className="w-full p-2 border rounded focus:ring-purple-500 focus:border-purple-500"
                                value={formData.stock}
                                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                    <div className="flex gap-3 pt-4">
                        <button 
                            type="submit" 
                            className="w-1/2 bg-purple-600 text-white py-2 rounded font-bold hover:bg-purple-700 transition-colors"
                        >
                            Guardar Cambios
                        </button>
                        <button 
                            type="button" 
                            onClick={onClose} 
                            className="w-1/2 bg-gray-200 text-gray-800 py-2 rounded font-bold hover:bg-gray-300 transition-colors"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );    
};

export default ModalEditar;