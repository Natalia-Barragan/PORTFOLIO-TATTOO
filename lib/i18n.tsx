"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Language = "en" | "es" | "pt"

interface Translations {
  [key: string]: {
    [key in Language]: any
  }
}

export const translations: Translations = {
  // Navbar
  nav_about: { en: "About", es: "Sobre mí", pt: "Sobre mim" },
  nav_portfolio: { en: "Portfolio", es: "Galería", pt: "Portfólio" },
  nav_book: { en: "Book Now", es: "Reservar", pt: "Agendar" },
  language: { en: "Language", es: "Idioma", pt: "Idioma" },

  // Hero
  hero_cta: { en: "Book Now", es: "Reservar", pt: "Agendar" },

  // Aftercare Section
  aftercare_title: { en: "Tattoo Aftercare", es: "Cuidados del Tatuaje", pt: "Cuidados com a Tatuagem" },
  aftercare_hover: { en: "Hover to reveal", es: "Pasa el cursor", pt: "Passe o cursor" },
  aftercare_tap: { en: "Tap to reveal", es: "Toca para leer", pt: "Toque para ler" },

  // Aftercare Steps
  aftercare_step1_title: { en: "1. First Hours", es: "1. Primeras Horas", pt: "1. Primeiras Horas" },
  aftercare_step1_desc: {
    en: "Keep the protective film or dermal patch on for at least 6 hours. During this time, your skin releases plasma, a natural defense key to healing. Larger tattoos may stay covered longer as advised.",
    es: "Dejá el film protector o el parche dérmico al menos 6 horas. En esas horas la piel despide plasma, una defensa natural clave para cicatrizar. En tatuajes grandes puede quedar más tiempo según indicación.",
    pt: "Deixe o filme protetor ou adesivo dérmico por pelo menos 6 horas. Nessas horas a pele libera plasma, uma defesa natural essencial para cicatrizar. Em tatuagens grandes pode ficar mais tempo conforme orientação."
  },
  aftercare_step2_title: { en: "2. First Washes", es: "2. Primeros Lavados", pt: "2. Primeiras Lavagens" },
  aftercare_step2_desc: {
    en: "When you remove the wrap, wash the tattoo with pH-neutral soap. Do the first two washes without cream so your skin can finish releasing any excess fluid.",
    es: "Cuando retires el plástico, lavá el tatuaje con jabón de pH neutro. Los dos primeros lavados hacelos sin crema para dejar que la piel termine de liberar lo que tenga que supurar.",
    pt: "Ao retirar o plástico, lave a tatuagem com sabonete de pH neutro. Faça as duas primeiras lavagens sem creme para deixar a pele terminar de liberar o que precisar."
  },
  aftercare_step3_title: { en: "3. Daily Routine & Cream", es: "3. Rutina y Crema", pt: "3. Rotina e Creme" },
  aftercare_step3_desc: {
    en: "Start applying a neutral cream only from the third wash onward. From then on, wash it 3 times a day and apply cream after each wash for at least 20 days.",
    es: "Recién a partir del tercer lavado empezá a aplicar crema neutra. Desde ese momento, hacé 3 lavados por día y ponete crema después de cada uno durante al menos 20 días.",
    pt: "Somente a partir da terceira lavagem comece a aplicar um creme neutro. A partir daí, faça 3 lavagens por dia e passe creme após cada uma por pelo menos 20 dias."
  },
  aftercare_step4_title: { en: "4. Sun & Sunscreen", es: "4. Sol y Protector", pt: "4. Sol e Protetor" },
  aftercare_step4_desc: {
    en: "Avoid direct sun and sunscreen for the first 20 days, as healing skin can get irritated. After those 20 days, always use sunscreen to protect your tattoo long-term.",
    es: "Durante esos 20 días no puede recibir sol directo ni protector solar, ya que la piel sigue curándose y puede irritarse. Pasado ese plazo, usá protector solar siempre para cuidarlo a largo plazo.",
    pt: "Durante esses 20 dias evite sol direto e protetor solar, pois a pele ainda está cicatrizando e pode irritar. Passado esse prazo, use protetor solar sempre para cuidar dela a longo prazo."
  },

  // Gallery
  gallery_title: { en: "Tattoo Gallery", es: "Galería de Tattoos", pt: "Galeria de Tattoos" },
  gallery_subtitle: { en: "Ideas en tu piel", es: "Ideas en tu piel", pt: "Ideias na pele" },
  paintings_gallery_title: { en: "Paintings Gallery", es: "Galería de Cuadros", pt: "Galeria de Quadros" },
  paintings_gallery_subtitle: { en: "Art on canvas", es: "Arte sobre lienzo", pt: "Arte sobre tela" },
  paintings_store_cta: { en: "Visit Online Store", es: "Ver tienda online", pt: "Ver loja online" },
  paintings_buy_cta: { en: "Buy in Store", es: "Comprar en la tienda", pt: "Comprar na loja" },
  makeup_gallery_title: { en: "Makeup Gallery", es: "Galería de Maquillaje", pt: "Galeria de Maquiagem" },
  makeup_gallery_subtitle: { en: "Editorial, film & artistic makeup", es: "Editorial, audiovisual y artístico", pt: "Editorial, audiovisual e artístico" },
  gallery_cta: { en: "Ready for your masterpiece? Book now", es: "¿Listo para tu obra maestra? Reservá ahora", pt: "Pronto para sua obra-prima? Reserve agora" },
  cat_all: { en: "All", es: "Todos", pt: "Todos" },
  cat_fineline: { en: "Fine Line", es: "Fine Line", pt: "Fine Line" },
  cat_botanical: { en: "Botanical & Nature", es: "Botánico y Naturaleza", pt: "Botânico e Natureza" },
  cat_portrait: { en: "Portrait", es: "Retrato", pt: "Retrato" },
  cat_realism: { en: "Realism", es: "Realismo", pt: "Realismo" },
  cat_full_sleeve: { en: "Full Sleeve", es: "Manga Completa", pt: "Manga Completa" },
  cat_custom: { en: "Custom", es: "Personalizado", pt: "Personalizado" },

  // Footer
  footer_desc: {
    en: "Visual artist, makeup artist, and tattoo artist.",
    es: "Artista plástica, maquilladora y tatuadora.",
    pt: "Artista plástica, maquiadora e tatuadora."
  },
  footer_contact: { en: "Contact", es: "Contacto", pt: "Contato" },
  footer_location: { en: "Location", es: "Ubicación", pt: "Localização" },
  footer_city: { en: "Rio de Janeiro, Brasil", es: "Río de Janeiro, Brasil", pt: "Rio de Janeiro, Brasil" },
  footer_made_by: { en: "Made by", es: "Hecho por", pt: "Feito por" },

  // Hero Trust Indicators
  hero_custom: { en: "Fine Line Specialist", es: "Especialista en Fine Line", pt: "Especialista em Fine Line" },
  hero_precision: { en: "Visual Artist", es: "Artista Plástica", pt: "Artista Plástica" },
  hero_studio: { en: "Argentina - Brazil", es: "Argentina - Brasil", pt: "Argentina - Brasil" },

  // About Me
  about_label: { en: "About Me", es: "Sobre mí", pt: "Sobre mim" },
  about_title: { en: "About Me", es: "Sobre mí", pt: "Sobre mim" },
  about_subtitle: { en: "Art in every stroke", es: "Arte en cada trazo", pt: "Arte em cada traço" },
  about_desc1: {
    en: "I am a visual artist, makeup artist, and tattoo artist. I have been working independently for 13 years.",
    es: "Soy artista plástica, maquilladora y tatuadora. Trabajo de forma autónoma hace 13 años.",
    pt: "Sou artista plástica, maquiadora e tatuadora. Trabalho de forma autônoma há 13 anos."
  },
  about_desc2: {
    en: "As a tattoo artist, I have spent 9 years designing unique pieces in an illustrative and monochromatic style. I use black ink and its dilutions to create different shades. I work in Rio de Janeiro and in La Plata, Buenos Aires Province.",
    es: "Como tatuadora, llevo 9 años diseñando piezas únicas con un estilo ilustrativo y monocromático. Utilizo tinta negra y sus diluciones para generar diferentes tonalidades. Trabajo en Río de Janeiro y en La Plata, provincia de Buenos Aires.",
    pt: "Como tatuadora, há 9 anos crio peças únicas com um estilo ilustrativo e monocromático. Utilizo tinta preta e suas diluições para gerar diferentes tonalidades. Trabalho no Rio de Janeiro e em La Plata, província de Buenos Aires."
  },
  about_desc3: {
    en: "As a makeup artist, I have specialized in fashion, editorials, campaigns, social media content, social events, film, television, theater, live shows, special effects, and audiovisual projects in general.",
    es: "Como maquilladora me especialicé en moda, editoriales, campañas, contenido para redes, eventos sociales, cine, televisión, teatro, shows, efectos especiales y proyectos audiovisuales en general.",
    pt: "Como maquiadora, me especializei em moda, editoriais, campanhas, conteúdo para redes sociais, eventos sociais, cinema, televisão, teatro, shows, efeitos especiais e projetos audiovisuais em geral."
  },
  about_desc4: {
    en: "I work in a comprehensive way, bringing my own creative perspective to every project.",
    es: "Trabajo de manera integral aportando mi propia mirada creativa a cada proyecto.",
    pt: "Trabalho de maneira integral, trazendo meu próprio olhar criativo para cada projeto."
  },
  about_stat1: { en: "TATTOOS", es: "TATUAJES", pt: "TATUAGENS" },
  about_stat2: { en: "YEARS OF ART", es: "AÑOS DE ARTE", pt: "ANOS DE ARTE" },
  about_stat3: { en: "DEDICATION", es: "DEDICACIÓN", pt: "DEDICAÇÃO" },

  // Home CTA
  cta_title: { en: "Book Your Session", es: "Reserva tu Sesión", pt: "Reserve sua Sessão" },
  cta_subtitle: { en: "Tell me about your tattoo idea...", es: "Contame tu idea de tatuaje...", pt: "Conte-me sua ideia de tatuagem..." },
  cta_button: { en: "Fill Out Form", es: "Completar Formulario", pt: "Preencher Formulário" },

  aftercare_modal_trigger: { en: "Tattoo Care", es: "Cuidados", pt: "Cuidados" },
  aftercare_modal_title: { en: "Aftercare Guide", es: "Guía de Cuidados", pt: "Guia de Cuidados" },

  faq_trigger: { en: "FAQ", es: "FAQ", pt: "FAQ" },
  faq_title: { en: "Frequently Asked Questions", es: "Preguntas Frecuentes", pt: "Perguntas Frequentes" },

  // Trust Bar
  trust_1: { en: "Visual Artist's Perspective", es: "Mirada de Artista Plástica", pt: "Olhar de Artista Plástica" },
  trust_tattoo: { en: "Tattoo Artist", es: "Tatuadora", pt: "Tatuadora" },
  trust_artist: { en: "Visual Artist", es: "Artista Plástica", pt: "Artista Plástica" },
  trust_makeup: { en: "Makeup Artist", es: "Maquilladora", pt: "Maquiadora" },
  trust_3: { en: "Argentinian Career in Brazil", es: "Trayectoria Argentina en Brasil", pt: "Trajetória Argentina no Brasil" },
  trust_4: { en: "Fine Line Specialist", es: "Especialista en Fine Line", pt: "Especialista em Fine Line" },
  trust_5: { en: "Author Illustrations", es: "Ilustraciones de Autor", pt: "Ilustrações de Autor" },
  trust_8: { en: "Technique and Sensitivity", es: "Técnica y Sensibilidad", pt: "Técnica e Sensibilidade" },
  trust_9: { en: "Tattoo and Makeup Workshops", es: "Workshops de Tatuaje y Maquillaje", pt: "Workshops de Tatuagem e Maquiagem" },

  // Value Proposition
  value_title: { en: "From Your Idea to the Skin", es: "De tu idea a la piel", pt: "Da sua ideia à pele" },
  value_subtitle: { en: "A calm space to design together and work with precision", es: "Un espacio tranquilo para diseñar juntos y trabajar con prolijidad", pt: "Um espaço tranquilo para criar juntos e trabalhar com capricho" },
  value_card1_title: { en: "Technique and Artistic Sensitivity", es: "Técnica y Sensibilidad Artística", pt: "Técnica e Sensibilidade Artística" },
  value_card1_desc: {
    en: "My journey through visual arts, makeup, and tattoos gave me a deep understanding of anatomy and detail—whether ephemeral with makeup or permanent with ink. I offer you an impeccable fine line, a curated aesthetic, and all the precision you are looking for to transform your skin.",
    es: "Mi recorrido por las artes plásticas, el maquillaje y los tatuajes me dieron una mirada profunda sobre la anatomía y el detalle. Ya sea de forma efímera con el maquillaje o permanente con la tinta. Te ofrezco un impecable trazo fino, una estética cuidada y toda la prolijidad que buscás para transformar tu piel.",
    pt: "Minha trajetória pelas artes plásticas, pela maquiagem e pelas tatuagens me deu um olhar profundo sobre a anatomia e o detalhe, seja de forma efêmera com a maquiagem ou permanente com a tinta. Ofereço um traço fino impecável, uma estética cuidadosa e toda a precisão que você procura para transformar a sua pele."
  },
  value_card2_title: { en: "A Close and Transparent Process", es: "Un Proceso Cercano y Transparente", pt: "Um Processo Próximo e Transparente" },
  value_card2_desc: {
    en: "No surprises. From the personalized consultation to the aftercare, I maintain direct and honest communication. You are investing in a unique artist piece, created in a professional and friendly environment.",
    es: "Sin sorpresas. Desde la consulta personalizada hasta el cuidado posterior, mantengo una comunicación directa y honesta. Estás invirtiendo en una pieza única de autor, creada en un entorno profesional y amigable.",
    pt: "Sem surpresas. Da consulta personalizada aos cuidados posteriores, mantenho uma comunicação direta e honesta. Você está investindo em uma peça única de autor, criada em um ambiente profissional e amigável."
  },

  faqs: {
    en: [
      { question: "What is your price range?", answer: "Each piece is a personalized investment in living art. Pricing varies by size, complexity, and session time. Quote provided during consultation." },
      { question: "How far in advance should I book?", answer: "I recommend booking 4–8 weeks in advance for major pieces. Occasional openings available for smaller ones." },
      { question: "Do you require a deposit?", answer: "Yes, a 50% deposit is required to secure your appointment and begin design work." },
      { question: "What is your cancellation policy?", answer: "48 hours' notice for cancellations. Within 48 hours forfeits the deposit." }
    ],
    es: [
      { question: "¿Cuál es el rango de precios?", answer: "Cada pieza es una inversión personalizada en arte vivo. Los precios varían según el tamaño y la complejidad. Se brinda presupuesto en la consulta." },
      { question: "¿Con cuánta anticipación debo reservar?", answer: "Recomiendo reservar con 4 a 8 semanas de antelación. A veces hay huecos para piezas pequeñas antes." },
      { question: "No olviden señar?", answer: "Sí, se requiere un depósito del 50% para asegurar tu reserva y comenzar el diseño." },
      { question: "¿Cuál es la política de cancelación?", answer: "Se requiere un aviso de 48 horas. Las cancelaciones dentro de las 48 horas pierden el depósito." }
    ],
    pt: [
      { question: "Qual é a faixa de preço?", answer: "Cada peça é um investimento personalizado em arte viva. O preço varia de acordo com o tamanho e a complexidade. Orçamento fornecido na consulta." },
      { question: "Com quanta antecedência devo reservar?", answer: "Recomendo reservar com 4 a 8 semanas de antecedência. Ocasionalmente há vagas para peças menores mais cedo." },
      { question: "É necessário depósito?", answer: "Sim, é necessário um depósito de 50% para garantir seu horário e iniciar o design." },
      { question: "Qual é a política de cancelamento?", answer: "É necessário aviso prévio de 48 horas. Cancelamentos em menos de 48 horas perdem o depósito." }
    ]
  },

  // Booking Form
  form_back: { en: "Back", es: "Volver", pt: "Voltar" },
  form_continue: { en: "Continue", es: "Continuar", pt: "Continuar" },
  form_submit: { en: "Submit", es: "Enviar", pt: "Enviar" },
  form_step: { en: "Step", es: "Paso", pt: "Passo" },
  form_of: { en: "of", es: "de", pt: "de" },
  form_placeholder_name: { en: "Enter your full name", es: "Ingresa tu nombre completo", pt: "Digite seu nome completo" },
  form_placeholder_email: { en: "you@example.com", es: "tu@ejemplo.com", pt: "voce@exemplo.com" },
  form_placeholder_phone: { en: "+1 234 567 8900", es: "+54 9 11 ...", pt: "+55 ..." },
  form_placeholder_vision: { en: "Tell me what tattoo you're thinking of...", es: "Contame qué tatuaje estás pensando...", pt: "Conte-me que tatuagem você está pensando..." },
  form_placeholder_date: { en: "e.g., March 2025 or flexible", es: "ej. Marzo 2025 o flexible", pt: "ex. Março 2025 ou flexível" },
  form_error_name: { en: "Name is required", es: "El nombre es obligatorio", pt: "O nome é obrigatório" },
  form_error_email: { en: "Please enter a valid email", es: "Por favor ingresa un email válido", pt: "Por favor, insira un email válido" },
  form_error_phone: { en: "Format required: +CountryCode Number", es: "Formato requerido: +CódigoPaís Número", pt: "Formato obrigatório: +CódigoPaís Número" },
  form_error_vision: { en: "Please describe your idea", es: "Por favor describe tu idea", pt: "Por favor, descreva sua ideia" },
  form_upload_title: { en: "Upload images (optional)", es: "Subir imágenes (opcional)", pt: "Carregar imagens (opcional)" },
  form_upload_label: { en: "Click to upload or drag and drop", es: "Haz clic para subir o arrastra aquí", pt: "Clique para carregar ou arraste" },
  form_uploading: { en: "Uploading to cloud...", es: "Subiendo a la nube...", pt: "Enviando para a nuvem..." },
  form_terms: {
    en: "I understand this is a request and final pricing will be discussed after design approval",
    es: "Entiendo que esto es una solicitud y el precio final se discutirá tras la aprobación del diseño",
    pt: "Entendo que este é um pedido e o preço final será discutido após a aprovação do design"
  },
  form_success_thanks: { en: "Thank you!", es: "¡Gracias!", pt: "Obrigado!" },
  form_success_desc_quick: {
    en: "Your consultation request has been received. We'll reach out within 24 hours.",
    es: "Tu solicitud de consulta ha sido recibida. Nos contactaremos en 24 horas.",
    pt: "Seu pedido de consulta foi recebido. Entraremos em contato em 24 horas."
  },
  form_success_desc_full: {
    en: "Your booking request has been received. We'll contact you within 24 hours.",
    es: "Tu solicitud de reserva ha sido recibida. Nos contactaremos en 24 horas.",
    pt: "Seu pedido de reserva foi recebido. Entraremos em contato em 24 horas."
  },
  form_success_back: { en: "Back to Start", es: "Volver al Inicio", pt: "Voltar para o Início" },
  form_label_phone: { en: "Phone * (include country code)", es: "Teléfono * (incluir código de país)", pt: "Telefone * (incluir código do país)" },
  form_label_contact: { en: "Preferred Contact Method", es: "Método de contacto preferido", pt: "Método de contato preferido" },
  form_contact_select: { en: "Select method", es: "Seleccionar método", pt: "Selecionar método" },
  form_label_size: { en: "Approximate Size", es: "Tamaño aproximado", pt: "Tamanho aproximado" },
  form_size_select: { en: "Select size", es: "Seleccionar tamaño", pt: "Selecionar tamanho" },
  form_size_small: { en: "Small (5-10 cm)", es: "Pequeño (5-10 cm)", pt: "Pequeno (5-10 cm)" },
  form_size_medium: { en: "Medium (10-20 cm)", es: "Mediano (10-20 cm)", pt: "Médio (10-20 cm)" },
  form_size_large: { en: "Large (20-30 cm)", es: "Grande (20-30 cm)", pt: "Grande (20-30 cm)" },
  form_size_xlarge: { en: "Extra Large (30+ cm)", es: "Extra Grande (30+ cm)", pt: "Extra Grande (30+ cm)" },
  form_size_sleeve: { en: "Full sleeve / back", es: "Manga completa / Espalda", pt: "Fechamento de braço / Costas" },
  form_label_budget: { en: "Budget Range (Optional)", es: "Rango de presupuesto (Opcional)", pt: "Faixa de orçamento (Opcional)" },
  form_budget_select: { en: "Select budget", es: "Seleccionar presupuesto", pt: "Selecionar orçamento" },
  form_label_artist: { en: "Artist preference?", es: "¿Preferencia de artista?", pt: "Preferência de artista?" },
  form_artist_select: { en: "Select an artist", es: "Seleccionar un artista", pt: "Selecionar um artista" },
  form_artist_none: { en: "No Preference", es: "Sin preferencia", pt: "Sem preferência" },

  // Booking Choice
  booking_choice_title: { en: "Transform Your Vision Into Living Art", es: "Transforma Tu Visión en Arte Vivo", pt: "Transforme Sua Visão em Arte Vivo" },
  booking_choice_subtitle: { en: "Choose your path to exceptional tattoo art", es: "Elegí tu camino hacia el arte de tatuaje excepcional", pt: "Escolha seu caminho para a arte de tatuagem excepcional" },

  booking_quick_title: { en: "Quick Consultation", es: "Consulta Rápida", pt: "Consulta Rápida" },
  booking_quick_desc: { en: "Not sure about your design? Book a quick consultation first. We'll help you plan the perfect tattoo.", es: "¿No estás segura de tu diseño? Reservá una consulta rápida primero. Te ayudaremos a planificar el tatuaje perfecto.", pt: "Não tem certeza sobre seu design? Reserve uma consulta rápida primeiro. Vamos ajudá-la a planejar a tatuagem perfeita." },
  booking_quick_feat1: { en: "Free 15-minute consultation", es: "Consulta gratuita de 15 minutos", pt: "Consulta gratuita de 15 minutos" },
  booking_quick_feat2: { en: "Design guidance", es: "Guía de diseño personalizada", pt: "Orientação de design personalizada" },
  booking_quick_feat3: { en: "Price estimates", es: "Estimaciones de precios", pt: "Estimativas de preços" },
  booking_quick_btn: { en: "Book Consultation", es: "Reservar Consulta", pt: "Reservar Consulta" },

  booking_full_title: { en: "Ready to Book", es: "Listo para Reservar", pt: "Pronto para Reservar" },
  booking_full_desc: { en: "Already have your design ready? Start the booking process with Coni.", es: "¿Ya tenés tu diseño listo? Comenzá el proceso de reserva con Coni.", pt: "Já tem seu design pronto? Comece o processo de reserva com Coni." },
  booking_full_feat1: { en: "Personalized booking process", es: "Proceso de reserva personalizado", pt: "Processo de reserva personalizado" },
  booking_full_feat2: { en: "Upload reference images", es: "Subí imágenes de referencia", pt: "Envie imagens de referência" },
  booking_full_feat3: { en: "Flexible schedules", es: "Horarios flexibles", pt: "Horários flexíveis" },
  booking_full_btn: { en: "Start Booking Process", es: "Comenzar Proceso de Reserva", pt: "Iniciar Processo de Reserva" },
  booking_recommended: { en: "RECOMMENDED", es: "RECOMENDADO", pt: "RECOMENDADO" },

  // Steps Titles
  step_title_name: { en: "What's your name?", es: "¿Cómo te llamas?", pt: "Qual o seu nome?" },
  step_title_contact: { en: "How can we contact you?", es: "¿Cómo podemos contactarte?", pt: "Como podemos entrar em contato?" },
  step_title_vision: { en: "Describe your tattoo", es: "Describí tu tattoo", pt: "Descreva sua tattoo" },
  step_title_vision_quick: { en: "Tell us about your tattoo idea", es: "Contanos tu idea de tatuaje", pt: "Conte-nos sobre sua ideia de tatuagem" },
  step_title_upload: { en: "Reference images?", es: "¿Tenés fotos de referencia?", pt: "Imagens de referência?" },
  step_title_details: { en: "Tell us more details", es: "Contanos más detalles", pt: "Conte-nos mais detalhes" },
  step_title_artist: { en: "Artist preference?", es: "¿Tenés preferencia de artista?", pt: "Preferência de artista?" },
  step_title_date: { en: "When are you thinking about it?", es: "¿Para cuándo lo estás pensando?", pt: "Quando você está pensando em fazer?" },
  step_title_date_full: { en: "Preferred date range?", es: "¿Rango de fechas preferido?", pt: "Faixa de data preferida?" }
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    if (savedLang && ["en", "es", "pt"].includes(savedLang)) {
      setLanguage(savedLang)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    if (!translations[key]) return key
    return (translations[key][language] || translations[key]["en"]) as string
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
