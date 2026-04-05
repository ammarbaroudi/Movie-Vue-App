<script setup>
import { computed, onMounted, ref } from 'vue'

import MovieCard from '../components/MovieCard.vue'
import { getMovies } from '../services/moviesApi'

const movies = ref([])
const searchQuery = ref('')
const isLoading = ref(true)
const errorMessage = ref('')

const filteredMovies = computed(() => {
  return movies.value.filter((movie) =>
    movie.title.toLowerCase().includes(searchQuery.value.toLowerCase().trim()),
  )
})

const loadMovies = async () => {
  try {
    isLoading.value = true
    errorMessage.value = ''

    const data = await getMovies()
    movies.value = data
  } catch (error) {
    errorMessage.value = error.message || 'Something went wrong while fetching films.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadMovies()
})
</script>

<template>
  <main class="home-view">
    <div class="container">
      <section class="hero">
        <p class="eyebrow">Movie App</p>
        <h1>Discover Studio Ghibli films</h1>
        <p class="description">
          This page fetches films from the Ghibli API and shows them in a responsive grid.
        </p>

        <div class="search-box">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search by movie title..."
            class="search-input"
          />
        </div>
      </section>

      <p v-if="isLoading" class="state-message">Loading films...</p>

      <p v-else-if="errorMessage" class="state-message error-message">
        {{ errorMessage }}
      </p>

      <p v-else-if="filteredMovies.length === 0" class="state-message">
        No films found for "{{ searchQuery }}"
      </p>

      <section v-else class="movies-grid">
        <MovieCard
          v-for="movie in filteredMovies"
          :key="movie.id"
          :movie="movie"
        />
      </section>
    </div>
  </main>
</template>

<style scoped>
.home-view {
  padding: 4rem 0;
}

.hero {
  width: min(100%, 720px);
  padding: 2rem 0;
}

.eyebrow {
  margin-bottom: 1rem;
  color: #f97316;
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

h1 {
  margin-bottom: 1rem;
  color: #f8fafc;
  font-size: clamp(2.2rem, 7vw, 4.5rem);
  line-height: 1.1;
  font-weight: 800;
}

.description {
  max-width: 58ch;
  color: #cbd5e1;
  font-size: 1.05rem;
  line-height: 1.8;
}

.search-box {
  margin-top: 1.5rem;
}

.search-input {
  width: min(100%, 420px);
  padding: 0.95rem 1rem;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 14px;
  color: #f8fafc;
  background: rgba(15, 23, 42, 0.7);
  outline: none;
}

.search-input::placeholder {
  color: #94a3b8;
}

.search-input:focus {
  border-color: rgba(249, 115, 22, 0.55);
}

.state-message {
  padding: 1rem 0;
  color: #e2e8f0;
  font-size: 1rem;
  font-weight: 600;
}

.error-message {
  color: #fda4af;
}

.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}
</style>
