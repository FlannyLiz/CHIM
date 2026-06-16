
import { useState } from "react";

// --- MODELOS ---
// Asegúrate de que las rutas a tu carpeta de modelos sean correctas
import Servicio from "./models/Servicio";
import Alineacion from "./models/Alineacion";
import cambioAceite from "./models/CambioAceite";
import ReparacionMotor from "./models/ReparacionMotor";

// --- IMAGEN DE PERFIL ---
import miFoto from "./assets/perfil.png"; 

// ==========================================
// COMPONENTES DE LA INTERFAZ (UI)
// ==========================================

// 0. Pantalla de Login
function Login({ onLogin }: { onLogin: (nombre: string) => void }) {
    const [nombre, setNombre] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (nombre.trim() !== "") {
            onLogin(nombre);
        }
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 relative overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            
            <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden z-10 animate-fade-in">
                <div className="p-10">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-blue-500 tracking-tight mb-2">
                            TallerPro
                        </h1>
                        <p className="text-gray-500 font-medium text-sm uppercase tracking-wider">
                            Acceso al Sistema
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Usuario</label>
                            <input 
                                type="text" 
                                value={nombre}
                                onChange={(e) => setNombre(e.target.value)}
                                placeholder="Ej. Fanny" 
                                required
                                className="w-full px-5 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm" 
                            />
                        </div>
                        
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Contraseña</label>
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••" 
                                required
                                className="w-full px-5 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all shadow-sm" 
                            />
                        </div>

                        <button 
                            type="submit" 
                            className="w-full flex justify-center py-3.5 px-4 mt-8 border border-transparent rounded-xl shadow-lg text-lg font-black text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-0.5"
                        >
                            Iniciar Sesión
                        </button>
                    </form>
                </div>
                <div className="bg-slate-50 px-10 py-4 border-t border-gray-100 text-center">
                    <p className="text-xs text-gray-400 font-medium">Sistema de Gestión Automotriz © 2026</p>
                </div>
            </div>
        </div>
    );
}

// 1. Menú Lateral (Sidebar)
function Sidebar({ cambiarVista, vistaActual }: { cambiarVista: (v: string) => void, vistaActual: string }) {
    const menuItems = [
        { id: "Inicio", label: "Inicio", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
        { id: "Registro Servicio", label: "Registrar Servicio", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /> },
        { id: "servicios", label: "Servicios Registrados", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /> },
        { id: "about", label: "Acerca de", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
    ];

    return (
        <aside className="w-64 lg:w-72 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800 shadow-2xl z-20 flex-shrink-0 transition-all">
            <div className="h-20 flex items-center px-8 border-b border-slate-800">
                <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400 tracking-tight">
                    TallerPro
                </h1>
            </div>
            <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => cambiarVista(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                            vistaActual === item.id ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/50" : "hover:bg-slate-800 hover:text-white"
                        }`}
                    >
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            {item.icon}
                        </svg>
                        <span className="font-semibold text-sm">{item.label}</span>
                    </button>
                ))}
            </nav>
        </aside>
    );
}

// 2. Barra Superior y Modal de Foto con Música (Header)
function Header({ usuario, onLogout }: { usuario: string, onLogout: () => void }) {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm h-20 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
                <div>
                    <h2 className="text-xl font-extrabold text-gray-800">Panel de Control</h2>
                    <p className="text-sm text-gray-500 font-medium">
                        Bienvenida, <span className="text-indigo-600 font-bold">{usuario}</span>
                    </p>
                </div>
                <div className="flex items-center gap-5">
                    <button 
                        onClick={onLogout}
                        className="flex bg-red-50 text-red-600 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors border border-red-100 hover:border-red-500"
                    >
                        Cerrar Sesión
                    </button>
                    
                    <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>
                    
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-xs font-bold text-emerald-700">Online</span>
                        </div>
                        <div 
                            onClick={() => setShowModal(true)}
                            className="h-11 w-11 rounded-full overflow-hidden border-2 border-indigo-200 shadow-sm transition-transform hover:scale-105 cursor-pointer ring-2 ring-transparent hover:ring-indigo-300"
                        >
                            <img src={miFoto} alt="Perfil" className="h-full w-full object-cover" />
                        </div>
                    </div>
                </div>
            </header>

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in" onClick={() => setShowModal(false)}>
                    
                    {/* --- REPRODUCTOR DE YOUTUBE OCULTO --- */}
                    {/* El parámetro autoplay=1 hace que suene al abrir el modal */}
                    <iframe 
                        src="https://www.youtube.com/embed/vX85L8TEJAA?autoplay=1" 
                        allow="autoplay" 
                        className="hidden"
                        title="Canción de fondo"
                    ></iframe>

                    <div className="relative max-w-4xl w-full flex justify-center">
                        <button className="absolute -top-12 right-0 md:-right-12 text-white/70 hover:text-white transition-colors" onClick={() => setShowModal(false)}>
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <img src={miFoto} alt="Perfil en Grande" className="max-h-[85vh] object-contain rounded-xl shadow-2xl border-2 border-white/20" onClick={(e) => e.stopPropagation()} />
                    </div>
                </div>
            )}
        </>
    );
}

// 3. Inicio (Home)
function Home({ totalServicios }: { totalServicios: number }) {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-64 h-64 rounded-full bg-white opacity-10 blur-3xl pointer-events-none"></div>
                <h2 className="text-3xl font-black mb-2 relative z-10">Resumen del Taller</h2>
                <p className="text-indigo-100 relative z-10">Revisa las métricas clave del sistema al día de hoy.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wider">Servicios Totales</h3>
                        <p className="text-4xl font-black text-gray-800">{totalServicios}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-emerald-50 p-4 rounded-xl text-emerald-600">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wider">Vehículos</h3>
                        <p className="text-4xl font-black text-gray-800">8</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-amber-50 p-4 rounded-xl text-amber-600">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wider">Clientes</h3>
                        <p className="text-4xl font-black text-gray-800">6</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// 4. Acerca de (About)
function About() {
    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-100 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>
                <h1 className="text-4xl font-black text-gray-800 mb-6 flex items-center gap-4 relative z-10">
                    <span className="bg-indigo-600 w-2 h-10 rounded-full inline-block"></span>
                    Acerca de Nosotros
                </h1>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed relative z-10">
                    <p>Somos un taller mecánico dedicado a proporcionar servicios de calidad y confianza a nuestros clientes. Con años de experiencia en el sector, nos esforzamos por mantener los más altos estándares de excelencia en cada trabajo que realizamos.</p>
                    <p>Nuestro equipo de profesionales está comprometido con la satisfacción del cliente y la calidad del servicio. Contamos con instalaciones modernas y equipamiento de última generación para garantizar resultados óptimos en el mantenimiento y reparación de tu vehículo.</p>
                </div>
            </div>
        </div>
    );
}

// 5. Formulario Premium (ServiceForm)
function ServiceForm({ cliente, setCliente, vehiculo, setVehiculo, costo, setCosto, tipo, setTipo, registrarServicio }: any) {
    const handleSubmit = (e: any) => { e.preventDefault(); registrarServicio(); };
    return (
        <form onSubmit={handleSubmit} className="space-y-6 mt-2">
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Nombre del Cliente</label>
                <input type="text" value={cliente} onChange={(e) => setCliente(e.target.value)} placeholder="Ej. Juan Pérez" required className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm" />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Vehículo (Marca y Modelo)</label>
                <input type="text" value={vehiculo} onChange={(e) => setVehiculo(e.target.value)} placeholder="Ej. Honda Civic 2020" required className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Costo Estimado ($)</label>
                    <div className="relative">
                        <span className="absolute left-4 top-3.5 text-gray-500 font-bold">$</span>
                        <input type="number" value={costo} onChange={(e) => setCosto(e.target.value)} placeholder="0.00" required min="0" className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm" />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Tipo de Servicio</label>
                    <select value={tipo} onChange={(e) => setTipo(e.target.value)} className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm cursor-pointer appearance-none">
                        <option value="aceite">Cambio de Aceite</option>
                        <option value="alineacion">Alineación</option>
                        <option value="motor">Reparación de Motor</option>
                    </select>
                </div>
            </div>
            <div className="pt-4">
                <button type="submit" className="w-full flex justify-center items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-lg py-3.5 px-4 rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
                    Registrar Servicio
                </button>
            </div>
        </form>
    );
}

// 6. Tabla de Servicios (ServiceTable)
function ServiceTable({ servicios, eliminarServicio }: any) {
    return (
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 text-left">
                <thead className="bg-slate-50">
                    <tr>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Cliente</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Vehículo</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Descripción</th>
                        <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">Costo</th>
                        <th className="px-6 py-3 text-xs font-bold text-center text-gray-500 uppercase tracking-wider">Acción</th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {servicios.map((servicio: any) => (
                        <tr key={servicio.getId()} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{servicio.cliente}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{servicio.vehiculo}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{servicio.descripcion || servicio.constructor.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-emerald-600">${servicio.costo}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                                <button onClick={() => eliminarServicio(servicio.getId())} className="text-red-500 hover:text-red-700 hover:bg-red-50 px-3 py-1 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-red-500">
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

// ==========================================
// APLICACIÓN PRINCIPAL
// ==========================================

export default function App() {
    // --- ESTADO DE AUTENTICACIÓN ---
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [usuario, setUsuario] = useState(""); 
    
    // --- ESTADO GENERAL ---
    const [vista, setVista] = useState("Inicio"); 
    const [cliente, setCliente] = useState("");
    const [vehiculo, setVehiculo] = useState("");
    const [costo, setCosto] = useState("");
    const [tipo, setTipo] = useState("aceite");
    const [servicios, setServicios] = useState<Servicio[]>([]);

    function registrarServicio(): void {
        let nuevoServicio: Servicio;
        if (tipo === "aceite") {
            nuevoServicio = new cambioAceite(Date.now(), cliente, vehiculo, Number(costo), 4);
        } else if (tipo === "alineacion") {
            nuevoServicio = new Alineacion(Date.now(), cliente, vehiculo, Number(costo), 4);
        } else {
            nuevoServicio = new ReparacionMotor(Date.now(), cliente, vehiculo, Number(costo), 3);
        }
        
        setServicios([...servicios, nuevoServicio]);
        setCliente("");
        setVehiculo("");
        setCosto("");
        setVista("servicios"); 
    }

    const EliminarServicio = (id: number) => {
        setServicios(servicios.filter(servicio => servicio.getId() !== id));
    };

    const handleLogin = (nombreUsuario: string) => {
        setUsuario(nombreUsuario);
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setUsuario(""); 
        setVista("Inicio"); 
    };

    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    const renderizarContenido = () => {
        switch (vista) {
            case "Inicio":
                return <Home totalServicios={servicios.length} />;
            
            case "Registro Servicio":
                return (
                    <div className="max-w-2xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8">
                            <h2 className="text-2xl font-black text-gray-800 mb-6 border-b pb-4">Nuevo Registro de Servicio</h2>
                            <ServiceForm
                                cliente={cliente} setCliente={setCliente}
                                vehiculo={vehiculo} setVehiculo={setVehiculo}
                                costo={costo} setCosto={setCosto}
                                tipo={tipo} setTipo={setTipo}
                                registrarServicio={registrarServicio}
                            />
                        </div>
                    </div>
                );

            case "servicios":
                return (
                    <div className="max-w-5xl mx-auto animate-fade-in">
                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 flex flex-col overflow-hidden">
                            <div className="px-7 py-6 border-b border-gray-100 bg-slate-50/50 flex justify-between items-center">
                                <h2 className="text-xl font-extrabold text-gray-800">Historial de Servicios</h2>
                                <span className="bg-white text-indigo-700 text-sm font-bold px-4 py-1.5 rounded-full border border-indigo-100 shadow-sm">
                                    {servicios.length} Registros
                                </span>
                            </div>
                            <div className="p-7">
                                {servicios.length === 0 ? (
                                    <div className="text-center py-10 text-gray-400">No hay servicios registrados actualmente.</div>
                                ) : (
                                    <ServiceTable servicios={servicios} eliminarServicio={EliminarServicio} />
                                )}
                            </div>
                        </div>
                    </div>
                );

            case "about":
                return <About />;
            
            default:
                return <Home totalServicios={servicios.length} />;
        }
    };

    return (
        <div className="flex h-screen bg-slate-50 font-sans text-gray-800 overflow-hidden">
            <Sidebar cambiarVista={setVista} vistaActual={vista} />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
                <Header usuario={usuario} onLogout={handleLogout} />
                <main className="flex-1 overflow-y-auto p-6 md:p-10">
                    {renderizarContenido()}
                </main>
            </div>
        </div>
    );
}