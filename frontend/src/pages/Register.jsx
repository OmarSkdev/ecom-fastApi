import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from "lucide-react";

const Register = () => {
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [mostrarPassword, setMostrarPassword] = useState(false);

    const navegar = useNavigate();

    const manejoEnvio = async (e) => {
        e.preventDefault();

        // Validación básica
        if (!fullName || !email || !password) {
            return toast.warning("Campos incompletos", { 
                description: "Por favor, rellena todos los datos para crear tu cuenta." 
            });
        }

        setLoading(true);

        // Validación básica antes de mandar
        if (password.length < 8) {
            return toast.error("Contraseña muy corta", {
                description: "La contraseña debe tener al menos 8 caracteres. 🛡️"
            });
        }

        setLoading(true);

        try {
            // Llamamos al endpoint de registro que crearemos en el backend
            await api.post('/auth/register', { 
                email: email,
                password: password,
                full_name: fullName
            });
            
             // NOTIFICACIÓN PROFESIONAL DE ÉXITO
            toast.success('¡Cuenta creada con éxito!', { description: 'Ya puedes iniciar sesión con tus credenciales.'});
            navegar('/login');
            
        } catch (error) {
           let mensajeFinal = "Hubo un problema técnico, intenta más ratito po.";
           // Manejo de errores específico del backend
           if (error.response) {
                if (error.response.status === 400) {
                    mensajeFinal = error.response.data.detail || "Este correo ya está registrado.";
           } else if (error.response.status === 422) {
                mensajeFinal = "Datos inválidos. Revisa el formato de tu correo.";
           }                
        }
        toast.error("Error al registrarse", { description: mensajeFinal });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-green-500 mt-6">

                <form onSubmit={manejoEnvio} className="space-y-5">               
                    <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
                        Crear Cuenta 🇨🇱
                    </h2>
                
                    <label className="block text-sm font-medium text-gray-700 pt-6 mb-1">Nombre Completo</label>
                    <Input
                        type="text"
                        placeholder="Nombre Completo"
                        className="py-6 text-lg w-full"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    >
                    </Input>

                    <label className="block text-sm font-medium text-gray-700 mb-1">Correo</label>
                    <Input 
                        type="email" 
                        className='py-6 text-lg w-full'
                        placeholder="ejemplo@correo.cl"
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}                                                
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Contraseña</label>

                        <div className="relative w-full">                            
                            <Input 
                                type={mostrarPassword ? "text" : "password"}
                                className="py-6 text-lg pr-12 w-full"
                                placeholder="Mínimo 8 caracteres"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}                            
                            />
                    
                            <Button 
                                type="button" 
                                variant="ghost"
                                size="sm"
                                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-500 hover:text-gray-800 transition-colors"
                                onClick={() => setMostrarPassword(!mostrarPassword)}
                            >
                                {mostrarPassword ? (
                                    <EyeOff className="size-5" /> // Tamaño h-6/w-6
                                ) : (
                                    <Eye className="size-5" />
                                )}
                            </Button>
                        </div>
                    </div>
                    {/* ------------------------------------------- */}

                    {/* Botón de Registro con estilo Nova */}
                    <Button 
                        type="submit"
                        disabled={loading}
                        className='w-full bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-slate-400 py-6 text-lg'
                    >
                        {loading ? 'Registrando...' : 'Crear Cuenta'}
                    </Button>
                </form>

                <p className="mt-6 text-center text-gray-600 italic text-sm">
                    ¿Ya tienes cuenta? <Link title="ir a login" to="/login" className="text-green-600 font-bold hover:underline">Inicia sesión aquí</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

