import { useState } from "react"
import api from "../api/axios";
import { toast } from "sonner";
import { Input } from "./ui/input";
import { Textarea } from '@/components/ui/textarea';
import { DollarSign, Hash, Layers, PackagePlus } from "lucide-react";
import { Button } from "./ui/button";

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

    const [ loading, setLoading ] = useState(false);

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
            // alert("Producto creado exitosamente 🚀");
            toast.success("¡Producto creado!", { 
                description: "El nuevo artículo ya está disponible en la base de datos. 🚀"}
            );

            // Limpiar formulario
            setFormData({ name: '', description: '', price: '', stock: '', category: '' });

            // Avisar al componente padre para recargar la lista
            if (onProductoCreado)
                onProductoCreado();

        } catch (error) {
            console.error("Error al crear producto:", error.response?.data?.detail || error.message);
            // alert("Error: " + (error.response?.data?.detail || "No tienes permisos"));
            toast.error("Error al crear", { description: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg border border-slate-100">
            <div className="flex items-center gap-3 mb-8">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                    <PackagePlus className="size-6" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Gestionar Nuevo Producto</h2>
            </div>

            <form onSubmit={manejoSubmit} className="space-y-6">
                {/* Nombre del Producto */}
                <div>
                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Nombre del Producto</label>
                    <Input
                        type="text"
                        placeholder="Ej: Zapatillas Urbanas Pro"
                        className="py-6 text-lg"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                    />
                </div>

                {/* Descripción */}
                <div>
                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Descripción Detallada</label>
                    <Textarea
                        placeholder="Escribe las características principales..."
                        className="min-h-25 text-base"
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Precio */}
                    <div className="relative">
                        <label className="text-sm font-semibold text-gray-600 mb-2 block">Precio (CLP)</label>
                        <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                            <Input
                                type="text"
                                className="py-6 pl-10 text-lg"
                                placeholder="0"
                                value={formData.price}
                                onChange={manejoChangePrecio}
                                required
                            />
                        </div>
                    </div>

                    {/* Stock */}
                    <div>
                        <label className="text-sm font-semibold text-gray-600 mb-2 block">Stock Inicial</label>
                        <div className="relative">
                            <Hash className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                            <Input
                                type="number"
                                className="py-6 pl-10 text-lg"
                                placeholder="10"
                                value={formData.stock}
                                onChange={(e) => setFormData({...formData, stock: e.target.value})}
                                required
                            />
                        </div>
                    </div>

                    {/* Categoría */}
                    <div>
                        <label className="text-sm font-semibold text-gray-600 mb-2 block">Categoría</label>
                        <div className="relative">
                            <Layers className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                            <Input
                                type="text"
                                className="py-6 pl-10 text-lg uppercase"
                                placeholder="Calzado"
                                value={formData.category}
                                onChange={(e) => setFormData({...formData, category: e.target.value})}
                                required
                            />
                        </div>
                    </div>
                </div>

                <Button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-7 text-lg font-bold shadow-md transition-all active:scale-[0.98]"
                >
                    {loading ? "Guardando..." : "Registrar Producto en Catálogo"}
                </Button>
            </form>
        </div>
    );
};

export default FormularioProducto;