// Copy and facts for the Luminia advent calendar landing page.
// One place for the checkout link and the price, so every button agrees.

export const ADVIENTO_PATH = "/calendario-de-adviento";
export const STRIPE_URL = "https://buy.stripe.com/7sY14mfCib2EdX78rl8AE06";

export const PRICE = "14,99 €";
export const PRICE_VALUE = "14.99";
export const PRICE_PER_DAY = "0,62 €";

export const META = {
  title: "Calendario de Adviento de Misterio · Luminia | Colmena Experience",
  description:
    "24 días, 24 pistas y un caso por resolver. Del 1 al 24 de diciembre recibes una pista al día en tu correo. Juega solo o en compañía por 14,99 €.",
};

export const NAV = [
  { label: "Qué recibes", href: "#que-recibes" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Precio", href: "#precio" },
  { label: "Dudas", href: "#dudas" },
];

export const HERO = {
  title: "Calendario de Adviento",
  stamp: "Caso abierto",
  statement: "24 días. 24 pistas. Un caso por resolver.",
  body: "Este diciembre conviértete en detective. Del 1 al 24 recibirás cada día una pista en tu correo: fotografías, documentos, audios, acertijos y mensajes ocultos para descubrir qué está ocurriendo en Luminia.",
  cta: "Comprar el calendario",
  perDay: `Sólo ${PRICE_PER_DAY} al día`,
  facts: ["Empieza el 1 de diciembre", "Llega a tu email", "Pago seguro con Stripe"],
  imageAlt:
    "Escritorio de detective con un mapa antiguo de Luminia, fotografías, un farol encendido y el expediente n.º 001",
};

export type ClueId = "documentos" | "acertijos" | "visuales" | "audios";

export const CLUES: { id: ClueId; tab: string; title: string; body: string }[] = [
  {
    id: "documentos",
    tab: "Documentos",
    title: "Informes, cartas y expedientes",
    body: "Piezas clave para entender qué está pasando.",
  },
  {
    id: "acertijos",
    tab: "Acertijos",
    title: "Enigmas, lógica y retos",
    body: "Pon a prueba tu ingenio para encontrar la siguiente pista.",
  },
  {
    id: "visuales",
    tab: "Pistas visuales",
    title: "Fotografías, mapas y localizaciones",
    body: "Detalles que te ayudarán a reconstruir la historia.",
  },
  {
    id: "audios",
    tab: "Audios",
    title: "Mensajes, testimonios y grabaciones",
    body: "Te darán nuevas pistas… ¿o tal vez más preguntas?",
  },
];

export const SHOWCASE = {
  title: "Lo que te espera en Luminia",
  body: "Cada día recibirás una nueva pista en tu correo electrónico. Aquí tienes cuatro ejemplos de lo que encontrarás.",
  secondary: "Cómo funciona",
};

export const CALENDAR = {
  title: "Del 1 al 24 de diciembre",
  points: [
    "Cada día recibirás un email con una nueva pista y acceso a los materiales de investigación.",
    "Dedícale entre 5 y 20 minutos, según la pista y tu habilidad como detective.",
    "¿Un día no puedes jugar? Los emails se quedan en tu bandeja de entrada y recuperas las pistas cuando quieras.",
  ],
  first: "Primera pista",
  last: "Última pista",
  after: "Y después, vuestra acusación final",
};

export const FOLDERS = {
  title: "Un plan diferente desde casa",
  sheets: [
    {
      name: "Juega solo o en compañía",
      body: "Investiga por tu cuenta o comparte el misterio con tu pareja, amigos o familia. Una compra es suficiente si vais a compartir las pistas.",
      image: "/adviento/detalle-fotos.webp",
      width: 590,
      height: 530,
      alt: "Dos fotografías antiguas de Luminia nevada sobre el escritorio",
    },
    {
      name: "De 5 a 20 minutos al día",
      body: "Un ratito cada día para desconectar de la rutina y poner a prueba tu ingenio, desde casa y a tu ritmo.",
      image: "/adviento/detalle-farol.webp",
      width: 760,
      height: 470,
      alt: "Farol encendido junto a unos libros antiguos",
    },
    {
      name: "Fácil de jugar, difícil de resolver",
      body: "Solo necesitas tu email, desde el móvil, el ordenador o la tablet. Recibirás las pistas y los materiales digitales, algunos descargables e imprimibles. Ten papel y boli a mano.",
      image: "/adviento/detalle-cifrado.webp",
      width: 880,
      height: 501,
      alt: "Rueda de cifrado, carta lacrada y pluma estilográfica",
    },
  ],
};

export const PRICING = {
  title: "Menos de lo que cuesta un café",
  body: `24 días de juego, enigmas y misterio por ${PRICE}.`,
  product: "Calendario de Adviento",
  lines: [
    "Del 1 al 24 de diciembre",
    "Una pista nueva cada día en tu correo",
    "Documentos, acertijos, audios y pistas visuales",
    "Una compra basta para jugar en grupo",
  ],
  perDay: `Sólo ${PRICE_PER_DAY} al día`,
  cta: "Comprar ahora",
};

export const FAQ = {
  title: "¿Tienes dudas?",
  body: "No te preocupes, aquí las resolvemos todas.",
  items: [
    {
      q: "¿Cuándo empieza?",
      a: "El 1 de diciembre recibirás la primera pista. El 24 llegará la última y después tocará presentar vuestra acusación final.",
    },
    {
      q: "¿Cómo recibiré las pistas?",
      a: "Cada día recibirás un email con una nueva pista y acceso a los materiales de investigación: documentos, imágenes, audios, enigmas y pruebas para resolver. Puedes consultar los materiales digitalmente, aunque algunas pruebas pueden resultar más cómodas si las imprimes.",
    },
    {
      q: "¿Puedo jugar con otras personas?",
      a: "¡Por supuesto! Puedes investigar en solitario, en pareja, con amigos o en familia. Una compra es suficiente si vais a compartir las pistas.",
    },
    {
      q: "¿Cuánto tiempo necesito dedicarle cada día?",
      a: "Entre 5 y 20 minutos diarios, dependiendo de la pista y de tu habilidad como detective. ¡Un ratito perfecto para desconectar y disfrutar del misterio!",
    },
    {
      q: "¿Y si un día no puedo jugar?",
      a: "¡No pasa nada! Los emails se quedan en tu bandeja de entrada y puedes recuperar las pistas cuando quieras.",
    },
    {
      q: "¿Puedo jugar desde el móvil o el ordenador?",
      a: "¡Claro! Solo necesitas acceso a tu correo electrónico e internet.",
    },
  ],
  contact: "¿Otra pregunta? Escríbenos",
  posterAlt:
    "Cartel del Calendario de Adviento Luminia: caso abierto, 24 días, 24 pistas, un misterio por resolver",
  wheelAlt: "Rueda de cifrado de madera con símbolos y una abeja en el centro",
};

export const CONTACT = {
  title: "¿Otra pregunta?",
  body: "Escríbenos y te respondemos por email.",
  name: "Nombre",
  email: "Email",
  message: "Tu pregunta",
  submit: "Enviar pregunta",
  sending: "Enviando…",
  successTitle: "¡Mensaje enviado!",
  successBody: "Te responderemos por email lo antes posible.",
  error:
    "Algo ha fallado al enviar. Escríbenos a hola@colmena-experience.com y te respondemos enseguida.",
  close: "Cerrar",
};

export const CLOSING = {
  aside:
    "El 1 de diciembre llega la primera pista. El 24, la última. Después tocará presentar vuestra acusación final.",
  title: "¿Descubrirás al culpable?",
  body: "24 días. 24 pistas. Un caso por resolver.",
};

export const FOOTER = {
  signoff: "Un juego de Colmena Experience",
  body: "Diseñamos experiencias gamificadas para equipos, empresas y celebraciones. Luminia es el misterio que hemos preparado para jugar desde casa.",
  email: "hola@colmena-experience.com",
  phone: "+34 623 286 976",
  phoneHref: "tel:+34623286976",
  instagram: "https://www.instagram.com/colmena_experience/",
  stampAlt: "El pueblo de Luminia dibujado en un mapa antiguo",
};
