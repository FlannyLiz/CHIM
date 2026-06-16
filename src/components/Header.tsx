import { useState } from "react";
import miFoto from "../assets/perfil.png"; // Asegúrate de que la ruta sea correcta

type Props = {
    usuario: string;
};

export default function Header({ usuario }: Props) {
    const [showModal, setShowModal] = useState(false);

    return (
        <>
            <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm h-20 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30">
                
                {/* Saludo */}
                <div>
                    <h2 className="text-xl font-extrabold text-gray-800">
                        Panel de Control
                    </h2>
                    <p className="text-sm text-gray-500 font-medium">
                        Bienvenida, <span className="text-indigo-600 font-bold">{usuario}</span>
                    </p>
                </div>

                {/* Controles del usuario */}
                <div className="flex items-center gap-5">
                    
                    {/* Botón de cerrar sesión */}
                    <button className="hidden sm:flex bg-red-50 text-red-600 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors border border-red-100 hover:border-red-500">
                        Cerrar Sesión
                    </button>

                    <div className="w-px h-8 bg-gray-200 hidden sm:block"></div>

                    {/* Estado y Foto */}
                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                            </span>
                            <span className="text-xs font-bold text-emerald-700">Online</span>
                        </div>

                        {/* Foto con clic para abrir modal */}
                        <div 
                            onClick={() => setShowModal(true)}
                            className="h-11 w-11 rounded-full overflow-hidden border-2 border-indigo-200 shadow-sm transition-transform hover:scale-105 cursor-pointer ring-2 ring-transparent hover:ring-indigo-300"
                        >
                            <img src={miFoto} alt="Perfil" className="h-full w-full object-cover" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Modal para la foto */}
            {showModal && (
                <div 
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
                    onClick={() => setShowModal(false)}
                >
                    <div className="relative max-w-4xl w-full flex justify-center">
                        <button 
                            className="absolute -top-12 right-0 md:-right-12 text-white/70 hover:text-white transition-colors"
                            onClick={() => setShowModal(false)}
                        >
                            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        <img 
                            src={miFoto} 
                            alt="Perfil en Grande" 
                            className="max-h-[85vh] object-contain rounded-xl shadow-2xl border-2 border-white/20" 
                            onClick={(e) => e.stopPropagation()} 
                        />
                    </div>
                </div>
            )}
        </>
    );
}