import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const[usuario, setUsuario] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            // Si hay token, verificamos quién es el usuario
            api.get('/auth/me')
                .then(res => setUsuario(res.data))
                .catch(() => localStorage.removeItem('token'))
                .finally(() => setLoading(false));
        } else {
            setLoading(false)
        }
    }, []);

    const login = async(email, password) => {
        // 1. Creamos un objeto de tipo URLSearchParams (form-data)

        const formData = new URLSearchParams();
        formData.append('username', email);
        formData.append('password', password);

        const respuesta = await api.post('/auth/login', formData, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        });

        // 2. Guardar el token y actualizar estado del usuario
        const { access_token } = respuesta.data;
        localStorage.setItem('token', access_token);

        // Obtenemos los datos del usuario recién logueado
        const userRes = await api.get('/auth/me');
        setUsuario(userRes.data);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUsuario(null);
    };

    return (
        <AuthContext.Provider value={{ usuario, login, logout, loading }}>
            { children }
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);