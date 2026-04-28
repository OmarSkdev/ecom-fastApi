import { useEffect, useState } from "react";
import api from '../api/axios';
import { usoCarro } from "../context/CartContext";
import { Search, ShoppingCart } from "lucide-react";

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
                <h2 className="text-2xl font-black text-slate-900 mb-2">Catálogo de Productos</h2>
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
                {productosFiltrados.map(producto => {
                    // 1. Calculamos si el producto tiene descuento
                    const tieneDescuento = producto.original_price && producto.original_price > producto.price;
                    const porcentajeDescuento = tieneDescuento 
                            ? Math.round(((producto.original_price - producto.price) / producto.original_price) * 100) : 0;

                    return (
                            <div key={producto.id} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                                {/* BADGE DE OFERTA: Solo se muestra si hay descuento */}
                                {tieneDescuento && (
                                    <div className="absolute top-5 left-5 z-10 bg-red-600 text-white text-[10px] font-black px-3 py-1.5 rounded-full shadow-lg">
                                        -{porcentajeDescuento}% DSCTO
                                    </div>
                                )}

                                {/* Contenedor de la imagen con posición relativa para el badge */}
                                <div className="aspect-square overflow-hidden bg-slate-50 relative p-6">
                                    <img 
                                        src={producto.img_url || "/img/nike_air.jpg"}
                                        alt={producto.name} 
                                        className="w-full h-48 object-cover rounded-lg mb-4 group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <span className="absolute top-5 right-5 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-600 border border-slate-100">
                                        {producto.category}
                                    </span>
                                </div>

                                <div className="p-8 pt-2 flex flex-col flex-1">
                                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                                        {producto.name}
                                    </h3>
                                    <p className="text-slate-400 text-xs mb-6 uppercase font-semibold">
                                        Stock: {producto.stock}
                                    </p>
                                    <div className="mt-auto">
                                        {/* SECCIÓN DE PRECIOS CON FORMATO CHILENO */}
                                        <div className="flex flex-col mb-4">
                                            {tieneDescuento && (
                                                <span className="text-sm text-slate-400 line-through">
                                                    {producto.original_price.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}
                                                </span>
                                            )}
                                            <span className="text-3xl font-black text-slate-800 leading-none">
                                                {producto.price.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' })}
                                            </span>
                                        </div>

                                        <button
                                            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2
                                                 hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all active:scale-[0.97]"

                                            onClick={() => agregarCarro(producto)}
                                        >
                                            <ShoppingCart className="size-5" />
                                            Añadir al Carro
                                        </button>
                                    </div> 
                                </div>        
                                
                            </div>     
                    )                    
                })} 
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