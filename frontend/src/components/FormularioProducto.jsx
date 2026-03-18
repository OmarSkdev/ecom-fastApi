import { useState } from "react"
import api from "../api/axios";

// Funciones de ayuda (puedes moverlas a un archivo 'utils.js' si prefieres)
const formatearMiles = (valor) => {
  if (!valor) return "";
  const num = valor.toString().replace(/\D/g, "");
  return num.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
};

const desformatearMiles = (valor) => {
  return valor.toString().replace(/\./g, "");
};

const FormularioProducto = ({ onProductoCreado }) => {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: ''
    });

    const manejoChangePrecio = (e) => {
        // Formateamos mientras el usuario escribe
        const valorFormateado = formatearMiles(e.target.value);
        setFormData({...formData, price: valorFormateado});
    }

    const manejoSubmit = async (e) => {
        e.preventDefault();
        try {
            // Limpiamos los datos antes de enviar al Backend
            const datosParaEnviar = {
                ...formData,
                price: parseFloat(desformatearMiles(formData.price)),
                stock: parseInt(formData.stock)
            }
            // Enviamos los datos al endpoint POST "/" de productos
            await api.post('/productos/', datosParaEnviar);
            alert("Producto creado exitosamente 🚀");

            // Limpiar formulario
            setFormData({ name: '', description: '', price: '', stock: '', category: '' });

            // Avisar al componente padre para recargar la lista
            if (onProductoCreado)
                onProductoCreado();

        } catch (error) {
            console.error("Error al crear producto:", error.response?.data?.detail || error.message);
            alert("Error: " + (error.response?.data?.detail || "No tienes permisos"));
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-md mb-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Nuevo Producto</h2>
            <form onSubmit={manejoSubmit} className="space-y-4">
                <input
                    type="text"
                    placeholder="Nombre del producto"
                    className="w-full p-2 border rounded"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                />
                <textarea
                    placeholder="Descripción"
                    className="w-full p-2 border rounded"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
                <div className="flex gap-4">
                <input
                    type="text"
                    placeholder="Precio"
                    className="w-1/2 p-2 border rounded"
                    value={formData.price}
                    onChange={manejoChangePrecio}
                    required
                />
                <input
                    type="number"
                    placeholder="Stock"
                    className="w-1/2 p-2 border rounded"
                    value={formData.stock}
                    onChange={(e) => setFormData({...formData, stock: e.target.value})}
                    required
                />
                <input
                    type="text"
                    placeholder="categoría"
                    className="w-1/2 p-2 border rounded"
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    required
                />
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-bold hover:bg-blue-700">
                    Guardar en Base de Datos
                </button>
            </form>
        </div>
    );
};

export default FormularioProducto;