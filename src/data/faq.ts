export interface FaqItem {
  question: string;
  answer: string;
}

export const homeFaq: FaqItem[] = [
  {
    question: '¿Qué es la Matriz del Destino?',
    answer:
      'Un sistema de autoconocimiento creado por la numeróloga Natalia Ladini en 2006. Combina numerología, los 22 arcanos mayores del tarot y energía de los chakras. A partir de tu fecha de nacimiento construye un mapa — el octagrama — que describe tu personalidad, talentos, relaciones y propósito de vida.',
  },
  {
    question: '¿Cómo se calcula mi Matriz del Destino?',
    answer:
      'Reducimos tu día, mes y año de nacimiento a números del 1 al 22 (si el resultado supera 22, sumamos sus dígitos). Con esos tres valores construimos las posiciones restantes del octagrama: tu punto central, tus líneas y tus propósitos. Todo el cálculo ocurre en tu navegador — tu fecha nunca se envía a ningún servidor.',
  },
  {
    question: '¿Necesito pagar para ver mi resultado?',
    answer:
      'No. El cálculo completo — octagrama, líneas, propósitos e interpretación de cada posición — es 100% gratis y no requiere registro.',
  },
  {
    question: '¿Es lo mismo que el tarot o la numerología tradicional?',
    answer:
      'Comparte elementos con ambos — usa los 22 arcanos mayores y una lógica de reducción numerológica — pero es un sistema propio con su propia estructura (el octagrama) y su propio método de cálculo, distinto de una tirada de tarot o una carta numerológica clásica.',
  },
  {
    question: '¿Qué tan preciso es el cálculo?',
    answer:
      'La fórmula que usamos reproduce el modelo estándar de puntos y propósitos de la Matriz del Destino, así que tu resultado coincide con el de otras calculadoras reconocidas. Como toda herramienta de autoconocimiento, ofrece una interpretación simbólica, no una medición científica.',
  },
  {
    question: '¿Puedo calcular la matriz de otra persona?',
    answer:
      'Sí. Solo necesitas su fecha de nacimiento (el nombre es opcional). También tenemos una calculadora de compatibilidad de pareja dedicada.',
  },
  {
    question: '¿Qué significa el arcano central o punto E?',
    answer:
      'Es la síntesis de tu día, mes y año de nacimiento y representa tu zona de confort — la energía en la que te sientes más cómodo y a la que vuelves una y otra vez a lo largo de la vida.',
  },
  {
    question: '¿Se almacenan mis datos?',
    answer:
      'No. El cálculo ocurre completamente en tu dispositivo y jamás almacenamos tu fecha de nacimiento en ningún servidor.',
  },
];

export const childFaq: FaqItem[] = [
  {
    question: '¿A partir de qué edad puedo calcular la matriz de mi hijo/a?',
    answer:
      'Puedes calcularla desde el nacimiento. La matriz se construye únicamente con la fecha de nacimiento, así que es igual de válida para un bebé que para un adolescente.',
  },
  {
    question: '¿Para qué sirve conocer la matriz infantil?',
    answer:
      'Te ayuda a entender los talentos naturales, las energías dominantes y las posibles tendencias de tu hijo/a desde una edad temprana, para acompañarlo de una manera más consciente de su forma particular de ser, sin forzar comparaciones con otros niños.',
  },
  {
    question: '¿Debo compartir el resultado con mi hijo/a?',
    answer:
      'Depende de su edad y madurez. Con niños pequeños, el resultado suele ser más útil como guía para los padres; con adolescentes, compartirlo puede abrir una conversación valiosa sobre sus propios talentos e intereses.',
  },
  {
    question: '¿Reemplaza una evaluación psicológica o vocacional?',
    answer:
      'No. Es una herramienta de autoconocimiento y acompañamiento, no un diagnóstico clínico ni una evaluación profesional. Si tienes dudas sobre el desarrollo de tu hijo/a, siempre es mejor consultar con un especialista.',
  },
  {
    question: '¿Puedo calcular la matriz de varios hijos?',
    answer:
      'Sí, puedes calcular la matriz de cada uno de tus hijos las veces que quieras; el cálculo es gratuito y no requiere registro ni límite de usos.',
  },
];

export const birthArcanoFaq: FaqItem[] = [
  {
    question: '¿Qué es el arcano de nacimiento?',
    answer:
      'Es el arcano mayor del tarot que se obtiene a partir de tu fecha de nacimiento completa. Se interpreta como la energía de fondo que te acompaña toda la vida: tus talentos naturales y los aprendizajes que se repiten.',
  },
  {
    question: '¿Cómo saber cuál es mi arcano de nacimiento?',
    answer:
      'Suma tu día, tu mes y tu año de nacimiento como números completos. Después suma los dígitos del total hasta obtener un número entre 1 y 22. Por ejemplo, 15 de julio de 1990: 15 + 7 + 1990 = 2012, y 2 + 0 + 1 + 2 = 5, El Hierofante.',
  },
  {
    question: '¿Es lo mismo que el arcano central de la Matriz del Destino?',
    answer:
      'No. El arcano de nacimiento resume la fecha completa en un solo número. La Matriz del Destino usa por separado el día, el mes y el año para construir un octagrama con más de 20 posiciones, y su arcano central se calcula de otra forma.',
  },
  {
    question: '¿Por qué otras páginas me dan un arcano distinto?',
    answer:
      'Hay varias corrientes. Algunas suman todos los dígitos de la fecha por separado y otras suman el día, el mes y el año completos, que es el método que usamos aquí. Los dos son válidos dentro de su tradición, pero pueden dar resultados diferentes.',
  },
  {
    question: '¿Mi fecha de nacimiento se guarda en algún sitio?',
    answer: 'No. El cálculo se hace en tu navegador y tu fecha nunca se envía a ningún servidor.',
  },
];

export const yearArcanoFaq: FaqItem[] = [
  {
    question: '¿Qué es el arcano del año?',
    answer:
      'Es el arcano mayor que marca la energía de un año concreto para ti. Se calcula con tu día y mes de nacimiento más el año que quieres consultar, así que cambia cada año.',
  },
  {
    question: '¿Cómo calcular mi arcano del año 2027?',
    answer:
      'Suma tu día de nacimiento, tu mes de nacimiento y 2027. Después suma los dígitos del resultado hasta llegar a un número entre 1 y 22. Por ejemplo, 15 de julio: 15 + 7 + 2027 = 2049, y 2 + 0 + 4 + 9 = 15, El Diablo.',
  },
  {
    question: '¿Desde cuándo rige el arcano del año?',
    answer:
      'Hay dos lecturas habituales: del 1 de enero al 31 de diciembre, o de un cumpleaños al siguiente. Muchas personas notan su energía con más fuerza a partir de su cumpleaños.',
  },
  {
    question: '¿Qué pasa si me sale un arcano difícil, como La Torre o La Muerte?',
    answer:
      'Ningún arcano es una sentencia. La Torre y La Muerte hablan de cambios y cierres de ciclo, que suelen abrir espacio para algo mejor. Úsalo como una guía para reflexionar, no como una predicción.',
  },
];

export const compatFaq: FaqItem[] = [
  {
    question: '¿Cómo se calcula la compatibilidad en la Matriz del Destino?',
    answer:
      'Calculamos la matriz de cada persona con su fecha de nacimiento y, a partir de ellas, la matriz de pareja: cada posición es la suma de la misma posición en las dos matrices, reducida a un arcano del 1 al 22. Su centro describe la energía de la relación, su cola kármica lo que vienen a sanar juntos y su punto del dinero cómo manejan los recursos en común.',
  },
  {
    question: '¿Sirve para amistades, familia o socios?',
    answer:
      'Sí. Aunque la usamos sobre todo para parejas, la misma comparación funciona para cualquier vínculo cercano: amistades, hermanos, padres e hijos o socios de trabajo.',
  },
  {
    question: '¿Si no compartimos arcanos somos incompatibles?',
    answer:
      'No. Energías distintas suelen aportar equilibrio. La compatibilidad describe cómo se relacionan dos personas, no si una relación funcionará o no.',
  },
  {
    question: '¿Qué es la matriz de pareja?',
    answer:
      'Es una tercera matriz que nace de sumar las dos matrices personales. No describe a ninguno de los dos por separado, sino la energía que se crea entre ustedes: el tipo de relación que forman, sus retos en común y sus fortalezas como equipo.',
  },
  {
    question: '¿Es gratis?',
    answer: 'Sí, el cálculo de compatibilidad es 100% gratis, sin registro, y se hace en tu navegador.',
  },
];
