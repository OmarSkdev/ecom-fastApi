import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const [ email, setEmail ] = useState('');
    const [ password, setPassword ] = useState('');
    const [ fullName, setFullName] = useState('');
    const [loading, setLoading] = useState(false);
    const [errorMsg, setErrorMsg] = useState(null); // <--- Estado para el error
    const navegar = useNavigate();

    const manejoEnvio = async (e) => {
        e.preventDefault();
        setLoading(true);
        setErrorMsg(null); // Limpiamos errores previos al intentar de nuevo

        // Validación básica antes de mandar
        if (password.length < 8) {
            setErrorMsg(" La contraseña debe tener al menos 8 caracteres");
            return;
        }

        try {
            // Llamamos al endpoint de registro que crearemos en el backend
            await api.post('/auth/register', { 
                email: email,
                password: password,
                full_name: fullName
             });
            alert("¡Cuenta creada! Ya puedes entrar.");
            navegar('/login');
        } catch (error) {
            // AQUÍ ESTÁ LA MAGIA: Capturamos el 400 que manda el Backend
            if (error.response && error.response.status === 400) {
                setErrorMsg(error.response.data.detail); // "El correo ya está registrado..."
            } else {
                setErrorMsg("Hubo un problema técnico, intenta más ratito po.");
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-green-500">
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Crear Cuenta 🇨🇱</h2>

                <form onSubmit={manejoEnvio} className="space-y-5">
                {/* Alerta de Error */}
                {errorMsg && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 mb-4 text-sm animate-bounce">
                        ⚠️ {errorMsg}
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-gray-700">Nombre Completo</label>
                    <input
                        type="text"
                        placeholder="Nombre Completo"
                        className="w-full p-2 border rounded"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    >
                    </input>

                    <label className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
                    <input 
                        type="email" 
                        className={`w-full p-3 border rounded-lg outline-none focus:ring-2 ${errorMsg ? 'border-red-500 focus:ring-red-200' : 'focus:ring-green-500'}`}
                        placeholder="ejemplo@correo.cl"
                        value={email} 
                        onChange={(e) => {
                            setEmail(e.target.value);
                            if(errorMsg) setErrorMsg(null); // Limpia el error mientras escribe
                        }} 
                        required 
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                    <input 
                        type="password"
                        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                        placeholder="Mínimo 6 caracteres"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition-colors disabled:bg-gray-400"
                >
                        {loading ? 'Validando datos...' : 'Registrarse'}
                </button>
                
                </form>

                <p className="mt-6 text-center text-gray-600 italic text-sm">
                    ¿Ya tienes cuenta? <Link title="ir a login" to="/login" className="text-green-600 font-bold hover:underline">Inicia sesión aquí</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;

