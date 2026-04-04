const TMBD_CONFIG = {
  baseUrl: "https://api.themoviedb.org/3",
  apiKey: process.env.EXPO_PUBLIC_TMDB_API_KEY,
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_ACCESS_TOKEN}`,
  },
};

export const fetchMovies = async ({ query }: { query: string }) => {
  const endPoint = query
    ? `${TMBD_CONFIG.baseUrl}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMBD_CONFIG.baseUrl}/discover/movie?include_adult=true&include_video=true&language=en-US&page=1&sort_by=popularity.desc`;

  const response = await fetch(endPoint, {
    method: "GET",
    headers: TMBD_CONFIG.headers,
  });

  if (!response.ok)
    // @ts-ignore
    throw new Error(`Error fetching movies`, response?.statusText);
  const data = await response.json();

  return data.results;
};
