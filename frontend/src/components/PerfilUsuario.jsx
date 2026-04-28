import React from 'react';
import { useAuth } from "../context/AuthContext";
import { MapPin, Phone, Mail, Package, LogOut } from "lucide-react";

const PerfilUsuario = () => {
    const { usuario, logout } = useAuth();

    return (
        <div className="max-w-5xl mx-auto py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Lateral: Info básica */}
                <div className="md:col-span-1 space-y-6">
                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm text-center">
                        <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-black">
                            {usuario?.full_name?.charAt(0)}
                        </div>
                        <h2 className="text-xl font-bold text-gray-800">{usuario?.full_name}</h2>
                        <p className="text-gray-400 text-sm mb-6">{usuario?.email}</p>
                        <button 
                            onClick={logout}
                            className="flex items-center justify-center gap-2 w-full py-3 text-red-500 bg-red-50 rounded-xl font-bold hover:bg-red-100 transition-colors"
                        >
                            <LogOut size={18} /> Cerrar Sesión
                        </button>
                    </div>
                </div>

                {/* Principal: Detalles de cuenta */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-bold flex items-center gap-2">
                                <MapPin className="text-blue-600" /> Datos de Despacho
                            </h3>
                            <button className="text-blue-600 font-bold text-sm">Editar</button>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Teléfono</p>
                                <p className="text-gray-700">{usuario?.phone || "No registrado"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Región</p>
                                <p className="text-gray-700">{usuario?.region || "No especificada"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Comuna</p>
                                <p className="text-gray-700">{usuario?.comuna || "No especificada"}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase font-bold">Dirección</p>
                                <p className="text-gray-700">{usuario?.address || "No especificada"}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                        <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <Package className="text-blue-600" /> Historial de Compras
                        </h3>
                        <div className="text-center py-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                            <p className="text-gray-400">Aún no tienes pedidos registrados.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PerfilUsuario;