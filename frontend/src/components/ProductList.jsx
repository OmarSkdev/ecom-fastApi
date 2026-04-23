import { useEffect, useState } from "react";
import api from '../api/axios';
import { usoCarro } from "../context/CartContext";
import { Search } from "lucide-react";

const ProductList = () => {
    const [productos, setProductos] = useState([]);
    const { agregarCarro } = usoCarro();
    const [busqueda, setBusqueda] = useState("");

    // Filtra la lista de productos según la búsqueda
    const productosFiltrados = productos.filter(producto =>
        producto.name.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.category.toLowerCase().includes(busqueda.toLowerCase())
    );    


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
        <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="mb-6 text-center md:text-left">
                <h2 className="text-3xl font-black text-slate-800 mb-2">Catálogo de Productos</h2>
                <p className="text-slate-500">Explora nuestra selección de productos</p>
           </div>

           <div className="relative mb-6 max-w-2xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 size-5" />
                <input
                    type="text"
                    placeholder="Buscar por nombre o categoría..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
           </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {productosFiltrados.map(producto => (
                    <div key={producto.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                        <img 
                            src={"/img/nike_air.jpg"}
                            alt={producto.name} 
                            className="w-full h-48 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-500"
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
            
            {productosFiltrados.length === 0 && (
                <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                    <p className="text-slate-400 font-medium">No se encontraron productos.</p>
                </div>
            )}  
        </div>
    );
};

export default ProductList;