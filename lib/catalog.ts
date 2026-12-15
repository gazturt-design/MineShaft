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
const b = (path: string) => `https://image.tmdb.org/t/p/w1280${path}`;

/** Affiches vérifiées (GET 200 JPEG sur image.tmdb.org) */
export const CATALOG: Media[] = [
  { id: 786892, title: "Furiosa", overview: "L'origine de Furiosa dans le désert.", poster: p("/iADOJ8Zymht2JPMoy3R7xceZprc.jpg"), backdrop: b("/NNxYkU70WbThUNuIZLkZCoITVva.jpg"), type: "movie", year: "2024", rating: "16+" },
  { id: 157336, title: "Interstellar", overview: "Voyage à travers un trou de ver pour sauver l'humanité.", poster: p("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"), backdrop: b("/xJHokMblJvuhCVNmr9fM0qG4Fko.jpg"), type: "movie", year: "2014", rating: "12+" },
  { id: 27205, title: "Inception", overview: "Un voleur qui s'infiltre dans les rêves.", poster: p("/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg"), backdrop: b("/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"), type: "movie", year: "2010", rating: "12+" },
  { id: 155, title: "The Dark Knight", overview: "Batman affronte le Joker.", poster: p("/qJ2tW6WMUDux911r6m7haRef0WH.jpg"), backdrop: b("/hqkIcbrOHL86UncnHIsHVcVmzue.jpg"), type: "movie", year: "2008", rating: "12+" },
  { id: 299536, title: "Avengers: Infinity War", overview: "Les Avengers face à Thanos.", poster: p("/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg"), backdrop: b("/bOGkgRGdhrBYJSLpOFYIkEuzL9r.jpg"), type: "movie", year: "2018", rating: "12+" },
  { id: 299534, title: "Avengers: Endgame", overview: "Le combat final contre Thanos.", poster: p("/or06FN3Dka5tukK1e9sl16pB3iy.jpg"), backdrop: b("/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"), type: "movie", year: "2019", rating: "12+" },
  { id: 24428, title: "Avengers", overview: "Les héros s'assemblent.", poster: p("/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg"), backdrop: b("/9BBTo63ANSmhC4e6r62OJFuK2GL.jpg"), type: "movie", year: "2012", rating: "12+" },
  { id: 118340, title: "Gardiens de la Galaxie", overview: "Une bande de marginaux sauve la galaxie.", poster: p("/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg"), backdrop: b("/bHarw8xrmQeqf3t8HpuMY7zoK4X.jpg"), type: "movie", year: "2014", rating: "12+" },
  { id: 569094, title: "Spider-Man: Across the Spider-Verse", overview: "Miles Morales traverse le multivers.", poster: p("/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg"), backdrop: b("/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg"), type: "movie", year: "2023", rating: "Tous" },
  { id: 324857, title: "Spider-Man: New Generation", overview: "Miles devient Spider-Man.", poster: p("/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg"), backdrop: b("/uUiId6cG32JSRI6Rk8W0sswV0d.jpg"), type: "movie", year: "2018", rating: "Tous" },
  { id: 634649, title: "Spider-Man: No Way Home", overview: "Les univers Spider-Man entrent en collision.", poster: p("/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"), backdrop: b("/1g0dhYtq4irTY1GPXvft6k4YLjm.jpg"), type: "movie", year: "2021", rating: "12+" },
  { id: 438631, title: "Dune", overview: "Paul Atréides sur Arrakis.", poster: p("/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"), backdrop: b("/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"), type: "movie", year: "2021", rating: "12+" },
  { id: 361743, title: "Top Gun: Maverick", overview: "Maverick forme une nouvelle génération de pilotes.", poster: p("/62HCnUTziyWcpDaBO2i1DX17ljH.jpg"), backdrop: b("/62HCnUTziyWcpDaBO2i1DX17ljH.jpg"), type: "movie", year: "2022", rating: "12+" },
  { id: 603, title: "Matrix", overview: "Neo découvre la vérité sur son monde.", poster: p("/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"), backdrop: b("/icmmSD4vTTDKBgIZ7lBJGZqJX9i.jpg"), type: "movie", year: "1999", rating: "12+" },
  { id: 550, title: "Fight Club", overview: "Un employé insomniaque et un vendeur de savon.", poster: p("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg"), backdrop: b("/hZkgoQYus5vegHoetLkLWyzCAM.jpg"), type: "movie", year: "1999", rating: "16+" },
  { id: 680, title: "Pulp Fiction", overview: "Histoires croisées à Los Angeles.", poster: p("/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg"), backdrop: b("/suaEOtk1N1sgg2MTM7oZd2cfRpB.jpg"), type: "movie", year: "1994", rating: "16+" },
  { id: 13, title: "Forrest Gump", overview: "La vie extraordinaire de Forrest Gump.", poster: p("/saHP97rTPS5eLmrLQEcANmKrsFl.jpg"), backdrop: b("/3h1JZGDhZ8nzxdgvkxha0qBqi05.jpg"), type: "movie", year: "1994", rating: "Tous" },
  { id: 238, title: "Le Parrain", overview: "Le patriarche d'une dynastie du crime.", poster: p("/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"), backdrop: b("/tmU7GeKVybMWFButWEGl2M4GeiP.jpg"), type: "movie", year: "1972", rating: "16+" },
  { id: 240, title: "Le Parrain 2", overview: "Michael Corleone étend l'empire familial.", poster: p("/hek3koDUyRQk7FIhPXsa6mT2Zc3.jpg"), backdrop: b("/kGzFbGhp99zva6oZODW5atUtnqi.jpg"), type: "movie", year: "1974", rating: "16+" },
  { id: 424, title: "La Liste de Schindler", overview: "Un industriel sauve des milliers de vies.", poster: p("/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg"), backdrop: b("/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg"), type: "movie", year: "1993", rating: "16+" },
  { id: 120, title: "Le Seigneur des Anneaux : La Communauté de l'Anneau", overview: "Un hobbit doit détruire un anneau.", poster: p("/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg"), backdrop: b("/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg"), type: "movie", year: "2001", rating: "12+" },
  { id: 122, title: "Le Seigneur des Anneaux : Le Retour du Roi", overview: "La bataille finale pour la Terre du Milieu.", poster: p("/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg"), backdrop: b("/2u7zbn8EudG6kLlBzUYqP8RyFU4.jpg"), type: "movie", year: "2003", rating: "12+" },
  { id: 769, title: "Goodfellas", overview: "La mafia vue de l'intérieur.", poster: p("/aKuFiU82s5ISJpGZp7YkIr3kCUd.jpg"), backdrop: b("/sw7mordbZxgITU1779MswY4p7u.jpg"), type: "movie", year: "1990", rating: "16+" },
  { id: 429, title: "Le Bon, la Brute et le Truand", overview: "Chasse au trésor en pleine guerre.", poster: p("/bX2xnavhMYjWDoZp1VM6VnU1xwe.jpg"), backdrop: b("/bX2xnavhMYjWDoZp1VM6VnU1xwe.jpg"), type: "movie", year: "1966", rating: "12+" },
  { id: 1399, title: "Game of Thrones", overview: "Neuf familles se disputent le Trône de Fer.", poster: p("/u3bZgnGQ9T01sWNhyveQz0wH0Hl.jpg"), backdrop: b("/2OMB0ynKlyIenMJWI2Dy9IWT4c.jpg"), type: "tv", year: "2011", rating: "16+", season: 1, episode: 1 },
  { id: 1396, title: "Breaking Bad", overview: "Un professeur devient fabricant de méthamphétamine.", poster: p("/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"), backdrop: b("/ggFHVNu6YYI5L9pCfOacjizRGt.jpg"), type: "tv", year: "2008", rating: "16+", season: 1, episode: 1 },
  { id: 82856, title: "The Mandalorian", overview: "Un chasseur de primes dans la galaxie Star Wars.", poster: p("/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg"), backdrop: b("/sWgBv7LV2PRoQgkxwlibdGXKz1S.jpg"), type: "tv", year: "2019", rating: "12+", season: 1, episode: 1 },
  { id: 100088, title: "The Last of Us", overview: "Joel et Ellie traversent une Amérique dévastée.", poster: p("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"), backdrop: b("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"), type: "tv", year: "2023", rating: "16+", season: 1, episode: 1 },
  { id: 66732, title: "Stranger Things", overview: "Des enfants face à des forces surnaturelles.", poster: p("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"), backdrop: b("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"), type: "tv", year: "2016", rating: "16+", season: 1, episode: 1 },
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
    { title: "Classiques", items: movies.filter((m) => Number(m.year || 9999) < 2000) },
    {
      title: "Marvel & blockbusters",
      items: movies.filter((m) =>
        /Avengers|Spider|Gardiens|Dark Knight|Top Gun|Dune/i.test(m.title)
      ),
    },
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
