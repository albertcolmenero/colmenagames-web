// Printable games (/juegos): the catalogue, each game page and the pack.
// One source for texts, prices and Stripe payment links. Pages only render it.
// To add a game: add an entry to JUEGOS (and its images to public/juegos).
// Prices are in euro cents, so sums and savings are exact.

export const JUEGOS_PATH = "/juegos";

/** @param {string} slug */
export const juegoPath = (slug) => `${JUEGOS_PATH}/${slug}`;

/** 1290 -> "12,90 €" */
export function formatPrice(cents) {
  const euros = Math.floor(cents / 100);
  const rest = String(cents % 100).padStart(2, "0");
  return `${euros},${rest} €`;
}

/** 1290 -> "12.90" (schema.org) */
export const priceValue = (cents) => (cents / 100).toFixed(2);

export const CATALOGO = {
  meta: {
    title: "Juegos imprimibles para cenas, fiestas y celebraciones | Colmena Experience",
    description:
      "Juegos originales de Colmena Experience para descargar, imprimir y jugar: Misión: Infiltrados y Modo Incógnito. Descarga digital, sin dinamizador.",
  },
  og: {
    url: "/juegos/og-juegos.jpg",
    width: 1200,
    height: 630,
    alt: "Un grupo de amigos juega a Modo Incógnito en la sobremesa",
  },
  hero: {
    eyebrow: "Juegos imprimibles by Colmena",
    h1line1: "Tú pones la gente.",
    h1line2: "Nosotras, el juego.",
    subtitle:
      "Juegos originales para convertir cualquier reunión en una experiencia que merezca ser recordada.",
    lead: "Descarga, imprime y juega. Así de fácil.",
    cta: "Descubre nuestros juegos",
    stats: ["Descarga digital", "Imprime en casa", "Sin dinamizador"],
  },
  grid: {
    eyebrow: "La colección",
    title: "Elige tu próxima experiencia",
    intro:
      "No todos los grupos son iguales. Ni todas las celebraciones tampoco. Encuentra el juego que mejor encaje con vuestro plan.",
    cta: "Descubrir el juego",
  },
  steps: {
    eyebrow: "Así de fácil",
    title: "De la pantalla a la mesa.",
    items: [
      { title: "Elige", desc: "Encuentra el juego que mejor encaje con vuestro plan." },
      { title: "Descarga", desc: "Recibe el juego en tu correo electrónico después de la compra." },
      { title: "Imprime y juega", desc: "Prepara las tarjetas, reúne a tu gente y empieza a jugar." },
    ],
  },
  story: {
    eyebrow: "Nuestra historia",
    title: "Las mejores experiencias empiezan con una excusa para reunirnos.",
    paragraphs: [
      "Antes de convertirnos en Colmena Experience, ya diseñábamos juegos para nuestras propias celebraciones, cenas y reuniones de amigos.",
      "Hoy queremos compartir esa parte de nosotras contigo.",
      "Hemos creado una colección de juegos originales, fáciles de preparar y pensados para conectar personas, generar risas y crear recuerdos.",
    ],
    closing: "Porque no necesitas una gran ocasión para vivir una gran experiencia.",
    image: {
      src: "/juegos/incognito-sobremesa.webp",
      width: 1448,
      height: 1086,
      alt: "Seis personas juegan a Modo Incógnito alrededor de la mesa después de cenar",
    },
  },
  compare: {
    eyebrow: "Comparativa",
    title: "¿Qué juego elegir?",
    priceLabel: "Precio",
    // Row order. Each game gives its value under the same key in `compare`.
    rows: [
      { key: "participantes", label: "Participantes" },
      { key: "duracion", label: "Duración" },
      { key: "formato", label: "Formato" },
      { key: "competicion", label: "Competición" },
      { key: "idealPara", label: "Ideal para" },
      { key: "estilo", label: "Estilo" },
      { key: "preparacion", label: "Preparación" },
      { key: "dinamizador", label: "Dinamizador externo" },
    ],
  },
};

export const JUEGOS = [
  {
    slug: "mision-infiltrados",
    name: "Misión: Infiltrados",
    tone: "honey",
    cover: {
      line1: "Misión:",
      line2: "Infiltrados",
      caption: "El juego de las misiones secretas",
    },
    category: "Estrategia · Retos secretos",
    tagline: "El arte de liarla sin que nadie se entere.",
    cardTagline: "El arte de liarla sin que nadie se entere.",
    summary:
      "Convierte cualquier celebración en una competición de misiones secretas, estrategia y mucha complicidad.",
    priceCents: 1290,
    stripeUrl: "https://buy.stripe.com/7sY8wO61Ib2EaKV22X8AE07",
    facts: ["10-100 personas", "2-5 horas", "144 tarjetas"],
    stats: [
      { key: "players", value: "10-100", label: "Personas" },
      { key: "time", value: "2-5 h", label: "Duración" },
      { key: "cards", value: "144", label: "Tarjetas" },
      { key: "format", value: "PDF", label: "Imprimible" },
    ],
    compare: {
      participantes: "10-100",
      duracion: "2-5 horas",
      formato: "Juego en paralelo a la celebración",
      competicion: "Por equipos",
      idealPara: "Grandes celebraciones, comidas, cenas o fiestas",
      estilo: "Retos, estrategia y picardía",
      preparacion: "Imprimir y recortar",
      dinamizador: "No",
    },
    story: {
      eyebrow: "El juego",
      title: "Que no sospechen de ti.",
      paragraphs: [
        "Conseguir que alguien te haga un cumplido, que un rival se ponga a cantar o que alguien te preste sus gafas. Parece fácil, ¿verdad?",
        "Ahora imagina hacerlo sin que nadie descubra que forma parte de tu misión.",
        "En Misión: Infiltrados, los participantes se dividen en equipos y reciben misiones secretas que deberán completar durante la celebración para conseguir puntos.",
        "La gracia está en cumplirlas sin levantar sospechas, mientras todos intentan hacer exactamente lo mismo.",
        "Un juego que sucede en paralelo a vuestro evento, sin interrumpir los planes ni obligar a todo el mundo a estar pendiente de una actividad.",
      ],
      closing: "Cuando menos te lo esperes, alguien estará intentando cumplir su misión contigo.",
      image: {
        src: "/juegos/mision-celebracion.webp",
        width: 1087,
        height: 1447,
        alt: "Una cena familiar con el marcador y las tarjetas de Misión: Infiltrados sobre la mesa",
      },
    },
    steps: {
      eyebrow: "Paso a paso",
      title: "Cómo se juega",
      items: [
        {
          title: "Formad los equipos",
          desc: "Dividid al grupo en equipos y nombrad a vuestros capitanes.",
        },
        {
          title: "Recibid vuestra misión",
          desc: "Cada participante roba una tarjeta con un reto secreto.",
        },
        {
          title: "Infiltraos",
          desc: "Completad las misiones sin levantar sospechas y conseguid puntos para vuestro equipo.",
        },
        {
          title: "Descubrid a los infiltrados",
          desc: "Al finalizar, haced el recuento y revelad las misiones más memorables.",
        },
      ],
    },
    preview: {
      eyebrow: "Misiones secretas",
      title: "Un pequeño adelanto",
      cards: [
        {
          code: "Misión F-083",
          text: "Consigue que alguien del equipo rival te haga un dibujo en una servilleta.",
          points: "2 puntos",
        },
        {
          code: "Misión F-058",
          text: "Consigue que alguien del equipo rival te enseñe una foto de una mascota.",
          points: "1 punto",
        },
        {
          code: "Misión F-004",
          text: "Consigue que alguien del equipo rival te recomiende una serie.",
          points: "1 punto",
        },
      ],
    },
    includes: {
      eyebrow: "Qué incluye tu compra",
      title: "Todo lo que necesitas para empezar a jugar",
      items: [
        "140 tarjetas de misiones secretas.",
        "4 tarjetas personalizables.",
        "Misiones de diferentes niveles de dificultad.",
        "Instrucciones completas y guía de preparación.",
        "Modalidades de juego adicionales.",
        "Marcadores imprimibles para los equipos.",
        "Archivo digital en formato PDF.",
      ],
      note: "Una sola compra. Puedes imprimirlo y volver a jugar tantas veces como quieras.",
      image: {
        src: "/juegos/mision-material.webp",
        width: 952,
        height: 818,
        alt: "Hoja de tarjetas de misión para recortar y marcador de equipos de Misión: Infiltrados",
      },
    },
    midCta: {
      title: "¿Preparado para infiltrarte?",
      text: "",
      button: "Comprar Misión: Infiltrados",
    },
    idealFor: {
      eyebrow: "Ideal para…",
      title:
        "El rompehielos perfecto para grupos grandes, incluso cuando no todos los invitados se conocen.",
      chips: [
        "Cumpleaños",
        "Bodas",
        "Cenas de amigos",
        "Reuniones familiares",
        "Despedidas",
        "Fiestas privadas",
        "Grupos que no se conocen",
      ],
      image: {
        src: "/juegos/mision-grupo.webp",
        width: 1086,
        height: 1448,
        alt: "Dos equipos frente a frente con sus tarjetas de misión antes de empezar la partida",
      },
    },
    faq: [
      {
        q: "¿Necesitamos que alguien dirija el juego?",
        a: "No. El juego está diseñado para que podáis organizarlo vosotros mismos. Cada equipo tendrá un capitán encargado de validar las misiones y registrar los puntos, pero los capitanes también podrán participar.",
      },
      {
        q: "¿El juego interrumpe la celebración?",
        a: "No. Las misiones se realizan en paralelo a vuestra celebración. Podéis comer, conversar, bailar o disfrutar de otros planes mientras seguís jugando.",
      },
      {
        q: "¿Cuántas personas pueden jugar?",
        a: "Está diseñado para grupos de entre 10 y 100 personas. Las instrucciones indican cuántas copias de las tarjetas recomendamos imprimir según el tamaño del grupo.",
      },
      {
        q: "¿Cuánto dura la partida?",
        a: "Recomendamos entre 2 y 5 horas, aunque podéis adaptar la duración a vuestra celebración.",
      },
      {
        q: "¿Puedo jugar varias veces con las mismas personas?",
        a: "Sí. El juego incluye 140 misiones y tarjetas personalizables. La combinación de retos, participantes y situaciones permite que cada partida sea diferente.",
      },
      {
        q: "¿Qué necesito para jugar?",
        a: "Una impresora, papel, tijeras y un bolígrafo. No necesitas comprar materiales especiales ni contratar a un dinamizador.",
      },
      {
        q: "¿Recibiré un juego físico en casa?",
        a: "No. Es un producto digital. Después de realizar la compra recibirás por correo electrónico el material en PDF, listo para imprimir.",
      },
    ],
    closing: {
      line1: "Que tu próxima celebración",
      line2: "no sea una más.",
      text: "Descarga. Imprime. Juega.",
    },
    meta: {
      title: "Misión: Infiltrados · Juego imprimible de misiones secretas | Colmena Experience",
      description:
        "El juego de misiones secretas para celebraciones de 10 a 100 personas. 144 tarjetas en PDF para imprimir en casa, sin dinamizador. 12,90 €.",
    },
    og: {
      url: "/juegos/og-mision-infiltrados.jpg",
      width: 1200,
      height: 630,
      alt: "El marcador y las tarjetas de Misión: Infiltrados en una cena de celebración",
    },
  },
  {
    slug: "modo-incognito",
    name: "Modo Incógnito",
    tone: "ink",
    cover: {
      line1: "Modo",
      line2: "Incógnito",
      caption: "El juego de las búsquedas de Internet",
    },
    category: "Humor · Ingenio",
    tagline: "Piensa mal. Quizás aciertes.",
    cardTagline: "La curiosidad humana no tiene filtros.",
    summary:
      "Un juego de ingenio y humor en el que tendréis que adivinar cómo se completan las búsquedas más curiosas de Internet.",
    priceCents: 990,
    stripeUrl: "https://buy.stripe.com/8x200iahY9YAcT30YT8AE08",
    facts: ["2-12 personas", "20-45 minutos", "68 tarjetas"],
    stats: [
      { key: "players", value: "2-12", label: "Jugadores" },
      { key: "time", value: "20-45 min", label: "Duración" },
      { key: "cards", value: "68", label: "Tarjetas" },
      { key: "format", value: "PDF", label: "Imprimible" },
    ],
    compare: {
      participantes: "2-12",
      duracion: "20-45 minutos",
      formato: "Partida por rondas",
      competicion: "Individual o por equipos",
      idealPara: "Sobremesas",
      estilo: "Humor, ingenio y curiosidades",
      preparacion: "Imprimir y recortar",
      dinamizador: "No",
    },
    story: {
      eyebrow: "El juego",
      title: "Todos hemos buscado cosas raras en Internet.",
      paragraphs: [
        "Algunas por curiosidad. Otras por vergüenza. Y otras que probablemente nunca reconoceríamos haber buscado.",
        "En Modo Incógnito os enfrentaréis a búsquedas incompletas y tendréis que adivinar cómo terminan.",
        "Nunca subestiméis lo que alguien es capaz de buscar en Internet.",
        "Escribid vuestras respuestas, compartidlas con el resto del grupo y descubrid la solución.",
        "Lo más divertido no siempre será acertar, sino escuchar lo que se les ha ocurrido a los demás.",
      ],
      closing: "El juego perfecto para esas sobremesas que no queréis que terminen.",
      image: {
        src: "/juegos/incognito-sobremesa.webp",
        width: 1448,
        height: 1086,
        alt: "Seis personas juegan a Modo Incógnito alrededor de la mesa después de cenar",
      },
    },
    steps: {
      eyebrow: "Paso a paso",
      title: "Cómo se juega",
      items: [
        {
          title: "Leed la búsqueda",
          desc: "Un jugador lee en voz alta el enunciado de una tarjeta.",
        },
        {
          title: "Pensad y escribid",
          desc: "Todos escriben en secreto cómo creen que se completa la búsqueda.",
        },
        {
          title: "Revelad las respuestas",
          desc: "Compartid vuestras ocurrencias y consultad la solución mediante su código secreto.",
        },
        {
          title: "Sumad los puntos",
          desc: "Cuanto más os acerquéis a la solución, más puntos conseguiréis.",
        },
      ],
    },
    // Interactive taster. Shown only once `solution` holds the real answer
    // printed in the solution sheet (card "¿Los peces…?", solution code 815).
    sample: {
      title: "¿Eres capaz de adivinarlo?",
      prompt: "¿Los peces…?",
      placeholder: "Escribe tu respuesta...",
      button: "Descubrir solución",
      solutionLabel: "La búsqueda real",
      solution: "",
      footer: "Esto solo es el principio.",
    },
    versions: {
      eyebrow: "Standard y +18",
      title: "Dos versiones en un mismo juego",
      items: [
        {
          key: "standard",
          name: "Standard",
          count: "44 tarjetas",
          desc: "Búsquedas curiosas, surrealistas e inesperadas sobre animales, actualidad, situaciones cotidianas y mucho más.",
        },
        {
          key: "adult",
          name: "Adultos +18",
          count: "26 tarjetas",
          desc: "Para los grupos que se atreven con preguntas más comprometidas, atrevidas y sin filtros.",
        },
      ],
    },
    includes: {
      eyebrow: "Qué incluye tu compra",
      title: "Todo listo para vuestra próxima sobremesa",
      items: [
        "44 tarjetas Standard.",
        "26 tarjetas de la versión adulta.",
        "Solucionario con códigos secretos.",
        "Instrucciones completas de juego.",
        "Diferentes modalidades de competición.",
        "Material digital listo para imprimir.",
      ],
      note: "",
      image: {
        src: "/juegos/incognito-material.webp",
        width: 852,
        height: 844,
        alt: "Instrucciones de Modo Incógnito y una hoja de tarjetas de búsquedas para recortar",
      },
    },
    midCta: {
      title: "¿Hasta dónde llega vuestra imaginación?",
      text: "68 búsquedas. Miles de respuestas posibles. Risas aseguradas.",
      button: "Comprar Modo Incógnito",
    },
    idealFor: {
      eyebrow: "Ideal para…",
      title:
        "Un juego rápido, fácil de entender y perfecto para sacar cuando nadie quiere dar por terminado el plan.",
      chips: [
        "Sobremesas",
        "Cenas de amigos",
        "Reuniones familiares",
        "Cumpleaños",
        "Noches de juegos",
        "Escapadas de fin de semana",
        "Planes en casa",
      ],
      image: {
        src: "/juegos/incognito-escribiendo.webp",
        width: 1672,
        height: 941,
        alt: "Un grupo escribe en secreto sus respuestas durante una partida de Modo Incógnito",
      },
    },
    faq: [
      {
        q: "¿Cuántas personas pueden jugar?",
        a: "De 2 a 12 personas. Podéis jugar individualmente o formar equipos.",
      },
      {
        q: "¿Es un juego de cultura general?",
        a: "No. El objetivo no es responder correctamente a las preguntas, sino adivinar cómo se completa cada búsqueda según estadísticas reales.",
      },
      {
        q: "¿Necesitamos conexión a Internet?",
        a: "No. El juego incluye todas las tarjetas y soluciones necesarias. Podéis imprimirlo todo y jugar sin conexión.",
      },
      {
        q: "¿Puede jugar la persona que lee las preguntas?",
        a: "Sí. Las tarjetas solo contienen el enunciado. Las soluciones están en un documento independiente y se consultan mediante códigos secretos cuando todos han respondido.",
      },
      {
        q: "¿Cómo evitamos ver las respuestas de otras preguntas?",
        a: "Cada tarjeta tiene un código de solución único. Las respuestas están ordenadas por código, pero no siguen el orden de las tarjetas, lo que reduce el riesgo de spoilers.",
      },
      {
        q: "¿La versión adulta está incluida en el precio?",
        a: "Sí. La compra incluye tanto las tarjetas Standard como las tarjetas +18. Podéis elegir con cuáles queréis jugar.",
      },
      {
        q: "¿Recibiré el juego físicamente?",
        a: "No. Recibirás por correo electrónico los archivos digitales para imprimir y preparar el juego en casa.",
      },
    ],
    closing: {
      line1: "Deja de buscar.",
      line2: "Empieza a jugar.",
      text: "Tu próxima sobremesa ya tiene plan.",
    },
    meta: {
      title: "Modo Incógnito · El juego imprimible de las búsquedas de Internet | Colmena Experience",
      description:
        "Adivinad cómo se completan las búsquedas más curiosas de Internet. De 2 a 12 personas, 20-45 minutos, versión Standard y +18. PDF para imprimir. 9,90 €.",
    },
    og: {
      url: "/juegos/og-modo-incognito.jpg",
      width: 1200,
      height: 630,
      alt: "Un grupo escribe sus respuestas durante una partida de Modo Incógnito",
    },
  },
];

/** @param {string} slug */
export const getJuego = (slug) => JUEGOS.find((juego) => juego.slug === slug);

// Shared by every game page.
export const PRODUCTO = {
  breadcrumb: "Juegos",
  eyebrow: "Juego imprimible",
  buy: "Comprar juego",
  trust: ["Pago seguro · Producto digital", "Recíbelo por correo electrónico"],
  faqEyebrow: "FAQ",
  faqTitle: "Preguntas frecuentes",
  closingNote: "Producto digital · Sin gastos de envío",
};

export const PACK = {
  name: "Pack Colmena",
  eyebrow: "Juegos imprimibles by Colmena",
  claim: "Dos juegos. El doble de excusas para reuniros.",
  description:
    "Desde una sobremesa entre amigos hasta una celebración por todo lo alto. Dos juegos diferentes para que nunca os falte un buen plan.",
  slugs: ["mision-infiltrados", "modo-incognito"],
  priceCents: 1790,
  stripeUrl: "https://buy.stripe.com/28E8wO61I8UwdX7ePJ8AE09",
  button: "Comprar pack",
  savingLabel: "Ahórrate",
  note: "Dos juegos completos · Descarga digital · Sin gastos de envío",
};

/** The pack's games, the sum of their own prices and what the pack saves. */
export function packPricing() {
  const juegos = PACK.slugs.map((slug) => {
    const juego = getJuego(slug);
    if (!juego) throw new Error(`PACK lists an unknown game: ${slug}`);
    return juego;
  });
  const fullCents = juegos.reduce((sum, juego) => sum + juego.priceCents, 0);
  return {
    juegos,
    fullCents,
    priceCents: PACK.priceCents,
    savingCents: fullCents - PACK.priceCents,
  };
}

/** Every public path of the section, for the sitemap. */
export const juegosPaths = () => [JUEGOS_PATH, ...JUEGOS.map((juego) => juegoPath(juego.slug))];
