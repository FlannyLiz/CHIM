type HomeProps = {
    totalServicios: number;
};

export default function Home({ totalServicios }: HomeProps) {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-500 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-64 h-64 rounded-full bg-white opacity-10 blur-3xl pointer-events-none"></div>
                <h2 className="text-3xl font-black mb-2 relative z-10">Resumen del Taller</h2>
                <p className="text-indigo-100 relative z-10">Revisa las métricas clave del sistema al día de hoy.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Tarjeta 1: Servicios (Dinámica) */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-indigo-50 p-4 rounded-xl text-indigo-600">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wider">Servicios Totales</h3>
                        <p className="text-4xl font-black text-gray-800">{totalServicios}</p>
                    </div>
                </div>

                {/* Tarjeta 2: Vehículos */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-5 hover:-translate-y-1 transition-transform duration-300">
                    <div className="bg-emerald-50 p-4 rounded-xl text-emerald-600">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-500 text-sm uppercase tracking-wider">Vehículos</h3>
                        <p className="text-4xl font-black text-gray-800">8</p>
                    </div>
                </div>

                {/* Tarjeta 3: Clientes */}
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