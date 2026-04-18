import api from "@/api/axios";
import { useState } from "react";
import { Mail } from "lucide-react";
import { toast } from "sonner";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

const OlvidarPw = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);

    const manejarSubmit = async (e) => {
        e.preventDefault();
        if (!email) return toast.warning('Por favor, ingresa tu correo electrónico');

        setLoading(true);
        // Aquí iría la lógica para enviar el correo de recuperación
        try {
            // Este es el endpoint de ejemplo, reemplázalo con tu API real
            await api.post('/auth/forgot-password', { email: email });
            toast.success('Correo enviado con éxito.', { description: 
                'Revisa tu bandeja de entrada para seguir las instrucciones.' });
        } catch (error) {
            toast.error("Error", { description: 'Error al enviar el correo de recuperación.' });
        } finally {
            setLoading(false);
        }
    };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-blue-500">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Recuperar Contraseña</h2>

            <form onSubmit={manejarSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 size-5 text-gray-400" />

                        <Input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="py-6 pl-10 text-lg w-full"
                            placeholder="Ingresa tu correo electrónico"
                        />  
                    </div>
                </div>
                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-6 text-lg" disabled={loading}>
                    {loading ? 'Enviando...' : 'Enviar enlace al correo'}
                </Button>
            </form>

            <Link to="/login" className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors">
                <ArrowLeft className="size-4" />
                    Volver al inicio de sesión
            </Link>

        </div>
    </div>
  )
}

export default OlvidarPw;