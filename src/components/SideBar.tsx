type SidebarProps = {
    cambiarVista: (vista: string) => void;
    vistaActual: string;
};

export default function Sidebar({ cambiarVista, vistaActual }: SidebarProps) {
    const menuItems = [
        { id: "Inicio", label: "Inicio", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /> },
        { id: "Registro Servicio", label: "Registrar Servicio", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /> },
        { id: "servicios", label: "Servicios Registrados", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /> },
        { id: "about", label: "Acerca de", icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /> },
    ];

    return (
        <aside className="w-64 lg:w-72 bg-slate-900 text-slate-300 flex flex-col h-screen border-r border-slate-800 shadow-2xl z-20 flex-shrink-0">
            {/* Título del Sidebar */}
            <div className="h-20 flex items-center px-8 border-b border-slate-800">
                <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-blue-400 tracking-tight">
                    TallerPro
                </h1>
            </div>

            {/* Navegación */}
            <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = vistaActual === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => cambiarVista(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-left ${
                                isActive 
                                ? "bg-indigo-600 text-white shadow-md shadow-indigo-900/50" 
                                : "hover:bg-slate-800 hover:text-white"
                            }`}
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                {item.icon}
                            </svg>
                            <span className="font-semibold text-sm">{item.label}</span>
                        </button>
                    );
                })}
            </nav>
        </aside>
    );
}