<script setup>
import router from '@/router'

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const getPosterUrl = (imagePath) => {
  return imagePath || 'https://placehold.co/500x750?text=No+Image'
}

const handleClick = () => {
  router.push(`/movie/${props.movie.id}`)
}
</script>

<template>
  <article class="movie-card" @click="handleClick">
    <img :src="getPosterUrl(movie.image)" :alt="movie.title" class="movie-poster" />

    <div class="movie-content">
      <h2>{{ movie.title }}</h2>
      <p class="movie-meta">Director: {{ movie.director }}</p>
      <p class="movie-rating">RT Score: {{ movie.rt_score }}</p>
    </div>
  </article>
</template>

<style scoped>
.movie-card {
  cursor: pointer;
  overflow: hidden;
  border: 1px solid rgba(148, 163, 184, 0.16);
  border-radius: 22px;
  background: rgba(15, 23, 42, 0.72);
  transition:
    transform 0.25s ease,
    border-color 0.25s ease;
}

.movie-card:hover {
  transform: translateY(-6px);
  border-color: rgba(249, 115, 22, 0.45);
}

.movie-poster {
  display: block;
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
}

.movie-content {
  padding: 1rem;
}

.movie-content h2 {
  margin-bottom: 0.75rem;
  color: #f8fafc;
  font-size: 1.05rem;
  line-height: 1.5;
}

.movie-meta {
  margin-bottom: 0.5rem;
  color: #cbd5e1;
}

.movie-rating {
  color: #fbbf24;
  font-weight: 700;
}
</style>
