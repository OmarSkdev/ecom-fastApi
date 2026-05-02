import { useState } from 'react'
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router';


const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            alert("Bienvenido!");
        } catch (error) {
            alert("Error al iniciar sesión: " + error.response?.data?.detail);
        }
    };

    return (
        <div className='flex items-center justify-center min-h-[80vh]'>
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-b-indigo-500">
                <form onSubmit={handleSubmit} className='bg-white p-8 rounded shadow-md w-96'>
                <h2 className='text-2xl font-bold mb-6 text-center'>
                    Mi Tienda
                </h2>
                <input 
                    type='email' placeholder='Email'
                    className='w-full p-2 mb-4 border rounded'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input 
                    type="password" placeholder="Contraseña" 
                    className="w-full p-2 mb-6 border rounded"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button className='w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700'>
                    Entrar
                </button>
                    <p className="mt-6 text-center text-gray-600 italic text-sm">
                    ¿NO tienes cuenta? <Link title="ir a Registro" to="/register" className="text-blue-600 font-bold hover:underline">Registrate Aquí</Link>
                </p>
            </form>
            </div>            
        </div>
    );
};

export default Login;