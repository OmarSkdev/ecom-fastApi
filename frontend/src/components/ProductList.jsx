import { useEffect, useState } from "react";
import api from '../api/axios';
import { usoCarro } from "../context/CartContext";

const ProductList = () => {
    const [productos, setProductos] = useState([]);
    const { agregarCarro } = usoCarro();

    useEffect (() => {


        const fetchProductos = async () => {
            try {
                const res = await api.get('/productos');
                setProductos(res.data); // ¡ESTA LÍNEA ES VITAL PARA GUARDAR LOS DATOS!        
            } catch (error) {
                console.error("Error cargando productos", error);
            }
        };
        fetchProductos();
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">Catálogo de Productos</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {productos.map(producto => (
                    <div key={producto.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                        <img 
                            src={"/img/nike_air.jpg"}
                            alt={producto.name} 
                            className="w-full h-48 object-cover rounded-lg mb-4"
                         />
                        <h3>{producto.name}</h3>
                        <p className="text-gray-500 text-sm mb-2">{producto.category}</p>
                        <p className="text-blue-600 font-bold text-xl">${producto.price.toLocaleString('es-CL')}</p>
                        <button 
                            className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg 
                             hover:bg-blue-700 transition-colors"
                            onClick={() => agregarCarro(producto)}
                        >
                            Añadir al carrito
                        </button>
                    </div>     
                ))}
            </div>
        </div>
    );
};

export default ProductList;