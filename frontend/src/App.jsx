import ProductList from './components/ProductList';
import { useAuth } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import OlvidarPw from './pages/OlvidarPw';
import ResetPassword from './pages/ResetPassword';

import { usoCarro } from './context/CartContext';
import { useState } from 'react';

import CarroDrawer from './components/CarroDrawer';

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import MisPedidos from './components/MisPedidos';
import FormularioProducto from './components/FormularioProducto';
import TablaGestionProductos from './components/TablaGestionProductos';
import PerfilUsuario from './components/PerfilUsuario';

import { Toaster } from 'sonner';

function App() {
  const { usuario, loading, logout } = useAuth();
  const [productos, setProductos] = useState([]); // Estado para productos
  const { conteoCarro, totalCarro } = usoCarro();
  const [isCarroOpen, setIsCarroOpen ] = useState(false); // Estado para el panel

  // Supongamos que cargas los productos aquí para decidir si mostrar el menú
  const tieneProductos = productos.length > 0;

  // Mientras verificamos si hay un token guardado...
  if (loading) return <div className='flex h-screen items-center justify-center'>Cargando...</div>

  return (
    
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        {usuario ? (
          <>
            {/* EL NAVBAR ESTÁ FUERA DE ROUTES: APARECE SIEMPRE */}
            <Navbar 
              onOpenCart={() => setIsCarroOpen(true)}
              tieneProductos={tieneProductos}
            />
            
            <main className='p-6'>
              {/* Validación visual: solo el admin ve el formulario */}            
              <Routes>
                <Route path="/" element={<ProductList onProductsLoad={setProductos} />} />
                <Route path="/perfil" element={<PerfilUsuario />} />
                {/* 2. EN /admin/productos SE VE EL FORMULARIO */}
                {usuario?.is_admin && (
                  <Route 
                    path="/admin/productos" 
                    element={
                    <div className="space-y-8">
                      <FormularioProducto onProductoCreado={() => window.location.reload()} />
                      <h2 className="text-2xl font-bold text-gray-800">Inventario Actual</h2>
                      {/* Usamos el mismo estado de productos que ya tienes en App.jsx */}
                      <TablaGestionProductos 
                        productos={productos} 
                        onActualizar={() => window.location.reload()} 
                      />
                    </div>
                  }
                  />
                )}
                <Route 
                  path="/mis-pedidos" 
                  element={tieneProductos ? <MisPedidos /> : <Navigate to="/" />} 
                />

                {/* Si un logueado intenta ir a /login o /register, lo mandamos al home */}
                <Route path='/login' element={<Navigate to="/" />} />
                <Route path="/register" element={<Navigate to="/" />} />
              </Routes>
            </main>

            <CarroDrawer isOpen={isCarroOpen} onClose={() => setIsCarroOpen(false)} />
          </>
        ) : (
          // --- VISTA PARA USUARIOS NO LOGUEADOS ---
          // Aquí es donde habilitamos las rutas públicas
          <Routes>
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} />
            <Route path='/olvidar-password' element={<OlvidarPw />} />
            <Route path='/reset-password' element={<ResetPassword />} />

            
            {/* Si no está logueado y trata de entrar a cualquier otra cosa, al login po wn */}
            <Route path="*" element={<Navigate to="/login" />} />            
          </Routes>
        )}
      </div>
      <Toaster position='top-right' richColors closeButton />
    </BrowserRouter>  
  );  
}

export default App;
