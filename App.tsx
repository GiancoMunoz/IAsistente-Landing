import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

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

const PromoCountdown: React.FC<{ deadline: Date; isActive: boolean }> = ({ deadline, isActive }) => {
    const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

    useEffect(() => {
        if (!isActive) return;

        const timer = setInterval(() => {
            const now = new Date();
            const difference = deadline.getTime() - now.getTime();

            if (difference <= 0) {
                setTimeLeft(null);
                clearInterval(timer);
                window.location.reload(); // Refresh to update prices
            } else {
                const totalSeconds = Math.floor(difference / 1000);
                const seconds = totalSeconds % 60;
                const totalMinutes = Math.floor(totalSeconds / 60);
                const minutes = totalMinutes % 60;
                const totalHours = Math.floor(totalMinutes / 60);
                const hours = totalHours % 24;
                const days = Math.floor(totalHours / 24);

                setTimeLeft({ days, hours, minutes, seconds });
            }
        }, 1000);

        return () => clearInterval(timer);
    }, [deadline, isActive]);

    if (!isActive || !timeLeft) return null;

    return (
        <div className="bg-yellow-400 text-indigo-950 px-5 py-3 rounded-xl font-bold shadow-2xl mb-6 inline-flex flex-col sm:flex-row items-center border border-yellow-300 animate-pulse animate-duration-10000">
            <span className="mb-2 sm:mb-0 sm:mr-3 text-sm md:text-base uppercase tracking-wider flex items-center">
                <i className="fas fa-percent mr-2 text-rose-600"></i> ¡PREVENTA ACTIVA! TERMINA EN:
            </span>
            <div className="flex items-center space-x-2 text-lg font-mono">
                {timeLeft.days > 0 && (
                    <>
                        <span className="bg-indigo-950 text-yellow-400 px-2 py-1 rounded shadow-inner">{timeLeft.days}d</span>
                        <span className="text-indigo-950 font-bold">:</span>
                    </>
                )}
                <span className="bg-indigo-950 text-yellow-400 px-2 py-1 rounded shadow-inner">{timeLeft.hours.toString().padStart(2, '0')}h</span>
                <span className="text-indigo-950 font-bold">:</span>
                <span className="bg-indigo-950 text-yellow-400 px-2 py-1 rounded shadow-inner">{timeLeft.minutes.toString().padStart(2, '0')}m</span>
                <span className="text-indigo-950 font-bold">:</span>
                <span className="bg-indigo-950 text-yellow-400 px-2 py-1 rounded shadow-inner">{timeLeft.seconds.toString().padStart(2, '0')}s</span>
            </div>
        </div>
    );
};

// --- Prop Types ---
interface CouponProps {
    couponCode: string;
    setCouponCode: (code: string) => void;
    appliedCoupon: string | null;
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

const Hero: React.FC<CouponProps & CheckoutRedirectProps & PaymentModeProps & { deadline: Date; isPromoActive: boolean }> = ({ 
    couponCode, setCouponCode, appliedCoupon, couponMessage, handleApplyCoupon, handleCheckoutRedirect, paymentMode, setPaymentMode, deadline, isPromoActive 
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
                            <i className="fas fa-fire-alt mr-2"></i>¡ÚLTIMOS 5 LUGARES PARA AGOSTO!
                        </span>
                    </div>
                    <h1 className="text-3xl md:text-5xl font-bold mb-3">El IAsistente del CEO</h1>
                    <p className="text-xl md:text-2xl font-semibold mb-4 text-yellow-300">
                        Inteligencia Artificial Estratégica para Negocios.
                    </p>
                    <h2 className="text-lg md:text-xl mb-6 leading-relaxed">
                        No es solo un curso de herramientas básicas. Aprende a diseñar la estrategia operativa, delegar inteligentemente con agentes de IA y tomar decisiones corporativas de alto nivel en tu empresa.
                    </h2>
                    <h3 className="text-xl md:text-2xl font-bold mb-6">
                        Taller Estratégico de 3 Semanas
                    </h3>

                    {/* Imagen Exclusiva para Móvil (Visible arriba del checkout en mobile y oculta en md) */}
                    <div className="block md:hidden mb-6">
                        <img 
                            src="https://cdn1.genspark.ai/user-upload-image/gpt_image_edited/9d892f2e-78b1-45a7-bbfc-b5817e3bb75a" 
                            alt="Estrategas usando Inteligencia Artificial" 
                            className="rounded-lg shadow-xl mx-auto w-full max-w-sm border-2 border-white/20" 
                            style={{ height: 'auto' }} 
                        />
                    </div>

                    <PromoCountdown deadline={deadline} isActive={isPromoActive} />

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
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough">$5,500 MXN</span>
                                <div className="flex items-baseline mt-1">
                                    <span className="text-4xl md:text-5xl font-bold text-yellow-300">3 pagos de $2,000</span>
                                    <span className="text-gray-200 ml-2">MXN semanales</span>
                                </div>
                            </div>
                        ) : (appliedCoupon === 'asoc' || appliedCoupon === 'hoteleslc') ? (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough mr-3">$5,500</span>
                                <span className="text-4xl md:text-5xl font-bold text-yellow-300">$4,950</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                                <span className="discount-tag ml-4">10% OFF</span>
                            </div>
                        ) : appliedCoupon === 'soloporhoy' ? (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough mr-3">$5,500</span>
                                <span className="text-4xl md:text-5xl font-bold text-yellow-300">$4,444</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                                <span className="discount-tag ml-4">PRE-VENTA</span>
                            </div>
                        ) : appliedCoupon === 'exalumno' ? (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-2xl md:text-3xl font-bold text-gray-300 strikethrough mr-3">$5,500</span>
                                <span className="text-4xl md:text-5xl font-bold text-yellow-300">$4,000</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                                <span className="discount-tag ml-4">EXALUMNO</span>
                            </div>
                        ) : (
                            <div className="flex justify-center md:justify-start items-baseline">
                                <span className="text-4xl md:text-5xl font-bold text-white">$5,500</span>
                                <span className="text-gray-200 ml-2">MXN</span>
                            </div>
                        )}
                    </div>

                    {/* Coupon Section (Only for one-time) */}
                    <div className={`bg-white/10 backdrop-blur-sm p-4 rounded-lg max-w-lg mx-auto md:mx-0 mb-6 shadow-lg transition-opacity ${paymentMode === 'weekly' ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'opacity-100'}`}>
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
                {/* Imagen Oculta en Mobile y Visible en Escritorio */}
                <div className="hidden md:block w-full md:w-1/2">
                    <img src="https://cdn1.genspark.ai/user-upload-image/gpt_image_edited/9d892f2e-78b1-45a7-bbfc-b5817e3bb75a" alt="Profesionales usando IA de forma estratégica" className="rounded-lg shadow-xl mx-auto" style={{maxWidth: '100%', height: 'auto'}} />
                </div>
            </div>
        </div>
    </section>
) };

const Testimonials: React.FC = () => {
    const testimonialVideos = [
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
                        <i className="fas fa-users text-indigo-600 mr-3"></i>Lo que dicen nuestros graduados
                    </h2>
                    <p className="text-lg text-gray-600">Empresarios que ya están dominando el futuro con IA.</p>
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
                    config: {
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    nombreEmpresa: { type: Type.STRING },
                                    nombreProducto: { type: Type.STRING },
                                    resumen: { type: Type.STRING },
                                    detalles: { type: Type.STRING }
                                },
                                required: ["nombreEmpresa", "nombreProducto", "resumen", "detalles"]
                            }
                        }
                    }
                });

                if (!response.text) {
                    throw new Error("No response from AI");
                }

                const parsedCases = JSON.parse(response.text);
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
                        <i className="fas fa-lightbulb text-indigo-600 mr-3"></i>Ideas de Negocio con IA
                    </h2>
                    <p className="text-lg text-gray-600">Modelos de negocio revolucionarios que exploramos en el taller.</p>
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
                    <p className="text-gray-700">Sábado 8 de agosto de 2026</p>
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
                    <p className="text-gray-700">3 Sábados (8, 15 y 22 de agosto)</p>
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
                    <img src="https://page.gensparksite.com/v1/base64_upload/71325304e9ea728dea4b42b480fe4cf2" alt="Sala de capacitación presencial" className="rounded-lg shadow-lg mx-auto" style={{maxWidth: '100%', height: 'auto'}} />
                </div>
                <div className="w-full md:w-1/2 md:pl-10">
                    <h2 className="text-2xl md:text-3xl font-bold mb-6 text-indigo-800">Taller de Implementación de IA Estratégica</h2>
                    <p className="text-lg mb-6 text-gray-700 leading-relaxed">
                        Mucho más que prompts informales: diseña un plan de acción real para tu empresa. Aunque aprenderás a explotar al máximo plataformas avanzadas de análisis y automatización (incluyendo ChatGPT Plus), este taller está enfocado en <span className="font-bold text-indigo-600">estrategia comercial, optimización operativa, finanzas corporativas, estructuración de equipos eficientes y toma de decisiones comerciales</span> basadas en datos.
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
                        <h2 className="text-2xl font-bold">Enfoque de Negocios y Dirección</h2>
                    </div>
                    
                    <div className="mb-6">
                        <div className="flex items-start mb-4">
                            <span className="text-yellow-300 mr-3">★</span>
                            <div>
                                <h3 className="font-semibold text-lg">Estructura Corporativa Eficiente:</h3>
                                <p>Aprende a diseñar un organigrama de agentes e inteligencias artificiales especializadas para cada departamento directivo.</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start mb-4">
                            <span className="text-yellow-300 mr-3">★</span>
                            <div>
                                <h3 className="font-semibold text-lg">Toma de Decisiones de Alto Nivel:</h3>
                                <p>Domina técnicas de análisis financiero, auditorías complejas y proyecciones de venta audaces con Inteligencia Artificial.</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start">
                            <span className="text-yellow-300 mr-3">★</span>
                            <div>
                                <h3 className="font-semibold text-lg">Optimización Radical del Tiempo:</h3>
                                <p>Sistematiza el negocio para liberar más del 40% de tus horas semanales de procesos operativos obsoletos.</p>
                            </div>
                        </div>
                    </div>
                    
                    <button className="btn-secondary px-6 py-3 rounded-lg font-semibold" onClick={handleCheckoutRedirect}>
                        <i className="fas fa-graduation-cap mr-2"></i>Liderar con IA
                    </button>
                </div>
                
                <div>
                    <div className="flex items-center mb-4">
                        <i className="fas fa-rocket text-2xl text-yellow-300 mr-3"></i>
                        <h2 className="text-2xl font-bold">Valor Estratégico Real</h2>
                    </div>
                    
                    <div className="bg-indigo-900 bg-opacity-50 rounded-lg p-6">
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Análisis estratégico de datos de negocio y auditoría operativa corporativa.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Creación de asistentes autónomos y copilotos de procesos específicos.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Planeación e ingeniería comercial de embudos acelerados con IA.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Taller 100% interactivo: aplica los ejercicios directamente sobre tus archivos de trabajo.</p>
                        </div>
                        <div className="flex items-center mb-4">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Estrategias de automatización integrales para delegar y agilizar la operación diaria.</p>
                        </div>
                        <div className="flex items-center">
                            <i className="fas fa-check-circle text-green-400 mr-3"></i>
                            <p>Integración de herramientas multi-modelos con pensamiento crítico directivo.</p>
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
                        <h2 className="text-2xl font-bold text-gray-800">Calendario Agosto 2026</h2>
                    </div>
                    
                    <div className="card p-6">
                        <div className="flex items-center mb-4 text-indigo-700 font-semibold">
                            <i className="fas fa-calendar-week mr-2"></i>
                            <h3 className="text-lg">Sesiones Prácticas Sabatinas</h3>
                        </div>
                        <div className="space-y-2 mb-4 font-semibold">
                            <p className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> 8 de Agosto</p>
                            <p className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> 15 de Agosto</p>
                            <p className="flex items-center"><i className="fas fa-check text-green-500 mr-2"></i> 22 de Agosto</p>
                        </div>
                        
                        <div className="flex items-center mb-4 text-gray-700">
                            <i className="far fa-clock mr-2"></i>
                            <p className="font-semibold">Horario: 9:00 AM - 11:00 AM</p>
                        </div>
                        
                        <ul className="text-gray-600 mb-4">
                            <li className="mb-2">• Duración: 2 horas intensivas por sesión</li>
                            <li>• Formato: 100% Presencial y Práctico</li>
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
                <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800">Requerimientos Técnicos</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="card overflow-hidden text-center">
                    <div className="h-48 bg-gray-200 relative">
                        <img src="https://images.pexels.com/photos/4468125/pexels-photo-4468125.jpeg?auto=compress&cs=tinysrgb&h=200" alt="Laptop" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3">Tu Computadora</h3>
                        <p className="text-gray-700">Esencial para los ejercicios prácticos y configuraciones de IA.</p>
                    </div>
                </div>
                
                <div className="card overflow-hidden text-center">
                    <div className="h-48 bg-gray-200 relative">
                        <img src="https://images.pexels.com/photos/17887855/pexels-photo-17887855.jpeg?auto=compress&cs=tinysrgb&h=200" alt="Smartphone" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-3">Tu Smartphone</h3>
                        <p className="text-gray-700">Lo usaremos para configurar tus asistentes móviles de voz.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
);

const Instructor: React.FC<CheckoutRedirectProps> = ({ handleCheckoutRedirect }) => (
    <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center md:text-left">
            <div className="flex items-center mb-8 justify-center md:justify-start">
                <i className="fas fa-chalkboard-teacher text-2xl text-indigo-600 mr-3"></i>
                <h2 className="text-2xl font-bold text-gray-800">Tu Instructor</h2>
            </div>
            
            <div className="flex flex-col md:flex-row items-center">
                <div className="w-full md:w-2/5 mb-8 md:mb-0">
                    <div className="relative">
                        <img src="https://page.gensparksite.com/v1/base64_upload/a80642699afce79d2866f1766e2da31e" alt="Giancarlo Muñoz" className="rounded-lg shadow-lg mx-auto" style={{maxWidth: '100%', height: 'auto'}} />
                        <p className="text-xs text-gray-500 mt-2 text-center">Imagen generada con Inteligencia Artificial</p>
                    </div>
                </div>
                
                <div className="w-full md:w-3/5 md:pl-10">
                    <h3 className="text-xl font-bold mb-2">Giancarlo Muñoz</h3>
                    <p className="text-indigo-600 font-semibold mb-4 text-lg">Consultor y Estratega en Implementación de IA de Negocios</p>
                    
                    <p className="text-gray-700 mb-6 leading-relaxed">
                        Giancarlo se especializa en aterrizar la tecnología exponencial en estrategias prácticas de negocio y optimización corporativa para directores y empresarios. En este taller te enseñará no solo la operación técnica, sino cómo convertir la Inteligencia Artificial en el motor de crecimiento, eficiencia y diferenciación de tu organización.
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
                <h2 className="text-2xl font-bold text-gray-800">Términos y Condiciones del Taller</h2>
            </div>
            
            <div className="card p-6">
                <h3 className="text-lg font-bold mb-3 flex items-center">
                    <i className="fas fa-credit-card mr-2 text-indigo-500"></i>
                    Suscripción a ChatGPT
                </h3>
                <p className="text-gray-700 mb-6">
                    Para el taller es <span className="font-bold underline">REQUERIDO</span> tener una suscripción activa a ChatGPT Plus (20 USD/mes, pago directo a OpenAI).
                </p>
                
                <h3 className="text-lg font-bold mb-3 flex items-center">
                    <i className="fas fa-box-open mr-2 text-indigo-500"></i>
                    Inversión Incluye
                </h3>
                <ul className="list-disc pl-5 text-gray-700 mb-6">
                    <li className="mb-2">Entrenamiento presencial intensivo por 3 sábados.</li>
                    <li className="mb-2">Material didáctico y guía de prompts para CEOs.</li>
                    <li className="mb-2">Acceso a red de contactos del taller.</li>
                </ul>
                
                <h3 className="text-lg font-bold mb-3 flex items-center">
                    <i className="fas fa-info-circle mr-2 text-indigo-500"></i>
                    Políticas
                </h3>
                <p className="text-gray-700">
                    Tu pago reserva tu lugar exclusivo. No existen reembolsos por inasistencia parcial o total a las fechas programadas de agosto.
                </p>
            </div>
        </div>
    </section>
);

const Pricing: React.FC<CouponProps & CheckoutRedirectProps & PaymentModeProps & { deadline: Date; isPromoActive: boolean }> = ({ 
    couponCode, setCouponCode, appliedCoupon, couponMessage, handleApplyCoupon, handleCheckoutRedirect, paymentMode, setPaymentMode, deadline, isPromoActive 
}) => {
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleApplyCoupon();
    };

    const isCouponApplied = !!appliedCoupon;

    return (
        <section id="pricing" className="py-16 gradient-bg text-white">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <span className="urgency-badge px-6 py-2 font-bold inline-block mb-4 shadow-lg">
                        <i className="fas fa-fire-alt mr-2"></i>¡SÓLO 5 LUGARES DISPONIBLES!
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Inversión para tu Futuro</h2>
                    <p className="text-xl opacity-90">Elige la modalidad que mejor se adapte a ti</p>
                </div>
                
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden transform transition hover:scale-[1.01]">
                    <div className="bg-indigo-900 text-center py-5">
                        <h3 className="text-xl font-bold">Taller Práctico Presencial (Agosto 2026)</h3>
                    </div>
                    
                    <div className="p-8">
                        {isPromoActive && (
                            <div className="text-center mb-6">
                                <PromoCountdown deadline={deadline} isActive={isPromoActive} />
                            </div>
                        )}
                        {/* Payment Mode Selector in Pricing Section */}
                        <div className="payment-toggle mb-8">
                            <button 
                                className={paymentMode === 'one-time' ? 'active' : ''} 
                                onClick={() => setPaymentMode('one-time')}
                            >
                                Contado ($5,500)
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
                                    <span className="text-2xl font-bold text-gray-400 strikethrough">$5,500 MXN</span>
                                    <div className="flex items-baseline justify-center mt-1">
                                        <span className="text-4xl font-bold text-gray-800">3 pagos de $2,000</span>
                                        <span className="text-gray-500 ml-2">MXN semanales</span>
                                    </div>
                                </div>
                            ) : (appliedCoupon === 'asoc' || appliedCoupon === 'hoteleslc') ? (
                                <>
                                    <span className="text-2xl font-bold text-gray-400 strikethrough mr-3">$5,500</span>
                                    <span className="text-4xl font-bold text-gray-800">$4,950</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                    <span className="discount-tag ml-3">10% OFF</span>
                                </>
                            ) : appliedCoupon === 'soloporhoy' ? (
                                <>
                                    <span className="text-2xl font-bold text-gray-400 strikethrough mr-3">$5,500</span>
                                    <span className="text-4xl font-bold text-gray-800">$4,444</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                    <span className="discount-tag ml-3">PRE-VENTA</span>
                                </>
                            ) : appliedCoupon === 'exalumno' ? (
                                <>
                                    <span className="text-2xl font-bold text-gray-400 strikethrough mr-3">$5,500</span>
                                    <span className="text-4xl font-bold text-gray-800">$4,000</span>
                                    <span className="text-gray-500 ml-1">MXN</span>
                                    <span className="discount-tag ml-3">EXALUMNO</span>
                                </>
                            ) : (
                                <>
                                    <span className="text-4xl font-bold text-gray-800">$5,500</span>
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
                        
                        <ul className="mb-8 text-left space-y-4">
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">3 Sábados de Inmersión Estratégica (8, 15, 22 de agosto)</span></li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">Taller 100% Práctico y Presencial en Smart Spaces Mx</span></li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">Modelos de IA aplicados al crecimiento y operación de tu negocio</span></li>
                            <li className="flex items-center"><i className="fas fa-check-circle text-green-500 mr-3"></i><span className="text-gray-700">Asesoría de estrategia directiva y retroalimentación personalizada</span></li>
                        </ul>
                        
                        <button className="w-full btn-secondary px-6 py-4 rounded-lg font-bold text-lg shadow-xl" onClick={handleCheckoutRedirect}>
                            <i className="fas fa-shopping-cart mr-2"></i>¡Reservar Mi Lugar Ahora!
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer: React.FC = () => (
    <footer className="bg-indigo-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold mb-4">El IAsistente del CEO</h2>
            <p className="mb-6 opacity-80">Taller Práctico Presencial - Agosto 2026</p>
            
            <div className="flex justify-center space-x-6 mb-8">
                <a href="#" className="hover:text-indigo-300 transition text-2xl"><i className="fab fa-facebook-f"></i></a>
                <a href="#" className="hover:text-indigo-300 transition text-2xl"><i className="fab fa-instagram"></i></a>
                <a href="#" className="hover:text-indigo-300 transition text-2xl"><i className="fab fa-linkedin-in"></i></a>
            </div>
            
            <p className="text-indigo-200 text-sm">© 2026 El IAsistente del CEO. Diseñado para transformar negocios.</p>
        </div>
    </footer>
);


const WhatsAppButton: React.FC = () => {
    const phoneNumber = "526242350263";
    const message = encodeURIComponent("hola me interesa el curso del IAsistente pero tengo una duda que es…");
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <a 
            href={whatsappUrl}
            target="_blank" 
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-2xl transition-all hover:scale-110 hover:bg-[#128C7E] group"
            id="whatsapp-floating-button"
        >
            <i className="fab fa-whatsapp text-2xl"></i>
            <span className="hidden md:inline font-bold">Hablar con alguien por WhatsApp</span>
            {/* Visual indicator / notification dot */}
            <span className="absolute top-0 right-0 -mr-1 -mt-1 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-[#25D366]"></span>
            </span>
        </a>
    );
};

const TopPromoBanner: React.FC<{ deadline: Date; isActive: boolean }> = ({ deadline, isActive }) => {
    if (!isActive) return null;
    return (
        <div className="bg-rose-600 text-white font-bold py-2.5 px-4 text-center text-xs md:text-sm shadow-lg flex items-center justify-center space-x-2 relative z-50 animate-pulse cursor-pointer hover:bg-rose-700 transition" onClick={() => {
            const pricingSection = document.getElementById('pricing');
            if (pricingSection) {
                pricingSection.scrollIntoView({ behavior: 'smooth' });
            }
        }}>
            <span>🔥 <span className="underline">¡PREVENTA ESPECIAL ACTIVA!</span> Descuento de pre-venta aplicado automáticamente: paga <strong className="text-yellow-300 font-extrabold">$4,444 MXN</strong> de contado. ¡Consigue este precio antes del 1 de agosto a las 23:00 hrs! ⚡</span>
        </div>
    );
};

// --- Main App Component ---

const PROMO_DEADLINE = new Date('2026-08-01T23:00:00');

const App: React.FC = () => {
  const [couponCode, setCouponCode] = useState('');
  const [paymentMode, setPaymentMode] = useState<'one-time' | 'weekly'>('one-time');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMessage, setCouponMessage] = useState<{ text: string; type: 'success' | 'error' | '' }>({ text: '', type: '' });
  const [isPromoActive, setIsPromoActive] = useState(new Date() < PROMO_DEADLINE);

  // Automatic application of SOLOPORHOY if active and premium mode is one-time
  useEffect(() => {
    if (isPromoActive && paymentMode === 'one-time' && !appliedCoupon) {
        setAppliedCoupon('soloporhoy');
        setCouponMessage({ text: '¡Precio de PRE-VENTA aplicado automáticamente ($4,444 MXN)!', type: 'success' });
    }
  }, [isPromoActive, paymentMode, appliedCoupon]);

  // Check deadline every minute
  useEffect(() => {
    const checkTimer = setInterval(() => {
        const active = new Date() < PROMO_DEADLINE;
        if (active !== isPromoActive) {
            setIsPromoActive(active);
            if (!active && appliedCoupon === 'soloporhoy') {
                setAppliedCoupon(null);
                setCouponMessage({ text: '', type: '' });
            }
        }
    }, 60000);
    return () => clearInterval(checkTimer);
  }, [isPromoActive, appliedCoupon]);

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
      
      if (code === 'asoc') {
          setAppliedCoupon('asoc');
          setCouponMessage({ text: '¡Cupón ASOC aplicado! Inversión final: $4,950 MXN.', type: 'success' });
      } else if (code === 'hoteleslc') {
          setAppliedCoupon('hoteleslc');
          setCouponMessage({ text: '¡Cupón HOTELESLC aplicado! Inversión final: $4,950 MXN.', type: 'success' });
      } else if (code === 'soloporhoy') {
          if (isPromoActive) {
              setAppliedCoupon('soloporhoy');
              setCouponMessage({ text: '¡Cupón SOLOPORHOY aplicado! Inversión final: $4,444 MXN.', type: 'success' });
          } else {
              setCouponMessage({ text: 'Código no válido, esta promoción terminó el 1 de agosto de 2026 a las 23:00 hrs.', type: 'error' });
          }
      } else if (code === 'exalumno') {
          setAppliedCoupon('exalumno');
          setCouponMessage({ text: '¡Cupón EXALUMNO aplicado! Inversión final: $4,000 MXN.', type: 'success' });
      } else {
          setCouponMessage({ text: 'Código de cupón inválido o expirado.', type: 'error' });
      }
  };

  const handleCheckoutRedirect = () => {
    // Facebook Pixel tracking - InitiateCheckout
    if (typeof (window as any).fbq === 'function') {
        (window as any).fbq('track', 'InitiateCheckout');
    }

    if (paymentMode === 'weekly') {
        // Link to the weekly payment subscription ($2,000 x 3)
        window.location.href = 'https://www.mercadopago.com.mx/subscriptions/checkout?preapproval_plan_id=bfe4285c38fc4a029dd7a8f394d5731b';
    } else {
        // Handle one-time payment redirects
        if (appliedCoupon === 'asoc' || appliedCoupon === 'hoteleslc') {
            window.location.href = 'https://mpago.la/2U6Xha3';
        } else if (appliedCoupon === 'soloporhoy') {
            window.location.href = 'https://mpago.la/2LHVdwA';
        } else if (appliedCoupon === 'exalumno') {
            window.location.href = 'https://mpago.la/1hAPpg4';
        } else {
            // Default $5,500 One-time Link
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
      <TopPromoBanner deadline={PROMO_DEADLINE} isActive={isPromoActive} />
      <Hero 
        {...couponProps} 
        handleCheckoutRedirect={handleCheckoutRedirect} 
        paymentMode={paymentMode} 
        setPaymentMode={setPaymentMode} 
        deadline={PROMO_DEADLINE}
        isPromoActive={isPromoActive}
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
        deadline={PROMO_DEADLINE}
        isPromoActive={isPromoActive}
      />
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;