const BASE_URL = 'https://ghibliapi.vercel.app'

const fetchFromApi = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch data (${response.status})`)
  }

  return response.json()
}

export const getMovies = () => {
  return fetchFromApi('/films')
}

export const getMovieById = (movieId) => {
  return fetchFromApi(`/films/${movieId}`)
}
