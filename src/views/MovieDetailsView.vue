<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

import { getMovieById } from '../services/moviesApi'

const route = useRoute()

const movieId = computed(() => route.params.id)
const movie = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

const loadMovieDetails = async () => {
  try {
    isLoading.value = true
    errorMessage.value = ''
    movie.value = await getMovieById(movieId.value)
  } catch (error) {
    errorMessage.value = error.message || 'Something went wrong while fetching the film details.'
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  loadMovieDetails()
})
</script>

<template>
  <main class="details-view">
    <div class="container">
      <p v-if="isLoading" class="state-message">Loading film details...</p>

      <p v-else-if="errorMessage" class="state-message error-message">
        {{ errorMessage }}
      </p>

      <section v-else-if="movie" class="details-card">
        <img :src="movie.movie_banner || movie.image" :alt="movie.title" class="details-banner" />

        <div class="details-content">
          <p class="eyebrow">Film Details</p>
          <h1>{{ movie.title }}</h1>
          <p class="description">{{ movie.description }}</p>

          <div class="details-meta">
            <p><strong>Director:</strong> {{ movie.director }}</p>
            <p><strong>Producer:</strong> {{ movie.producer }}</p>
            <p><strong>Release Year:</strong> {{ movie.release_date }}</p>
            <p><strong>RT Score:</strong> {{ movie.rt_score }}</p>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.details-view {
  padding: 3rem 0 4rem;
}

.details-card {
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 24px;
  background: rgba(15, 23, 42, 0.7);
}

.details-banner {
  display: block;
  width: 100%;
  max-height: 420px;
  object-fit: cover;
}

.details-content {
  padding: 2rem;
}

.eyebrow {
  margin-bottom: 0.75rem;
  color: #f97316;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

h1 {
  margin-bottom: 1rem;
  color: #f8fafc;
  font-size: clamp(2rem, 5vw, 3.2rem);
}

.description {
  max-width: 60ch;
  color: #cbd5e1;
  line-height: 1.8;
}

.details-meta {
  display: grid;
  gap: 0.75rem;
  margin-top: 1.5rem;
  color: #e2e8f0;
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
</style>
