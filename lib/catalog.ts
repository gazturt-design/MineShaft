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
  { id: 533535, title: "Deadpool & Wolverine", overview: "Wade Wilson s'associe à Wolverine.", poster: p("/8cdWjvZQUExUUOeigRBhiBiCUyL.jpg"), backdrop: b("/yDHYTfA3R0jFYba16jBB1ef8pM0.jpg"), type: "movie", year: "2024", rating: "16+" },
  { id: 786892, title: "Furiosa", overview: "L'origine de Furiosa.", poster: p("/iADOJ8Zymht2JPMoy3R7xceZprc.jpg"), backdrop: b("/NNxYkU70WbThUNuIZLkZCoITVva.jpg"), type: "movie", year: "2024", rating: "16+" },
  { id: 823464, title: "Godzilla x Kong", overview: "Titans contre menace souterraine.", poster: p("/z1p34vh7dEOnLDmyCrlUVLuoDkd.jpg"), backdrop: b("/z121dstrQ5V9kXnzmR0aJg6Y1bQ.jpg"), type: "movie", year: "2024", rating: "12+" },
  { id: 1011985, title: "Moi, Moche et Méchant 4", overview: "Gru vs Maxime Le Mal.", poster: p("/wWba3TaojhK7NdycRhoQfsG0BMS.jpg"), backdrop: b("/lgkPzcOSnTvjeMxiFvw5A5m5Q5K.jpg"), type: "movie", year: "2024", rating: "Tous" },
  { id: 157336, title: "Interstellar", overview: "Voyage à travers un trou de ver.", poster: p("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"), backdrop: b("/xJHokMblJvuhCVNmr9fM0qG4Fko.jpg"), type: "movie", year: "2014", rating: "12+" },
  { id: 27205, title: "Inception", overview: "Rêves dans les rêves.", poster: p("/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"), backdrop: b("/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"), type: "movie", year: "2010", rating: "12+" },
  { id: 155, title: "The Dark Knight", overview: "Batman vs Joker.", poster: p("/qJ2tW6WMUDux911r6m7haRef0WH.jpg"), backdrop: b("/hqkIcbrOHL86UncnHIsHVcVmzue.jpg"), type: "movie", year: "2008", rating: "12+" },
  { id: 299536, title: "Avengers: Infinity War", overview: "Thanos attaque.", poster: p("/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"), backdrop: b("/bOGkgRGdhrBYJSLpOFYIkEuzL9r.jpg"), type: "movie", year: "2018", rating: "12+" },
  { id: 118340, title: "Gardiens de la Galaxie", overview: "Marginaux vs Ronan.", poster: p("/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg"), backdrop: b("/bHarw8xrmQeqf3t8HpuMY7zoK4X.jpg"), type: "movie", year: "2014", rating: "12+" },
  { id: 603, title: "Matrix", overview: "Neo découvre la Matrix.", poster: p("/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"), backdrop: b("/icmmSD4vTTDKBgIZ7lBJGZqJX9i.jpg"), type: "movie", year: "1999", rating: "12+" },
  { id: 550, title: "Fight Club", overview: "Clubs de combat clandestins.", poster: p("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"), backdrop: b("/52AfXWuXCHn3UagRT5eYgR0L9q.jpg"), type: "movie", year: "1999", rating: "16+" },
  { id: 680, title: "Pulp Fiction", overview: "Histoires croisées à L.A.", poster: p("/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"), backdrop: b("/suaEOtk1N1sgg2MTM7oZd2cfRpB.jpg"), type: "movie", year: "1994", rating: "16+" },
  { id: 13, title: "Forrest Gump", overview: "La vie de Forrest.", poster: p("/arw2kTyezjyrdbduvPBPZQBRWNM.jpg"), backdrop: b("/yE5d1BjyERjB63XXaGyVW0hi53u.jpg"), type: "movie", year: "1994", rating: "Tous" },
  { id: 120, title: "Le Seigneur des Anneaux", overview: "La Communauté de l'Anneau.", poster: p("/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg"), backdrop: b("/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg"), type: "movie", year: "2001", rating: "12+" },
  { id: 122, title: "Le Retour du Roi", overview: "La guerre pour la Terre du Milieu.", poster: p("/rCzpDGLbOoPwLjy3OAm5NUPOTr.jpg"), backdrop: b("/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg"), type: "movie", year: "2003", rating: "12+" },
  { id: 278, title: "Les Évadés", overview: "Andy Dufresne à Shawshank.", poster: p("/q6y0Go1tsGEsmtFryDOJo3d0vRU.jpg"), backdrop: b("/iNh3BivHyg5sQRPP1KOkzguEX0H.jpg"), type: "movie", year: "1994", rating: "16+" },
  { id: 238, title: "Le Parrain", overview: "La famille Corleone.", poster: p("/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"), backdrop: b("/tmU7GeKVybMWFButWEGl2M4GeiP.jpg"), type: "movie", year: "1972", rating: "16+" },
  { id: 240, title: "Le Parrain 2", overview: "Michael prend le pouvoir.", poster: p("/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg"), backdrop: b("/kGzFbGhp99zva6oZODW5atUtnqi.jpg"), type: "movie", year: "1974", rating: "16+" },
  { id: 769, title: "Goodfellas", overview: "La mafia vue de l'intérieur.", poster: p("/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg"), backdrop: b("/sw7mordbZxgITU1779MswY4p7u.jpg"), type: "movie", year: "1990", rating: "16+" },
  { id: 24428, title: "Avengers", overview: "Les héros s'assemblent.", poster: p("/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"), backdrop: b("/hbn46fQaRmlpBUXLZyjuZPxOug.jpg"), type: "movie", year: "2012", rating: "12+" },
  { id: 299534, title: "Avengers: Endgame", overview: "Le combat final.", poster: p("/or06FN3Dka5tukK1e9sl16pB3iy.jpg"), backdrop: b("/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"), type: "movie", year: "2019", rating: "12+" },
  { id: 569094, title: "Spider-Man: Across the Spider-Verse", overview: "Miles entre les univers.", poster: p("/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg"), backdrop: b("/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg"), type: "movie", year: "2023", rating: "Tous" },
  { id: 66732, title: "Stranger Things", overview: "Expériences et Upside Down.", poster: p("/49WJfeN0moxb9IPfGn8AIq4pa7.jpg"), backdrop: b("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"), type: "tv", year: "2016", rating: "16+", season: 1, episode: 1 },
  { id: 1399, title: "Game of Thrones", overview: "Lutte pour le Trône de Fer.", poster: p("/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg"), backdrop: b("/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg"), type: "tv", year: "2011", rating: "16+", season: 1, episode: 1 },
  { id: 94605, title: "Arcane", overview: "Piltover et Zaun.", poster: p("/fqldf2t8ztc9aiwnJ0hF7u0p.jpg"), backdrop: b("/q618RAtjiylb6Az0Yst2m2b0h.jpg"), type: "tv", year: "2021", rating: "16+", season: 1, episode: 1 },
  { id: 87108, title: "Chernobyl", overview: "Catastrophe nucléaire.", poster: p("/hlLGtLpFb9x0I4p9O5p0Y4.jpg"), backdrop: b("/900tHlUYUkp7Pil6wNnvvqQ7Y.jpg"), type: "tv", year: "2019", rating: "16+", season: 1, episode: 1 },
  { id: 60625, title: "Rick and Morty", overview: "Science absurde.", poster: p("/gdIrmf2DdY5mgN6ycVP0XlzKGi.jpg"), backdrop: b("/m13X0vX1nQ5qQ5qQ5qQ5qQ5q.jpg"), type: "tv", year: "2013", rating: "16+", season: 1, episode: 1 },
  { id: 82856, title: "The Mandalorian", overview: "Chasseur de primes.", poster: p("/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg"), backdrop: b("/9ijMGlU1dQ7iyd1jY4h2n2Q.jpg"), type: "tv", year: "2019", rating: "12+", season: 1, episode: 1 },
  { id: 1396, title: "Breaking Bad", overview: "Un prof devient baron.", poster: p("/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"), backdrop: b("/tsRy63Mu5RmL0s0vQ2Y5x0x0.jpg"), type: "tv", year: "2008", rating: "16+", season: 1, episode: 1 },
  { id: 100088, title: "The Last of Us", overview: "Joel et Ellie sur la route.", poster: p("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"), backdrop: b("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"), type: "tv", year: "2023", rating: "16+", season: 1, episode: 1 },
  { id: 94997, title: "House of the Dragon", overview: "Les Targaryen avant GoT.", poster: p("/z2yahl2uefxDCl0nogcRBstw0x.jpg"), backdrop: b("/z2yahl2uefxDCl0nogcRBstw0x.jpg"), type: "tv", year: "2022", rating: "16+", season: 1, episode: 1 },
];

export function getMedia(id: number) {
  return CATALOG.find((m) => m.id === id);
}

export function rows() {
  const movies = CATALOG.filter((m) => m.type === "movie");
  const series = CATALOG.filter((m) => m.type === "tv");
  return [
    { title: "Tendances actuelles", items: movies.slice(0, 12) },
    { title: "Films populaires", items: movies },
    { title: "Séries", items: series },
    { title: "Classiques", items: movies.filter((m) => Number(m.year) < 2000) },
    { title: "Marvel & blockbusters", items: movies.filter((m) => /Avengers|Spider|Gardiens|Deadpool|Godzilla/i.test(m.title)) },
    { title: "À regarder maintenant", items: [...movies].reverse().slice(0, 14) },
  ];
}

export type PlayerSource = { id: string; label: string; url: string };

export function playerSources(m: Media): PlayerSource[] {
  if (m.type === "tv") {
    const s = m.season ?? 1;
    const e = m.episode ?? 1;
    return [
      { id: "peachify", label: "Peachify", url: `https://peachify.top/embed/tv/${m.id}/${s}/${e}` },
      { id: "vidsrc", label: "VidSrc", url: `https://vidsrc.xyz/embed/tv?tmdb=${m.id}&season=${s}&episode=${e}` },
      { id: "embedsu", label: "Embed.su", url: `https://embed.su/embed/tv/${m.id}/${s}/${e}` },
      { id: "2embed", label: "2Embed", url: `https://www.2embed.cc/embedtv/${m.id}&s=${s}&e=${e}` },
      { id: "multi", label: "MultiEmbed", url: `https://multiembed.mov/?video_id=${m.id}&tmdb=1&s=${s}&e=${e}` },
    ];
  }
  return [
    { id: "peachify", label: "Peachify", url: `https://peachify.top/embed/movie/${m.id}` },
    { id: "vidsrc", label: "VidSrc", url: `https://vidsrc.xyz/embed/movie/${m.id}` },
    { id: "embedsu", label: "Embed.su", url: `https://embed.su/embed/movie/${m.id}` },
    { id: "2embed", label: "2Embed", url: `https://www.2embed.cc/embed/${m.id}` },
    { id: "multi", label: "MultiEmbed", url: `https://multiembed.mov/?video_id=${m.id}&tmdb=1` },
  ];
}

export function peachifySrc(m: Media) {
  return playerSources(m)[0].url;
}
