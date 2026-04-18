import { useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff } from "lucide-react"

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [cargando, setCargando] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null); // <--- Estado para el error
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);

        try {
            await login(email, password);

            toast.success("¡Bienvenido de vuelta!", { description: "Sesión iniciada correctamente. 🚀"});
        } catch (error) {
            let mensajeFinal = "Hubo un error inesperado po wn."

            if (error.response?.status === 422) {
                // El 422 de FastAPI es un objeto complejo. Extraemos solo el mensaje legible.
                mensajeFinal = "Datos inválidos: Revisa tu correo y contraseña.";
                console.log("Detalle técnico del 422:", error.response.data.detail);
            } else {
                // Para otros errores (401, 400, 500), buscamos el .detail
                mensajeFinal = error.response?.data?.detail || mensajeFinal;
            }

            // 1. Esto actualiza tu cajita roja sin crashear React
            setErrorMsg(mensajeFinal); 

            // 2. Esto dispara el Toast elegante que pusimos antes
            toast.error("No pudiste entrar", {
             description: mensajeFinal
            });
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className='flex items-center justify-center min-h-[80vh] bg-slate-50'>
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border border-slate-100">
                {/* Agregamos space-y-6 para espaciar los elementos automáticamente */}
                <form onSubmit={handleSubmit} className='space-y-6'>
                <h2 className='text-3xl font-bold mb-8 text-center text-gray-800'>
                    Mi Tienda
                </h2>
                <Input
                    type='email' placeholder='Email'
                    className='w-full p-2 mb-4 border rounded py-6 text-lg'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <div className="relative w-full mb-6">
                <Input
                    // Alternamos el tipo de input
                    type={mostrarPassword ? "text" : "password"} 
                    placeholder="Contraseña" 
                    className="py-6 text-lg pr-12 w-full"
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* 3. Botón con el Icono (Posición Absoluta) */}
                {/* --- CORRECCIÓN AQUÍ: Agregamos el div relative y mb-6 para separar --- */}
                
                    <Button
                        type="button" // IMPORTANTE: type="button" para que no envíe el formulario
                        variant="ghost"
                        size="sm"
                        // Aumentamos h-full para que cubra la nueva altura del input
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-gray-500 hover:text-gray-800 transition-colors"
                        onClick={() => setMostrarPassword(!mostrarPassword)}
                    >
                    {mostrarPassword ? (
                        // Icono de Ojo Abierto (Ver)
                        <EyeOff className="h-6 w-6" />
                    ):(
                        // Icono de Ojo Cerrado (Ocultar)
                        <Eye className="h-6 w-6" />
                    )}
                    </Button>  
                </div>                       

                <Button 
                    type="submit"
                    disabled={cargando}
                    className='w-full bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-slate-400 py-6 text-lg'
                 >
                        {cargando ? 'Entrando...' : 'Entrar'}
                </Button>           
                
                <p className="mt-6 text-center text-gray-600 italic text-sm">
                    ¿NO tienes cuenta? <Link title="ir a Registro" to="/register" className="text-blue-600 font-bold hover:underline">Registrate Aquí</Link>
                </p>
                <Link title="ir a Olvidar Contraseña" to="/olvidar-password" className="text-xs text-blue-600 hover:underline block text-center">
                        ¿Olvidaste tu contraseña?
                </Link>
            </form>
            </div>            
        </div>
    );
};

export default Login;