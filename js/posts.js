/*
  ================================
  CÓMO AGREGAR UNA NUEVA ENTRADA
  ================================
  Copia el bloque de abajo, pégalo al PRINCIPIO del arreglo POSTS
  (así tu entrada más nueva aparece primero) y rellena los campos.

  {
    id: "un-id-unico-sin-espacios",   // usado en la URL, ej: post.html?id=un-id-unico-sin-espacios
    title: "Título de la entrada",
    date: "2026-08-02",                // formato AAAA-MM-DD
    mood: "tranquila",                 // una palabra que describa el día (opcional, se muestra como etiqueta)
    excerpt: "Un resumen corto de una o dos líneas que se ve en la portada.",
    content: [
      "Primer párrafo de la entrada.",
      "Segundo párrafo. Puedes agregar todos los que quieras."
    ]
  },

  No olvides una coma "," después de cada bloque, excepto el último.
*/

const POSTS = [
  {
    id: "4-de-agosto",
    title: "Amor",
    date: "2026-08-04",
    mood: "",
    excerpt: "El amor es todo lo que mi novia me ha enseñado.",
    content: [
      "El amor es todo lo que mi novia me ha enseñado.",
      "He pensado y pienso todos los días en lo que significa realmente el amor. Antes lo veía tan idílico, y siendo honesto, lo veo todavía así, solo que ahora no solo lo veo, lo vivo, y todo tiene que ver con ella, con su manera de estar, de quedarse, de hacer que todo se sienta más hermoso, como esos atardeceres que me volteo a contemplar por ella.",
      "Seis meses no parecen tanto cuando lo digo así, pero cuando lo pienso, cuando lo recuerdo, han sido suficientes para darme cuenta de muchas cosas, cosas que ignoré por tonto y miedoso. De cómo alguien puede enseñarte a querer ser mejor cada día, solo siendo quien es.",
      "A veces me sorprendo pensando en ella de formas muy abstractas, donde sueño que puedo hacerla chiquita (con su tamaño de tres manzanitas), llevarla conmigo a todos lados, siendo una cosita tan hermosa. Como si su presencia hubiera cambiado la forma en la que miro las cosas, como si ahora mis ojos vieran los colores del cielo.",
      "Y qué extraña y maravillosa realidad, porque sin darme cuenta, entiendo por qué existen tantas personas que mueren de amor, que explotan, que viven de amor como lo hago yo por ella. Cuando es así, termina siendo algo verdaderamente soñado, como ese paraíso en la tierra que me ha dado Dios, mi Panie amada."
    ]
  }
];
