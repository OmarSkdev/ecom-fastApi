import api from "@/api/axios";
import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router"; // Para capturar el ?token=
import { Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

const ResetPassword = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token"); // Extrae el token de la URL
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [ showConfirmPassword, setShowConfirmPassword ] = useState(false);    
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const manejarReset = async (e) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            return toast.error("Las contraseñas no coinciden");
        }

        if (password.length < 8) {
            return toast.warning("La clave debe tener al menos 8 caracteres");
        }

        setLoading(true);
        try {
            // Enviamos 'token' y 'new_password' para que calce con el esquema ResetPassword
            await api.post("/auth/reset-password", {
                token: token,
                new_password: password
            });

            toast.success("¡Contraseña actualizada!", {
                description: "Ahora puedes iniciar sesión con tu nueva clave."
            });
            
            setTimeout(() => navigate("/login"), 2000);
        } catch (error) {
            toast.error("Error", { 
                description: error.response?.data?.detail || "El enlace ha expirado o es inválido." 
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[80vh]">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-green-500">
                <h2 className="text-2xl font-bold mb-2 text-gray-800">Nueva Contraseña</h2>
                <p className="text-sm text-gray-500 mb-6">Ingresa tu nueva clave de acceso.</p>

                <form onSubmit={manejarReset} className="space-y-4">
                    <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-gray-400" />
                        <Input
                            type={showPassword ? "text" : "password"}
                            placeholder="Nueva contraseña"
                            className="pl-10 py-6"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button 
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                    </div>

                    <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirmar contraseña"
                        className="py-6 pl-10"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />

                    <button 
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>

                    <Button type="submit" className="w-full bg-blue-600 py-6 text-lg" disabled={loading}>
                        {loading ? "Actualizando..." : "Guardar Cambraseña"}
                    </Button>
                </form>
            </div>
        </div>
    );
};

export default ResetPassword;