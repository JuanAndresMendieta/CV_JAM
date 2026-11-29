/* i18n.js: textos del sitio en español e inglés.
   Para cambiar un texto, edita su valor aquí. Las claves coinciden con los atributos
   data-i18n, data-i18n-html y data-i18n-aria de index.html. */

window.I18N = {
  es: {
    "meta.title": "Juan Andrés Mendieta | Desarrollador Full Stack e Ingeniero de Automatización e IA",
    "meta.description": "Portafolio de Juan Andrés Mendieta: agentes de WhatsApp con IA y sistemas de automatización en producción. Busco empleo presencial en Bogotá, Ibagué o Cali.",
    "skip": "Saltar al contenido",
    "nav.experience": "Experiencia",
    "nav.projects": "Proyectos",
    "nav.skills": "Habilidades",
    "nav.contact": "Contacto",

    "hero.roles": "Desarrollador Full Stack, ingeniero de software e ingeniero de automatización e IA.",
    "hero.pitch": "Construyo agentes de WhatsApp y sistemas de automatización con IA que ya funcionan en producción para empresas.",
    "hero.cv": "Descargar hoja de vida",
    "hero.wa": "Escribir por WhatsApp",
    "hero.availability": "Busco empleo presencial en Bogotá, Ibagué o Cali.",

    "chat.label": "Conversación de ejemplo con Valeria",
    "chat.status": "Conversación de ejemplo",
    "chat": [
      ["user", "Hola, ¿qué documentos necesito para la revisión de mi carro?"],
      ["agent", "¡Hola! Soy Valeria, la asistente virtual del CDA del Centro. Con gusto te ayudo. ¿Tu vehículo es particular o de servicio público?"],
      ["user", "Particular"],
      ["agent", "Gracias. Te explico qué debes llevar y cómo es el proceso. Si prefieres hablar con una persona, también puedo pasarte con un asesor."]
    ],

    "statement": "Valeria hace campañas de hasta <mark>9.000 contactos</mark>, procesa hasta <mark>100 respuestas simultáneas</mark> y atiende hasta <mark>1.400 interacciones al día</mark>.",

    "exp.title": "Experiencia",
    "exp.jam.date": "Feb 2026 a hoy",
    "exp.jam.role": "Fundador e ingeniero de software, JAM Soluciones Tecnológicas con IA",
    "exp.jam.text": "Diseño y pongo en producción sistemas de automatización con IA para empresas. Mi cliente principal es Grupo Activautos / CDA del Centro, con quien trabajo desde abril de 2026.",
    "exp.meg.date": "Abr 2024 a Jul 2025",
    "exp.meg.role": "Aprendiz de tecnología, Megalinea",
    "exp.meg.text": "Desarrollé un sistema de inventario con Power Apps y una aplicación complementaria para gestionarlo.",

    "proj.title": "Proyectos",
    "proj.valeria.name": "Valeria",
    "proj.valeria.for": "Agente de WhatsApp con IA para CDA del Centro",
    "proj.valeria.text": "Atiende a los clientes por WhatsApp y lanza campañas masivas. Un dashboard en tiempo real muestra las conversaciones.",
    "proj.valeria.stack": "n8n, OpenAI, WhatsApp Business API, Supabase",
    "proj.campaigns.name": "Campañas masivas",
    "proj.campaigns.for": "Sistema de envíos de WhatsApp para Grupo Activautos",
    "proj.campaigns.text": "Envía los mensajes por lotes para evitar los límites de tiempo de n8n.",
    "proj.campaigns.stack": "Node.js, Express, Railway, n8n",
    "proj.analytics.name": "Analítica en lenguaje natural",
    "proj.analytics.for": "Plataforma de consultas para Grupo Activautos",
    "proj.analytics.text": "Convierte preguntas escritas en lenguaje natural en consultas SQL para analizar los datos.",
    "proj.analytics.stack": "Python, FastAPI, GPT-4o, Next.js, SQL Server",
    "proj.sara.name": "Sara",
    "proj.sara.for": "Asistente de WhatsApp para Yerbabuena Restaurante",
    "proj.sara.text": "Gestiona reservas, reactiva clientes con campañas y verifica comprobantes de pago con GPT-4o Vision.",
    "proj.sara.stack": "n8n, OpenAI, Google Sheets, GitHub Pages",

    "skills.title": "Habilidades técnicas",
    "skills.ai.title": "Automatización e IA",
    "skills.ai.list": "n8n, WhatsApp Business API, OpenAI (GPT-4o, Whisper, Vision), webhooks, diseño de prompts",
    "skills.backend.title": "Backend",
    "skills.backend.list": "Python, FastAPI, Node.js, Express, .NET",
    "skills.data.title": "Datos e infraestructura",
    "skills.data.list": "Supabase, PostgreSQL, SQL Server, Railway, Google Workspace, Power Apps",

    "edu.title": "Educación",
    "edu.degree": "Ingeniería de Software, Institución Universitaria Uniempresarial",
    "edu.dates": "2021 a 2027 (graduación estimada), Bogotá",

    "contact.title": "¿Tienes una vacante o un proceso que automatizar?",
    "contact.text": "Escríbeme por WhatsApp o por correo.",
    "contact.wa": "Escribir por WhatsApp",
    "contact.email": "Enviar un correo",
    "contact.linkedin": "Ver LinkedIn",

    "wa.text": "Hola Juan Andrés, vi tu portafolio y me gustaría hablar contigo.",
    "cv.href": "assets/cv/Hoja_de_Vida_Juan_Andres_Mendieta_ES.pdf"
  },

  en: {
    "meta.title": "Juan Andrés Mendieta | Full Stack Developer and AI Automation Engineer",
    "meta.description": "Portfolio of Juan Andrés Mendieta: AI WhatsApp agents and automation systems running in production. Looking for on-site work in Bogotá, Ibagué or Cali.",
    "skip": "Skip to content",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.roles": "Full Stack Developer, software engineer and AI automation engineer.",
    "hero.pitch": "I build WhatsApp agents and AI automation systems that already run in production for businesses.",
    "hero.cv": "Download resume",
    "hero.wa": "Message me on WhatsApp",
    "hero.availability": "Looking for on-site work in Bogotá, Ibagué or Cali.",

    "chat.label": "Sample conversation with Valeria",
    "chat.status": "Sample conversation",
    "chat": [
      ["user", "Hi, what documents do I need for my car inspection?"],
      ["agent", "Hi! I'm Valeria, the virtual assistant of CDA del Centro. Happy to help. Is your vehicle private or public service?"],
      ["user", "Private"],
      ["agent", "Thanks. I'll walk you through what to bring and how the process works. If you'd rather talk to a person, I can connect you with an advisor."]
    ],

    "statement": "Valeria runs campaigns of up to <mark>9,000 contacts</mark>, handles up to <mark>100 simultaneous responses</mark> and serves up to <mark>1,400 interactions a day</mark>.",

    "exp.title": "Experience",
    "exp.jam.date": "Feb 2026 to present",
    "exp.jam.role": "Founder and software engineer, JAM Soluciones Tecnológicas con IA",
    "exp.jam.text": "I design and deploy AI automation systems for businesses. My main client is Grupo Activautos / CDA del Centro, where I have worked since April 2026.",
    "exp.meg.date": "Apr 2024 to Jul 2025",
    "exp.meg.role": "Technology apprentice, Megalinea",
    "exp.meg.text": "I developed an inventory system with Power Apps and a companion application to manage it.",

    "proj.title": "Projects",
    "proj.valeria.name": "Valeria",
    "proj.valeria.for": "AI WhatsApp agent for CDA del Centro",
    "proj.valeria.text": "Serves customers on WhatsApp and launches mass campaigns. A real-time dashboard shows the conversations.",
    "proj.valeria.stack": "n8n, OpenAI, WhatsApp Business API, Supabase",
    "proj.campaigns.name": "Mass campaigns",
    "proj.campaigns.for": "WhatsApp sending system for Grupo Activautos",
    "proj.campaigns.text": "Sends messages in batches to avoid n8n execution time limits.",
    "proj.campaigns.stack": "Node.js, Express, Railway, n8n",
    "proj.analytics.name": "Natural-language analytics",
    "proj.analytics.for": "Query platform for Grupo Activautos",
    "proj.analytics.text": "Turns questions written in natural language into SQL queries to analyze the data.",
    "proj.analytics.stack": "Python, FastAPI, GPT-4o, Next.js, SQL Server",
    "proj.sara.name": "Sara",
    "proj.sara.for": "WhatsApp assistant for Yerbabuena Restaurante",
    "proj.sara.text": "Manages reservations, reactivates customers with campaigns and verifies payment receipts with GPT-4o Vision.",
    "proj.sara.stack": "n8n, OpenAI, Google Sheets, GitHub Pages",

    "skills.title": "Technical skills",
    "skills.ai.title": "Automation and AI",
    "skills.ai.list": "n8n, WhatsApp Business API, OpenAI (GPT-4o, Whisper, Vision), webhooks, prompt design",
    "skills.backend.title": "Backend",
    "skills.backend.list": "Python, FastAPI, Node.js, Express, .NET",
    "skills.data.title": "Data and infrastructure",
    "skills.data.list": "Supabase, PostgreSQL, SQL Server, Railway, Google Workspace, Power Apps",

    "edu.title": "Education",
    "edu.degree": "Software Engineering, Institución Universitaria Uniempresarial",
    "edu.dates": "2021 to 2027 (expected graduation), Bogotá",

    "contact.title": "Do you have an opening or a process to automate?",
    "contact.text": "Write to me on WhatsApp or by email.",
    "contact.wa": "Message me on WhatsApp",
    "contact.email": "Send an email",
    "contact.linkedin": "View LinkedIn",

    "wa.text": "Hi Juan Andrés, I saw your portfolio and I would like to talk with you.",
    "cv.href": "assets/cv/Resume_Juan_Andres_Mendieta_EN.pdf"
  }
};
