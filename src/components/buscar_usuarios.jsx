import { useState, useEffect } from 'react';
function BuscadorUsuarios() {
    // ─── ESTADO ────────────────────────────────────────────────────
    const [textoBusqueda, setTextoBusqueda] = useState('');
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState(null);
    // ─── EFECTO: se ejecuta cada vez que textoBusqueda cambie ──────
    useEffect(() => {
        // Si el campo está vacío, limpiar resultados y no consultar
        if (textoBusqueda.trim() === '') {
            setUsuarios([]);
            return;
        }
        async function buscarUsuarios() {
            setCargando(true);
            setError(null);
            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/users'
                );
                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`);
                }
                const data = await response.json();
                // Filtrar en el cliente por nombre o email
                const filtrados = data.filter(u =>
                    u.name.toLowerCase().includes(textoBusqueda.toLowerCase()) ||
                    u.email.toLowerCase().includes(textoBusqueda.toLowerCase())
                );
                setUsuarios(filtrados);
            } catch (e) {
                setError(`No se pudo obtener usuarios: ${e.message}`);
                setUsuarios([]);
            } finally {
                setCargando(false);
            }
        }
        buscarUsuarios();
    }, [textoBusqueda]); // Dependencia: se re-ejecuta al cambiar el texto
    // ─── RENDER ────────────────────────────────────────────────────
    return (
        <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
            <h2>Buscador de Usuarios</h2>
            <input
                type="text"
                placeholder="Buscar por nombre o email..."
                value={textoBusqueda}
                onChange={e => setTextoBusqueda(e.target.value)}
                style={{ width: '100%', padding: 8, fontSize: 16 }}
            />
            {cargando && <p>⏳ Cargando datos...</p>}
            {error && <p style={{ color: 'red' }}>⚠ {error}</p>}
            {!cargando && !error && (
                <p>{usuarios.length} resultado(s) encontrado(s)</p>
            )}
            <ul>
                {usuarios.map(u => (
                    <li key={u.id} style={{ marginBottom: 10 }}>
                        <strong>{u.name}</strong><br />
                        <span>{u.email}</span> — <em>{u.company.name}</em>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default BuscadorUsuarios;