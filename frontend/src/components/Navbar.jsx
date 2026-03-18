import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { usoCarro } from '../context/CartContext';

const Navbar = ({ onOpenCart, tieneProductos }) => {
  const { usuario, logout } = useAuth();
  const { conteoCarro } = usoCarro();

  return (
    <nav className="bg-white shadow-sm p-4 flex justify-between items-center sticky top-0 z-50">
      <Link to="/" className="text-xl font-bold text-blue-600">Mi Ecommerce 🇨🇱</Link>

      <div className='flex items-center gap-6'>
        {/* ENLACE DE ADMINISTRADOR: Solo visible para admins */}
        {usuario?.is_admin && (
          <Link 
            to="/admin/productos" 
            className="text-purple-600 hover:text-purple-800 font-bold bg-purple-50 px-3 py-1 rounded-full text-sm transition-colors"
          >
            📦 Panel Admin
          </Link>
        )}

        {/* Enlace a Mis Pedidos: Visible si hay productos */}
        { tieneProductos && (
          <Link to="/mis-pedidos" className="text-gray-600 hover:text-blue-600 font-medium">
            Mis Compras
          </Link>
        )}

        {/* Icono del Carrito */}
        <div className="relative cursor-pointer hover:scale-105 transition-transform" onClick={onOpenCart}>
          <span className="text-2xl">🛒</span>
          {conteoCarro > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {conteoCarro}
            </span>
          )}
        </div>
      </div>

      <div className='flex items-center gap-4 border-l pl-4'>
        <span className="text-gray-600 text-sm">
          Hola, <span className="font-semibold">{usuario?.full_name}</span>
        </span>
        <button 
          onClick={logout} 
          className="text-sm bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200 transition-colors"
        >
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;