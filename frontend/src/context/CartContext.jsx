import { createContext, useContext, useEffect, useState } from "react";

const ContextoCarro = createContext();

export const CarroProvider = ({ children }) => {
    // Inicializamos el carrito con lo que haya en LocalStorage (para no perderlo al recargar)
    const [ carro, setCarro ] = useState(() => {
        const carroGuardado = localStorage.getItem("carro");
        return carroGuardado ? JSON.parse(carroGuardado) : [];
    });

    // Guardar en localStorage cada vez que el carrito cambie
    useEffect(() => {
        localStorage.setItem("carro", JSON.stringify(carro));
    }, [carro]);

    // 1. FUNCIÓN PARA ACTUALIZAR CANTIDAD (La que consultaste)
    const actualizarCantidad = (productoId, accion) => {
        setCarro((prevItems) => 
            prevItems.map((item) => {
                if (item.id === productoId) {
                    const nuevaCantidad = accion === "aumentar" ? item.quantity + 1 : item.quantity - 1;
                    return { ...item, quantity: Math.max(nuevaCantidad, 1) }; // Evitar cantidad < 1
                }
                return item;
            })
        );
    };

    const agregarCarro = (producto) => {
        setCarro((prevCarro) => {
            const existeItem = prevCarro.find((item) => item.id === producto.id);
            if (existeItem) {
                // Si ya está, aumentamos la cantidad
                return prevCarro.map((item) => 
                    item.id === producto.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            // Si es nuevo, lo agregamos con cantidad 1
            return [...prevCarro, {...producto, quantity: 1 }];
        });
    };

    const eliminarCarro = (productoId) => {
        setCarro((prevCarro) => prevCarro.filter((item) => item.id !== productoId));
    };

    const limpiarCarro = () => setCarro([]);

    // Cálculo del total de items y precio total
    const conteoCarro = carro.reduce((total, item) => total + item.quantity, 0);
    const totalCarro = carro.reduce((total, item) => total + item.quantity * item.price, 0);

    return (
        <ContextoCarro.Provider value={{ 
            carro, 
            agregarCarro, 
            actualizarCantidad,
            eliminarCarro, 
            limpiarCarro, 
            conteoCarro, 
            totalCarro 
        }}>
            {children}
        </ContextoCarro.Provider>
    );
};

export const usoCarro = () => useContext(ContextoCarro);