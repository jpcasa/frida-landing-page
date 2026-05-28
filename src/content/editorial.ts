export type EditorialLang = 'es' | 'en'

export interface EditorialHeroFact {
  label: string
  value: string
}

export interface EditorialSourceLink {
  label: string
  href: string
  publisher?: string
}

export interface EditorialArticleSection {
  id: string
  title: string
  html: string
}

export interface EditorialCta {
  eyebrow: string
  title: string
  body: string
  primaryLabel: string
  primaryHref: string
  secondaryLabel: string
  secondaryHref: string
}

export interface EditorialLocalizedArticle {
  category: string
  title: string
  summary: string
  excerpt: string
  seoTitle?: string
  seoDescription?: string
  publishedLabel: string
  publishedAt: string
  readTime: string
  author: string
  authorRole: string
  updatedAt: string
  image?: string
  lead: string
  heroLabel: string
  heroSummary: string
  heroFacts: EditorialHeroFact[]
  takeawaysLabel: string
  takeaways: string[]
  sections: EditorialArticleSection[]
  quote: string
  quoteAttribution: string
  tocLabel: string
  relatedLabel: string
  sourcesLabel: string
  sources: EditorialSourceLink[]
  inlineCta: EditorialCta
  railCta: EditorialCta
  finalCta: EditorialCta
}

export interface EditorialArticleDefinition {
  slug: string
  related: string[]
  es: EditorialLocalizedArticle
  en: EditorialLocalizedArticle
}

export interface EditorialArticleSummary extends EditorialLocalizedArticle {
  slug: string
}

export const editorialBrand = {
  name: 'Lintel',
  signature: 'by Frida',
  slug: 'lintel',
  description: {
    es: 'Una publicación quieta sobre criterio inmobiliario, presentación editorial y operación comercial.',
    en: 'A quiet publication about real estate judgment, editorial presentation, and commercial operations.',
  },
}

export const editorialHomeCopy = {
  es: {
    eyebrow: 'Editorial inmobiliario',
    title: 'Criterio inmobiliario, sin ruido.',
    description:
      'Lintel observa cómo se presentan, argumentan y operan los inmuebles cuando el objetivo no es publicar más, sino publicar mejor.',
    manifestoTitle: 'Minimalista, no vacío.',
    manifestoBody:
      'Sin banners externos, sin bloques de display y sin la estética genérica del “blog corporativo”. Solo lectura limpia, contexto útil y momentos precisos para llevar al lector hacia Frida.',
    featuredLabel: 'Lectura destacada',
    archiveLabel: 'Archivo',
    cta: {
      eyebrow: 'Sistema comercial',
      title: 'Si el criterio ya está claro, el siguiente paso es sistematizarlo.',
      body: 'Frida conecta inventario, campañas, analítica y seguimiento para que una buena historia de venta no dependa de memoria ni de hojas sueltas.',
      primaryLabel: 'Explorar Frida',
      primaryHref: '/',
      secondaryLabel: 'Ver precios',
      secondaryHref: '/precios',
    },
  },
  en: {
    eyebrow: 'Real estate editorial',
    title: 'Real estate judgment, without the noise.',
    description:
      'Lintel looks at how listings are presented, defended, and operated when the goal is not to publish more, but to publish better.',
    manifestoTitle: 'Minimal, not empty.',
    manifestoBody:
      'No external ads, no display clutter, and no generic corporate blog polish. Just clear reading, useful context, and precise moments that lead readers back to Frida.',
    featuredLabel: 'Featured read',
    archiveLabel: 'Archive',
    cta: {
      eyebrow: 'Commercial system',
      title: 'Once the judgment is clear, the next step is to systematize it.',
      body: 'Frida connects inventory, campaigns, analytics, and follow-up so a strong selling story does not depend on memory or scattered spreadsheets.',
      primaryLabel: 'Explore Frida',
      primaryHref: '/en/',
      secondaryLabel: 'View pricing',
      secondaryHref: '/en/pricing',
    },
  },
} as const

const fridaLinks = {
  es: {
    product: '/',
    pricing: '/precios',
    marketing: '/marketing',
    analytics: '/analisis',
  },
  en: {
    product: '/en/',
    pricing: '/en/pricing',
    marketing: '/en/marketing',
    analytics: '/en/analytics',
  },
} as const

const editorialArticles: EditorialArticleDefinition[] = [
  {
    slug: 'elevar-valor-percibido-propiedad',
    related: ['open-house-que-califica', 'inventario-lento-pierde-traccion'],
    es: {
      category: 'Presentación premium',
      title: 'Cómo elevar el valor percibido de una propiedad antes de publicarla',
      summary:
        'En residencial de alto ticket, el precio no se defiende solo con comparables. También se sostiene con edición, secuencia y una operación comercial que inspire control.',
      excerpt:
        'Una guía para publicar menos piezas, pero con más intención, más claridad y más confianza.',
      publishedLabel: '12 marzo 2026',
      publishedAt: '2026-03-12T05:00:00.000Z',
      readTime: '6 min de lectura',
      author: 'Equipo editorial',
      authorRole: 'Lintel by Frida',
      updatedAt: '2026-03-12T05:00:00.000Z',
      image: '/og-image.png',
      lead: 'Una propiedad puede tener metraje, ubicación y arquitectura, pero aun así entrar al mercado con una sensación de urgencia barata. El valor percibido empieza antes del tour: en cómo se encuadra, qué se omite y qué tan coherente se ve la operación detrás de cada publicación.',
      heroLabel: 'Edición editorial',
      heroSummary:
        'El comprador premium detecta desorden mucho antes de detectar precio. Una publicación sobreactuada o mal secuenciada erosiona la confianza desde la primera pantalla.',
      heroFacts: [
        { label: 'Señal 01', value: 'menos piezas, mejor jerarquizadas' },
        { label: 'Señal 02', value: 'relato visual antes que saturación' },
        { label: 'Señal 03', value: 'seguimiento coherente después del clic' },
      ],
      takeawaysLabel: 'Lo esencial',
      takeaways: [
        'La confianza entra por claridad visual, no por dramatismo.',
        'La ficha técnica debe respaldar la narrativa, no reemplazarla.',
        'La experiencia posterior al lead define si el valor publicado se sostiene.',
      ],
      sections: [
        {
          id: 'precio-se-defiende-antes',
          title: 'El precio se defiende antes de la llamada',
          html: `
            <p>En muchas operaciones, la conversación de precio comienza demasiado tarde. El propietario cree que el problema es el mercado; el agente siente que faltan argumentos; el comprador sospecha que hay una brecha entre el relato y la realidad. En ese punto, la publicación ya hizo daño.</p>
            <p>Una buena pieza de salida no intenta explicar todo. Ordena la percepción. Presenta primero aquello que justifica el valor: luz, proporción, privacidad, relación con el exterior, profundidad de la planta, calidad de materiales o rareza de la ubicación. El resto llega después, cuando la atención ya fue ganada.</p>
            <p>Cuando todo aparece al mismo tiempo, nada parece decisivo. El resultado es una propiedad correcta, pero intercambiable. Y lo intercambiable se termina negociando más duro.</p>
          `,
        },
        {
          id: 'narrativa-visual-filtra',
          title: 'La narrativa visual filtra mejor que una ficha extensa',
          html: `
            <p>Las propiedades con mejor desempeño comercial no siempre son las que tienen más activos, sino las que presentan una lectura más nítida. Una secuencia corta de imágenes bien elegidas suele generar más interés calificado que una galería larga sin criterio.</p>
            <p>La publicación debería responder tres preguntas, en este orden: qué se siente vivir aquí, por qué esta pieza es distinta y qué tipo de comprador la va a valorar. Si esas tres capas no aparecen, la ficha técnica se vuelve ruido.</p>
            <ul>
              <li>Abre con una imagen que establezca atmósfera, no inventario.</li>
              <li>Usa el texto para dirigir la lectura, no para repetir atributos obvios.</li>
              <li>Evita la acumulación de detalles secundarios en el primer scroll.</li>
            </ul>
          `,
        },
        {
          id: 'operacion-coherente',
          title: 'La operación también comunica valor',
          html: `
            <p>El valor percibido se rompe rápido cuando el flujo comercial posterior no acompaña la promesa inicial. Si el lead llega a una publicación precisa y luego recibe información desordenada, respuestas lentas o enlaces inconexos, la narrativa pierde credibilidad.</p>
            <p>Por eso la edición no es solo una cuestión creativa. Es una cuestión operativa. Un inventario bien organizado, una carpeta clara de materiales, plantillas consistentes y seguimiento visible para el equipo permiten que la propiedad conserve su tono premium en cada punto de contacto.</p>
            <p>Publicar con criterio y operar con fricción es una contradicción costosa. En cambio, cuando la historia comercial y el sistema interno se parecen, el cierre se siente más natural y menos defensivo.</p>
          `,
        },
      ],
      quote: 'La confianza entra por la claridad antes que por el dramatismo.',
      quoteAttribution: 'Nota editorial',
      tocLabel: 'En esta lectura',
      relatedLabel: 'Artículos relacionados',
      sourcesLabel: 'Fuentes y referencias',
      sources: [
        {
          label: 'NAR: 2025 Profile of Home Staging',
          href: 'https://www.nar.realtor/infographics/2025-profile-of-home-staging-snapshot',
          publisher: 'National Association of REALTORS',
        },
        {
          label: 'NAR: Preparing & Staging a House for Sale',
          href: 'https://www.nar.realtor/infographics/preparing-staging-a-house-for-sale',
          publisher: 'National Association of REALTORS',
        },
      ],
      inlineCta: {
        eyebrow: 'De criterio a sistema',
        title: 'La edición funciona mejor cuando el inventario ya está ordenado.',
        body: 'Con Frida puedes centralizar propiedades, campañas y seguimiento para que cada publicación premium tenga continuidad comercial real.',
        primaryLabel: 'Ver Frida en acción',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Explorar marketing',
        secondaryHref: fridaLinks.es.marketing,
      },
      railCta: {
        eyebrow: 'CTA discreto',
        title: 'Convierte una buena presentación en una operación repetible.',
        body: 'Frida conecta inventario, piezas públicas y respuesta comercial sin ensuciar la experiencia editorial.',
        primaryLabel: 'Explorar Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Ver precios',
        secondaryHref: fridaLinks.es.pricing,
      },
      finalCta: {
        eyebrow: 'Siguiente paso',
        title: 'Si ya sabes qué mostrar primero, también conviene saber qué pasa después del lead.',
        body: 'Frida te ayuda a sostener el tono de una publicación premium con seguimiento, analítica y materiales listos para compartir.',
        primaryLabel: 'Entrar a Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Ver analítica',
        secondaryHref: fridaLinks.es.analytics,
      },
    },
    en: {
      category: 'Premium presentation',
      title: 'How to raise a property’s perceived value before it goes live',
      summary:
        'In high-ticket residential, price is not defended by comps alone. It is also defended by editing, sequencing, and a commercial operation that feels under control.',
      excerpt:
        'A guide for publishing fewer assets with more intention, more clarity, and more trust.',
      publishedLabel: 'March 12, 2026',
      publishedAt: '2026-03-12T05:00:00.000Z',
      readTime: '6 min read',
      author: 'Editorial desk',
      authorRole: 'Lintel by Frida',
      updatedAt: '2026-03-12T05:00:00.000Z',
      image: '/og-image.png',
      lead: 'A property can have square footage, location, and architecture and still enter the market with the feeling of cheap urgency. Perceived value starts before the tour: in the framing, in what gets omitted, and in how coherent the operation behind each listing looks.',
      heroLabel: 'Editorial framing',
      heroSummary:
        'Premium buyers spot disorder long before they debate price. An overworked or poorly sequenced listing erodes trust on the first screen.',
      heroFacts: [
        { label: 'Signal 01', value: 'fewer assets, better hierarchy' },
        { label: 'Signal 02', value: 'visual narrative over saturation' },
        { label: 'Signal 03', value: 'commercial follow-up after the click' },
      ],
      takeawaysLabel: 'The core idea',
      takeaways: [
        'Trust enters through visual clarity, not theatrical drama.',
        'Technical detail should support the narrative, not replace it.',
        'The post-lead experience determines whether perceived value survives.',
      ],
      sections: [
        {
          id: 'price-is-defended-early',
          title: 'Price is defended before the call happens',
          html: `
            <p>In many deals, the pricing conversation starts too late. The owner thinks the market is the problem, the agent feels short on arguments, and the buyer senses a gap between story and reality. By then, the listing has already done damage.</p>
            <p>A strong launch asset does not try to explain everything. It orders perception. It leads with what truly justifies the asking price: light, proportion, privacy, exterior relationship, plan depth, material quality, or location rarity. Everything else comes later, after attention has been earned.</p>
            <p>When everything appears at once, nothing feels decisive. The result is a property that seems correct, but interchangeable. And interchangeable assets get negotiated harder.</p>
          `,
        },
        {
          id: 'visual-narrative-filters',
          title: 'Visual narrative filters better than a longer spec sheet',
          html: `
            <p>The listings that perform best commercially are not always the ones with more assets, but the ones with cleaner reading. A short sequence of well-chosen images often creates more qualified interest than a long gallery without judgment.</p>
            <p>A listing should answer three questions in order: what does it feel like to live here, why is this asset different, and what kind of buyer will value it. When those layers are missing, the spec sheet becomes noise.</p>
            <ul>
              <li>Open with an image that establishes atmosphere, not inventory.</li>
              <li>Use copy to direct the reading, not to repeat obvious attributes.</li>
              <li>Avoid secondary detail overload on the first scroll.</li>
            </ul>
          `,
        },
        {
          id: 'operation-communicates-value',
          title: 'Operations also communicate value',
          html: `
            <p>Perceived value breaks quickly when the commercial flow that follows does not support the initial promise. If a lead arrives through a precise listing and then receives scattered information, slow replies, or disconnected links, the narrative loses credibility.</p>
            <p>That is why editing is not just a creative matter. It is an operational one. Well-organized inventory, clear collateral, consistent templates, and visible team follow-up allow a property to keep its premium tone across every touchpoint.</p>
            <p>Publishing with judgment and operating with friction is an expensive contradiction. When the sales story and the internal system resemble one another, closing feels more natural and less defensive.</p>
          `,
        },
      ],
      quote: 'Trust enters through clarity before it enters through drama.',
      quoteAttribution: 'Editorial note',
      tocLabel: 'In this read',
      relatedLabel: 'Related reads',
      sourcesLabel: 'Sources and references',
      sources: [
        {
          label: 'NAR: 2025 Profile of Home Staging',
          href: 'https://www.nar.realtor/infographics/2025-profile-of-home-staging-snapshot',
          publisher: 'National Association of REALTORS',
        },
        {
          label: 'NAR: Preparing & Staging a House for Sale',
          href: 'https://www.nar.realtor/infographics/preparing-staging-a-house-for-sale',
          publisher: 'National Association of REALTORS',
        },
      ],
      inlineCta: {
        eyebrow: 'From judgment to system',
        title: 'Editing works better when the inventory is already structured.',
        body: 'Frida centralizes listings, campaigns, and follow-up so every premium publication has a real commercial backbone.',
        primaryLabel: 'See Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'Explore marketing',
        secondaryHref: fridaLinks.en.marketing,
      },
      railCta: {
        eyebrow: 'Quiet CTA',
        title: 'Turn a strong presentation into a repeatable commercial flow.',
        body: 'Frida connects inventory, public-facing assets, and commercial response without cluttering the editorial experience.',
        primaryLabel: 'Explore Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'View pricing',
        secondaryHref: fridaLinks.en.pricing,
      },
      finalCta: {
        eyebrow: 'Next step',
        title:
          'Once you know what to show first, it helps to know what happens after the lead arrives.',
        body: 'Frida helps you sustain the tone of a premium listing with follow-up, analytics, and ready-to-share materials.',
        primaryLabel: 'Open Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'View analytics',
        secondaryHref: fridaLinks.en.analytics,
      },
    },
  },
  {
    slug: 'open-house-que-califica',
    related: ['elevar-valor-percibido-propiedad', 'inventario-lento-pierde-traccion'],
    es: {
      category: 'Experiencia de visita',
      title: 'Qué debe tener un open house para atraer compradores calificados',
      summary:
        'Un open house bien ejecutado no busca tráfico masivo. Busca lectura de intención, contexto suficiente y una salida comercial clara para el agente.',
      excerpt: 'Diseñar una visita también es diseñar un filtro. Y ese filtro puede ser elegante.',
      publishedLabel: '11 marzo 2026',
      publishedAt: '2026-03-11T05:00:00.000Z',
      readTime: '5 min de lectura',
      author: 'Equipo editorial',
      authorRole: 'Lintel by Frida',
      updatedAt: '2026-03-11T05:00:00.000Z',
      image: '/og-image.png',
      lead: 'Muchos open house fracasan por intentar parecer concurridos en lugar de parecer pertinentes. La visita debería reforzar la narrativa de la propiedad y ayudar al comprador serio a proyectarse sin fricción ni saturación.',
      heroLabel: 'Visita con intención',
      heroSummary:
        'La experiencia ideal no es la más bulliciosa. Es la que permite leer atención real, objeciones concretas y señales de cierre con calma.',
      heroFacts: [
        { label: 'Ritmo', value: 'franjas cortas, no puertas abiertas eternas' },
        { label: 'Curaduría', value: 'menos materiales, mejor seleccionados' },
        { label: 'Salida', value: 'seguimiento agendado antes de terminar' },
      ],
      takeawaysLabel: 'Tres ajustes útiles',
      takeaways: [
        'Conviene citar por ventanas y no por aglomeración.',
        'La visita debe resolver dudas, no improvisarlas.',
        'El post-visita importa tanto como la ambientación.',
      ],
      sections: [
        {
          id: 'ritmo-de-la-visita',
          title: 'El ritmo de la visita determina el tipo de conversación',
          html: `
            <p>Cuando todo el mundo entra al mismo tiempo, la propiedad se vuelve un escenario de circulación y no de lectura. En cambio, las ventanas cortas y controladas permiten conversaciones más útiles: objeciones reales, prioridades de uso y señales sobre capacidad de decisión.</p>
            <p>La logística también transmite posicionamiento. Un acceso claro, una secuencia definida y materiales preparados de antemano producen una sensación de cuidado que el comprador nota incluso si no la verbaliza.</p>
          `,
        },
        {
          id: 'materiales-que-acompanan',
          title: 'Los materiales deben acompañar la escena, no competir con ella',
          html: `
            <p>Un open house no necesita una mesa llena de PDFs impresos y datos dispersos. Necesita muy pocos soportes, pero bien elegidos: una ficha breve, una lectura de entorno y una forma inmediata de continuar la conversación.</p>
            <p>Cuando la información esencial está lista y accesible, el agente puede dedicar la visita a observar. Eso permite detectar qué parte de la propiedad está activando interés real y qué parte requiere contexto adicional.</p>
          `,
        },
        {
          id: 'salida-comercial',
          title: 'La salida comercial debe quedar resuelta antes de que el visitante se vaya',
          html: `
            <p>El error más común es terminar la visita con un “te escribo luego”. Si el comprador realmente conectó, la siguiente acción debería quedar definida en ese momento: envío de material, segunda visita, conversación con familia o llamada de cierre.</p>
            <p>Ese pequeño cierre operativo convierte una experiencia bonita en una oportunidad visible. Sin esa transición, el open house queda como un evento agradable, pero comercialmente opaco.</p>
          `,
        },
      ],
      quote:
        'Un buen open house no busca parecer lleno; busca parecer inevitable para el comprador correcto.',
      quoteAttribution: 'Nota editorial',
      tocLabel: 'Índice',
      relatedLabel: 'Sigue leyendo',
      sourcesLabel: 'Fuentes y referencias',
      sources: [
        {
          label: 'NAR: Consumer Guide to Open Houses and Written Agreements',
          href: 'https://www.nar.realtor/sites/default/files/2024-09/consumer-guide-to-open-houses-written-agreements-2024-08-29.pdf',
          publisher: 'National Association of REALTORS',
        },
        {
          label: 'NAR: Consumer Guide - Marketing Your Home',
          href: 'https://www.nar.realtor/sites/default/files/2025-03/consumer-guide-marketing-your-home-2025-03-12.pdf',
          publisher: 'National Association of REALTORS',
        },
      ],
      inlineCta: {
        eyebrow: 'Después de la visita',
        title: 'Agendar el siguiente paso no debería depender de memoria.',
        body: 'Frida te ayuda a registrar interés, compartir materiales y mover cada lead con contexto completo después del open house.',
        primaryLabel: 'Ver seguimiento en Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Explorar analítica',
        secondaryHref: fridaLinks.es.analytics,
      },
      railCta: {
        eyebrow: 'Operación visible',
        title: 'Ordena visitas, materiales y follow-up desde un solo lugar.',
        body: 'La experiencia premium también se sostiene con tiempos claros y trazabilidad comercial.',
        primaryLabel: 'Explorar Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Ver marketing',
        secondaryHref: fridaLinks.es.marketing,
      },
      finalCta: {
        eyebrow: 'Cerrar con contexto',
        title: 'Si la visita funcionó, conviene que el seguimiento conserve esa misma precisión.',
        body: 'Con Frida puedes continuar la conversación con enlaces, materiales y tareas visibles para todo el equipo.',
        primaryLabel: 'Empezar con Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Ver precios',
        secondaryHref: fridaLinks.es.pricing,
      },
    },
    en: {
      category: 'Visit experience',
      title: 'What an open house needs to attract qualified buyers',
      summary:
        'A well-run open house does not aim for maximum traffic. It aims for readable intent, enough context, and a clear commercial exit for the agent.',
      excerpt:
        'Designing a visit is also designing a filter. And that filter can still feel elegant.',
      publishedLabel: 'March 11, 2026',
      publishedAt: '2026-03-11T05:00:00.000Z',
      readTime: '5 min read',
      author: 'Editorial desk',
      authorRole: 'Lintel by Frida',
      updatedAt: '2026-03-11T05:00:00.000Z',
      image: '/og-image.png',
      lead: 'Many open houses underperform because they try to feel busy instead of relevant. The visit should reinforce the property story and help a serious buyer picture themselves there without friction or overload.',
      heroLabel: 'Visit with intent',
      heroSummary:
        'The ideal experience is not the loudest one. It is the one that reveals real attention, concrete objections, and closing signals calmly.',
      heroFacts: [
        { label: 'Pacing', value: 'short windows instead of endless access' },
        { label: 'Curation', value: 'fewer materials, better selected' },
        { label: 'Exit', value: 'next step scheduled before leaving' },
      ],
      takeawaysLabel: 'Three useful adjustments',
      takeaways: [
        'Time windows work better than crowding.',
        'Visits should resolve doubts, not improvise them.',
        'Post-visit flow matters as much as staging.',
      ],
      sections: [
        {
          id: 'visit-pacing',
          title: 'The visit pace determines the kind of conversation you get',
          html: `
            <p>When everyone arrives at once, the property turns into a circulation scene rather than a space to read. Short, controlled windows allow far better conversations: real objections, use priorities, and clues about decision readiness.</p>
            <p>Logistics also signal positioning. Clear access, a defined sequence, and prepared materials create a sense of care that buyers notice even if they never say it out loud.</p>
          `,
        },
        {
          id: 'supporting-materials',
          title: 'Materials should support the scene, not compete with it',
          html: `
            <p>An open house does not need a table full of printed PDFs and scattered data. It needs very few supports, chosen well: a short sheet, a neighborhood read, and an immediate way to continue the conversation.</p>
            <p>When the essential information is ready and accessible, the agent can spend the visit observing. That makes it easier to spot which part of the property is creating real interest and which part still needs context.</p>
          `,
        },
        {
          id: 'commercial-exit',
          title: 'The commercial exit should be resolved before the visitor leaves',
          html: `
            <p>The most common mistake is to end with “I’ll write to you later.” If the buyer truly connected, the next action should be defined on the spot: a materials send, a second visit, a family review, or a closing call.</p>
            <p>That small operational close turns a pleasant experience into a visible opportunity. Without it, the open house remains attractive but commercially opaque.</p>
          `,
        },
      ],
      quote:
        'A strong open house does not try to feel crowded; it tries to feel inevitable for the right buyer.',
      quoteAttribution: 'Editorial note',
      tocLabel: 'Index',
      relatedLabel: 'Keep reading',
      sourcesLabel: 'Sources and references',
      sources: [
        {
          label: 'NAR: Consumer Guide to Open Houses and Written Agreements',
          href: 'https://www.nar.realtor/sites/default/files/2024-09/consumer-guide-to-open-houses-written-agreements-2024-08-29.pdf',
          publisher: 'National Association of REALTORS',
        },
        {
          label: 'NAR: Consumer Guide - Marketing Your Home',
          href: 'https://www.nar.realtor/sites/default/files/2025-03/consumer-guide-marketing-your-home-2025-03-12.pdf',
          publisher: 'National Association of REALTORS',
        },
      ],
      inlineCta: {
        eyebrow: 'After the visit',
        title: 'Scheduling the next step should not depend on memory.',
        body: 'Frida helps you log interest, share collateral, and move each lead forward with full context after the open house.',
        primaryLabel: 'See follow-up in Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'Explore analytics',
        secondaryHref: fridaLinks.en.analytics,
      },
      railCta: {
        eyebrow: 'Visible operations',
        title: 'Organize visits, materials, and follow-up from one place.',
        body: 'A premium experience is also sustained by clear timing and commercial traceability.',
        primaryLabel: 'Explore Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'View marketing',
        secondaryHref: fridaLinks.en.marketing,
      },
      finalCta: {
        eyebrow: 'Close with context',
        title: 'If the visit worked, the follow-up should keep the same precision.',
        body: 'With Frida you can continue the conversation with links, materials, and tasks visible to the whole team.',
        primaryLabel: 'Start with Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'View pricing',
        secondaryHref: fridaLinks.en.pricing,
      },
    },
  },
  {
    slug: 'inventario-lento-pierde-traccion',
    related: ['elevar-valor-percibido-propiedad', 'open-house-que-califica'],
    es: {
      category: 'Operación comercial',
      title: 'Por qué un inventario lento pierde tracción aunque tenga buenas propiedades',
      summary:
        'A veces el problema no es la captación ni la calidad del activo. Es la lentitud invisible del sistema que sostiene publicaciones, respuesta y redistribución comercial.',
      excerpt:
        'Cuando el inventario se siente estático, el mercado no siempre está diciendo “no”; muchas veces está diciendo “no entendí”.',
      publishedLabel: '10 marzo 2026',
      publishedAt: '2026-03-10T05:00:00.000Z',
      readTime: '5 min de lectura',
      author: 'Equipo editorial',
      authorRole: 'Lintel by Frida',
      updatedAt: '2026-03-10T05:00:00.000Z',
      image: '/og-image.png',
      lead: 'Hay carteras con propiedades sólidas que se ven más agotadas de lo que realmente están. No porque el activo haya dejado de tener valor, sino porque la operación lo vuelve lento: materiales viejos, links dispersos, seguimiento fragmentado y campañas que no aprenden.',
      heroLabel: 'Fricción silenciosa',
      heroSummary:
        'La falta de movimiento casi nunca se percibe como un problema de sistema, pero el comprador sí nota sus síntomas: inconsistencia, demora y poca claridad.',
      heroFacts: [
        { label: 'Síntoma 01', value: 'la misma pieza circula sin variación' },
        { label: 'Síntoma 02', value: 'cada asesor responde distinto' },
        { label: 'Síntoma 03', value: 'no hay lectura de qué contenido convirtió' },
      ],
      takeawaysLabel: 'Dónde mirar primero',
      takeaways: [
        'La lentitud operativa se traduce en menor valor percibido.',
        'Repetir la misma distribución no equivale a trabajar el inventario.',
        'Sin trazabilidad, el equipo no sabe qué mejorar ni qué abandonar.',
      ],
      sections: [
        {
          id: 'inventario-estatico',
          title: 'Un inventario quieto se vuelve difícil de releer',
          html: `
            <p>El mercado acepta repetición solo cuando cada nueva salida aporta una lectura diferente. Si la propiedad reaparece con la misma jerarquía, las mismas fotos y el mismo texto, la sensación que produce no es consistencia: es desgaste.</p>
            <p>La actualización comercial no siempre exige un cambio grande. A veces basta con una nueva narrativa, una edición más precisa o un enfoque distinto del comprador objetivo. Lo importante es que el activo vuelva a entrar en conversación con sentido.</p>
          `,
        },
        {
          id: 'respuesta-fragmentada',
          title: 'La respuesta fragmentada erosiona interés que parecía sano',
          html: `
            <p>Muchas veces sí existe interés, pero llega a un sistema que lo desordena. Un agente comparte un PDF, otro manda un enlace viejo, otro pide esperar. El comprador no ve “falta de coordinación”; ve incertidumbre.</p>
            <p>Esa incertidumbre pesa más en propiedades exigentes, donde la experiencia comercial forma parte del producto. Si el equipo no ofrece una lectura coherente, el inmueble empieza a parecer más riesgoso de lo que realmente es.</p>
          `,
        },
        {
          id: 'analitica-para-decidir',
          title: 'Sin analítica operativa, el equipo insiste donde ya no hay señal',
          html: `
            <p>La intuición comercial sigue siendo valiosa, pero necesita contraste. Saber qué piezas generaron clic, qué campaña movió conversaciones y qué activo dejó de responder permite decidir con menos ansiedad.</p>
            <p>Cuando esa información no existe, el inventario se mueve por hábito. Y el hábito, en real estate, suele alargar ciclos que ya venían pidiendo una decisión editorial o comercial distinta.</p>
          `,
        },
      ],
      quote:
        'Un activo puede seguir siendo bueno y aun así verse cansado por culpa del sistema que lo rodea.',
      quoteAttribution: 'Nota editorial',
      tocLabel: 'Ruta de lectura',
      relatedLabel: 'También en Lintel',
      sourcesLabel: 'Fuentes y referencias',
      sources: [
        {
          label: 'Realtor.com Research: January 2026 Housing Market Trends',
          href: 'https://www.realtor.com/research/january-2026-data/',
          publisher: 'Realtor.com Research',
        },
        {
          label: 'NAR: Consumer Guide - Marketing Your Home',
          href: 'https://www.nar.realtor/sites/default/files/2025-03/consumer-guide-marketing-your-home-2025-03-12.pdf',
          publisher: 'National Association of REALTORS',
        },
      ],
      inlineCta: {
        eyebrow: 'Inventario vivo',
        title: 'No basta con tener propiedades; importa cómo se mueven.',
        body: 'Frida permite centralizar piezas, campañas y respuestas para que cada activo conserve tracción comercial con menos fricción.',
        primaryLabel: 'Ver inventario en Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Explorar campañas',
        secondaryHref: fridaLinks.es.marketing,
      },
      railCta: {
        eyebrow: 'Menos fricción',
        title: 'Da contexto al equipo antes de pedirle más velocidad.',
        body: 'Un mejor sistema comercial reduce repeticiones, enlaces viejos y seguimientos ciegos.',
        primaryLabel: 'Explorar Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Ver precios',
        secondaryHref: fridaLinks.es.pricing,
      },
      finalCta: {
        eyebrow: 'Activar cartera',
        title: 'Si tu inventario ya tiene valor, Frida ayuda a que vuelva a verse así.',
        body: 'Centraliza activos, materiales y seguimiento para que cada propiedad recupere ritmo y lectura comercial.',
        primaryLabel: 'Conocer Frida',
        primaryHref: fridaLinks.es.product,
        secondaryLabel: 'Ver analítica',
        secondaryHref: fridaLinks.es.analytics,
      },
    },
    en: {
      category: 'Commercial operations',
      title: 'Why slow inventory loses traction even when the properties are good',
      summary:
        'Sometimes the problem is not acquisition or asset quality. It is the invisible slowness of the system behind publication, response, and redistribution.',
      excerpt:
        'When inventory starts to feel static, the market is not always saying “no”; often it is saying “I did not understand it.”',
      publishedLabel: 'March 10, 2026',
      publishedAt: '2026-03-10T05:00:00.000Z',
      readTime: '5 min read',
      author: 'Editorial desk',
      authorRole: 'Lintel by Frida',
      updatedAt: '2026-03-10T05:00:00.000Z',
      image: '/og-image.png',
      lead: 'Some portfolios hold strong properties that look more exhausted than they truly are. Not because the asset lost value, but because the operation made it slow: stale collateral, scattered links, fragmented follow-up, and campaigns that never learn.',
      heroLabel: 'Silent friction',
      heroSummary:
        'Lack of movement is rarely read as a systems problem, but buyers notice its symptoms immediately: inconsistency, delay, and thin clarity.',
      heroFacts: [
        { label: 'Symptom 01', value: 'the same asset circulates unchanged' },
        { label: 'Symptom 02', value: 'every advisor replies differently' },
        { label: 'Symptom 03', value: 'no reading of what actually converted' },
      ],
      takeawaysLabel: 'Where to look first',
      takeaways: [
        'Operational slowness turns into lower perceived value.',
        'Repeating the same distribution is not the same as working the inventory.',
        'Without traceability, the team does not know what to improve or retire.',
      ],
      sections: [
        {
          id: 'static-inventory',
          title: 'Static inventory becomes harder to reread',
          html: `
            <p>The market only tolerates repetition when each new release adds a different reading. If a property reappears with the same hierarchy, the same photos, and the same copy, the feeling it creates is not consistency. It is fatigue.</p>
            <p>Commercial refresh does not always require a major change. Sometimes a new narrative, a sharper edit, or a different target-buyer lens is enough. What matters is that the asset re-enters the conversation with purpose.</p>
          `,
        },
        {
          id: 'fragmented-response',
          title: 'Fragmented response erodes interest that looked healthy',
          html: `
            <p>Interest often does exist, but it lands in a system that scrambles it. One agent sends a PDF, another shares an outdated link, another asks the buyer to wait. The buyer does not see “poor coordination”; they see uncertainty.</p>
            <p>That uncertainty weighs more heavily on demanding assets, where the commercial experience is part of the product. If the team cannot offer a coherent reading, the property starts to feel riskier than it really is.</p>
          `,
        },
        {
          id: 'analytics-for-decisions',
          title: 'Without operational analytics, teams keep pushing where signal is already gone',
          html: `
            <p>Commercial intuition still matters, but it needs contrast. Knowing which assets earned clicks, which campaign created conversations, and which listing stopped responding allows a team to decide with less anxiety.</p>
            <p>Without that information, inventory moves by habit. And habit, in real estate, often extends cycles that were already asking for a different editorial or commercial decision.</p>
          `,
        },
      ],
      quote:
        'An asset can still be strong and yet look tired because of the system surrounding it.',
      quoteAttribution: 'Editorial note',
      tocLabel: 'Reading path',
      relatedLabel: 'Also in Lintel',
      sourcesLabel: 'Sources and references',
      sources: [
        {
          label: 'Realtor.com Research: January 2026 Housing Market Trends',
          href: 'https://www.realtor.com/research/january-2026-data/',
          publisher: 'Realtor.com Research',
        },
        {
          label: 'NAR: Consumer Guide - Marketing Your Home',
          href: 'https://www.nar.realtor/sites/default/files/2025-03/consumer-guide-marketing-your-home-2025-03-12.pdf',
          publisher: 'National Association of REALTORS',
        },
      ],
      inlineCta: {
        eyebrow: 'Living inventory',
        title: 'It is not enough to have listings; what matters is how they move.',
        body: 'Frida centralizes assets, campaigns, and responses so each property keeps commercial traction with less friction.',
        primaryLabel: 'See inventory in Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'Explore campaigns',
        secondaryHref: fridaLinks.en.marketing,
      },
      railCta: {
        eyebrow: 'Less friction',
        title: 'Give the team context before asking it for more speed.',
        body: 'A better commercial system reduces repetition, outdated links, and blind follow-up.',
        primaryLabel: 'Explore Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'View pricing',
        secondaryHref: fridaLinks.en.pricing,
      },
      finalCta: {
        eyebrow: 'Reactivate portfolio',
        title: 'If your inventory already has value, Frida helps it look that way again.',
        body: 'Centralize assets, collateral, and follow-up so every property regains pace and commercial readability.',
        primaryLabel: 'Discover Frida',
        primaryHref: fridaLinks.en.product,
        secondaryLabel: 'View analytics',
        secondaryHref: fridaLinks.en.analytics,
      },
    },
  },
]

function localizeArticle(
  article: EditorialArticleDefinition,
  lang: EditorialLang
): EditorialArticleSummary {
  return {
    slug: article.slug,
    ...article[lang],
  }
}

export function getPublicationPath(lang: EditorialLang): string {
  return lang === 'en' ? `/en/${editorialBrand.slug}` : `/${editorialBrand.slug}`
}

export function getArticlePath(slug: string, lang: EditorialLang): string {
  return `${getPublicationPath(lang)}/${slug}`
}

export function getEditorialArticleSlugs(): string[] {
  return editorialArticles.map(article => article.slug)
}

export function getLocalizedEditorialArticles(lang: EditorialLang): EditorialArticleSummary[] {
  return editorialArticles.map(article => localizeArticle(article, lang))
}

export function getLocalizedEditorialArticle(
  slug: string,
  lang: EditorialLang
): EditorialArticleSummary | null {
  const article = editorialArticles.find(entry => entry.slug === slug)
  return article ? localizeArticle(article, lang) : null
}

export function getRelatedEditorialArticles(
  slug: string,
  lang: EditorialLang
): EditorialArticleSummary[] {
  const article = editorialArticles.find(entry => entry.slug === slug)
  if (!article) return []

  return article.related
    .map(relatedSlug => {
      const relatedArticle = editorialArticles.find(entry => entry.slug === relatedSlug)
      return relatedArticle ? localizeArticle(relatedArticle, lang) : null
    })
    .filter((entry): entry is EditorialArticleSummary => entry !== null)
}
