import React, { useState, useEffect, useRef } from 'react';
import {
    Search,
    Compass,
    FlaskConical,
    Briefcase,
    Megaphone,
    Sparkles,
    Bot,
    TrendingUp,
    Laptop,
    Leaf,
    ExternalLink,
    ChevronRight,
    FileText,
    X,
    MapPin,
    Box,
    Layers
} from 'lucide-react';

const theme = {
    primary: '#eb671b',
    primaryLight: '#ff8a43',
};

// --- DATOS ACTUALIZADOS SEGÚN EL PDF ---
const initialProjects = [
    { id: 1, name: 'Safari Tras las Sierras', url: 'https://safaritraslassierras.com.ar/', type: 'Eventos', icon: Compass, description: 'Branding, plataforma integral de inscripciones y seguimiento en tiempo real del evento.' },
    { id: 2, name: 'Valle Fértil', url: 'https://vf.plotcenter.com.ar/', type: 'Desarrollo Web', icon: Leaf, description: 'Sitio web turístico e institucional para revalorizar el destino y agilizar trámites del municipio.' },
    { id: 3, name: 'Acer Go', url: 'https://acergo.plotcenter.com.ar/', type: 'Branding', icon: Laptop, description: 'Identidad e infraestructura visual para hub inmobiliario estratégico.' },
    { id: 4, name: 'Campaña Vía Pública SJ', url: 'https://ideas.plotcenter.com.ar/', type: 'Vía Pública', icon: MapPin, description: 'Campaña disruptiva en San Juan montada en 48hs con alto impacto visual y medición QR.' },
    { id: 5, name: 'Fiesta Nacional del Sol', url: 'https://plotcenter.com.ar/stand/', type: 'Stands', icon: Box, description: 'Planificación, montaje y desmontaje de stands con altos estándares de seguridad y diseño.' },
    { id: 6, name: 'Rubia', url: 'https://rubia.plotcenter.com.ar/', type: 'Desarrollo Web', icon: Sparkles, description: 'Portal web moderno y deslumbrante del proyecto Rubia.' },
    { id: 7, name: 'AI Tools', url: 'https://aitools.plotcenter.com.ar/', type: 'Desarrollo Web', icon: Bot, description: 'Colección de herramientas revolucionarias impulsadas por Inteligencia Artificial.' },
    { id: 8, name: 'Agencia de Inversiones', url: 'https://inversiones.plotcenter.com.ar/', type: 'Desarrollo Web', icon: TrendingUp, description: 'Plataforma robusta para la gestión y captación de la agencia de inversiones.' },
    { id: 9, name: 'Plot Lab', url: 'https://plotrello.vercel.app/', type: 'Desarrollo Web', icon: FlaskConical, description: 'Laboratorio de ideas, experimentación y gestión ágil de proyectos internos.' },
];

const categories = ['Todos', 'Desarrollo Web', 'Eventos', 'Vía Pública', 'Stands', 'Branding'];

// --- COMPONENTE MAGNETIC ---
const Magnetic = ({ children }) => {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
    };

    const reset = () => { setPosition({ x: 0, y: 0 }); };

    return (
        <div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            style={{
                transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
                transition: position.x === 0 ? 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.1s ease-out'
            }}
            className="inline-block"
        >
            {children}
        </div>
    );
};

// --- COMPONENTE CURSOR PERSONALIZADO ---
const CustomCursor = () => {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia("(pointer: coarse)").matches) return;

        const onMouseMove = (e) => {
            if (dotRef.current) {
                dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            }
            if (ringRef.current) {
                ringRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
            }
        };

        const onMouseOver = (e) => {
            const target = e.target;
            const isHover = target.closest('a') || target.closest('input') || target.closest('button') || target.closest('.magnetic-trigger');
            
            if (ringRef.current && dotRef.current) {
                const ringInner = ringRef.current.firstChild;
                const dotInner = dotRef.current.firstChild;
                
                if (isHover) {
                    ringInner.classList.add('border-[#eb671b]/80', 'bg-[#eb671b]/10', 'scale-150', 'shadow-[0_0_20px_rgba(235,103,27,0.3)]', 'backdrop-blur-[1px]');
                    ringInner.classList.remove('border-white/30', 'scale-100');
                    
                    dotInner.classList.add('scale-0', 'opacity-0');
                    dotInner.classList.remove('scale-100', 'opacity-100');
                } else {
                    ringInner.classList.remove('border-[#eb671b]/80', 'bg-[#eb671b]/10', 'scale-150', 'shadow-[0_0_20px_rgba(235,103,27,0.3)]', 'backdrop-blur-[1px]');
                    ringInner.classList.add('border-white/30', 'scale-100');
                    
                    dotInner.classList.remove('scale-0', 'opacity-0');
                    dotInner.classList.add('scale-100', 'opacity-100');
                }
            }
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseover', onMouseOver);
        document.body.style.cursor = 'none';

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseover', onMouseOver);
            document.body.style.cursor = 'auto';
        };
    }, []);

    return (
        <div className="custom-cursor pointer-events-none fixed inset-0 z-[9999] overflow-visible">
            {/* Anillo exterior fluido (Efecto trailing) */}
            <div 
                ref={ringRef} 
                className="absolute top-0 left-0 transition-transform duration-100 ease-out will-change-transform"
            >
                <div className="w-10 h-10 -ml-5 -mt-5 rounded-full border transition-all duration-300 ease-out flex items-center justify-center border-white/30 scale-100" />
            </div>
            
            {/* Punto interior sólido (Movimiento instantáneo) */}
            <div 
                ref={dotRef} 
                className="absolute top-0 left-0 will-change-transform"
            >
                <div className="w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#eb671b] shadow-[0_0_8px_#eb671b] transition-all duration-300 scale-100 opacity-100" />
            </div>
        </div>
    );
};

// --- COMPONENTE THREE.JS ---
const ThreeBackground = () => {
    const mountRef = useRef(null);

    useEffect(() => {
        let scene, camera, renderer, particles, wireframeIco, ring1, ring2, innerCore, pointLight;
        let animationFrameId;

        const initThree = () => {
            const THREE = window.THREE;
            if (!THREE || !mountRef.current) return;
            mountRef.current.innerHTML = '';

            scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0x030303, 0.02);

            camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            camera.position.z = 40;

            renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            mountRef.current.appendChild(renderer.domElement);

            const mainGroup = new THREE.Group();
            scene.add(mainGroup);

            // Luces Dinámicas
            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
            scene.add(ambientLight);
            
            pointLight = new THREE.PointLight(0xeb671b, 5, 100);
            pointLight.position.set(10, 10, 10);
            scene.add(pointLight);
            
            const blueLight = new THREE.PointLight(0x3366ff, 3, 100);
            blueLight.position.set(-10, -10, -10);
            scene.add(blueLight);

            // Textura Generada Proceduralmente (Bokeh Glow)
            const getCircleTexture = () => {
                const canvas = document.createElement('canvas');
                canvas.width = 64; canvas.height = 64;
                const context = canvas.getContext('2d');
                const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
                gradient.addColorStop(0, 'rgba(255,255,255,1)');
                gradient.addColorStop(0.2, 'rgba(235,103,27,1)');
                gradient.addColorStop(0.6, 'rgba(235,103,27,0.2)');
                gradient.addColorStop(1, 'rgba(0,0,0,0)');
                context.fillStyle = gradient;
                context.fillRect(0, 0, 64, 64);
                const texture = new THREE.Texture(canvas);
                texture.needsUpdate = true;
                return texture;
            };

            // Partículas Volumétricas
            const particlesGeo = new THREE.BufferGeometry();
            const particlesCount = 800;
            const posArray = new Float32Array(particlesCount * 3);
            for (let i = 0; i < particlesCount * 3; i++) {
                posArray[i] = (Math.random() - 0.5) * 200;
            }
            particlesGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

            const particlesMat = new THREE.PointsMaterial({
                size: 2.5,
                map: getCircleTexture(),
                transparent: true,
                opacity: 0.8,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            particles = new THREE.Points(particlesGeo, particlesMat);
            mainGroup.add(particles);

            // Núcleo Interior (Material Metálico/Cristal)
            const innerGeo = new THREE.IcosahedronGeometry(12, 2);
            const innerMat = new THREE.MeshStandardMaterial({
                color: 0x1a1a1a,
                roughness: 0.2,
                metalness: 0.8,
                wireframe: false
            });
            innerCore = new THREE.Mesh(innerGeo, innerMat);
            mainGroup.add(innerCore);

            // Icosaedro Exterior (Estructura de Energía)
            const icoGeo = new THREE.IcosahedronGeometry(15, 1);
            const icoMat = new THREE.MeshBasicMaterial({
                color: 0xeb671b,
                wireframe: true,
                transparent: true,
                opacity: 0.3,
                blending: THREE.AdditiveBlending
            });
            wireframeIco = new THREE.Mesh(icoGeo, icoMat);
            mainGroup.add(wireframeIco);
            
            // Órbitas / Ecosistema (Plexus/Rings)
            const torusGeo1 = new THREE.TorusGeometry(22, 0.05, 32, 100);
            const torusGeo2 = new THREE.TorusGeometry(28, 0.08, 32, 100);
            const torusMat = new THREE.MeshBasicMaterial({ color: 0xeb671b, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending });
            
            ring1 = new THREE.Mesh(torusGeo1, torusMat);
            ring2 = new THREE.Mesh(torusGeo2, torusMat);
            ring1.rotation.x = Math.PI / 2.2;
            ring2.rotation.y = Math.PI / 3;
            mainGroup.add(ring1);
            mainGroup.add(ring2);

            let scrollY = window.scrollY;
            let targetScrollY = window.scrollY;
            let mouseX = 0;
            let mouseY = 0;
            let targetMouseX = 0;
            let targetMouseY = 0;

            const onScroll = () => { targetScrollY = window.scrollY; };
            const onMouseMove = (e) => {
                targetMouseX = (e.clientX / window.innerWidth) - 0.5;
                targetMouseY = (e.clientY / window.innerHeight) - 0.5;
            };

            window.addEventListener('scroll', onScroll);
            window.addEventListener('mousemove', onMouseMove);

            const animate = () => {
                animationFrameId = requestAnimationFrame(animate);
                const time = Date.now() * 0.001;

                scrollY += (targetScrollY - scrollY) * 0.05;
                mouseX += (targetMouseX - mouseX) * 0.05;
                mouseY += (targetMouseY - mouseY) * 0.05;

                // Animaciones Fluidas
                mainGroup.rotation.y = scrollY * 0.001 + (time * 0.05);
                particles.rotation.y = time * 0.02;
                particles.rotation.x = time * 0.01;
                
                ring1.rotation.y = time * 0.2;
                ring2.rotation.x = time * 0.15;
                
                wireframeIco.scale.setScalar(1 + Math.sin(time * 2) * 0.03);
                innerCore.rotation.y = -time * 0.1;
                
                // Luz que orbita para revelar el metal
                pointLight.position.x = Math.sin(time) * 20;
                pointLight.position.z = Math.cos(time) * 20;

                camera.position.y = -(scrollY * 0.02);
                camera.position.x = mouseX * 15;
                camera.position.z = 40 + (mouseY * 10);
                camera.lookAt(scene.position);
                
                renderer.render(scene, camera);
            };
            animate();

            const onResize = () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            };
            window.addEventListener('resize', onResize);

            return () => {
                window.removeEventListener('scroll', onScroll);
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('resize', onResize);
                cancelAnimationFrame(animationFrameId);
                if (mountRef.current) mountRef.current.innerHTML = '';
            };
        };

        if (!window.THREE) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
            script.onload = initThree;
            document.body.appendChild(script);
        } else {
            initThree();
        }
    }, []);

    return (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-80 transition-opacity duration-1000">
            {/* Atmósfera de Luz y Sombra detrás de los gráficos */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#eb671b]/15 via-[#030303]/80 to-[#030303] z-[-1]" />
            <div ref={mountRef} className="w-full h-full mix-blend-screen" />
        </div>
    );
};


// --- COMPONENTE DE TARJETA ---
const ProjectCard = ({ project, index }) => {
    const containerRef = useRef(null);
    const cardRef = useRef(null);

    const [isVisible, setIsVisible] = useState(false);
    const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    const [isHovered, setIsHovered] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const Icon = project.icon;

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1, rootMargin: '50px' }
        );

        if (containerRef.current) observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, []);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        setMousePos({ x, y });

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`);
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
        setIsHovered(false);
        setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    };

    return (
        <div
            ref={containerRef}
            className={`transition-all duration-1000 ease-[cubic-bezier(0.2,0.8,0.2,1)] transform h-full ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-32 scale-95'}`}
            style={{ transitionDelay: `${(index % 3) * 150}ms` }}
        >
            <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="group block relative rounded-[2rem] overflow-hidden h-full cursor-none transform-gpu"
                style={{
                    transformStyle: 'preserve-3d',
                    transform: transform,
                    transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.6s cubic-bezier(0.2,0.8,0.2,1)'
                }}
            >
                {/* Borde dinámico gradient Premium */}
                <div className="absolute inset-0 p-[1px] rounded-[2rem] bg-gradient-to-br from-white/20 via-white/5 to-white/10 group-hover:from-[#eb671b]/60 group-hover:via-[#eb671b]/20 group-hover:to-transparent transition-all duration-700 pointer-events-none z-0"></div>

                {/* Fondo Oscuro Refractante */}
                <div className="absolute inset-[1px] rounded-[calc(2rem-1px)] bg-[#080808]/80 backdrop-blur-3xl z-0"></div>

                {/* Spotlight Efecto Vercel en el Hover */}
                <div 
                    className="absolute inset-[1px] rounded-[calc(2rem-1px)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
                    style={{ background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(235,103,27,0.15), transparent 40%)` }}
                ></div>

                {/* Contenido Real */}
                <div className="relative z-10 p-8 h-full flex flex-col">
                    <div className="relative z-10 flex justify-between items-start mb-8 transform translate-z-[30px]">
                        <div className={`p-4 rounded-2xl transition-all duration-700 border ${isHovered ? 'bg-[#eb671b]/15 border-[#eb671b]/50 shadow-[0_0_40px_rgba(235,103,27,0.3)]' : 'bg-white/5 border-white/10'}`}>
                            <Icon className={`h-8 w-8 transition-colors duration-700 ${isHovered ? 'text-[#eb671b]' : 'text-zinc-500'}`} />
                        </div>
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center border transition-all duration-700 ${isHovered ? 'bg-[#eb671b] border-[#eb671b] shadow-[0_0_20px_rgba(235,103,27,0.5)] rotate-45' : 'bg-white/5 border-white/10 rotate-0'}`}>
                            <ExternalLink className={`h-4 w-4 transition-all duration-700 ${isHovered ? 'text-white' : 'text-zinc-600'}`} />
                        </div>
                    </div>

                    <div className="relative z-10 transform translate-z-[40px] flex flex-col flex-grow">
                        <span className={`w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border transition-colors duration-700 ${isHovered ? 'bg-[#eb671b]/20 text-[#eb671b] border-[#eb671b]/40' : 'bg-white/5 text-zinc-500 border-white/10'}`}>
                            {project.type}
                        </span>

                        <h3 className={`text-2xl font-black mb-4 transition-all duration-700 ${isHovered ? 'text-white' : 'text-zinc-200'}`}>
                            {project.name}
                        </h3>

                        <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-light flex-grow">
                            {project.description}
                        </p>

                        <div className="flex items-center text-sm font-semibold mt-auto pt-6 border-t border-white/10">
                            <span className={`transition-colors duration-500 ${isHovered ? 'text-[#eb671b]' : 'text-zinc-500'}`}>
                                Explorar Proyecto
                            </span>
                            <ChevronRight className={`h-4 w-4 ml-2 transition-all duration-500 ${isHovered ? 'translate-x-2 text-[#eb671b]' : 'text-zinc-600'}`} />
                        </div>
                    </div>
                </div>
            </a>
        </div>
    );
};


// --- APLICACIÓN PRINCIPAL ---
export default function App() {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [mounted, setMounted] = useState(false);
    const [activePdf, setActivePdf] = useState(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isPreloading, setIsPreloading] = useState(true);
    const [loadingProgress, setLoadingProgress] = useState(0);
    const loadingTexts = ['Inicializando Ecosistema Visual', 'Sincronizando Nodos', 'Renderizando Modelos 3D', 'Optimizando Sombras', 'Infraestructura Lista'];
    const [loadingText, setLoadingText] = useState(loadingTexts[0]);

    // Efecto Preloader
    useEffect(() => {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 8) + 2;
            if (progress >= 100) {
                progress = 100;
                setLoadingText(loadingTexts[4]);
                clearInterval(interval);
                setTimeout(() => setIsPreloading(false), 800);
            } else {
                setLoadingText(loadingTexts[Math.floor((progress / 100) * 4)]);
            }
            setLoadingProgress(progress);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    // Efectos de Scroll y Montaje
    useEffect(() => {
        if (!isPreloading) {
            setTimeout(() => setMounted(true), 100);
        }

        document.documentElement.style.scrollBehavior = 'smooth';

        const handleScroll = () => {
            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scroll = `${totalScroll / windowHeight}`;
            setScrollProgress(scroll);
        }

        window.addEventListener('scroll', handleScroll);
        return () => {
            document.documentElement.style.scrollBehavior = 'auto';
            document.body.style.cursor = 'auto';
            window.removeEventListener('scroll', handleScroll);
        }
    }, [isPreloading]);

    const filteredProjects = initialProjects.filter((project) => {
        const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'Todos' || project.type === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="min-h-screen bg-[#030303] text-white font-sans selection:bg-[#eb671b] selection:text-white relative overflow-x-hidden">

            {/* PANTALLA DE CARGA (PRELOADER) */}
            <div className={`fixed inset-0 z-[99999] bg-[#030303] flex flex-col items-center justify-center transition-transform duration-1000 ease-[cubic-bezier(0.7,0,0.3,1)] ${isPreloading ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="flex flex-col items-center">
                    <div className="w-20 h-20 border-2 border-white/5 border-t-[#eb671b] border-r-[#eb671b]/50 rounded-full animate-spin mb-10 shadow-[0_0_30px_rgba(235,103,27,0.2)]"></div>
                    <div className="text-[12rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-transparent leading-none drop-shadow-2xl">
                        {loadingProgress}
                        <span className="text-4xl text-[#eb671b]">%</span>
                    </div>
                    <p className="text-[#eb671b] uppercase tracking-[0.4em] text-xs mt-6 font-bold">{loadingText}</p>
                </div>
            </div>

            <div className="noise-bg" />
            <CustomCursor />

            <style>{`
        .text-gradient {
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          background-image: linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%);
          filter: drop-shadow(0 0 20px rgba(255,255,255,0.1));
        }
        @keyframes gradientShimmer {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .text-gradient-primary {
          background-clip: text;
          -webkit-background-clip: text;
          color: transparent;
          background-image: linear-gradient(270deg, ${theme.primaryLight}, ${theme.primary}, #ffb077, ${theme.primary});
          background-size: 300% 300%;
          animation: gradientShimmer 6s ease-in-out infinite;
          filter: drop-shadow(0 0 25px rgba(235,103,27,0.4));
        }
        .noise-bg {
          position: fixed;
          top: 0; left: 0; width: 100vw; height: 100vh;
          pointer-events: none;
          z-index: 9998;
          opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.8'/%3E%3C/svg%3E");
        }
        .stagger-text {
          display: inline-block;
          opacity: 0;
          transform: translateY(20px);
          animation: textReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes textReveal {
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        .animation-fadeIn {
          animation: fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        a, button, input, .magnetic-trigger { cursor: none !important; }
        @media (pointer: coarse) {
          .custom-cursor { display: none !important; }
          a, button, input, .magnetic-trigger { cursor: auto !important; }
        }
        /* Scrollbar styling */
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #030303; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #eb671b; }
      `}</style>

            {/* BARRA DE PROGRESO DE LECTURA */}
            <div
                className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#eb671b] to-[#ff8a43] z-[100] origin-left shadow-[0_0_10px_#eb671b]"
                style={{ transform: `scaleX(${scrollProgress})`, width: '100%' }}
            />

            <ThreeBackground />

            <nav className="fixed top-0 w-full z-50 bg-[#030303]/40 backdrop-blur-xl border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-center">
                    <Magnetic>
                        <div className="relative group magnetic-trigger" onClick={() => window.scrollTo(0, 0)}>
                            <div className="absolute inset-0 bg-[#eb671b] blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-700 rounded-full"></div>
                            <img
                                src="http://plotcenter.com.ar/wp-content/uploads/2024/10/LOGO-PLOT-FOOTER_Mesa-de-trabajo-1.png"
                                alt="Plot Center Logo"
                                className="h-12 w-auto object-contain relative z-10 transition-transform duration-700 group-hover:scale-110"
                            />
                        </div>
                    </Magnetic>
                </div>
            </nav>

            <header className="relative pt-[25vh] pb-24 px-6 z-10 flex flex-col items-center min-h-[80vh]">
                <div className="max-w-5xl mx-auto text-center w-full">
                    <div className={`transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>

                        <Magnetic>
                            <div className="magnetic-trigger inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-black/40 text-zinc-300 text-sm font-medium mb-10 backdrop-blur-md shadow-2xl hover:border-[#eb671b]/50 transition-colors">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#eb671b] opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#eb671b]"></span>
                                </span>
                                Ecosistema de Comunicación
                            </div>
                        </Magnetic>

                        <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-black tracking-tight mb-8 leading-[1.1]">
                            <span className="text-gradient stagger-text inline-block" style={{ animationDelay: '0.2s' }}>Desarrollo &</span> <br />
                            <span className="text-gradient-primary stagger-text inline-block transform hover:scale-[1.02] transition-transform duration-700 cursor-default" style={{ animationDelay: '0.4s' }}>Estrategia Visual</span>
                        </h1>

                        <p className="text-lg md:text-xl text-zinc-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed stagger-text" style={{ animationDelay: '0.6s' }}>
                            Desde plataformas digitales inmersivas hasta intervenciones de alto impacto en la vía pública y montaje de stands. Construimos ecosistemas integrales.
                        </p>

                        <div className="mb-16 stagger-text flex flex-col sm:flex-row gap-4 justify-center items-center" style={{ animationDelay: '0.7s' }}>
                            <Magnetic>
                                <button
                                    onClick={() => {
                                        const projectsSection = document.getElementById('proyectos');
                                        projectsSection?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="magnetic-trigger px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold tracking-wide hover:bg-white/10 transition-all duration-300"
                                >
                                    Explorar Casos
                                </button>
                            </Magnetic>
                            <Magnetic>
                                <button
                                    onClick={() => setActivePdf('presentacion')}
                                    className="magnetic-trigger inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold tracking-wide hover:bg-white/10 transition-all duration-300"
                                >
                                    <FileText className="h-5 w-5" />
                                    Ver Presentación
                                </button>
                            </Magnetic>
                            <Magnetic>
                                <button
                                    onClick={() => setActivePdf('mineria')}
                                    className="magnetic-trigger inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#eb671b] text-white font-bold tracking-wide hover:bg-[#ff8a43] transition-all duration-300 shadow-[0_0_30px_rgba(235,103,27,0.3)] hover:shadow-[0_0_50px_rgba(235,103,27,0.5)]"
                                >
                                    <FileText className="h-5 w-5" />
                                    Catálogo de Minería
                                </button>
                            </Magnetic>
                        </div>
                    </div>

                    {/* Sistema de Búsqueda y Filtros */}
                    <div id="proyectos" className={`w-full transition-all duration-1000 transform ${mounted ? 'translate-y-0 opacity-100 delay-[800ms]' : 'translate-y-12 opacity-0'}`}>

                        {/* Buscador */}
                        <Magnetic>
                            <div className="magnetic-trigger relative max-w-2xl mx-auto group mb-8">
                                <div className="absolute -inset-1 bg-gradient-to-r from-[#eb671b]/0 via-[#eb671b]/20 to-[#eb671b]/0 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700"></div>
                                <div className="relative flex items-center bg-[#0c0c0c]/80 backdrop-blur-xl rounded-full overflow-hidden border border-white/10 shadow-2xl focus-within:border-[#eb671b]/50 focus-within:shadow-[0_0_40px_rgba(235,103,27,0.15)] transition-all duration-500">
                                    <div className="pl-8 pr-3">
                                        <Search className="h-6 w-6 text-zinc-500 group-focus-within:text-[#eb671b] transition-colors duration-500" />
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="Buscar proyecto..."
                                        className="w-full py-5 pr-8 bg-transparent text-white placeholder-zinc-600 focus:outline-none text-lg font-light tracking-wide cursor-none"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                        </Magnetic>

                        {/* Categorías (Píldoras) */}
                        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`magnetic-trigger px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === cat
                                        ? 'bg-[#eb671b] border-[#eb671b] text-white shadow-[0_0_20px_rgba(235,103,27,0.4)]'
                                        : 'bg-white/5 border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 pb-40 relative z-10 pt-10">
                {filteredProjects.length === 0 ? (
                    <div className="text-center py-32 bg-black/40 backdrop-blur-xl rounded-[3rem] border border-white/5 max-w-2xl mx-auto">
                        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-[#030303] mb-8 shadow-[0_0_50px_rgba(235,103,27,0.1)] border border-[#eb671b]/20">
                            <Layers className="h-10 w-10 text-[#eb671b]" />
                        </div>
                        <h3 className="text-3xl font-black text-white mb-4 tracking-tight">Sin resultados</h3>
                        <p className="text-zinc-500 text-lg font-light">Intenta buscar con otras palabras o selecciona la categoría "Todos".</p>
                        <button
                            onClick={() => { setSearchTerm(''); setActiveCategory('Todos'); }}
                            className="mt-8 text-[#eb671b] hover:text-white underline transition-colors magnetic-trigger"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 perspective-[2000px]">
                        {filteredProjects.map((project, index) => (
                            <ProjectCard key={project.id} project={project} index={index} />
                        ))}
                    </div>
                )}
            </main>

            <footer className="relative z-10 border-t border-white/5 bg-[#000000]/80 backdrop-blur-lg">
                <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center justify-center gap-8 text-center">
                    <Magnetic>
                        <img
                            src="http://plotcenter.com.ar/wp-content/uploads/2024/10/LOGO-PLOT-FOOTER_Mesa-de-trabajo-1.png"
                            alt="Plot Center Logo"
                            className="magnetic-trigger h-10 w-auto opacity-30 hover:opacity-100 hover:scale-110 transition-all duration-700 filter grayscale hover:grayscale-0"
                            onClick={() => window.scrollTo(0, 0)}
                        />
                    </Magnetic>
                    <p className="text-zinc-600 text-sm font-light tracking-wide">
                        © {new Date().getFullYear()} Plot Center. Todos los derechos reservados.
                    </p>
                </div>
            </footer>

            {activePdf && (
                <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#000000] animation-fadeIn">
                    <div className="relative w-full h-full flex flex-col">
                        <div className="flex justify-between items-center p-4 md:px-8 border-b border-white/10 bg-[#0c0c0c] z-10">
                            <h3 className="text-white font-bold flex items-center gap-3 text-lg md:text-xl">
                                <FileText className="h-6 w-6 text-[#eb671b]" />
                                {activePdf === 'presentacion' ? 'Desarrollo de Proyectos - Plot Center' : 'Catálogo de Minería 2026 - Plot Center'}
                            </h3>
                            <button
                                onClick={() => setActivePdf(null)}
                                className="p-3 bg-white/5 hover:bg-[#eb671b] hover:scale-110 active:scale-95 rounded-full transition-all duration-300 group magnetic-trigger shadow-lg hover:shadow-[0_0_20px_rgba(235,103,27,0.5)]"
                                aria-label="Cerrar PDF"
                            >
                                <X className="h-6 w-6 text-zinc-400 group-hover:text-white transition-colors" />
                            </button>
                        </div>

                        <div className="flex-1 w-full bg-zinc-900/80 relative">
                            <object
                                data={activePdf === 'presentacion' ? '/presentacion.pdf' : '/CATALOGO MINERIA 2026 - PLOT CENTER03.pdf'}
                                type="application/pdf"
                                className="w-full h-full absolute inset-0 z-0"
                            >
                                <div className="flex flex-col items-center justify-center h-full text-zinc-400 p-8 text-center bg-[#0c0c0c]">
                                    <FileText className="h-16 w-16 mb-6 text-zinc-600" />
                                    <p className="text-2xl text-white font-bold mb-3">El PDF no se puede visualizar en este entorno.</p>
                                    <p className="max-w-md mx-auto text-lg leading-relaxed">
                                        No pudimos cargar el documento <b>{activePdf === 'presentacion' ? 'presentacion.pdf' : 'CATALOGO MINERIA 2026 - PLOT CENTER03.pdf'}</b>.
                                    </p>
                                </div>
                            </object>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}