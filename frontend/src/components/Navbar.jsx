import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usoCarro } from '../context/CartContext';
import { LogOut, Package, ShoppingCart, User } from 'lucide-react';

const Navbar = ({ onOpenCart }) => {
  const { usuario, logout } = useAuth();
  const { conteoCarro } = usoCarro();

  // Lógica interna: ¿Hay algo en el carro?
  const tieneProductos = conteoCarro > 0;

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm">
      {/* Contenedor principal en FLEX para que todo vaya en una fila */}
      <div className='max-w-7xl mx-auto flex justify-between items-center'>      
      {/* Logo: Siempre visible para todos */}
      <Link to="/" className="text-xl font-bold text-blue-600 items-center gap-2">
        <span className="bg-blue-600 text-white p-1 rounded">MT</span>
        <span className='hidden md:block'>Mi Ecommerce 🇨🇱</span>
      </Link>

      <div className='flex items-center gap-6'>
        {/* ENLACE DE ADMINISTRADOR: Solo visible para admins */}
        {usuario?.is_admin && (
          <Link 
            to="/admin/productos" 
            className="text-purple-600 hover:text-purple-800 font-bold bg-purple-50 px-3 py-1 rounded-full text-sm transition-colors flex items-center gap-1"
          >
            <Package className='size-4' />
            <span>Panel Admin</span>
          </Link>
        )}

        {/* Enlace a Mis Pedidos: Visible si hay productos */}
        { tieneProductos && (
          <Link to="/mis-pedidos" className="text-gray-600 hover:text-blue-600 font-medium">
            Mis Compras
          </Link>
        )}

        {/* Carrito: Visible para todos, con contador dinámico */}        
        <div className="relative cursor-pointer hover:scale-105 transition-transform p-2" onClick={onOpenCart}>
          <ShoppingCart className="size-6 text-slate-700" />
          {tieneProductos && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white animate-bounce-short">
              {conteoCarro}
            </span>
          )}
        </div>

          {/* Enlace a Perfil: Nombre y Avatar */}
        <div className="flex items-center gap-4 border-l pl-4">
          <Link to="/perfil" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="hidden md:flex flex-col items-end">
                  <span className={`text-[10px] uppercase font-bold ${usuario?.is_admin ? 'text-purple-600' : 'text-gray-400'}`}>
                      {usuario?.is_admin ? 'Administrador' : 'Cliente'}
                  </span>
                  <span className="text-gray-800 text-sm font-semibold leading-none">
                      {usuario?.full_name}
                  </span>
              </div>
              <div className="size-9 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                <User className="size-5" />
              </div>
            </Link>
            
            <button onClick={logout} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
              <LogOut className="size-5" />
            </button>
        </div>
       </div>  
    
      </div>
    </nav>
  );
};

export default Navbar;