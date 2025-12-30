import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

// --- Helper Functions & Components ---

const Particles: React.FC = () => {
    useEffect(() => {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;

        while (particlesContainer.firstChild) {
            particlesContainer.removeChild(particlesContainer.firstChild);
        }

        const particlesCount = 25;
        
        for (let i = 0; i < particlesCount; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            const size = Math.random() * 50 + 10;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            particle.style.opacity = (Math.random() * 0.3).toString();
            particle.style.animationDelay = `${Math.random() * 15}s`;
            particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
            
            particlesContainer.appendChild(particle);
        }
    }, []);

    return <div className="particles" id="particles"></div>;
};

// --- Prop Types ---
interface CouponProps {
    couponCode: string;
    setCouponCode: (code: string) => void;
    appliedCoupon: 'asoc' | 'camac' | 'soloporhoy' | null;
    couponMessage: { text: string; type: 'success' | 'error' | '' };
    handleApplyCoupon: () => void;
    paymentMode: 'one-time' | 'weekly';
}

interface CheckoutRedirectProps {
    handleCheckoutRedirect: () => void;
}

interface PaymentModeProps {
    paymentMode: 'one-time' | 'weekly';
    setPaymentMode: (mode: 'one-time' | 'weekly') => void;
}

const Hero: React.FC<CouponProps & CheckoutRedirectProps & PaymentModeProps> = ({ 
    couponCode, setCouponCode, appliedCoupon, couponMessage, handleApplyCoupon, handleCheckoutRedirect, paymentMode, setPaymentMode 
}) => {
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleApplyCoupon();
    };
    
    const isCouponApplied = !!appliedCoupon;

    return (
    <section className="hero gradient-bg text-white relative">
        <Particles />
        <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-col md:flex-row items-center justify-between">
                <div className="w-full md:w-1/2 mb-8 md:mb-0">
                    <div className="text-center md:text-left mb-4">
                        <span className="urgency-badge text-sm md:text-base px-4 py-2 font-bold inline-block mb-4">
                            <i className="fas fa-fire-alt mr-2"></i>¡ÚLTIMOS 5 LUGARES PARA ENERO!
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">El IAsistente del CEO</h1>
                    <p className="text-xl md:text-2xl font-semibold mb-4 text-yellow-300">
                        Piensa menos. Decide mejor. Dirige con IA.
                    </p>
                    <h2 className="text-lg md:text-xl mb-6">
                        Aprende a usar ChatGPT como un CEO millonario de 28 años (sin saber programar)
                    </h2>
                    <h3 className="text-xl md:text-2xl font-bold mb-6">
                        Taller Práctico de 3 Semanas
                    </h3>

                    {/* Payment Mode Selector */}
                    <div className="payment-toggle mb-6">
                        <button 
                            className={paymentMode === 'one-time' ? 'active' : ''} 
                            onClick={() => setPaymentMode('one-time')}
                        >
                            Pago de Contado
                        </button>
                        <button 
                            className={paymentMode === 'weekly' ? 'active' : ''} 
                            onClick={() => setPaymentMode('weekly')}
                        >
                            Pago Semanal
                        </button>
                    </div>

                    <div className="text-center md:text-left mb-6">
                        {paymentMode === 'weekly' ? (
                            <div className="flex flex-col items-center md:items-start">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough">$5,000 MXN</span>
                                <div className="flex items-baseline mt-1">
                                    <span className="text-4xl md:text-5xl font-bold text-yellow-300">3 pagos de $2,000</span>
                                    <span className="text-gray-200 ml-2">MXN semanales</span>
                                </div>
                            </div>
                        ) : appliedCoupon === 'soloporhoy' ? (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough mr-3">$5,000</span>
                                <span className="text-4xl md:text-5xl font-bold text-yellow-300">$4,444</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                                <span className="discount-tag ml-4">OFERTA</span>
                            </div>
                        ) : appliedCoupon === 'camac' ? (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough mr-3">$5,000</span>
                                <span className="text-4xl md:text-5xl font-bold text-yellow-300">$2,500</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                                <span className="discount-tag ml-4">50% OFF</span>
                            </div>
                        ) : appliedCoupon === 'asoc' ? (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough mr-3">$5,000</span>
                                <span className="text-4xl md:text-5xl font-bold text-yellow-300">$4,500</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                                <span className="discount-tag ml-4">10% OFF</span>
                            </div>
                        ) : (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-4xl md:text-5xl font-bold text-white">$5,000</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                            </div>
                        )}
                    </div>

                    {/* Coupon Section (Only for one-time) */}
                    <div className={`bg-white/10 backdrop-blur-sm p-4 rounded-lg max-w-lg mx-auto md:mx-0 mb-6 shadow-lg transition-opacity ${paymentMode === 'weekly' ? 'opacity-50 cursor-not-allowed' : 'opacity-100'}`}>
                        <label htmlFor="heroCouponCode" className="font-semibold mb-2 block text-left">
                            ¿Tienes un código de descuento? <span className="text-xs font-normal opacity-70">(Solo en pago de contado)</span>
                        </label>
                        <div className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-3">
                            <input
                                type="text"
                                id="heroCouponCode"
                                placeholder="Escribe tu código aquí"
                                className="w-full sm:w-2/3 px-4 py-3 border border-transparent rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300 transition"
                                value={couponCode}
                                onChange={(e) => setCouponCode(e.target.value)}
                                onKeyPress={handleKeyPress}
                                disabled={isCouponApplied || paymentMode === 'weekly'}
                                aria-label="Código de descuento"
                            />
                            <button
                                id="applyHeroCoupon"
                                className="w-full sm:w-1/3 btn-primary px-4 py-3 rounded-lg font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
                                onClick={handleApplyCoupon}
                                disabled={isCouponApplied || !couponCode || paymentMode === 'weekly'}
                            >
                                <i className="fas fa-tag mr-2"></i>Aplicar
                            </button>
                        </div>
                        {couponMessage.text && (
                          <div className={`mt-3 text-center font-semibold p-2 rounded-md ${
                            couponMessage.type === 'success'
                              ? 'text-green-300 bg-green-900/50'
                              : 'text-red-300 bg-red-900/50'
                          }`}>
                            {couponMessage.text}
                          </div>
                        )}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row space-y-1 sm:space-y-0 sm:space-x-1 mb-8">
                        <button className="btn-secondary px-8 py-4 rounded-lg font-bold text-lg" onClick={handleCheckoutRedirect}>
                            <i className="fas fa-shopping-cart mr-2"></i>Reservar Mi Lugar
                        </button>
                    </div>
                </div>
                <div className="w-full md:w-1/2">
                    <img src="https://cdn1.genspark.ai/user-upload-image/gpt_image_edited/9d892f2e-78b1-45a7-bbfc-b5817e3bb75a" alt="Personas profesionales" className="rounded-lg shadow-xl mx-auto" style={{maxWidth: '100%', height: 'auto'}} />
                </div>
            </div>
        </div>
    </section>
)};

const Testimonials: React.FC = () => {
    const testimonialVideos = [
        "https://drive.google.com/file/d/1Ptv-cXEPMfu_Kr4ssT8XOrhH2tt4gaV_/preview",
        "https://drive.google.com/file/d/1kB5J7IgY2iMvLRjE766_62Y8oy_WFHxc/preview",
        "https://drive.google.com/file/d/1z1QCKfsvUtGs8PkPc2U1VKKbxx42Mhi5/preview",
        "https://drive.google.com/file/d/1rltbGv8tUSUbHg1Trg0HJzUbds-NlUbM/preview",
        "https://drive.google.com/file/d/1yyQ3HWCig_Q77Dv6uSu9Cn2sLiH2SEMA/preview",
        "https://drive.google.com/file/d/1N8TBIJD8kwEUUvVDNsPQpcIuCs4Wogtq/preview",
        "https://drive.google.com/file/d/1W2Qf_jqsdCVPJWJrF7yYh1PrDdks7WGZ/preview",
        "https://drive.google.com/file/d/13l4em2PwJPyFvz30E9-MX0Jd0LKkMhBn/preview",
        "https://drive.google.com/file/d/1rNyK6wHo--eP_pUwRUjbVZdw1f_fc8PU/preview"
    ];

    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-1">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        <i className="fas fa-users text-indigo-600 mr-3"></i>Lo que dicen nuestros CEOs
                    </h2>
                    <p className="text-lg text-gray-600">Una probadita de la transformación que vivirás.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {testimonialVideos.map((videoUrl, index) => (
                        <div key={index} className="video-card-wrapper">
                           <div className="aspect-ratio-9-16">
                                <iframe
                                    src={videoUrl}
                                    allowFullScreen={true}
                                    allow="autoplay; encrypted-media"
                                    title={`Testimonio ${index + 1}`}>
                                </iframe>
                           </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

interface SuccessCase {
    nombreEmpresa: string;
    nombreProducto: string;
    resumen: string;
    detalles: string;
}

const AiNews: React.FC = () => {
    const [cases, setCases] = useState<SuccessCase[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedCase, setSelectedCase] = useState<SuccessCase | null>(null);

    useEffect(() => {
        const fetchCases = async () => {
            if (!process.env.API_KEY) {
                setError("La clave de API no está configurada.");
                setLoading(false);
                return;
            }
            try {
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                const prompt = `
                    Genera 3 ejemplos de startups innovadoras o ideas de negocio cuyo modelo de negocio se base fundamentalmente en el uso de inteligencia artificial. No busques grandes empresas que adoptan IA, sino conceptos de negocio más nuevos y ágiles.
                    Para cada ejemplo, proporciona un nombre, el nombre del producto/servicio, un resumen de una frase y un cuerpo de 3 párrafos detallando el modelo de negocio y su propuesta de valor en español.
                    Formatea como un array JSON con claves: "nombreEmpresa", "nombreProducto", "resumen", "detalles".
                `;

                const response = await ai.models.generateContent({
                    model: "gemini-3-flash-preview",
                    contents: prompt,
                });

                let jsonString = response.text.trim();
                const jsonMatch = jsonString.match(/\[.*\]/s);
                if (jsonMatch) jsonString = jsonMatch[0];

                const parsedCases = JSON.parse(jsonString);
                setCases(parsedCases);
            } catch (e) {
                console.error("Error fetching AI cases:", e);
                setError("No se pudieron cargar los casos de éxito.");
            } finally {
                setLoading(false);
            }
        };

        fetchCases();
    }, []);

    const openModal = (article: SuccessCase) => setSelectedCase(article);
    const closeModal = () => setSelectedCase(null);

    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        <i className="fas fa-lightbulb text-indigo-600 mr-3"></i>Ideas de Negocio Revolucionarias con IA
                    </h2>
                    <p className="text-lg text-gray-600">Inspírate con startups y modelos de negocio que están cambiando el juego.</p>
                </div>
                <div className="max-w-6xl mx-auto">
                    {loading && (
                        <div className="flex justify-center items-center p-8">
                            <i className="fas fa-spinner fa-spin text-4xl text-indigo-600"></i>
                        </div>
                    )}
                    {error && <p className="text-center text-red-500 bg-red-100 p-4 rounded-lg">{error}</p>}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {cases.map((item, index) => (
                                <div key={index} className="card p-6 flex flex-col justify-between">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-1">{item.nombreEmpresa}</h3>
                                        <p className="text-indigo-600 font-semibold mb-3">{item.nombreProducto}</p>
                                        <p className="text-gray-600">{item.resumen}</p>
                                    </div>
                                    <button onClick={() => openModal(item)} className="btn-primary mt-6 px-5 py-2 rounded-lg font-semibold self-start">
                                        Leer más <i className="fas fa-arrow-right ml-2"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {selectedCase && (
                <div className="modal-backdrop" onClick={closeModal} role="dialog" aria-modal="true">
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button onClick={closeModal} className="modal-close-btn" aria-label="Cerrar">
                            &times;
                        </button>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{selectedCase.nombreEmpresa}</h2>
                        <p className="text-lg text-indigo-600 font-semibold mb-6">{selectedCase.nombreProducto}</p>
                        <div className="prose max-w-none text-gray-700 space-y-4">
                             {selectedCase.detalles.split('\n').map((paragraph, i) => (
                                <p key={i}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

const KeyInfo: React.FC = () => (
    <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="card p-6 text-center">
                    <div className="icon-circle mb-4">
                        <i className="far fa-calendar-alt"></i>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Inicio</h3>
                    <p className="text-gray-700">Sábado 10 de enero de 2026</p>
                </div>
                
                <div className="card p-6 text-center">
                    <div className="icon-circle mb-4">
                        <i className="far fa-clock"></i>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Horario</h3>
                    <p className="text-gray-700">9:00 AM - 11:00 AM</p>
                </div>
                
                <div className="card p-6 text-center">
                    <div className="icon-circle mb-4">
                        <i className="fas fa-calendar-week"></i>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">Duración</h3>
                    <p className="text-gray-700">3 Sábados (10, 17 y 24 Ene)</p>
                </div>
            </div>
        </div>
    </section>
);

const AboutCourse: React.FC<CheckoutRedirectProps> = ({ handleCheckoutRedirect }) => (
    <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-1/2 mb-8 md:mb-0">
                    <img src="https://page.gensparksite.com/v1/base64_upload/71325304e9ea728dea4b42b480fe4cf2" alt="Sala de capacitación" className="rounded-lg shadow-lg mx-auto" style={{maxWidth: '100%', height: 'auto'}} />
                </div>
                <div className="w-full md:w-1/2 md:pl-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-indigo-800">Taller Práctico Presencial</h2>
                    <p className="text-lg mb-6 text-gray-700">
                        Aprende a usar ChatGPT como un CEO millonario de 28 años. Sesiones 100% prácticas diseñadas para resultados inmediatos.
                    </p>
                    <button className="btn-secondary px-8 py-3 rounded-lg font-bold" onClick={handleCheckoutRedirect}>
                        <i className="fas fa-ticket-alt mr-2"></i>Reservar Mi Lugar
                    </button>
                </div>
            </div>
        </div>
    </section>
);

const CourseObjectives: React.FC<CheckoutRedirectProps> = ({ handleCheckoutRedirect }) => (
    <section className="py-16 gradient-bg text-white">
        <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <div className="flex items-center mb-4">
                        <i className="fas fa-bullseye text-2xl text-yellow-300 mr-3"></i>
                        <h2 className="text-2xl font-bold">Objetivos del Taller</h2>
                    </div>
                    
                    <div className="mb-6">
                        <div className="flex items-start mb-4">
                            <span className="text-yellow-300 mr-3">★</span>
                            <div>
                                <h3 className="font-semibold text-lg">Práctica Real:</h3>
                                <p>Implementación directa en tus procesos de negocio.</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start mb-4">
                            <span className="text-yellow-300 mr-3">★</span>
                            <div>
                                <h3 className="font-semibold text-lg">Decide mejor:</h3>
                                <p>Usa IA para análisis estratégicos de datos reales.</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start">
                            <span className="text-yellow-300 mr-3">★</span>
                            <div>
                                <h3 className="font-semibold text-lg">Dirige con IA:</h3>
                                <p>Lidera equipos optimizando cada recurso con tecnología.</p>
                            </div>
                        </div>
                    </div>
                    
                    <button className="btn-secondary px-6 py-3 rounded-lg font-semibold" onClick={handleCheckoutRedirect}>
                        <i className="fas fa-graduation-cap mr-2"></i>Quiero Aprender
                    </button>
                </div>
                
                <div>
                    <div className="flex items-center mb-4">
                        <i className="fas fa-rocket text-2xl text-yellow-300 mr-3"></i>
                        <h2 className="text-2xl font-bold">Lo que Lograrás</h2>
                    </div>
                    
                    <div className="bg-indigo-900 bg-opacity-50 rounded-lg p-6">
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Domina ChatGPT a nivel experto para estrategia y ejecución.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Construye tu propio IAsistente personal en tu celular.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Crea presentaciones y reportes con IA en minutos.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Genera imágenes y videos de marketing sin ser diseñador.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Automatiza flujos de trabajo y delega tareas a la IA.</p>
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Analiza datos para tomar decisiones críticas más rápido.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Location: React.FC = () => (
    <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-start">
                <div className="w-full md:w-1/2 mb-8 md:mb-0">
                    <div className="flex items-center mb-4">
                        <i className="fas fa-map-marker-alt text-2xl text-indigo-600 mr-3"></i>
                        <h2 className="text-2xl font-bold text-gray-800">Ubicación</h2>
                    </div>
                    
                    <div className="card p-6">
                        <h3 className="text-xl font-semibold mb-3">Smart Spaces Mx Los Cabos</h3>
                        <p className="mb-2">Plaza Transpeninsular Local 15</p>
                        <p className="mb-2">El Tezal, 23454</p>
                        <p className="mb-4">Los Cabos, BCS</p>
                        
                        <a href="https://maps.google.com/?q=Smart+Spaces+Mx+Los+Cabos+Plaza+Transpeninsular" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-indigo-600 hover:text-indigo-800 transition">
                            <i className="fas fa-external-link-alt mr-2"></i>Ver en Google Maps
                        </a>
                    </div>
                </div>
                
                <div className="w-full md:w-1/2 md:pl-10">
                    <div className="flex items-center mb-4">
                        <i className="far fa-calendar-alt text-2xl text-indigo-600 mr-3"></i>
                        <h2 className="text-2xl font-bold text-gray-800">Calendario Enero 2026</h2>
                    </div>
                    
                    <div className="card p-6">
                        <div className="flex items-center mb-4 text-indigo-700 font-semibold">
                            <i className="fas fa-calendar-week mr-2"></i>
                            <h3 className="text-lg">3 Sábados de Inmersión</h3>
                        </div>
                        <div className="space-y-2 mb-4 font-semibold">
                            <p className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> 10 de Enero</p>
                            <p className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> 17 de Enero</p>
                            <p className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> 24 de Enero</p>
                        </div>
                        
                        <div className="flex items-center mb-4 text-gray-700">
                            <i className="far fa-clock mr-2"></i>
                            <p className="font-semibold">Horario: 9:00 AM - 11:00 AM</p>
                        </div>
                        
                        <ul className="text-gray-600 mb-4">
                            <li className="mb-2">• Duración: 2 horas por sesión</li>
                            <li>• Total: 6 horas de taller presencial práctico</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Requirements: React.FC = () => (
    <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
            <div className="flex items-center justify-center mb-8">
                <i className="fas fa-clipboard-list text-2xl text-indigo-600 mr-3"></i>
                <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">¿Qué Necesitas Traer?</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="card overflow-hidden">
                    <div className="h-48 bg-gray-200 relative">
                        <img src="https://images.pexels.com/photos/4468125/pexels-photo-4468125.jpeg?auto=compress&cs=tinysrgb&h=200" alt="Profesional usando laptop" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-center">Tu Computadora</h3>
                        <p className="text-gray-700 text-center">Indispensable para realizar las prácticas del taller en vivo</p>
                    </div>
                </div>
                
                <div className="card overflow-hidden">
                    <div className="h-48 bg-gray-200 relative">
                        <img src="https://images.pexels.com/photos/17887855/pexels-photo-17887855.jpeg?auto=compress&cs=tinysrgb&h=200" alt="ChatGPT en smartphone" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3 text-center">Tu Celular</h3>
                        <p className="text-gray-700 text-center">Para configurar tu IAsistente personal móvil</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Instructor: React.FC<CheckoutRedirectProps> = ({ handleCheckoutRedirect }) => (
    <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
            <div className="flex items-center mb-8">
                <i className="fas fa-chalkboard-teacher text-2xl text-indigo-600 mr-3"></i>
                <h2 className="text-2xl font-bold text-gray-800">Tu Instructor</h2>
            </div>
            
            <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-2/5 mb-8 md:mb-0">
                    <div className="relative">
                        <img src="https://page.gensparksite.com/v1/base64_upload/a80642699afce79d2866f1766e2da31e" alt="Giancarlo Muñoz" className="rounded-lg shadow-lg mx-auto" style={{maxWidth: '100%', height: 'auto'}} />
                        <p className="text-xs text-gray-500 mt-2 text-center">imagen creada 100% con inteligencia artificial</p>
                    </div>
                </div>
                
                <div className="w-full md:w-3/5 md:pl-10">
                    <h3 className="text-xl font-bold mb-2">Giancarlo Muñoz</h3>
                    <p className="text-indigo-600 font-semibold mb-4">Experto en IA y Transformación Digital</p>
                    
                    <p className="text-gray-700 mb-6">
                        Especialista en implementación de soluciones de IA para empresarios y ejecutivos. Su enfoque es 100% práctico: menos teoría, más ejecución estratégica.
                    </p>
                    
                    <button className="btn-primary px-8 py-3 rounded-lg font-bold" onClick={handleCheckoutRedirect}>
                        <i className="fas fa-user-graduate mr-2"></i>Aprender con Giancarlo
                    </button>
                </div>
            </div>
        </div>
    </section>
);

const Terms: React.FC = () => (
    <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="flex items-center mb-8">
                <i className="fas fa-balance-scale text-2xl text-indigo-600 mr-3"></i>
                <h2 className="text-2xl font-bold text-gray-800">Términos del Taller</h2>
            </div>
            
            <div className="card p-6">
                <h3 className="text-lg font-bold mb-3 flex items-center">
                    <i className="fab fa-discord mr-2 text-indigo-500"></i>
                    Suscripción a ChatGPT
                </h3>
                <p className="text-gray-700 mb-6">
                    Para aprovechar el taller, es <span className="font-semibold">REQUERIDO</span> tener una suscripción activa a ChatGPT Plus (contratada por separado con OpenAI).
                </p>
                
                <h3 className="text-lg font-bold mb-3 flex items-center">
                    <i className="fas fa-bullseye mr-2 text-indigo-500"></i>
                    Qué incluye
                </h3>
                <ul className="list-disc pl-5 text-gray-700 mb-6">
                    <li className="mb-2">Metodologías prácticas para uso empresarial inmediato.</li>
                    <li className="mb-2">Capacitación presencial por 3 sábados.</li>
                    <li className="mb-2">Acceso a materiales y prompts exclusivos.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3 flex items-center">
                    <i className="fas fa-check-circle mr-2 text-indigo-500"></i>
                    Asistencia
                </h3>
                <p className="text-gray-700">
                    Al confirmar tu pago, aseguras tu lugar para las 3 fechas de enero. No hay reembolsos por inasistencia.
                </p>
            </div>
        </div>
    </section>
);

const Pricing: React.FC<CouponProps & CheckoutRedirectProps & PaymentModeProps> = ({ 
    couponCode, setCouponCode, appliedCoupon, couponMessage, handleApplyCoupon, handleCheckoutRedirect, paymentMode, setPaymentMode 
}) => {
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleApplyCoupon();
    };

    const isCouponApplied = !!appliedCoupon;

    return (
        <section className="py-16 gradient-bg text-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <span className="urgency-badge px-4 py-2 font-bold inline-block mb-4">
                        <i className="fas fa-fire-alt mr-2"></i>¡SÓLO 5 LUGARES DISPONIBLES!
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Reserva Tu Lugar Ahora</h2>
                    <p className="text-xl">Selecciona tu método de pago preferido</p>
                </div>
                
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                    <div className="bg-indigo-900 text-center py-4">
                        <h3 className="text-xl font-bold">Taller Práctico Presencial (Enero 2026)</h3>
                    </div>
                    
                    <div className="p-8">
                        {/* Payment Mode Selector in Pricing Section */}
                        <div className="payment-toggle mb-8">
                            <button 
                                className={paymentMode === 'one-time' ? 'active' : ''} 
                                onClick={() => setPaymentMode('one-time')}
                            >
                                Contado ($5,000)
                            </button>
                            <button 
                                className={paymentMode === 'weekly' ? 'active' : ''} 
                                onClick={() => setPaymentMode('weekly')}
                            >
                                Semanal (3 x $2,000)
                            </button>
                        </div>

                        <div className="flex justify-center items-baseline mb-8">
                           {paymentMode === 'weekly' ? (
                                <div className="text-center">
                                    <span className="text-2xl font-bold text-gray-400 strikethrough">$5,000 MXN</span>
                                    <div className="flex items-baseline justify-center mt-1">
                                        <span className="text-4xl font-bold text-gray-800">3 pagos de $2,000</span>
                                        <span className="text-gray-500 ml-2">MXN semanales</span>
                                    </div>
                                </div>
                            ) : appliedCoupon === 'soloporhoy' ? (
                                <>
                                    <span className="text-2xl font-bold text-gray-400 strikethrough mr-3">$5,000</span>
                                    <span className="text-4xl font-bold text-gray-800">$4,444</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                    <span className="discount-tag ml-3">OFERTA</span>
                                </>
                           ) : appliedCoupon === 'camac' ? (
                                <>
                                    <span className="text-2xl font-bold text-gray-400 strikethrough mr-3">$5,000</span>
                                    <span className="text-4xl font-bold text-gray-800">$2,500</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                    <span className="discount-tag ml-3">50% OFF</span>
                                </>
                           ) : appliedCoupon === 'asoc' ? (
                                <>
                                    <span className="text-2xl font-bold text-gray-400 strikethrough mr-3">$5,000</span>
                                    <span className="text-4xl font-bold text-gray-800">$4,500</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                    <span className="discount-tag ml-3">10% OFF</span>
                                </>
                            ) : (
                                <>
                                    <span className="text-4xl font-bold text-gray-800">$5,000</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                </>
                            )}
                        </div>
                        
                        {/* Coupon Input - disabled for weekly */}
                        {paymentMode === 'one-time' && (
                            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 mb-6">
                                <input 
                                    type="text" 
                                    id="couponCode" 
                                    placeholder="Código de descuento" 
                                    className="w-full md:w-2/3 px-4 py-3 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    disabled={isCouponApplied}
                                />
                                <button 
                                    id="applyCoupon" 
                                    className="w-full md:w-1/3 btn-primary px-4 py-3 rounded-lg font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    onClick={handleApplyCoupon}
                                    disabled={isCouponApplied || !couponCode}
                                >
                                    <i className="fas fa-tag mr-2"></i>Aplicar
                                </button>
                            </div>
                        )}
                        
                        {couponMessage.text && paymentMode === 'one-time' && (
                          <div className={`mb-6 text-center font-semibold ${couponMessage.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                            {couponMessage.text}
                          </div>
                        )}
                        
                        <ul className="mb-8 text-left">
                            <li className="flex items-center mb-3"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">3 sesiones presenciales (Sábados 10, 17, 24)</span></li>
                            <li className="flex items-center mb-3"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">Taller 100% práctico y dinámico</span></li>
                            <li className="flex items-center mb-3"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">Metodologías empresariales de IA</span></li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">Soporte directo durante el taller</span></li>
                        </ul>
                        
                        <button className="w-full btn-secondary px-6 py-4 rounded-lg font-bold text-lg" onClick={handleCheckoutRedirect}>
                            <i className="fas fa-shopping-cart mr-2"></i>¡Reservar Mi Lugar Ahora!
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer: React.FC = () => (
    <footer className="bg-indigo-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-4">El IAsistente del CEO</h2>
            <p className="mb-6">Taller Práctico Enero 2026</p>
            
            <div className="flex justify-center space-x-6 mb-6">
                <a href="#" className="hover:text-indigo-300 transition"><i className="fab fa-facebook-f text-xl"></i></a>
                <a href="#" className="hover:text-indigo-300 transition"><i className="fab fa-instagram text-xl"></i></a>
                <a href="#" className="hover:text-indigo-300 transition"><i className="fab fa-linkedin-in text-xl"></i></a>
            </div>
            
            <p className="text-indigo-200 text-sm">© 2026 El IAsistente del CEO. Todos los derechos reservados.</p>
        </div>
    </footer>
);


// --- Main App Component ---

const App: React.FC = () => {
  const [couponCode, setCouponCode] = useState('');
  const [paymentMode, setPaymentMode] = useState<'one-time' | 'weekly'>('one-time');
  const [appliedCoupon, setAppliedCoupon] = useState<'asoc' | 'camac' | 'soloporhoy' | null>(null);
  const [couponMessage, setCouponMessage] = useState<{ text: string; type: 'success' | 'error' | '' }>({ text: '', type: '' });

  // Reset coupon when switching to weekly mode
  useEffect(() => {
    if (paymentMode === 'weekly') {
        setAppliedCoupon(null);
        setCouponCode('');
        setCouponMessage({ text: '', type: '' });
    }
  }, [paymentMode]);

  const handleApplyCoupon = () => {
      if (paymentMode === 'weekly') return;

      const code = couponCode.trim().toLowerCase();
      // Logic for "soloporhoy" could be changed to a date in Jan if needed, keeping it as is for now
      const today = new Date();
      
      if (code === 'soloporhoy') {
          setAppliedCoupon('soloporhoy');
          setCouponMessage({ text: '¡Oferta especial aplicada! Precio final: $4,444.', type: 'success' });
      } else if (code === 'asoc') {
          setAppliedCoupon('asoc');
          setCouponMessage({ text: '¡Cupón ASOC (10%) aplicado!', type: 'success' });
      } else if (code === 'camac') {
          setAppliedCoupon('camac');
          setCouponMessage({ text: '¡Cupón CAMAC (50%) aplicado!', type: 'success' });
      } else {
          setCouponMessage({ text: 'Código de cupón inválido o no aplicable', type: 'error' });
      }
  };

  const handleCheckoutRedirect = () => {
    if (paymentMode === 'weekly') {
        // Link to the weekly payment subscription (2000 x 3)
        window.location.href = 'https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=615f7a7ea45543e4a27eb8763d028b54';
    } else {
        // Handle one-time payment redirects with coupons
        if (appliedCoupon === 'soloporhoy') {
            window.location.href = 'https://mpago.la/2LHVdwA';
        } else if (appliedCoupon === 'camac') {
            window.location.href = 'https://mpago.la/2WBbwv9';
        } else if (appliedCoupon === 'asoc') {
            window.location.href = 'https://mpago.la/2U6Xha3';
        } else {
            // Default $5,000 one-time
            window.location.href = 'https://mpago.la/2nPNCPr';
        }
    }
  };

  const couponProps: CouponProps = {
      couponCode,
      setCouponCode,
      appliedCoupon,
      couponMessage,
      handleApplyCoupon,
      paymentMode
  };

  return (
    <>
      <Hero 
        {...couponProps} 
        handleCheckoutRedirect={handleCheckoutRedirect} 
        paymentMode={paymentMode} 
        setPaymentMode={setPaymentMode} 
      />
      <Testimonials />
      <AiNews />
      <KeyInfo />
      <AboutCourse handleCheckoutRedirect={handleCheckoutRedirect} />
      <CourseObjectives handleCheckoutRedirect={handleCheckoutRedirect} />
      <Location />
      <Requirements />
      <Instructor handleCheckoutRedirect={handleCheckoutRedirect} />
      <Terms />
      <Pricing 
        {...couponProps} 
        handleCheckoutRedirect={handleCheckoutRedirect} 
        paymentMode={paymentMode} 
        setPaymentMode={setPaymentMode} 
      />
      <Footer />
    </>
  );
}

export default App;