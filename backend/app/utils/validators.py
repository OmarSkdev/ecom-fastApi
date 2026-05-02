import re
from itertools import cycle

def validate_rut(rut: str) -> bool:
    """
    Valida un RUT chileno siguiendo el algoritmo del Módulo 11.
    Acepta formatos: '12.345.678-9', '12345678-9', '123456789'
    """
    # 1. Limpieza total: quitar puntos, guiones y espacios
    rut = rut.replace(".", "").replace("-", "").replace(" ", "").upper()
    
    # 2. Validación básica de largo y formato
    if not re.match(r"^(\d{7,8}[0-9K])$", rut):
        return False

    # 3. Separar cuerpo y dígito verificador
    v_body = rut[:-1]
    v_dv = rut[-1]

    # 4. Algoritmo Módulo 11
    reverted_digits = map(int, reversed(v_body))
    factors = cycle(range(2, 8))
    
    s = sum(d * f for d, f in zip(reverted_digits, factors))
    res = 11 - (s % 11)
    
    if res == 11:
        expected_dv = "0"
    elif res == 10:
        expected_dv = "K"
    else:
        expected_dv = str(res)

    return v_dv == expected_dv

def format_clp(value: int) -> str:
    """Formatea un entero como moneda chilena: 19990 -> $19.990"""
    return f"${value:,.0f}".replace(",", ".")