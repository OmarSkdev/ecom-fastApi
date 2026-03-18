import { useEffect, useState } from "react";
import api from '../api/axios';

const MisPedidos = () => {
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const cargarPedidos = async () => {
            try {
                // Llamamos al endpoint que devuelve las órdenes del usuario logueado
                const res = await api.get('/ordenes/mis-pedidos');
                setPedidos(res.data);
            } catch (error) {
                console.error("Error cargando pedidos:", error);
            } finally {
                setCargando(false);
            }
        };
        cargarPedidos();
    }, []);

    if (cargando) return <div className="text-center p-10">Cargando tus compras...</div>;

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-extrabold mb-8 text-gray-800">Mis Compras 🇨🇱</h1>
            
            {pedidos.length === 0 ? (
                <div className="bg-blue-50 p-6 rounded-xl text-center">
                    <p className="text-blue-600">Aún no has realizado ninguna compra.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {pedidos.map((pedido) => (
                        <div key={pedido.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                            {/* Cabecera del Pedido */}
                            <div className="bg-gray-50 p-4 border-b flex justify-between items-center">
                                <div>
                                    <p className="text-sm text-gray-500 uppercase font-bold">Orden #{pedido.id}</p>
                                    <p className="text-xs text-gray-400">
                                        {new Date(pedido.fecha).toLocaleString('es-CL')}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className={`text-xs font-bold uppercase px-3 py-1 rounded-full ${
                                        pedido.status === 'pendiente' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                    }`}>
                                        {pedido.status}
                                    </span>
                                </div>
                            </div>

                            {/* Detalle de Productos (Items) */}
                            <div className="p-4">
                                <h3 className="text-sm font-semibold mb-3 text-gray-700">Productos:</h3>
                                <ul className="divide-y divide-gray-100">
                                    {pedido.items && pedido.items.map((item) => (
                                        <li key={item.id} className="py-2 flex justify-between text-sm text-gray-600">
                                            <span>
                                                <span className="font-bold text-gray-800">{item.cantidad}x</span> Producto ID: {item.producto_id}
                                            </span>
                                            <span className="font-medium">
                                                ${item.precio_unitario.toLocaleString('es-CL')} c/u
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Total del Pedido */}
                            <div className="bg-gray-50 p-4 flex justify-between items-center border-t">
                                <span className="font-bold text-gray-700">Total Pagado:</span>
                                <span className="text-xl font-black text-blue-600">
                                    ${pedido.total.toLocaleString('es-CL')}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MisPedidos;