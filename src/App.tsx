import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Check, 
  Sparkles, 
  Heart, 
  Activity, 
  DollarSign, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  ArrowRight, 
  Instagram, 
  MapPin, 
  Award, 
  Settings,
  Star,
  ShieldCheck,
  UserCheck,
  Clock,
  ExternalLink
} from "lucide-react";
import { EXPERT_INFO, GALLERY_IMAGES, TRUST_REASONS, STEPS } from "./data";

export default function App() {
  // Configurable states, stored in localStorage so it persists for the expert to customize
  const [instagramLink, setInstagramLink] = useState(() => {
    return localStorage.getItem("renata_instagram_link") || "https://www.instagram.com/drarenataacolombo?igsh=MXV5ZmIzd2ZjN2c5ZQ%3D%3D";
  });
  const [expertCity, setExpertCity] = useState(() => {
    return localStorage.getItem("renata_city") || "Porto Alegre - RS";
  });
  const [addressDetail, setAddressDetail] = useState(() => {
    return localStorage.getItem("renata_address") || "Av. Nilo Peçanha, Três Figueiras (Consultório Premium)";
  });

  const [showConfig, setShowConfig] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<"all" | "results" | "routine">("all");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const [showFloatingCta, setShowFloatingCta] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowFloatingCta(true);
      } else {
        setShowFloatingCta(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Persists configuration changes
  const saveConfig = () => {
    localStorage.setItem("renata_instagram_link", instagramLink);
    localStorage.setItem("renata_city", expertCity);
    localStorage.setItem("renata_address", addressDetail);
    setShowConfig(false);
  };

  // Quick reset config
  const resetConfig = () => {
    setInstagramLink("https://www.instagram.com/drarenataacolombo?igsh=MXV5ZmIzd2ZjN2c5ZQ%3D%3D");
    setExpertCity("Porto Alegre - RS");
    setAddressDetail("Av. Nilo Peçanha, Três Figueiras (Consultório Premium)");
    localStorage.clear();
  };

  // Image category filtering
  const filteredImages = GALLERY_IMAGES.filter(img => {
    if (selectedCategory === "all") return true;
    return img.category === selectedCategory;
  });

  // Navigation to next/previous in lightbox
  const navigateLightbox = (direction: "next" | "prev") => {
    if (activeImageIndex === null) return;
    if (direction === "next") {
      const nextIndex = (activeImageIndex + 1) % filteredImages.length;
      setActiveImageIndex(nextIndex);
    } else {
      const prevIndex = (activeImageIndex - 1 + filteredImages.length) % filteredImages.length;
      setActiveImageIndex(prevIndex);
    }
  };

  // Keyboard support for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeImageIndex === null) return;
      if (e.key === "Escape") setActiveImageIndex(null);
      if (e.key === "ArrowRight") navigateLightbox("next");
      if (e.key === "ArrowLeft") navigateLightbox("prev");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImageIndex, filteredImages]);

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#22211F] antialiased overflow-x-hidden relative font-sans">
      
      {/* Control Drawer Container */}
      <AnimatePresence>
        {showConfig && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-[#1C1F1F] text-[#EBE6DD] p-6 border-b border-[#C5A880]/30 shadow-2xl relative z-50 max-w-lg mx-auto rounded-b-2xl"
          >
            <div className="flex justify-between items-center mb-4 border-b border-[#2D3131] pb-3">
              <h3 className="text-base font-serif font-semibold text-[#C5A880] tracking-wide flex items-center gap-2">
                <Settings className="h-4 w-4 text-[#C5A880]" />
                Painel do Profissional (Dra. Renata)
              </h3>
              <button onClick={() => setShowConfig(false)} className="text-gray-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Modifique o link principal de destino dos botões da landing page para personalizar conforme suas redes.
            </p>

            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#C5A880] mb-1">
                  Link de Destino dos Botões (Instagram / Contato)
                </label>
                <input 
                  type="text" 
                  value={instagramLink} 
                  onChange={(e) => setInstagramLink(e.target.value)}
                  placeholder="https://instagram.com/..." 
                  className="w-full bg-[#131515] border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#C5A880] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#C5A880] mb-1">Cidade / Estado</label>
                <input 
                  type="text" 
                  value={expertCity} 
                  onChange={(e) => setExpertCity(e.target.value)}
                  placeholder="Ex: Porto Alegre - RS" 
                  className="w-full bg-[#131515] border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#C5A880] text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#C5A880] mb-1">Endereço do Consultório</label>
                <input 
                  type="text" 
                  value={addressDetail} 
                  onChange={(e) => setAddressDetail(e.target.value)}
                  placeholder="Ex: Três Figueiras, Porto Alegre" 
                  className="w-full bg-[#131515] border border-gray-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-[#C5A880] text-sm"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button 
                  onClick={saveConfig}
                  className="flex-1 bg-[#C5A880] text-[#1C1F1F] font-bold py-2 px-4 rounded-lg hover:bg-[#DBC19D] transition-colors text-xs uppercase tracking-wider"
                >
                  Salvar Alterações
                </button>
                <button 
                  onClick={resetConfig}
                  className="bg-transparent border border-gray-700 text-gray-400 font-medium py-2 px-3 rounded-lg hover:bg-[#1C1F1F] hover:text-white transition-colors text-xs"
                >
                  Resetar Padrão
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Header (Center logo align) */}
      <header className="sticky top-0 bg-[#FAF9F6]/95 backdrop-blur-md z-40 border-b border-[#EBE6DD]/80 py-3">
        <div className="max-w-6xl mx-auto px-4 flex flex-col items-center justify-center text-center space-y-0.5">
          <span className="font-serif text-sm sm:text-base tracking-[0.3em] font-bold text-[#1C1F1F]">
            DRA. RENATA COLOMBO
          </span>
          <span className="font-sans text-[8px] sm:text-[9px] tracking-[0.25em] font-medium text-gray-400 uppercase">
            Cirurgiã-Dentista • Estética e Naturalidade • {EXPERT_INFO.cro}
          </span>
        </div>
      </header>

      {/* SECTION 1: HERO (Centrada, com a imagem abaixo da Headline) */}
      <section className="relative overflow-hidden pt-5 pb-10 md:pt-14 md:pb-20 border-b border-[#EBE6DD]/50">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-4 md:space-y-6">
          
          {/* Centered Top Badge */}
          <div className="inline-flex items-center gap-1.5 bg-[#FAF9F6] border border-[#C5A880]/50 rounded-full px-3 py-1 text-[10px] md:text-xs text-[#8A714C] tracking-wide font-medium">
            <Sparkles className="h-3 w-3 text-[#C5A880]" />
            <span>Transformação Facial & Estética Dental</span>
          </div>

          {/* Centered Headline without line breaks - optimized typography for mobile */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-[#1C1F1F] leading-[1.25] md:leading-[1.15] tracking-tight max-w-2xl mx-auto px-1">
            Eu sou a <span className="text-[#8A714C] font-semibold italic">Dra. Renata Colombo</span> e transformo sorrisos com naturalidade.
          </h1>

          {/* IMAGE OF THE EXPERT DIRECTLY BELOW HEADLINE - compact and stunning on mobile */}
          <div className="relative max-w-[280px] sm:max-w-sm md:max-w-md mx-auto my-3 md:my-5">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-xl border-2 sm:border-4 border-white bg-white">
              <img 
                src="https://i.imgur.com/luFRayU.jpg" 
                alt="Dra. Renata Colombo" 
                className="w-full h-auto object-cover max-h-[360px] sm:max-h-[480px] transform hover:scale-[1.01] transition-transform duration-500"
                loading="eager"
              />
              {/* Overlay card for credentials - compact layout on small screens */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-3 sm:p-5 text-white pt-8 sm:pt-12">
                <div className="flex items-center justify-center gap-0.5 sm:gap-1 text-[#C5A880] text-[9px] sm:text-xs mb-0.5 sm:mb-1">
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#C5A880]" />
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#C5A880]" />
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#C5A880]" />
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#C5A880]" />
                  <Star className="h-2.5 w-2.5 sm:h-3 sm:w-3 fill-[#C5A880]" />
                  <span className="font-semibold text-white ml-0.5">Atendimento de Alto Padrão</span>
                </div>
                <h4 className="font-serif text-sm sm:text-base tracking-wide font-medium">Dra. Renata Colombo</h4>
                <p className="text-[10px] sm:text-[11px] text-gray-300 font-light mt-0.5">{EXPERT_INFO.cro}</p>
              </div>
            </div>

            {/* Luxurious background frames and lights - resized and optimized for responsive layout */}
            <div className="absolute -top-2 -left-2 sm:-top-3 sm:-left-3 w-full h-full border border-[#C5A880]/30 rounded-2xl -z-1 pointer-events-none"></div>
            <div className="absolute -bottom-2 right-2 sm:-bottom-3 sm:right-3 w-20 h-20 sm:w-28 sm:h-28 bg-[#C5A880]/10 rounded-full blur-2xl -z-1 pointer-events-none"></div>
          </div>

          {/* Subheadline oriented on Benefits & Safety - tighter text on phone */}
          <p className="text-xs sm:text-base md:text-lg text-[#4A4B50] font-light leading-relaxed max-w-xl mx-auto text-balance px-2">
            Esqueça lentes artificiais com aparência "industrial". Meu compromisso é realçar a beleza que já existe no seu rosto através de uma avaliação detalhada e planejada sob medida para você.
          </p>

          {/* Centered bullets summary - tighter spacing for mobile */}
          <div className="max-w-md mx-auto space-y-2 pt-1 md:pt-2 text-left text-xs sm:text-sm px-2">
            <div className="flex items-start gap-2.5 text-[#4A4B50]">
              <span className="flex-shrink-0 h-4.5 w-4.5 sm:h-5 sm:w-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mt-0.5">
                <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-emerald-600 stroke-[3]" />
              </span>
              <span><strong>Consulta de Avaliação Completa</strong> focada no seu diagnóstico facial e bucal.</span>
            </div>
            <div className="flex items-start gap-2.5 text-[#4A4B50]">
              <span className="flex-shrink-0 h-4.5 w-4.5 sm:h-5 sm:w-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mt-0.5">
                <Check className="h-2.5 w-2.5 sm:h-3 sm:w-3 text-emerald-600 stroke-[3]" />
              </span>
              <span>Atendimento exclusivo e individual, reservado com antecedência.</span>
            </div>
          </div>

          {/* Strong Call to Action Button connecting directly to Instagram - highly clickable on mobile */}
          <div className="pt-2 md:pt-4">
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex w-full sm:inline-flex sm:w-auto items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-5 sm:py-4 sm:px-8 rounded-xl shadow-md active:scale-[0.98] transition-all duration-300 text-center tracking-wide text-xs sm:text-sm md:text-base"
            >
              <Instagram className="h-4.5 w-4.5 text-white/90 group-hover:scale-110 transition-transform" />
              <span>Agendar Consulta de Avaliação no Instagram</span>
              <ArrowRight className="h-3.5 w-3.5 opacity-75 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Microtexto below CTA */}
            <p className="mt-2.5 text-[10px] sm:text-xs text-gray-500 flex items-center justify-center gap-1 align-middle">
              <Clock className="h-3 w-3 text-[#C5A880]" />
              <span>Resposta personalizada via direct • Atendimento exclusivo</span>
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 2: QUEM SOU EU (Autoridade pessoal, completamente centrada) */}
      <section id="quem-sou" className="py-10 md:py-20 bg-[#FAF9F6]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          
          <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-[#8A714C] uppercase block mb-2">
            CONHEÇA A PROFISSIONAL
          </span>
          
          <h2 className="text-xl sm:text-3xl md:text-4xl font-serif text-[#1C1F1F] leading-snug mx-auto mb-6 text-balance px-1">
            "Não faço tratamentos em massa. Eu crio harmonia, conforto e naturalidade para resgatar sua autoestima."
          </h2>

          <div className="text-[#4A4B50] text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto space-y-6">
            <p>
              Me formei Cirurgiã-Dentista (filiada pelo <strong>CRO-RS 32003</strong>) movida por uma missão: humanizar a odontologia estética. Sei que sentar-se na cadeira do dentista costuma gerar ansiedade. Por isso, criei um espaço onde você é escutado de verdade.
            </p>
            <p>
              Aqui, seus desejos de transformação – seja a aplicação estética de Botox, a reestruturação em Lentes de Resina, ou o cuidado criterioso de clínico geral – são executados com foco absoluto na simetria do seu rosto e na preservação da sua saúde natural.
            </p>
          </div>

          {/* Centered Personal Bullets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-xl mx-auto pt-8 text-left">
            <div className="border-l-2 border-[#C5A880] pl-4 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#1C1F1F]">Linguagem Transparente</h4>
              <p className="text-xs text-gray-600">Explico cada etapa sem palavras técnicas complexas ou termos confusos.</p>
            </div>
            <div className="border-l-2 border-[#C5A880] pl-4 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#1C1F1F]">Prevenção Saudável</h4>
              <p className="text-xs text-gray-600">Nada de desgastar dentes saudáveis de maneira desnecessária e agressiva.</p>
            </div>
            <div className="border-l-2 border-[#C5A880] pl-4 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#1C1F1F]">Filosofia do Sutil</h4>
              <p className="text-xs text-gray-600">Os melhores tratamentos mantêm os traços que te tornam único.</p>
            </div>
            <div className="border-l-2 border-[#C5A880] pl-4 space-y-1">
              <h4 className="font-serif font-bold text-sm text-[#1C1F1F]">Segurança Absoluta</h4>
              <p className="text-xs text-gray-600">Utilização rigorosa de biossegurança de ponta no consultório.</p>
            </div>
          </div>

          {/* Centralized Social Interaction Area */}
          <div className="pt-6 sm:pt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#1C1F1F] hover:bg-[#C5A880] text-[#FAF9F6] hover:text-[#1C1F1F] font-semibold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl transition-all duration-300 shadow-md inline-flex items-center justify-center gap-2"
            >
              <Instagram className="h-4 w-4" />
              <span>Ver Perfil no Instagram</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>

            <div className="text-xs text-gray-500 font-light flex items-center gap-1">
              <Award className="h-4 w-4 text-[#C5A880]" />
              <span>Inscrita no Conselho l {EXPERT_INFO.cro}</span>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: RESULTADOS REAIS (Prova visual forte) */}
      <section id="resultados" className="py-10 md:py-20 bg-[#F5F2EC] border-t border-b border-[#EBE6DD]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-[#8A714C] uppercase block">
              PORTFÓLIO & CASOS CLÍNICOS
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#1C1F1F]">
              Trabalhos & Sorrisos Reais
            </h2>
            <p className="text-xs sm:text-sm text-gray-650 font-light text-balance text-center px-2">
              Veja o padrão de entrega estética feito sob medida para cada paciente. Clique nas imagens para expandir e ver detalhes com ampliação.
            </p>

            {/* Image category selector removed per request */}
          </div>

          {/* Results Images Grid with exact links */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => {
                return (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={image.id}
                    onClick={() => setActiveImageIndex(index)}
                    className="group cursor-pointer bg-white p-1 rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden relative"
                  >
                    <div className="relative aspect-square overflow-hidden rounded-lg bg-gray-100">
                      <img 
                        src={image.url} 
                        alt={image.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <span className="text-[10px] text-[#FAF9F6] font-medium tracking-wide uppercase bg-[#C5A880]/85 rounded px-1.5 py-0.5 pointer-events-none">
                          Ver Detalhes
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Discreet Notice for medical compliance */}
          <div className="mt-8 text-center max-w-xl mx-auto">
            <p className="text-[11px] text-gray-500 italic leading-normal">
              *Resultados clínicos ilustrativos preservando a identidade terapêutica de cada paciente. As fotos expostas possuem termo de livre autorização, de acordo com as diretrizes vigentes do CFO/CRO.
            </p>
          </div>

        </div>
      </section>

      {/* SECTION 4: POR QUE CONFIAR EM MIM? (Centrada) */}
      <section id="diferenciais" className="py-10 md:py-20 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-[#8A714C] uppercase block">
              DIFERENCIAIS EXCLUSIVOS
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#1C1F1F]">
              Por que confiar o seu sorriso aos meus cuidados?
            </h2>
            <p className="text-xs sm:text-sm text-gray-650 font-light text-balance text-center px-1">
              Diferente de grandes clínicas onde cada consulta é com um profissional diferente e sem continuidade, meu trabalho é centrado na excelência do relacionamento transparente.
            </p>
          </div>

          {/* Grid Cards with clean minimal layout and centered content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {TRUST_REASONS.map((reason, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 sm:p-8 rounded-2xl border border-[#EBE6DD]/60 hover:border-[#C5A880] shadow-sm hover:shadow-md transition-all duration-350 flex flex-col justify-between text-center"
              >
                <div className="space-y-4">
                  <div className="h-12 w-12 bg-[#F5F2EC] rounded-2xl flex items-center justify-center border border-[#EBE6DD] mx-auto">
                    {reason.icon === "ShieldAlert" && <ShieldCheck className="h-6 w-6 text-[#8A714C]" />}
                    {reason.icon === "UserCheck" && <UserCheck className="h-6 w-6 text-[#8A714C]" />}
                    {reason.icon === "Sparkles" && <Sparkles className="h-6 w-6 text-[#8A714C]" />}
                    {reason.icon === "Heart" && <Heart className="h-6 w-6 text-[#8A714C]" />}
                    {reason.icon === "Activity" && <Activity className="h-6 w-6 text-[#8A714C]" />}
                    {reason.icon === "DollarSign" && <DollarSign className="h-6 w-6 text-[#8A714C]" />}
                  </div>
                  <h3 className="font-serif font-bold text-lg text-[#1C1F1F] tracking-wide">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed font-light">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: CTA INTERMEDIÁRIO (Centrada) */}
      <section className="py-16 md:py-20 bg-[#1C1F1F] text-[#FAF9F6] relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-[#C5A880]/10 rounded-full blur-3xl -z-1"></div>
        <div className="absolute left-12 top-12 w-48 h-48 bg-[#FAF9F6]/5 rounded-full blur-2xl -z-1"></div>

        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-[#FAF9F6]/10 border border-[#FAF9F6]/20 rounded-full px-3 py-1 text-xs text-[#C5A880]">
            <Check className="h-3 w-3 text-emerald-400 stroke-[3]" />
            <span>Passo Seguro l Harmonia Facial</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif leading-[1.22] max-w-3xl mx-auto text-balance">
            Tem medo de procedimentos que mudam exageradamente sua fisionomia?
          </h2>

          <p className="text-sm sm:text-base text-gray-350 max-w-2xl mx-auto font-light leading-relaxed text-balance">
            A dor ou a artificialidade surgem quando não há escuta ativa. No meu consultório, planejamos as proporções estéticas <strong>juntos</strong>, garantindo suavidade absoluta. O primeiro passo é apenas conversarmos sem pressa.
          </p>

          <div className="pt-2">
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-8 rounded-xl border border-emerald-500 shadow-xl shadow-emerald-950/40 active:scale-[0.98] transition-colors"
            >
              <Instagram className="h-5 w-5" />
              <span>Conhecer Meu Trabalho no Instagram</span>
            </a>
            <p className="mt-3 text-xs text-gray-400">
              *Atendimento ético e focado em bem-estar estético continuado.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 6: COMO FUNCIONA A PRIMEIRA CONSULTA (Symmetric & Centered Cards) */}
      <section id="como-funciona" className="py-10 md:py-20 bg-[#FAF9F6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-10 space-y-2">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-[#8A714C] uppercase block">
              ETAPAS E ATENDIMENTO
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#1C1F1F]">
              Como funciona a primeira consulta de avaliação?
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 font-light max-w-xl mx-auto text-center px-1">
              Simples, claro e totalmente focado no paciente. Do primeiro contato digital ao atendimento clínico exclusivo.
            </p>
          </div>

          {/* Centered Steps Horizontal or Centered Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 relative">
            {STEPS.map((step, idx) => (
              <div key={idx} className="bg-white p-5 sm:p-8 rounded-2xl border border-[#EBE6DD]/60 shadow-sm relative text-center">
                {/* Floating circular number */}
                <div className="h-8 w-8 rounded-full bg-[#1C1F1F] text-[#FAF9F6] text-xs font-bold flex items-center justify-center mx-auto mb-4 border-2 border-[#C5A880]">
                  {step.number}
                </div>
                <h3 className="font-serif font-bold text-base text-[#1C1F1F] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 bg-[#F5F2EC] hover:bg-[#EBE6DD]/40 border border-[#EBE6DD] p-5 sm:p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left mx-auto sm:mx-0">
              <div className="bg-[#FAF9F6] rounded-full p-2 text-[#C5A880] border border-gray-200">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#1C1F1F]">Tempo de Sessão Dedicado</h4>
                <p className="text-xs text-gray-500">Reservamos até 60 minutos exclusivos para analisar e tirar fotos sem nenhuma pressa.</p>
              </div>
            </div>
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#1C1F1F] text-[#FAF9F6] font-semibold text-xs py-3 px-6 rounded-xl hover:bg-[#C5A880] hover:text-[#1C1F1F] active:scale-[0.98] transition-all text-center tracking-wider uppercase"
            >
              Falar Comigo no Instagram
            </a>
          </div>

        </div>
      </section>

      {/* SECTION 7: MAIS PROVAS (Expert + Bastidores) */}
      <section className="py-10 md:py-16 bg-[#F5F2EC] border-t border-b border-[#EBE6DD]/60">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-8 space-y-2">
            <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-[#8A714C] uppercase block">
              DIRETAMENTE DO INSTAGRAM
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif text-[#1C1F1F]">
              Bastidores e Atendimento no Consultório
            </h2>
            <p className="text-xs sm:text-sm text-gray-650 font-light max-w-xl mx-auto text-center px-1">
              Sinta a atmosfera silenciosa, esterilizada e extremamente acolhedora onde preparamos cada sorriso com excelência e conforto.
            </p>
          </div>

          {/* Routine gallery showcase with grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-3 rounded-2xl border border-[#EBE6DD] shadow-sm text-center">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                <img src="https://i.imgur.com/cFluyOp.jpg" alt="Consultório VIP" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-[#1C1F1F] font-serif font-semibold mt-3 italic">“Espaço planejado para acalmar a mente e proporcionar silêncio.”</p>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-[#EBE6DD] shadow-sm text-center">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                <img src="https://i.imgur.com/sGUg1nY.jpg" alt="Equipamentos modernos" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-[#1C1F1F] font-serif font-semibold mt-3 italic">“Biossegurança de nível superior e materiais altamente certificados.”</p>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-[#EBE6DD] shadow-sm text-center">
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-gray-100">
                <img src="https://i.imgur.com/5Dgyf8C.jpg" alt="Tecnologia de resinas" className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-[#1C1F1F] font-serif font-semibold mt-3 italic">“Apenas resinas de excelente longevidade com brilho preservado.”</p>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 8: CTA FINAL (Decisão, Centrado e Premium) */}
      <section className="py-12 md:py-20 bg-[#1C1F1F] text-[#FAF9F6] relative overflow-hidden text-center">
        {/* Absolute visuals */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A880]/5 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-3xl mx-auto px-4 space-y-4 md:space-y-6 relative z-10">
          <span className="text-[10px] sm:text-xs tracking-[0.25em] font-semibold text-[#C5A880] uppercase block">
            DÊ O SEU PRIMEIRO PASSO
          </span>

          <h2 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-serif leading-normal sm:leading-tight text-white max-w-xl sm:max-w-2xl mx-auto px-1">
            Seu sorriso é o seu primeiro cartão de visitas.
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-gray-300 font-light max-w-xl mx-auto leading-relaxed px-1">
            Agende sua consulta de avaliação hoje mesmo. Uma conversa inteligente e aprofundada para entendermos suas opções e desenharmos o sorriso dos seus sonhos em Porto Alegre.
          </p>

          <div className="pt-2">
            <a 
              href={instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 sm:py-3.5 sm:px-10 rounded-xl text-xs sm:text-base shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all border border-emerald-500"
            >
              <Instagram className="h-5 w-5" />
              <span>Agendar Minha Consulta de Avaliação</span>
            </a>
            
            {/* Value bullets */}
            <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-gray-400">
              <span className="flex items-center gap-1.5 justify-center">
                <Check className="h-4 w-4 text-[#C5A880]" /> Tratamentos Modernos e Seguros
              </span>
              <span className="flex items-center gap-1.5 justify-center">
                <Check className="h-4 w-4 text-[#C5A880]" /> Avaliação Integral em Consultório Private
              </span>
              <span className="flex items-center gap-1.5 justify-center">
                <Check className="h-4 w-4 text-[#C5A880]" /> Planejamento Individualizado pela Renata
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: RODAPÉ SIMPLES (Centralizado) */}
      <footer className="bg-[#131515] text-[#86888A] pt-12 pb-24 border-t border-gray-800 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-8">
          
          <div className="space-y-3">
            <h3 className="font-serif text-[#EBE6DD] font-semibold tracking-wider text-lg uppercase">
              DRA. RENATA COLOMBO
            </h3>
            <p className="text-xs text-gray-400 font-light max-w-md mx-auto leading-relaxed">
              Cirurgiã-Dentista dedicada a desenhar sorrisos personalizados e procedimentos de estética facial que preservam seu equilíbrio e essência natural.
            </p>
            <div className="text-xs text-[#C5A880] font-semibold tracking-widest">{EXPERT_INFO.cro}</div>
          </div>

          <div className="h-px bg-gray-800 max-w-md mx-auto"></div>

          <div className="space-y-2 text-xs">
            <div className="text-gray-200 font-semibold tracking-wide uppercase text-[10px]">Endereço / Cidade</div>
            <div className="flex items-center justify-center gap-2 text-gray-400 font-light max-w-md mx-auto">
              <MapPin className="h-4 w-4 text-[#C5A880] flex-shrink-0" />
              <span>{addressDetail} • {expertCity}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="text-gray-200 font-semibold tracking-wide uppercase text-[10px]">Acompanhe nas Redes</div>
            <div className="flex justify-center gap-4 text-xs">
              <a 
                href={instagramLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-[#1C1F1F] p-3 rounded-xl border border-gray-800 hover:border-[#C5A880] text-gray-300 hover:text-white transition-all flex items-center gap-2"
              >
                <Instagram className="h-4 w-4 text-pink-500" />
                <span>Instagram Oficial</span>
                <ExternalLink className="h-3 w-3 opacity-65" />
              </a>
            </div>
          </div>

        </div>

        <div className="max-w-6xl mx-auto px-4 pt-10 mt-10 border-t border-gray-800 text-center flex flex-col justify-center items-center gap-3 text-[10px] text-gray-500">
          <div className="flex items-center gap-2 justify-center flex-wrap">
            <span>© {new Date().getFullYear()} Dra. Renata Colombo • Todos os direitos reservados. CRO-RS 32003 • Landing Page Exclusiva de Alta Conversão.</span>
            <button 
              onClick={() => setShowConfig(!showConfig)} 
              className="text-gray-600 hover:text-[#C5A880] transition-colors focus:outline-none p-1"
              title="Ajustar informações do profissional"
            >
              <Settings className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="max-w-xl leading-normal text-gray-600">
            A estrita exibição de material obedece ao bom senso profissional de acordo com as diretrizes do Conselho Federal de Odontologia. Trata-se de elemento informativo de cunho técnico.
          </div>
        </div>
      </footer>

      {/* MOBILE-FIRST FLOATING ATTACHMENT */}
      <AnimatePresence>
        {showFloatingCta && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-4 inset-x-4 md:right-4 md:left-auto md:w-[380px] z-50 self-center"
          >
            <div className="bg-[#1C1F1F] text-[#FAF9F6] border border-gray-800 p-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img 
                    src="https://i.imgur.com/luFRayU.jpg" 
                    alt="Renata" 
                    className="h-10 w-10 rounded-full object-cover border border-[#C5A880]/50" 
                  />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#1C1F1F] animate-pulse"></span>
                </div>
                <div className="text-left">
                  <h4 className="text-xs font-serif font-bold text-white leading-tight">Dra. Renata Colombo</h4>
                  <p className="text-[10px] text-amber-400 font-medium tracking-wide">Inicie seu agendamento hoje</p>
                </div>
              </div>

              <a 
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] uppercase tracking-wider font-bold py-2.5 px-3.5 rounded-xl flex items-center gap-1.5 active:scale-95 transition-all text-center"
              >
                <Instagram className="h-3.5 w-3.5 text-white/90" />
                <span>Ver Instagram</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX FOR FULLSCREEN IMAGE DETAIL */}
      <AnimatePresence>
        {activeImageIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex flex-col justify-between p-4"
          >
            {/* Topbar of lightbox */}
            <div className="flex justify-between items-center text-white py-2 z-10">
              <div className="text-left">
                <span className="text-[10px] tracking-widest text-[#C5A880] uppercase">CASO CLÍNICO</span>
                <h4 className="font-serif font-bold text-base sm:text-lg">{filteredImages[activeImageIndex].title}</h4>
              </div>
              <button 
                onClick={() => setActiveImageIndex(null)}
                className="h-10 w-10 rounded-full bg-[#1C1F1F] text-white flex items-center justify-center hover:bg-red-500 transition-colors focus:outline-none"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Core Swiper frame */}
            <div className="flex-1 flex justify-between items-center max-w-5xl mx-auto w-full relative">
              
              {/* Previous trigger */}
              <button 
                onClick={() => navigateLightbox("prev")}
                className="absolute left-2 z-10 h-10 w-10 rounded-full bg-black/40 hover:bg-black/80 text-white flex items-center justify-center transition-opacity"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="w-full h-full flex items-center justify-center p-4">
                <motion.img 
                  key={activeImageIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                  src={filteredImages[activeImageIndex].url}
                  alt={filteredImages[activeImageIndex].title}
                  className="max-h-[70vh] max-w-full object-contain rounded-lg border border-gray-800 shadow-2xl"
                />
              </div>

              {/* Next trigger */}
              <button 
                onClick={() => navigateLightbox("next")}
                className="absolute right-2 z-10 h-10 w-10 rounded-full bg-black/40 hover:bg-black/80 text-white flex items-center justify-center transition-opacity"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

            </div>

            {/* Bottom active block with direct conversion call to Instagram */}
            <div className="bg-[#1C1F1F]/80 p-6 rounded-2xl max-w-xl mx-auto w-full border border-[#C5A880]/20 mb-4 text-center space-y-4">
              <p className="text-xs text-gray-300">
                “{filteredImages[activeImageIndex].subtitle}”
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-800 pt-4">
                <span className="text-white text-xs text-left">Gostou deste resultado e quer ter um sorriso tão harmônico e natural quanto?</span>
                <a 
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-[#1C1F1F] hover:bg-[#C5A880] text-white hover:text-[#1C1F1F] text-xs uppercase tracking-wider font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-1.5 border border-gray-700 hover:border-transparent transition-all"
                >
                  <Instagram className="h-4 h-4 text-pink-500" />
                  <span>Quero um resultado assim</span>
                </a>
              </div>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
