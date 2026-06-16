export default function About() {
    return (
        <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-10 relative overflow-hidden">
                {/* Elemento decorativo */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-100 to-transparent rounded-bl-full opacity-50 pointer-events-none"></div>
                
                <h1 className="text-4xl font-black text-gray-800 mb-6 flex items-center gap-4 relative z-10">
                    <span className="bg-indigo-600 w-2 h-10 rounded-full inline-block"></span>
                    Acerca de Nosotros
                </h1>
                
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed relative z-10">
                    <p>
                        Somos un taller mecánico dedicado a proporcionar servicios de calidad y confianza a nuestros clientes. Con años de experiencia en el sector, nos esforzamos por mantener los más altos estándares de excelencia en cada trabajo que realizamos.
                    </p>
                    <p>
                        Nuestro equipo de profesionales está comprometido con la satisfacción del cliente y la calidad del servicio. Contamos con instalaciones modernas y equipamiento de última generación para garantizar resultados óptimos en el mantenimiento y reparación de tu vehículo.
                    </p>
                </div>
            </div>
        </div>
    );
}