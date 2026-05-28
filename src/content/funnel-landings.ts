export type FunnelStage = 'top' | 'mid' | 'bottom'
export type LandingLang = 'es' | 'en'

export interface FunnelLandingLocalizedContent {
  eyebrow: string
  title: string
  subtitle: string
  cta: string
  highlights: [string, string, string]
  formTitle: string
  formSubtitle: string
  consentLabel: string
  submitLabel: string
  successTitle: string
  successBody: string
}

export interface FunnelLandingDefinition {
  slug: string
  stage: FunnelStage
  name: string
  theme: {
    primaryFrom: string
    primaryTo: string
    surface: string
  }
  es: FunnelLandingLocalizedContent
  en: FunnelLandingLocalizedContent
}

export const funnelLandings: FunnelLandingDefinition[] = [
  {
    slug: 'leads-se-enfrian',
    stage: 'top',
    name: 'Tus leads se enfrían en menos de 24 horas',
    theme: { primaryFrom: '#0B4B5A', primaryTo: '#0A7A68', surface: '#E7F7F3' },
    es: {
      eyebrow: 'Guía práctica para equipos inmobiliarios',
      title: 'Tus leads se enfrían en menos de 24 horas',
      subtitle:
        'Si no respondes rápido a una consulta de compra o arriendo, el lead agenda con otra inmobiliaria.',
      cta: 'Descargar checklist',
      highlights: [
        'SLA de respuesta para portales, WhatsApp y llamadas',
        'Preguntas de calificación para comprador o arrendatario',
        'Secuencia de seguimiento para las primeras 24 horas',
      ],
      formTitle: 'Recibe el checklist de respuesta inmobiliaria',
      formSubtitle: 'Te lo enviamos al correo para aplicarlo hoy con tu equipo.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Descargar checklist',
      successTitle: 'Checklist enviado',
      successBody: 'Revisa tu correo. Si no lo ves, busca en promociones o spam.',
    },
    en: {
      eyebrow: 'Practical guide for real estate teams',
      title: 'Your leads go cold in under 24 hours',
      subtitle:
        'If you do not reply fast to a buyer or renter inquiry, prospects book with another agent.',
      cta: 'Download checklist',
      highlights: [
        'Response SLA for portals, WhatsApp, and calls',
        'Qualification questions for buyers and renters',
        'First-24-hour follow-up sequence',
      ],
      formTitle: 'Get the real estate response checklist',
      formSubtitle: 'We will email it so your team can apply it today.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'Download checklist',
      successTitle: 'Checklist sent',
      successBody: 'Check your inbox. If needed, review promotions or spam.',
    },
  },
  {
    slug: 'publicaciones-sin-respuesta',
    stage: 'top',
    name: 'Publicas propiedades y no recibes consultas calificadas',
    theme: { primaryFrom: '#3D2C14', primaryTo: '#8F5E1F', surface: '#FFF7E8' },
    es: {
      eyebrow: 'Guía práctica para equipos inmobiliarios',
      title: 'Publicas propiedades y no recibes consultas calificadas',
      subtitle:
        'No es solo volumen: es mensaje del inmueble, segmentación y velocidad de respuesta.',
      cta: 'Recibir guía',
      highlights: [
        'Checklist para anuncios de venta y arriendo que sí generan consultas',
        'Matriz de segmentación por tipo de inmueble, zona y presupuesto',
        'Guion de primera respuesta para filtrar interesados reales',
      ],
      formTitle: 'Recibe la guía de captación inmobiliaria',
      formSubtitle: 'Incluye formato práctico para portales, redes y WhatsApp.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Recibir guía',
      successTitle: 'Guía enviada',
      successBody: 'Te acabamos de enviar la guía a tu correo.',
    },
    en: {
      eyebrow: 'Practical guide for real estate teams',
      title: 'You publish properties but get unqualified inquiries',
      subtitle: 'It is not just volume. It is listing message, targeting, and response speed.',
      cta: 'Get guide',
      highlights: [
        'Listing clarity checklist for sale and rental properties',
        'Segmentation matrix by property type, area, and budget',
        'First-reply script to qualify serious prospects',
      ],
      formTitle: 'Get the real estate lead capture guide',
      formSubtitle: 'Includes a practical format for portals, social ads, and WhatsApp.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'Get guide',
      successTitle: 'Guide sent',
      successBody: 'We just sent the guide to your inbox.',
    },
  },
  {
    slug: 'seguimiento-desordenado',
    stage: 'top',
    name: 'Prospectos perdidos entre WhatsApp, llamadas y Excel',
    theme: { primaryFrom: '#3A2552', primaryTo: '#5F3B8A', surface: '#F5EEFF' },
    es: {
      eyebrow: 'Guía práctica para equipos inmobiliarios',
      title: 'Prospectos perdidos entre WhatsApp, llamadas y Excel',
      subtitle: 'Si cada asesor trabaja en un canal distinto, se pierden visitas y seguimientos.',
      cta: 'Descargar plantilla',
      highlights: [
        'Mapa de seguimiento desde primer contacto hasta cierre',
        'Priorización diaria según probabilidad de cierre',
        'Plantilla única para WhatsApp, llamadas y visitas',
      ],
      formTitle: 'Descarga la plantilla para ordenar tu pipeline',
      formSubtitle: 'Lista para equipos de brokers e inmobiliarias.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Descargar plantilla',
      successTitle: 'Plantilla enviada',
      successBody: 'Ya puedes revisar la plantilla en tu correo.',
    },
    en: {
      eyebrow: 'Practical guide for real estate teams',
      title: 'Prospects get lost across WhatsApp, calls, and spreadsheets',
      subtitle:
        'When every agent works from a different channel, visits and follow-ups fall through.',
      cta: 'Download template',
      highlights: [
        'Follow-up map from first contact to signed deal',
        'Daily prioritization by closing probability',
        'Single template for WhatsApp, calls, and visits',
      ],
      formTitle: 'Download the pipeline control template',
      formSubtitle: 'Ready to use for broker teams and agencies.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'Download template',
      successTitle: 'Template sent',
      successBody: 'You can now find the template in your inbox.',
    },
  },
  {
    slug: 'tasacion-sin-datos',
    stage: 'top',
    name: 'Sin datos de mercado es difícil defender precio',
    theme: { primaryFrom: '#0C3559', primaryTo: '#1B6EA9', surface: '#EAF6FF' },
    es: {
      eyebrow: 'Guía práctica para equipos inmobiliarios',
      title: 'Sin datos de mercado es difícil defender precio',
      subtitle:
        'Sin comparables por zona y tipología, el propietario cuestiona el precio sugerido.',
      cta: 'Ver ejemplo de reporte',
      highlights: [
        'Lectura de precio por m² por barrio y microzona',
        'Comparables por área, antigüedad y estado del inmueble',
        'Formato de reporte para captación y negociación de precio',
      ],
      formTitle: 'Recibe un ejemplo de reporte de valoración',
      formSubtitle: 'Te mostramos cómo sustentar precio ante propietario y comprador.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Ver ejemplo de reporte',
      successTitle: 'Reporte enviado',
      successBody: 'Revisa tu correo para ver el ejemplo completo.',
    },
    en: {
      eyebrow: 'Practical guide for real estate teams',
      title: 'Without market data, it is hard to defend pricing',
      subtitle: 'Without comparable data by area and property type, owners challenge your pricing.',
      cta: 'See report sample',
      highlights: [
        'Price-per-square-meter reading by neighborhood and microzone',
        'Comparables by size, age, and property condition',
        'Report format for pricing meetings and negotiations',
      ],
      formTitle: 'Get a real valuation report sample',
      formSubtitle: 'Learn how to defend price with owners and buyers.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'See report sample',
      successTitle: 'Report sent',
      successBody: 'Check your inbox for the full sample.',
    },
  },
  {
    slug: 'operacion-centralizada-frida',
    stage: 'mid',
    name: 'Cómo Frida centraliza propiedades, clientes y agenda',
    theme: { primaryFrom: '#0D4F3C', primaryTo: '#1D9B66', surface: '#ECFFF6' },
    es: {
      eyebrow: 'Caso de uso con Frida',
      title: 'Cómo Frida centraliza propiedades, clientes y agenda',
      subtitle: 'Centraliza inventario, leads y agenda en una sola operación inmobiliaria.',
      cta: 'Ver cómo funciona',
      highlights: [
        'Propiedades, clientes y tareas conectadas por negocio',
        'Ficha única con historial de visitas y conversaciones',
        'Agenda integrada para citas, open house y seguimientos',
      ],
      formTitle: 'Solicita un walkthrough operativo de Frida',
      formSubtitle: 'En 15 minutos ves cómo coordinar tu equipo sin hojas sueltas.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Ver cómo funciona',
      successTitle: 'Solicitud recibida',
      successBody: 'Nuestro equipo te contactará para coordinar el walkthrough.',
    },
    en: {
      eyebrow: 'Frida use case',
      title: 'How Frida centralizes properties, clients, and calendar',
      subtitle: 'Centralize inventory, leads, and calendar in one real estate operation.',
      cta: 'See how it works',
      highlights: [
        'Properties, contacts, and tasks connected by deal',
        'Single record with visit history and conversations',
        'Integrated calendar for tours, open houses, and follow-ups',
      ],
      formTitle: 'Request a Frida operations walkthrough',
      formSubtitle: 'In 15 minutes, see how to coordinate your team without spreadsheets.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'See how it works',
      successTitle: 'Request received',
      successBody: 'Our team will contact you to schedule the walkthrough.',
    },
  },
  {
    slug: 'difusion-multicanal-frida',
    stage: 'mid',
    name: 'Cómo Frida acelera difusión por WhatsApp, Email y SMS',
    theme: { primaryFrom: '#5B2C0A', primaryTo: '#D6781A', surface: '#FFF4EA' },
    es: {
      eyebrow: 'Caso de uso con Frida',
      title: 'Cómo Frida acelera la difusión de inmuebles por WhatsApp, Email y SMS',
      subtitle: 'Promociona inmuebles en minutos y detecta qué canal agenda más visitas.',
      cta: 'Ver flujo completo',
      highlights: [
        'Segmentación por perfil de cliente, zona e interés de inmueble',
        'Plantillas para lanzamiento, open house y reactivación',
        'Métricas por canal para saber qué campaña mueve visitas',
      ],
      formTitle: 'Recibe el flujo multicanal inmobiliario',
      formSubtitle: 'Te mostramos un caso real de difusión y seguimiento.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Ver flujo completo',
      successTitle: 'Flujo enviado',
      successBody: 'Te enviamos un caso práctico de difusión inmobiliaria.',
    },
    en: {
      eyebrow: 'Frida use case',
      title: 'How Frida speeds up property outreach on WhatsApp, Email, and SMS',
      subtitle: 'Promote listings in minutes and track which channel books more visits.',
      cta: 'View full flow',
      highlights: [
        'Segmentation by client profile, area, and property interest',
        'Templates for launches, open houses, and reactivation',
        'Channel metrics to see which campaign drives visits',
      ],
      formTitle: 'Get the real estate multichannel flow',
      formSubtitle: 'We will show you a practical distribution and follow-up use case.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'View full flow',
      successTitle: 'Flow sent',
      successBody: 'We sent you a practical real estate multichannel use case.',
    },
  },
  {
    slug: 'seguimiento-automatico-frida',
    stage: 'mid',
    name: 'Cómo Frida ordena seguimiento y prioriza oportunidad',
    theme: { primaryFrom: '#1D2D54', primaryTo: '#3C63C6', surface: '#EEF3FF' },
    es: {
      eyebrow: 'Caso de uso con Frida',
      title: 'Cómo Frida ordena seguimiento y prioriza oportunidad',
      subtitle: 'Frida ordena el seguimiento para no perder oportunidades de compra o arriendo.',
      cta: 'Ver demo rápida',
      highlights: [
        'Pipeline priorizado por etapa y antigüedad del lead',
        'Recordatorios automáticos para llamadas, visitas y cierres',
        'Historial completo por cliente e inmueble',
      ],
      formTitle: 'Solicita demo rápida',
      formSubtitle: 'Te enseñamos a enfocar al equipo en cierres semanales.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Ver demo rápida',
      successTitle: 'Demo solicitada',
      successBody: 'Tu solicitud quedó registrada. Te contactaremos pronto.',
    },
    en: {
      eyebrow: 'Frida use case',
      title: 'How Frida structures follow-up and prioritizes opportunities',
      subtitle: 'Frida organizes follow-up so no buying or rental opportunity gets lost.',
      cta: 'Watch quick demo',
      highlights: [
        'Pipeline prioritized by stage and lead recency',
        'Automatic reminders for calls, visits, and closing tasks',
        'Full history by client and property',
      ],
      formTitle: 'Request a quick follow-up demo',
      formSubtitle: 'See how to focus your team on weekly closings.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'Watch quick demo',
      successTitle: 'Demo requested',
      successBody: 'Your request is saved. We will contact you soon.',
    },
  },
  {
    slug: 'crm-kanban-8-etapas',
    stage: 'bottom',
    name: 'CRM Kanban 8 etapas',
    theme: { primaryFrom: '#5B0F2D', primaryTo: '#B41F5B', surface: '#FFEAF2' },
    es: {
      eyebrow: 'Funcionalidad destacada de Frida',
      title: 'CRM Kanban de 8 etapas diseñado para agentes inmobiliarios',
      subtitle: 'Sigue cada oportunidad inmobiliaria desde lead nuevo hasta cierre y postventa.',
      cta: 'Solicitar demo guiada',
      highlights: [
        'Etapas para captación, visita, negociación y cierre',
        'Filtros por asesor, proyecto, zona y urgencia',
        'Acciones rápidas para actualizar oportunidades en segundos',
      ],
      formTitle: 'Agenda una demo guiada del Kanban inmobiliario',
      formSubtitle: 'Conoce cómo adaptarlo a tu proceso comercial actual.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Solicitar demo guiada',
      successTitle: 'Demo guiada solicitada',
      successBody: 'En breve te escribimos para confirmar horario.',
    },
    en: {
      eyebrow: 'Frida feature spotlight',
      title: '8-stage CRM Kanban built for real estate agents',
      subtitle: 'Track every real estate deal from new lead to closing and post-sale.',
      cta: 'Request guided demo',
      highlights: [
        'Stages built for prospecting, visits, negotiation, and closing',
        'Filters by advisor, project, area, and urgency',
        'Quick actions to update opportunities in seconds',
      ],
      formTitle: 'Schedule a guided demo of the real estate Kanban',
      formSubtitle: 'See how to adapt it to your current sales process.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'Request guided demo',
      successTitle: 'Demo request in progress',
      successBody: 'We will reach out shortly to confirm schedule.',
    },
  },
  {
    slug: 'campanas-whatsapp-email-sms',
    stage: 'bottom',
    name: 'Campañas WhatsApp, Email y SMS con métricas',
    theme: { primaryFrom: '#103A2A', primaryTo: '#1B8D63', surface: '#E8FFF4' },
    es: {
      eyebrow: 'Funcionalidad destacada de Frida',
      title: 'Campañas de inmuebles por WhatsApp, Email y SMS con métricas por canal',
      subtitle: 'Activa campañas para nuevos listados, open house y reactivación de base.',
      cta: 'Probar caso real',
      highlights: [
        'Plantillas por tipo de inmueble y etapa del cliente',
        'Lecturas, clics y respuestas para detectar intención real',
        'Ajustes rápidos para invertir en el canal que más citas genera',
      ],
      formTitle: 'Quiero ver campañas inmobiliarias reales',
      formSubtitle: 'Recibe un caso aplicado a captación, venta o arriendo.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Probar caso real',
      successTitle: 'Caso real solicitado',
      successBody: 'Te enviaremos un caso adaptado a tu operación inmobiliaria.',
    },
    en: {
      eyebrow: 'Frida feature spotlight',
      title: 'Property campaigns on WhatsApp, Email, and SMS with channel metrics',
      subtitle: 'Launch campaigns for new listings, open houses, and database reactivation.',
      cta: 'Try real case',
      highlights: [
        'Templates by property type and buyer stage',
        'Opens, clicks, and replies to detect real intent',
        'Fast adjustments to invest in the channel that books more visits',
      ],
      formTitle: 'I want to see real estate campaigns',
      formSubtitle: 'Get a case for prospecting, sales, or rentals.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'Try real case',
      successTitle: 'Real case requested',
      successBody: 'We will send a case aligned with your real estate operation.',
    },
  },
  {
    slug: 'analisis-precio-m2-mapa',
    stage: 'bottom',
    name: 'Análisis de precio por m² en mapa',
    theme: { primaryFrom: '#1D2D54', primaryTo: '#4D7DE0', surface: '#EFF4FF' },
    es: {
      eyebrow: 'Funcionalidad destacada de Frida',
      title: 'Analiza precio por m² en mapa para valorar inmuebles con contexto',
      subtitle: 'Defiende precio con comparables relevantes y contexto geográfico real.',
      cta: 'Ver análisis real',
      highlights: [
        'Dibujo de zonas y microzonas con datos de mercado',
        'Comparables por área, tipología y antigüedad',
        'Reporte claro para sustentar precio con el cliente',
      ],
      formTitle: 'Quiero ver un análisis real por zona',
      formSubtitle: 'Recibe un ejemplo aplicado a captación o cierre.',
      consentLabel: 'Acepto recibir información comercial de Frida',
      submitLabel: 'Ver análisis real',
      successTitle: 'Análisis solicitado',
      successBody: 'Te enviaremos un ejemplo real para revisarlo en detalle.',
    },
    en: {
      eyebrow: 'Frida feature spotlight',
      title: 'Analyze price per m² on map to value properties with context',
      subtitle: 'Defend pricing with relevant comparables and real geographic context.',
      cta: 'See live analysis',
      highlights: [
        'Draw zones and microzones with market data',
        'Comparables by size, typology, and building age',
        'Clear report to support pricing in client meetings',
      ],
      formTitle: 'I want to see a real area analysis',
      formSubtitle: 'Get a sample for prospecting or closing.',
      consentLabel: 'I agree to receive commercial information from Frida',
      submitLabel: 'See live analysis',
      successTitle: 'Analysis requested',
      successBody: 'We will send a real sample for deeper review.',
    },
  },
]

export const getLandingSlugs = () => funnelLandings.map(landing => landing.slug)

export const getLandingBySlug = (slug: string) =>
  funnelLandings.find(landing => landing.slug === slug) ?? null

export const getLocalizedLanding = (slug: string, lang: LandingLang) => {
  const landing = getLandingBySlug(slug)
  if (!landing) return null

  const content = lang === 'en' ? landing.en : landing.es
  return {
    slug: landing.slug,
    stage: landing.stage,
    name: landing.name,
    theme: landing.theme,
    ...content,
  }
}
