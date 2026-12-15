export type Media = {
  id: number;
  title: string;
  overview: string;
  poster: string;
  backdrop: string;
  type: "movie" | "tv";
  year?: string;
  rating?: string;
  season?: number;
  episode?: number;
};

const p = (path: string) => `https://image.tmdb.org/t/p/w500${path}`;
const b = (path: string) => `https://image.tmdb.org/t/p/original${path}`;

export const CATALOG: Media[] = [
  {
    id: 533535,
    title: "Deadpool & Wolverine",
    overview: "Wade Wilson s'associe à un Wolverine réticent pour une mission explosive.",
    poster: p("/8cdWjvZQUExUUOeigRBhiBiCUyL.jpg"),
    backdrop: b("/yDHYTfA3R0jFYba16jBB1ef8pM0.jpg"),
    type: "movie",
    year: "2024",
    rating: "16+",
  },
  {
    id: 786892,
    title: "Furiosa : Une saga Mad Max",
    overview: "L'origine de Furiosa, guerrière dans un monde post-apocalyptique.",
    poster: p("/iADOJ8Zymht2JPMoy3R7xceZprc.jpg"),
    backdrop: b("/NNxYkU70WbThUNuIZLkZCoITVva.jpg"),
    type: "movie",
    year: "2024",
    rating: "16+",
  },
  {
    id: 823464,
    title: "Godzilla x Kong : Le Nouvel Empire",
    overview: "Godzilla et Kong s'unissent contre une menace colossale.",
    poster: p("/z1p34vh7dEOnLDmyCrlUVLuoDkd.jpg"),
    backdrop: b("/z121dstrQ5V9kXnzmR0aJg6Y1bQ.jpg"),
    type: "movie",
    year: "2024",
    rating: "12+",
  },
  {
    id: 1011985,
    title: "Moi, Moche et Méchant 4",
    overview: "Gru affronte Maxime Le Mal pendant que sa famille s'agrandit.",
    poster: p("/wWba3TaojhK7NdycRhoQfsG0BMS.jpg"),
    backdrop: b("/lgkPzcOSnTvjeMxiFvw5A5m5Q5K.jpg"),
    type: "movie",
    year: "2024",
    rating: "Tous",
  },
  {
    id: 157336,
    title: "Interstellar",
    overview: "Des explorateurs traversent un trou de ver pour sauver l'humanité.",
    poster: p("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"),
    backdrop: b("/xJHokMblJvuhCVNmr9fM0qG4Fko.jpg"),
    type: "movie",
    year: "2014",
    rating: "12+",
  },
  {
    id: 27205,
    title: "Inception",
    overview: "Un voleur s'infiltre dans les rêves pour implanter une idée.",
    poster: p("/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"),
    backdrop: b("/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"),
    type: "movie",
    year: "2010",
    rating: "12+",
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview: "Batman affronte le Joker dans les rues de Gotham.",
    poster: p("/qJ2tW6WMUDux911r6m7haRef0WH.jpg"),
    backdrop: b("/hqkIcbrOHL86UncnHIsHVcVmzue.jpg"),
    type: "movie",
    year: "2008",
    rating: "12+",
  },
  {
    id: 299536,
    title: "Avengers: Infinity War",
    overview: "Les Avengers s'unissent contre Thanos.",
    poster: p("/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"),
    backdrop: b("/bOGkgRGdhrBYJSLpOFYIkEuzL9r.jpg"),
    type: "movie",
    year: "2018",
    rating: "12+",
  },
  {
    id: 118340,
    title: "Les Gardiens de la Galaxie",
    overview: "Un groupe de marginaux doit sauver l'univers.",
    poster: p("/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg"),
    backdrop: b("/bHarw8xrmQeqf3t8HpuMY7zoK4X.jpg"),
    type: "movie",
    year: "2014",
    rating: "12+",
  },
  {
    id: 475557,
    title: "Joker",
    overview: "Arthur Fleck bascule dans la folie et devient le Joker.",
    poster: p("/udDclJoHlsF6X2m6pQ7Q5Q5Q5Q.jpg"),
    backdrop: b("/n6bUvigpRFqSwmPp1m2YADfsUgG.jpg"),
    type: "movie",
    year: "2019",
    rating: "16+",
  },
  {
    id: 66732,
    title: "Stranger Things",
    overview: "Une petite ville découvre des forces surnaturelles.",
    poster: p("/49WJfeN0moxb9IPfGn8AIq4pa7.jpg"),
    backdrop: b("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"),
    type: "tv",
    year: "2016",
    rating: "16+",
    season: 1,
    episode: 1,
  },
  {
    id: 1399,
    title: "Game of Thrones",
    overview: "Neuf familles rivalisent pour le Trône de Fer.",
    poster: p("/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg"),
    backdrop: b("/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg"),
    type: "tv",
    year: "2011",
    rating: "16+",
    season: 1,
    episode: 1,
  },
  {
    id: 94605,
    title: "Arcane",
    overview: "Deux sœurs légendaires, deux villes en guerre.",
    poster: p("/fqldf2t8ztc9aiwnJ0hF7u0p.jpg"),
    backdrop: b("/q618RAtjiylb6Az0Yst2m2b0h.jpg"),
    type: "tv",
    year: "2021",
    rating: "16+",
    season: 1,
    episode: 1,
  },
  {
    id: 87108,
    title: "Chernobyl",
    overview: "La catastrophe nucléaire de 1986.",
    poster: p("/hlLGtLpFb9x0I4p9O5p0Y4.jpg"),
    backdrop: b("/900tHlUYUkp7Pil6wNnvvqQ7Y.jpg"),
    type: "tv",
    year: "2019",
    rating: "16+",
    season: 1,
    episode: 1,
  },
  {
    id: 60625,
    title: "Rick and Morty",
    overview: "Aventures interdimensionnelles absurdes.",
    poster: p("/gdIrmf2DdY5mgN6ycVP0XlzKGi.jpg"),
    backdrop: b("/qJdfj03y6xQ5qQ5qQ5qQ5qQ.jpg"),
    type: "tv",
    year: "2013",
    rating: "16+",
    season: 1,
    episode: 1,
  },
  {
    id: 82856,
    title: "The Mandalorian",
    overview: "Un chasseur de primes solitaire dans la galaxie.",
    poster: p("/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg"),
    backdrop: b("/9ijMGlU1dQ7iyd1jY4h2n2Q.jpg"),
    type: "tv",
    year: "2019",
    rating: "12+",
    season: 1,
    episode: 1,
  },
];

export function getMedia(id: number) {
  return CATALOG.find((m) => m.id === id);
}

export function rows() {
  const movies = CATALOG.filter((m) => m.type === "movie");
  const series = CATALOG.filter((m) => m.type === "tv");
  return [
    { title: "Tendances actuelles", items: [...movies].slice(0, 8) },
    { title: "Films populaires", items: movies },
    { title: "Séries", items: series },
    { title: "À regarder maintenant", items: [...movies].reverse() },
  ];
}

export function peachifySrc(m: Media) {
  if (m.type === "tv") {
    return `https://peachify.top/embed/tv/${m.id}/${m.season ?? 1}/${m.episode ?? 1}`;
  }
  return `https://peachify.top/embed/movie/${m.id}`;
}
